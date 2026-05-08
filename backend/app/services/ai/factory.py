from app.config import get_settings
from .mock import MockAIClient

def get_vision_client():
    settings = get_settings()
    if settings.ai_vision_provider == "mock":
        return MockAIClient()
    # TODO: add qwen, claude, openai adapters
    return MockAIClient()

def get_text_client():
    settings = get_settings()
    if settings.ai_text_provider == "mock":
        return MockAIClient()
    return MockAIClient()
