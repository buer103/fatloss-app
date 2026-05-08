from datetime import date, timedelta
from .emotion_messages import get_message

def evaluate(user, daily_record, recent_records: list, weight_records: list) -> dict | None:
    if not daily_record:
        return None

    intake = daily_record.total_intake
    budget = daily_record.actual_budget

    # Cheat day
    if daily_record.is_cheat_day:
        return {"event_type": "cheat_day", "message": get_message("cheat_day")}

    # Over thresholds
    if intake <= budget:
        # Check streaks
        streak = 1
        for r in reversed(recent_records[:-1]):
            if r.total_intake <= r.actual_budget:
                streak += 1
            else:
                break
        if streak >= 30:
            return {"event_type": "streak_30", "message": get_message("streak_30")}
        elif streak >= 7:
            return {"event_type": "streak_7", "message": get_message("streak_7")}
        elif streak >= 3:
            return {"event_type": "streak_3", "message": get_message("streak_3")}
        return {"event_type": "daily_achieved", "message": get_message("daily_achieved")}

    over_pct = (intake - budget) / budget * 100
    if over_pct < 20:
        return {"event_type": "daily_slightly_over", "message": get_message("daily_slightly_over")}

    # Check 3-day overeat
    recent_3 = recent_records[-3:]
    if len(recent_3) >= 3 and all(r.total_intake > r.actual_budget for r in recent_3):
        return {"event_type": "overeat_3days", "message": get_message("overeat_3days")}

    return {"event_type": "daily_over", "message": get_message("daily_over")}


def check_weight_milestone(old_total_lost: float, new_total_lost: float):
    old_milestone = int(old_total_lost / 2.5)
    new_milestone = int(new_total_lost / 2.5)
    if new_milestone > old_milestone:
        kg = int(new_total_lost)
        return {"event_type": "weight_milestone", "message": get_message("weight_milestone", kg=kg)}
    return None
