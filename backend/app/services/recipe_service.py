import json, random
from .ai.factory import get_text_client

RECIPE_PROMPT = "基于用户每日预算{kcal}kcal和偏好，生成今日三餐+加餐推荐。返回JSON。"

RECIPES_BY_BUDGET = {
    "low": ["蔬菜沙拉+鸡胸+杂粮饭", "清蒸鱼+西兰花+豆腐"],
    "mid": ["鸡胸沙拉+杂粮饭", "牛肉+蔬菜+米饭"],
    "high": ["三文鱼+杂粮饭+蔬菜", "鸡胸意面+沙拉"],
}

async def generate_recipes(daily_budget: float, preferences: dict = None) -> list[dict]:
    client = get_text_client()
    result = await client.text_call(prompt=RECIPE_PROMPT.format(kcal=int(daily_budget)))
    try:
        recipes = json.loads(result)
    except (json.JSONDecodeError, TypeError):
        recipes = [
            {"meal_type": "breakfast", "food_name": "燕麦牛奶+水煮蛋", "calories": 420, "grams": 350},
            {"meal_type": "lunch", "food_name": "鸡胸沙拉+杂粮饭", "calories": 530, "grams": 450},
            {"meal_type": "dinner", "food_name": "清蒸鱼+西兰花", "calories": 440, "grams": 350},
            {"meal_type": "snack", "food_name": "苹果", "calories": 90, "grams": 160},
        ]
    return recipes

async def swap_meal(meal_type: str, current_calories: float, exclude: list[str] = None) -> dict:
    # Mock: return an alternative with similar calories
    alternatives = {
        "breakfast": [
            {"food_name": "全麦面包+蛋+奶", "calories": 410, "grams": 300},
            {"food_name": "小米粥+蒸蛋+红薯", "calories": 430, "grams": 380},
        ],
        "lunch": [
            {"food_name": "牛肉沙拉+全麦面包", "calories": 540, "grams": 400},
            {"food_name": "三文鱼饭+蔬菜", "calories": 550, "grams": 380},
        ],
        "dinner": [
            {"food_name": "鸡胸+青菜+米饭", "calories": 430, "grams": 350},
            {"food_name": "虾仁豆腐+杂粮饭", "calories": 450, "grams": 360},
        ],
        "snack": [
            {"food_name": "无糖酸奶", "calories": 90, "grams": 125},
            {"food_name": "一小把杏仁", "calories": 95, "grams": 15},
        ],
    }
    options = alternatives.get(meal_type, [{"food_name": "时令水果", "calories": 80, "grams": 150}])
    return random.choice(options)
