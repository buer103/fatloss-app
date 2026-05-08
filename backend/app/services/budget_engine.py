import math
from datetime import date, timedelta


def check_feasibility(start_weight: float, goal_weight: float, target_days: int, tdee: float, min_calories: float) -> dict:
    weight_loss = start_weight - goal_weight
    if weight_loss <= 0:
        return {"feasible": False, "reason": "目标体重应低于当前体重"}

    total_deficit = weight_loss * 7700
    required_daily_intake = tdee - (total_deficit / target_days)

    if required_daily_intake < min_calories:
        min_days = math.ceil(total_deficit / (tdee - min_calories))
        return {
            "feasible": False,
            "reason": f"目标天数过短，每日摄入将低于安全下限{min_calories:.0f}kcal",
            "min_days": min_days,
            "suggestions": [
                {"type": "extend_time", "days": min_days, "budget": round(tdee - total_deficit / min_days)},
                {"type": "lower_goal", "weight": start_weight - (tdee - min_calories) * target_days / 7700,
                 "days": target_days, "budget": round(min_calories)},
            ],
        }

    daily_deficit = total_deficit / target_days
    risk = "low" if daily_deficit < 500 else ("moderate" if daily_deficit < 800 else "high")

    return {
        "feasible": True,
        "daily_budget": round(tdee - daily_deficit),
        "daily_deficit": round(daily_deficit),
        "risk_level": risk,
        "estimated_date": (date.today() + timedelta(days=target_days)).isoformat(),
        "min_days": target_days,
        "suggestions": [],
    }


def compute_daily_budget(tdee: float, bmr: float, min_calories: float,
                         total_deficit: float, cumulative_deficit: float,
                         days_remaining: int, recent_budgets: list[float] = None) -> dict:
    remaining_deficit = total_deficit - cumulative_deficit

    if days_remaining <= 0:
        raw_budget = bmr
    else:
        raw_budget = remaining_deficit / max(days_remaining, 1) + bmr

    budget = max(min_calories, min(raw_budget, tdee))

    # Budget floor detection
    budget_floor = False
    if recent_budgets and len(recent_budgets) >= 7:
        budget_floor = all(b == min_calories for b in recent_budgets[-7:])

    return {
        "budget": round(budget),
        "budget_floor": budget_floor,
        "days_remaining": max(days_remaining, 0),
    }
