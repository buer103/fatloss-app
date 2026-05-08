from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    # App
    app_name: str = "FitFuel"
    app_version: str = "0.1.0"
    debug: bool = True

    # Database
    database_url: str = "sqlite+aiosqlite:///./fatloss.db"

    # Auth
    secret_key: str = "dev-secret-key-change-in-production"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 60 * 24 * 30  # 30 days

    # AI - Vision (拍照识别)
    ai_vision_provider: str = "mock"  # mock / qwen / claude / openai
    ai_vision_model: str = "qwen-vl-max"
    ai_vision_api_key: str = ""
    ai_vision_api_base: str = "https://dashscope.aliyuncs.com/compatible-mode/v1"

    # AI - Text (食谱推荐)
    ai_text_provider: str = "mock"  # mock / qwen / claude / openai
    ai_text_model: str = "qwen-plus"
    ai_text_api_key: str = ""
    ai_text_api_base: str = "https://dashscope.aliyuncs.com/compatible-mode/v1"

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


@lru_cache()
def get_settings() -> Settings:
    return Settings()
