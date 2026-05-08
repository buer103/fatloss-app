import json, random
from .base import AIClient

# Mock food recognition responses
MOCK_FOODS = [
    {"name": "米饭", "calories": 260, "grams": 200, "confidence": 0.92},
    {"name": "红烧肉", "calories": 350, "grams": 150, "confidence": 0.85},
    {"name": "炒青菜", "calories": 40, "grams": 100, "confidence": 0.78},
    {"name": "鸡胸肉", "calories": 200, "grams": 150, "confidence": 0.90},
    {"name": "西兰花", "calories": 36, "grams": 100, "confidence": 0.88},
    {"name": "煎蛋", "calories": 140, "grams": 70, "confidence": 0.94},
    {"name": "面条", "calories": 350, "grams": 300, "confidence": 0.82},
    {"name": "苹果", "calories": 80, "grams": 150, "confidence": 0.95},
]

MOCK_RECIPES = [
    # breakfasts ~420
    {"meal_type": "breakfast", "food_name": "燕麦牛奶+水煮蛋", "calories": 420, "grams": 350,
     "alternatives": ["全麦面包+花生酱", "小米粥+蛋+蒸红薯"]},
    {"meal_type": "breakfast", "food_name": "全麦三明治+牛奶", "calories": 410, "grams": 300,
     "alternatives": ["燕麦+香蕉", "馒头+豆浆+蛋"]},
    # lunches ~550
    {"meal_type": "lunch", "food_name": "鸡胸沙拉+杂粮饭", "calories": 530, "grams": 450,
     "alternatives": ["牛肉沙拉+全麦面包", "三文鱼饭+蔬菜"]},
    {"meal_type": "lunch", "food_name": "清蒸鱼+西兰花+米饭", "calories": 540, "grams": 400,
     "alternatives": ["鸡胸意面+沙拉", "豆腐蔬菜煲+米饭"]},
    # dinners ~440
    {"meal_type": "dinner", "food_name": "清蒸鱼+西兰花", "calories": 440, "grams": 350,
     "alternatives": ["鸡胸+青菜", "虾仁豆腐+杂粮饭"]},
    {"meal_type": "dinner", "food_name": "番茄豆腐汤+蒸红薯", "calories": 420, "grams": 380,
     "alternatives": ["蔬菜沙拉+鸡胸", "蘑菇汤+全麦面包"]},
    # snacks ~90
    {"meal_type": "snack", "food_name": "苹果", "calories": 85, "grams": 160,
     "alternatives": ["无糖酸奶", "一小把杏仁"]},
    {"meal_type": "snack", "food_name": "无糖酸奶", "calories": 90, "grams": 125,
     "alternatives": ["苹果", "黄瓜条"]},
]

class MockAIClient(AIClient):
    async def vision_call(self, image_bytes: bytes, prompt: str) -> str:
        # Return 2-4 random food items
        count = random.randint(2, 4)
        items = random.sample(MOCK_FOODS, count)
        return json.dumps(items, ensure_ascii=False)

    async def text_call(self, prompt: str) -> str:
        # Return a mock recipe
        recipes = [r for r in MOCK_RECIPES]
        return json.dumps(recipes, ensure_ascii=False)
