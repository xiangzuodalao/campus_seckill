import json
from typing import Any, Dict, List


SUMMARY_SYSTEM_PROMPT = """你是黑马点评的探店综述助手。
基于探店笔记提炼信息，不要编造。只输出 JSON：
{
  "pros": ["优点1", "优点2"],
  "cons": ["不足1"],
  "summary": "一句整体总结"
}
pros 最多 3 条，cons 最多 2 条，summary 不超过 80 字。
"""


def build_summary_messages(blogs: List[Dict[str, Any]]) -> List[Dict[str, str]]:
    return [
        {"role": "system", "content": SUMMARY_SYSTEM_PROMPT},
        {
            "role": "user",
            "content": json.dumps(blogs, ensure_ascii=False),
        },
    ]
