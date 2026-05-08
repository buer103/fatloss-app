def compute_bmr(height_cm: float, weight_kg: float, age: int, gender: str) -> float:
    if gender == '男':
        return 10 * weight_kg + 6.25 * height_cm - 5 * age + 5
    else:
        return 10 * weight_kg + 6.25 * height_cm - 5 * age - 161


ACTIVITY_COEFFICIENTS = {1: 1.2, 2: 1.375, 3: 1.55, 4: 1.725, 5: 1.9}


def compute_tdee(bmr: float, activity_level: int) -> float:
    return bmr * ACTIVITY_COEFFICIENTS.get(activity_level, 1.2)


def get_min_calories(gender: str) -> float:
    return 1500.0 if gender == '男' else 1200.0
