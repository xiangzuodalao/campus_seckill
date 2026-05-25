import json
import re
from typing import Any, Dict, List, Optional, TypedDict

from langgraph.graph import StateGraph
from openai import OpenAI

from config import get_settings
from db import (
    get_shop_blogs,
    get_summary_cache,
    query_shops,
    set_summary_cache,
)
from prompts.draft import build_draft_messages
from prompts.search import build_parse_messages, build_reason_messages
from prompts.summarize import build_summary_messages


class AgentError(Exception):
    pass


class AgentState(TypedDict, total=False):
    query: str
    shop_id: int
    keywords: str
    shop_name: str
    result: Dict[str, Any]


def _client() -> OpenAI:
    settings = get_settings()
    if not settings.ai_api_key:
        raise AgentError("AI_API_KEY未配置")
    kwargs: Dict[str, Any] = {"api_key": settings.ai_api_key}
    if settings.ai_base_url:
        kwargs["base_url"] = settings.ai_base_url
    return OpenAI(**kwargs)


def _extract_json(content: str) -> Dict[str, Any]:
    content = content.strip()
    if content.startswith("```"):
        content = re.sub(r"^```(?:json)?", "", content).strip()
        content = re.sub(r"```$", "", content).strip()
    match = re.search(r"\{.*\}", content, re.S)
    if match:
        content = match.group(0)
    return json.loads(content)


def _chat_json(messages: List[Dict[str, str]], temperature: float = 0.2) -> Dict[str, Any]:
    settings = get_settings()
    client = _client()
    try:
        response = client.chat.completions.create(
            model=settings.ai_model,
            messages=messages,
            temperature=temperature,
            response_format={"type": "json_object"},
        )
    except TypeError:
        response = client.chat.completions.create(
            model=settings.ai_model,
            messages=messages,
            temperature=temperature,
        )
    except Exception as exc:
        if "response_format" not in str(exc):
            raise
        response = client.chat.completions.create(
            model=settings.ai_model,
            messages=messages,
            temperature=temperature,
        )
    content = response.choices[0].message.content or "{}"
    return _extract_json(content)


def _chat_text(messages: List[Dict[str, str]], temperature: float = 0.4) -> str:
    settings = get_settings()
    response = _client().chat.completions.create(
        model=settings.ai_model,
        messages=messages,
        temperature=temperature,
    )
    return (response.choices[0].message.content or "").strip()


def _normalize_criteria(criteria: Dict[str, Any]) -> Dict[str, Any]:
    def to_int(value: Any) -> Optional[int]:
        if value is None or value == "":
            return None
        try:
            return int(value)
        except (TypeError, ValueError):
            return None

    keywords = criteria.get("keywords") or []
    if not isinstance(keywords, list):
        keywords = []
    sort = criteria.get("sort") or "score"
    if sort not in {"score", "sold", "price"}:
        sort = "score"
    return {
        "category": str(criteria.get("category") or ""),
        "area": str(criteria.get("area") or ""),
        "min_price": to_int(criteria.get("min_price")),
        "max_price": to_int(criteria.get("max_price")),
        "keywords": [str(item) for item in keywords if str(item).strip()],
        "scene": str(criteria.get("scene") or ""),
        "sort": sort,
    }


def search_shop(state: AgentState) -> AgentState:
    query = (state.get("query") or "").strip()
    if not query:
        raise AgentError("请输入搜索内容")
    criteria = _normalize_criteria(_chat_json(build_parse_messages(query)))
    shops = query_shops(criteria)
    reason = "暂未找到完全匹配的店铺，可以换个关键词试试。"
    if shops:
        reason = _chat_text(build_reason_messages(query, shops))
    state["result"] = {"shops": shops, "reason": reason}
    return state


def summarize_shop(state: AgentState) -> AgentState:
    shop_id = int(state.get("shop_id") or 0)
    if shop_id <= 0:
        raise AgentError("shopId不合法")
    cached = get_summary_cache(shop_id)
    if cached:
        state["result"] = cached
        return state

    blogs = get_shop_blogs(shop_id)
    if not blogs:
        state["result"] = {
            "pros": [],
            "cons": [],
            "summary": "暂无足够评价内容生成摘要",
        }
        return state

    summary = _chat_json(build_summary_messages(blogs))
    result = {
        "pros": summary.get("pros") if isinstance(summary.get("pros"), list) else [],
        "cons": summary.get("cons") if isinstance(summary.get("cons"), list) else [],
        "summary": str(summary.get("summary") or "暂无足够评价内容生成摘要"),
    }
    set_summary_cache(shop_id, result)
    state["result"] = result
    return state


def generate_blog_draft(state: AgentState) -> AgentState:
    keywords = (state.get("keywords") or "").strip()
    shop_name = (state.get("shop_name") or "").strip()
    if not keywords:
        raise AgentError("请输入关键词")
    draft = _chat_json(build_draft_messages(keywords, shop_name), temperature=0.7)
    state["result"] = {
        "title": str(draft.get("title") or ""),
        "content": str(draft.get("content") or ""),
        "tags": draft.get("tags") if isinstance(draft.get("tags"), list) else [],
    }
    return state


def _compile_single_node(node_name: str, node_func):
    graph = StateGraph(AgentState)
    graph.add_node(node_name, node_func)
    graph.set_entry_point(node_name)
    graph.set_finish_point(node_name)
    return graph.compile()


search_graph = _compile_single_node("search_shop", search_shop)
summary_graph = _compile_single_node("summarize_shop", summarize_shop)
draft_graph = _compile_single_node("generate_blog_draft", generate_blog_draft)
