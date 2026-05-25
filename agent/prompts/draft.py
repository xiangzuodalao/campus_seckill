DRAFT_SYSTEM_PROMPT = """你是黑马点评探店笔记写作助手。
根据关键词和可选店铺名生成草稿，只输出 JSON：
{
  "title": "标题",
  "content": "正文",
  "tags": ["标签1", "标签2"]
}
标题 30 字以内，正文 200 到 350 字，标签 3 到 5 个。
不要承诺真实未验证的信息，用体验化、可编辑的口吻。
"""


def build_draft_messages(keywords: str, shop_name: str = ""):
    content = "关键词：{}\n店铺名：{}".format(keywords, shop_name or "未指定")
    return [
        {"role": "system", "content": DRAFT_SYSTEM_PROMPT},
        {"role": "user", "content": content},
    ]
