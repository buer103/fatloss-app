from datetime import date
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.core.database import get_db
from app.models.user import User
from app.models.daily_record import DailyRecord
from app.models.exercise_entry import ExerciseEntry
from app.middleware.auth_middleware import get_current_user
from app.services.exercise_service import EXERCISE_TYPES, calc_exercise_calories

router = APIRouter()


class ExerciseCreate(BaseModel):
    exercise_type: str
    duration_minutes: int


@router.get("/exercises/types")
async def get_exercise_types():
    return EXERCISE_TYPES


@router.get("/exercises/today")
async def get_today_exercises(
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    today = date.today()
    record_result = await db.execute(
        select(DailyRecord).where(DailyRecord.user_id == user.id, DailyRecord.date == today)
    )
    record = record_result.scalar_one_or_none()
    if not record:
        return []

    result = await db.execute(
        select(ExerciseEntry).where(ExerciseEntry.daily_record_id == record.id)
    )
    exercises = result.scalars().all()
    return [
        {"id": e.id, "exercise_type": e.exercise_type,
         "duration_minutes": e.duration_minutes,
         "calories_burned": e.calories_burned, "met_value": e.met_value}
        for e in exercises
    ]


@router.post("/exercises")
async def create_exercise(
    req: ExerciseCreate,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    if not user.start_weight:
        raise HTTPException(status_code=400, detail="请先设置体重")

    result = calc_exercise_calories(req.exercise_type, req.duration_minutes, user.start_weight)

    today = date.today()
    record_result = await db.execute(
        select(DailyRecord).where(DailyRecord.user_id == user.id, DailyRecord.date == today)
    )
    record = record_result.scalar_one_or_none()
    if not record:
        record = DailyRecord(user_id=user.id, date=today, budget=0, actual_budget=0)
        db.add(record)
        await db.flush()

    exercise = ExerciseEntry(
        daily_record_id=record.id, user_id=user.id,
        exercise_type=req.exercise_type, duration_minutes=req.duration_minutes,
        calories_burned=result["calories_burned"], met_value=result["met_value"],
    )
    db.add(exercise)

    record.total_exercise_calories += result["calories_burned"]
    record.actual_budget += result["calories_burned"]
    await db.commit()
    await db.refresh(exercise)

    return {
        "id": exercise.id, "exercise_type": exercise.exercise_type,
        "duration_minutes": exercise.duration_minutes,
        "calories_burned": exercise.calories_burned,
        "met_value": exercise.met_value,
        "new_actual_budget": record.actual_budget,
    }


@router.delete("/exercises/{exercise_id}")
async def delete_exercise(
    exercise_id: int,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(ExerciseEntry).where(ExerciseEntry.id == exercise_id, ExerciseEntry.user_id == user.id)
    )
    ex = result.scalar_one_or_none()
    if not ex:
        raise HTTPException(status_code=404, detail="记录不存在")

    record_result = await db.execute(select(DailyRecord).where(DailyRecord.id == ex.daily_record_id))
    record = record_result.scalar_one()
    record.total_exercise_calories -= ex.calories_burned
    record.actual_budget -= ex.calories_burned

    await db.delete(ex)
    await db.commit()
    return {"message": "ok"}
