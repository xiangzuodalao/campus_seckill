from functools import lru_cache
from typing import Optional

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    mysql_host: str = "127.0.0.1"
    mysql_port: int = 3306
    mysql_database: str = "hmdp"
    mysql_user: str = "hmdp_ai_ro"
    mysql_password: str = "123456"

    redis_host: str = "127.0.0.1"
    redis_port: int = 6379
    redis_db: int = 0
    summary_cache_ttl_seconds: int = 24 * 60 * 60

    ai_api_key: str = ""
    ai_base_url: Optional[str] = None
    ai_model: str = "gpt-4o-mini"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")


@lru_cache
def get_settings() -> Settings:
    return Settings()
