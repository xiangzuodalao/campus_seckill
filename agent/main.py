import logging
from typing import Any, Dict, Optional

from fastapi import FastAPI
from pydantic import BaseModel, Field

from graph.nodes import AgentError, draft_graph, search_graph, summary_graph

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="HmDianPing AI Agent")


class SearchRequest(BaseModel):
    query: str


class BlogDraftRequest(BaseModel):
    keywords: str
    shop_name: Optional[str] = Field(default="", alias="shopName")


def ok(data: Dict[str, Any]) -> Dict[str, Any]:
    return {"success": True, "data": data, "message": None}


def fail(message: str) -> Dict[str, Any]:
    return {"success": False, "data": None, "message": message}


@app.get("/health")
def health():
    return ok({"status": "UP"})


@app.post("/search")
def search(request: SearchRequest):
    try:
        state = search_graph.invoke({"query": request.query})
        return ok(state.get("result") or {})
    except AgentError as exc:
        return fail(str(exc))
    except Exception:
        logger.exception("search failed")
        return fail("AI服务暂时不可用")


@app.get("/shop-summary/{shop_id}")
def shop_summary(shop_id: int):
    try:
        state = summary_graph.invoke({"shop_id": shop_id})
        return ok(state.get("result") or {})
    except AgentError as exc:
        return fail(str(exc))
    except Exception:
        logger.exception("shop summary failed")
        return fail("AI服务暂时不可用")


@app.post("/blog-draft")
def blog_draft(request: BlogDraftRequest):
    try:
        state = draft_graph.invoke(
            {"keywords": request.keywords, "shop_name": request.shop_name or ""}
        )
        return ok(state.get("result") or {})
    except AgentError as exc:
        return fail(str(exc))
    except Exception:
        logger.exception("blog draft failed")
        return fail("AI服务暂时不可用")
