MET_TABLE = {
    "快走": 4.3, "慢跑": 7.0, "跑步": 9.8,
    "游泳": 8.0, "骑行": 7.5, "跳绳": 12.0,
    "HIIT": 10.0, "力量训练": 5.0, "瑜伽": 3.0,
    "椭圆机": 5.0, "划船机": 7.0, "爬楼梯": 8.0,
}

EXERCISE_TYPES = [
    {"type": k, "met": v, "icon": icon}
    for k, v, icon in [
        ("跑步", 9.8, "🏃"), ("快走", 4.3, "🚶"), ("游泳", 8.0, "🏊"),
        ("骑行", 7.5, "🚴"), ("跳绳", 12.0, "🪢"), ("HIIT", 10.0, "🔥"),
        ("力量训练", 5.0, "🏋️"), ("瑜伽", 3.0, "🧘"), ("椭圆机", 5.0, "🔄"),
        ("划船机", 7.0, "🚣"), ("爬楼梯", 8.0, "🪜"),
    ]
]


def calc_exercise_calories(exercise_type: str, duration_min: int, weight_kg: float) -> dict:
    met = MET_TABLE.get(exercise_type, 5.0)
    calories = met * weight_kg * (duration_min / 60.0)
    return {"calories_burned": round(calories, 1), "met_value": met}
