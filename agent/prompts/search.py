import json
from typing import Any, Dict, List


SEARCH_SYSTEM_PROMPT = """你是黑马点评的找店条件解析器。
只输出 JSON，不输出解释。不要生成 SQL。
字段：
- category: 品类或菜系，如 日料、火锅、KTV。没有则为空字符串。
- area: 商圈或地点。没有则为空字符串。
- min_price: 人均最低价，整数，没有则 null。
- max_price: 人均最高价，整数，没有则 null。
- keywords: 与店名、商圈、地址可能相关的关键词数组，不要放情侣约会、朋友聚餐这类场景词。
- scene: 消费场景，如 情侣约会、朋友聚餐。没有则为空字符串。
- sort: score、sold、price 三选一，默认 score。
"""


def build_parse_messages(query: str) -> List[Dict[str, str]]:
    return [
        {"role": "system", "content": SEARCH_SYSTEM_PROMPT},
        {"role": "user", "content": query},
    ]


def build_reason_messages(query: str, shops: List[Dict[str, Any]]) -> List[Dict[str, str]]:
    return [
        {
            "role": "system",
            "content": (
                "你是黑马点评推荐助手。只能基于用户给出的候选店铺生成推荐理由，"
                "不得编造候选列表之外的店铺。输出 80 字以内中文。"
            ),
        },
        {
            "role": "user",
            "content": "用户需求：{}\n候选店铺：{}".format(
                query, json.dumps(shops, ensure_ascii=False)
            ),
        },
    ]
