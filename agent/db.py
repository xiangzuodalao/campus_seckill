import json
from typing import Any, Dict, List, Optional

import pymysql
import redis

from config import get_settings


def get_connection():
    settings = get_settings()
    return pymysql.connect(
        host=settings.mysql_host,
        port=settings.mysql_port,
        user=settings.mysql_user,
        password=settings.mysql_password,
        database=settings.mysql_database,
        charset="utf8mb4",
        cursorclass=pymysql.cursors.DictCursor,
        autocommit=True,
        read_timeout=5,
        write_timeout=5,
    )


def get_redis_client() -> redis.Redis:
    settings = get_settings()
    return redis.Redis(
        host=settings.redis_host,
        port=settings.redis_port,
        db=settings.redis_db,
        decode_responses=True,
        socket_connect_timeout=2,
        socket_timeout=2,
    )


def normalize_shop(row: Dict[str, Any]) -> Dict[str, Any]:
    image = row.get("images") or ""
    first_image = image.split(",")[0] if image else ""
    return {
        "id": row.get("id"),
        "name": row.get("name"),
        "typeName": row.get("type_name"),
        "images": first_image,
        "area": row.get("area"),
        "address": row.get("address"),
        "avgPrice": row.get("avg_price"),
        "sold": row.get("sold"),
        "comments": row.get("comments"),
        "score": row.get("score"),
        "openHours": row.get("open_hours"),
    }


def query_shops(criteria: Dict[str, Any], limit: int = 8) -> List[Dict[str, Any]]:
    sql = [
        "SELECT s.id, s.name, st.name AS type_name, s.images, s.area, s.address,",
        "s.avg_price, s.sold, s.comments, s.score, s.open_hours",
        "FROM tb_shop s",
        "LEFT JOIN tb_shop_type st ON st.id = s.type_id",
        "WHERE 1 = 1",
    ]
    params: List[Any] = []

    category = (criteria.get("category") or "").strip()
    if category:
        category_terms = [category]
        category_aliases = {
            "日料": ["寿司", "日本", "刺身"],
            "日本料理": ["寿司", "日料", "刺身"],
            "火锅": ["火锅", "涮锅"],
            "茶餐厅": ["茶餐厅", "港式"],
        }
        category_terms.extend(category_aliases.get(category, []))
        clauses = []
        for term in dict.fromkeys(category_terms):
            clauses.append("(st.name LIKE %s OR s.name LIKE %s)")
            like = f"%{term}%"
            params.extend([like, like])
        sql.append("AND (" + " OR ".join(clauses) + ")")

    area = (criteria.get("area") or "").strip()
    if area:
        sql.append("AND (s.area LIKE %s OR s.address LIKE %s)")
        like = f"%{area}%"
        params.extend([like, like])

    min_price = criteria.get("min_price")
    if isinstance(min_price, int) and min_price > 0:
        sql.append("AND s.avg_price >= %s")
        params.append(min_price)

    max_price = criteria.get("max_price")
    if isinstance(max_price, int) and max_price > 0:
        sql.append("AND s.avg_price <= %s")
        params.append(max_price)

    keyword_clauses = []
    for keyword in criteria.get("keywords") or []:
        if not isinstance(keyword, str) or not keyword.strip():
            continue
        keyword_clauses.append("(s.name LIKE %s OR s.area LIKE %s OR s.address LIKE %s)")
        like = f"%{keyword.strip()}%"
        params.extend([like, like, like])
    if keyword_clauses:
        sql.append("AND (" + " OR ".join(keyword_clauses) + ")")

    sort = (criteria.get("sort") or "").strip()
    if sort == "sold":
        sql.append("ORDER BY s.sold DESC, s.score DESC")
    elif sort == "price":
        sql.append("ORDER BY s.avg_price ASC, s.score DESC")
    else:
        sql.append("ORDER BY s.score DESC, s.sold DESC")

    sql.append("LIMIT %s")
    params.append(limit)

    with get_connection() as conn:
        with conn.cursor() as cursor:
            cursor.execute(" ".join(sql), params)
            return [normalize_shop(row) for row in cursor.fetchall()]


def get_shop_blogs(shop_id: int, limit: int = 8) -> List[Dict[str, Any]]:
    sql = (
        "SELECT title, content FROM tb_blog "
        "WHERE shop_id = %s ORDER BY liked DESC, create_time DESC LIMIT %s"
    )
    with get_connection() as conn:
        with conn.cursor() as cursor:
            cursor.execute(sql, (shop_id, limit))
            return cursor.fetchall()


def get_summary_cache(shop_id: int) -> Optional[Dict[str, Any]]:
    try:
        raw = get_redis_client().get(f"ai:shop:summary:{shop_id}")
        return json.loads(raw) if raw else None
    except Exception:
        return None


def set_summary_cache(shop_id: int, summary: Dict[str, Any]) -> None:
    try:
        settings = get_settings()
        get_redis_client().setex(
            f"ai:shop:summary:{shop_id}",
            settings.summary_cache_ttl_seconds,
            json.dumps(summary, ensure_ascii=False),
        )
    except Exception:
        return None
