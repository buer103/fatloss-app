from datetime import date
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from app.core.database import get_db
from app.models.user import User
from app.models.daily_record import DailyRecord
from app.models.meal_entry import MealEntry
from app.models.exercise_entry import ExerciseEntry
from app.middleware.auth_middleware import get_current_user
from app.services.budget_engine import compute_daily_budget
from app.services.emotion_service import evaluate

router = APIRouter()


@router.get("/today")
async def get_today_budget(
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    today = date.today()

    # Find or create today's DailyRecord
    result = await db.execute(
        select(DailyRecord).where(DailyRecord.user_id == user.id, DailyRecord.date == today)
    )
    record = result.scalar_one_or_none()

    if record is None or (record.budget == 0 and user.goal_weight is not None):
        # Create today's record
        total_deficit = (user.start_weight - user.goal_weight) * user.personal_fat_coefficient
        days_passed = (today - user.start_date).days if user.start_date else 0
        days_remaining = max(user.target_days - days_passed, 1) if user.target_days else 30

        # Get recent budgets for floor detection
        recent_result = await db.execute(
            select(DailyRecord.budget).where(DailyRecord.user_id == user.id)
            .order_by(DailyRecord.date.desc()).limit(7)
        )
        recent_budgets = [r[0] for r in recent_result.all()]

        budget_data = compute_daily_budget(
            user.tdee, user.bmr, user.min_calories,
            total_deficit, user.cumulative_deficit,
            days_remaining, recent_budgets
        )

        record = DailyRecord(
            user_id=user.id, date=today,
            budget=budget_data["budget"],
            actual_budget=budget_data["budget"],
            budget_floor_hit=budget_data["budget_floor"],
            status="active",
        )
        db.add(record)
        await db.commit()
        await db.refresh(record)

    if record is None:
        return {
            "date": str(today),
            "budget": 0, "actual_budget": 0,
            "total_intake": 0, "total_exercise": 0,
            "remaining": 0, "progress_pct": 0,
            "status": "pending", "is_cheat_day": False,
            "meals": [], "exercises": [],
            "emotion": None, "alerts": [],
        }

    # Get meals
    meals_result = await db.execute(
        select(MealEntry).where(MealEntry.daily_record_id == record.id)
        .order_by(MealEntry.created_at)
    )
    meals = meals_result.scalars().all()
    meals_data = [
        {"id": m.id, "meal_type": m.meal_type, "food_name": m.food_name,
         "calories": m.calories, "grams": m.grams, "source": m.source,
         "photo_url": m.photo_url, "confidence": m.confidence}
        for m in meals
    ]

    # Get exercises
    ex_result = await db.execute(
        select(ExerciseEntry).where(ExerciseEntry.daily_record_id == record.id)
    )
    exercises = ex_result.scalars().all()
    exercises_data = [
        {"id": e.id, "exercise_type": e.exercise_type,
         "duration_minutes": e.duration_minutes,
         "calories_burned": e.calories_burned, "met_value": e.met_value}
        for e in exercises
    ]

    # Progress
    remaining = record.actual_budget - record.total_intake
    progress_pct = (record.total_intake / record.actual_budget * 100) if record.actual_budget > 0 else 0

    status = "excellent" if progress_pct < 80 else ("good" if progress_pct < 95 else ("warning" if progress_pct <= 105 else "over"))

    # Emotion
    recent_result = await db.execute(
        select(DailyRecord).where(DailyRecord.user_id == user.id)
        .order_by(DailyRecord.date.desc()).limit(30)
    )
    recent_records = list(reversed(recent_result.scalars().all()))
    emotion = evaluate(user, record, recent_records, [])

    alerts = []
    if record.budget_floor_hit:
        alerts.append("budget_floor")

    return {
        "date": str(today),
        "budget": record.budget,
        "actual_budget": record.actual_budget,
        "total_intake": record.total_intake,
        "total_exercise": record.total_exercise_calories,
        "remaining": round(remaining, 1),
        "progress_pct": round(progress_pct, 1),
        "status": status,
        "is_cheat_day": record.is_cheat_day,
        "budget_floor": record.budget_floor_hit,
        "meals": meals_data,
        "exercises": exercises_data,
        "emotion": emotion,
        "alerts": alerts,
    }


@router.get("/history")
async def get_budget_history(
    days: int = 30,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(DailyRecord).where(DailyRecord.user_id == user.id)
        .order_by(DailyRecord.date.desc()).limit(days)
    )
    records = result.scalars().all()
    return [
        {
            "date": str(r.date), "budget": r.budget,
            "actual_budget": r.actual_budget, "total_intake": r.total_intake,
            "total_exercise": r.total_exercise_calories, "is_cheat_day": r.is_cheat_day,
        }
        for r in reversed(records)
    ]
