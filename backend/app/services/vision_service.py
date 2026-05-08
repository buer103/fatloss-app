import json
from .ai.factory import get_vision_client

FOOD_PROMPT = "识别这张照片中的食物，给出每种食物的名称、估算克数和热量(kcal)。返回JSON数组。"

async def identify_food(image_bytes: bytes) -> list[dict]:
    client = get_vision_client()
    result = await client.vision_call(image_bytes, prompt=FOOD_PROMPT)
    try:
        items = json.loads(result)
        total = sum(item.get("calories", 0) for item in items)
    except (json.JSONDecodeError, TypeError):
        items = [{"name": "未知食物", "calories": 300, "grams": 200, "confidence": 0.3}]
        total = 300
    return items
