import json

FOODS = [
    # Staple foods
    {"name": "米饭", "calories_per_100g": 116, "category": "主食"},
    {"name": "馒头", "calories_per_100g": 223, "category": "主食"},
    {"name": "面条(煮)", "calories_per_100g": 110, "category": "主食"},
    {"name": "全麦面包", "calories_per_100g": 246, "category": "主食"},
    {"name": "燕麦", "calories_per_100g": 377, "category": "主食"},
    {"name": "小米粥", "calories_per_100g": 46, "category": "主食"},
    {"name": "杂粮饭", "calories_per_100g": 140, "category": "主食"},
    {"name": "红薯", "calories_per_100g": 86, "category": "主食"},
    {"name": "玉米", "calories_per_100g": 112, "category": "主食"},
    {"name": "土豆", "calories_per_100g": 76, "category": "主食"},
    # Meat
    {"name": "鸡胸肉", "calories_per_100g": 133, "category": "肉类"},
    {"name": "鸡腿肉", "calories_per_100g": 181, "category": "肉类"},
    {"name": "鸡翅", "calories_per_100g": 194, "category": "肉类"},
    {"name": "猪瘦肉", "calories_per_100g": 143, "category": "肉类"},
    {"name": "猪排骨", "calories_per_100g": 264, "category": "肉类"},
    {"name": "红烧肉", "calories_per_100g": 478, "category": "肉类"},
    {"name": "牛肉(瘦)", "calories_per_100g": 106, "category": "肉类"},
    {"name": "牛腩", "calories_per_100g": 332, "category": "肉类"},
    {"name": "羊肉", "calories_per_100g": 203, "category": "肉类"},
    {"name": "培根", "calories_per_100g": 541, "category": "肉类"},
    # Seafood
    {"name": "三文鱼", "calories_per_100g": 139, "category": "海鲜"},
    {"name": "虾仁", "calories_per_100g": 48, "category": "海鲜"},
    {"name": "鲈鱼", "calories_per_100g": 105, "category": "海鲜"},
    {"name": "带鱼", "calories_per_100g": 127, "category": "海鲜"},
    {"name": "鳕鱼", "calories_per_100g": 88, "category": "海鲜"},
    # Eggs & Dairy
    {"name": "鸡蛋(煮)", "calories_per_100g": 151, "category": "蛋奶"},
    {"name": "煎蛋", "calories_per_100g": 196, "category": "蛋奶"},
    {"name": "牛奶", "calories_per_100g": 54, "category": "蛋奶"},
    {"name": "酸奶(原味)", "calories_per_100g": 72, "category": "蛋奶"},
    {"name": "奶酪", "calories_per_100g": 328, "category": "蛋奶"},
    # Tofu
    {"name": "豆腐", "calories_per_100g": 81, "category": "豆制品"},
    {"name": "豆浆", "calories_per_100g": 31, "category": "豆制品"},
    {"name": "豆腐干", "calories_per_100g": 140, "category": "豆制品"},
    # Vegetables
    {"name": "西兰花", "calories_per_100g": 36, "category": "蔬菜"},
    {"name": "菠菜", "calories_per_100g": 28, "category": "蔬菜"},
    {"name": "生菜", "calories_per_100g": 16, "category": "蔬菜"},
    {"name": "黄瓜", "calories_per_100g": 16, "category": "蔬菜"},
    {"name": "番茄", "calories_per_100g": 20, "category": "蔬菜"},
    {"name": "胡萝卜", "calories_per_100g": 37, "category": "蔬菜"},
    {"name": "白菜", "calories_per_100g": 18, "category": "蔬菜"},
    {"name": "芹菜", "calories_per_100g": 14, "category": "蔬菜"},
    {"name": "茄子", "calories_per_100g": 23, "category": "蔬菜"},
    {"name": "青椒", "calories_per_100g": 23, "category": "蔬菜"},
    {"name": "洋葱", "calories_per_100g": 40, "category": "蔬菜"},
    {"name": "蘑菇", "calories_per_100g": 24, "category": "蔬菜"},
    {"name": "南瓜", "calories_per_100g": 23, "category": "蔬菜"},
    # Fruits
    {"name": "苹果", "calories_per_100g": 53, "category": "水果"},
    {"name": "香蕉", "calories_per_100g": 93, "category": "水果"},
    {"name": "橙子", "calories_per_100g": 48, "category": "水果"},
    {"name": "葡萄", "calories_per_100g": 70, "category": "水果"},
    {"name": "西瓜", "calories_per_100g": 31, "category": "水果"},
    {"name": "草莓", "calories_per_100g": 32, "category": "水果"},
    {"name": "蓝莓", "calories_per_100g": 57, "category": "水果"},
    {"name": "猕猴桃", "calories_per_100g": 61, "category": "水果"},
    {"name": "芒果", "calories_per_100g": 65, "category": "水果"},
    {"name": "火龙果", "calories_per_100g": 55, "category": "水果"},
    # Nuts & Snacks
    {"name": "核桃", "calories_per_100g": 627, "category": "坚果"},
    {"name": "杏仁", "calories_per_100g": 578, "category": "坚果"},
    {"name": "花生", "calories_per_100g": 574, "category": "坚果"},
    {"name": "黑巧克力", "calories_per_100g": 546, "category": "零食"},
    {"name": "薯片", "calories_per_100g": 548, "category": "零食"},
    {"name": "饼干", "calories_per_100g": 435, "category": "零食"},
    # Beverages
    {"name": "可乐", "calories_per_100g": 43, "category": "饮料"},
    {"name": "橙汁", "calories_per_100g": 45, "category": "饮料"},
    {"name": "啤酒", "calories_per_100g": 38, "category": "饮料"},
    {"name": "拿铁咖啡", "calories_per_100g": 56, "category": "饮料"},
    # Oils & Condiments
    {"name": "橄榄油", "calories_per_100g": 884, "category": "调料"},
    {"name": "花生油", "calories_per_100g": 899, "category": "调料"},
    {"name": "酱油", "calories_per_100g": 53, "category": "调料"},
    {"name": "醋", "calories_per_100g": 30, "category": "调料"},
    # Common dishes
    {"name": "蛋炒饭", "calories_per_100g": 188, "category": "菜品"},
    {"name": "宫保鸡丁", "calories_per_100g": 174, "category": "菜品"},
    {"name": "鱼香肉丝", "calories_per_100g": 154, "category": "菜品"},
    {"name": "麻婆豆腐", "calories_per_100g": 98, "category": "菜品"},
    {"name": "西红柿炒蛋", "calories_per_100g": 87, "category": "菜品"},
    {"name": "清蒸鱼", "calories_per_100g": 105, "category": "菜品"},
    {"name": "水煮肉片", "calories_per_100g": 243, "category": "菜品"},
    {"name": "酸辣土豆丝", "calories_per_100g": 119, "category": "菜品"},
    {"name": "回锅肉", "calories_per_100g": 224, "category": "菜品"},
    {"name": "火锅(清汤)", "calories_per_100g": 68, "category": "菜品"},
    {"name": "麻辣烫", "calories_per_100g": 72, "category": "菜品"},
    {"name": "寿司", "calories_per_100g": 125, "category": "菜品"},
    {"name": "披萨", "calories_per_100g": 267, "category": "菜品"},
    {"name": "汉堡", "calories_per_100g": 256, "category": "菜品"},
    {"name": "炸鸡", "calories_per_100g": 279, "category": "菜品"},
    {"name": "沙拉(无酱)", "calories_per_100g": 25, "category": "菜品"},
    {"name": "鸡胸沙拉", "calories_per_100g": 80, "category": "菜品"},
    {"name": "牛肉面", "calories_per_100g": 120, "category": "菜品"},
    {"name": "馄饨", "calories_per_100g": 181, "category": "菜品"},
    {"name": "饺子(猪肉)", "calories_per_100g": 240, "category": "菜品"},
    {"name": "包子(猪肉)", "calories_per_100g": 227, "category": "菜品"},
    {"name": "油条", "calories_per_100g": 388, "category": "菜品"},
    {"name": "煎饼果子", "calories_per_100g": 160, "category": "菜品"},
    {"name": "粽子", "calories_per_100g": 180, "category": "菜品"},
    {"name": "月饼", "calories_per_100g": 421, "category": "菜品"},
]


def search_foods(query: str, limit: int = 20) -> list[dict]:
    query_lower = query.lower()
    results = []
    for food in FOODS:
        if query_lower in food["name"].lower():
            results.append(food)
        if len(results) >= limit:
            break
    return results
