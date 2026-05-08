from datetime import date
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.core.database import get_db
from app.models.user import User
from app.models.daily_record import DailyRecord
from app.models.meal_entry import MealEntry
from app.middleware.auth_middleware import get_current_user
from app.services.food_database import search_foods
from app.services.vision_service import identify_food
import json

router = APIRouter()


class MealCreate(BaseModel):
    meal_type: str
    food_name: str
    calories: float
    grams: float | None = None
    source: str = "manual"


class PhotoConfirm(BaseModel):
    items: list[dict]
    meal_type: str
    photo_url: str | None = None


@router.get("/foods/search")
async def search_food(q: str = "", limit: int = 20):
    results = search_foods(q, limit)
    return results


@router.get("/meals/today")
async def get_today_meals(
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
        select(MealEntry).where(MealEntry.daily_record_id == record.id)
        .order_by(MealEntry.created_at)
    )
    meals = result.scalars().all()
    return [
        {"id": m.id, "meal_type": m.meal_type, "food_name": m.food_name,
         "calories": m.calories, "grams": m.grams, "source": m.source,
         "photo_url": m.photo_url, "confidence": m.confidence}
        for m in meals
    ]


@router.post("/meals")
async def create_meal(
    req: MealCreate,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    today = date.today()
    # Ensure daily record exists
    result = await db.execute(
        select(DailyRecord).where(DailyRecord.user_id == user.id, DailyRecord.date == today)
    )
    record = result.scalar_one_or_none()
    if not record:
        record = DailyRecord(user_id=user.id, date=today, budget=0, actual_budget=0)
        db.add(record)
        await db.flush()

    meal = MealEntry(
        daily_record_id=record.id, user_id=user.id,
        meal_type=req.meal_type, food_name=req.food_name,
        calories=req.calories, grams=req.grams, source=req.source,
    )
    db.add(meal)

    # Update record totals
    record.total_intake += req.calories
    await db.commit()
    await db.refresh(meal)

    return {"id": meal.id, "food_name": meal.food_name, "calories": meal.calories}


@router.post("/meals/photo")
async def photo_recognize(
    file: UploadFile = File(...),
    user: User = Depends(get_current_user),
):
    image_bytes = await file.read()
    items = await identify_food(image_bytes)
    total = sum(item.get("calories", 0) for item in items)
    return {"items": items, "total_calories": total, "photo_url": None}


@router.post("/meals/confirm")
async def confirm_photo_meal(
    req: PhotoConfirm,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    today = date.today()
    result = await db.execute(
        select(DailyRecord).where(DailyRecord.user_id == user.id, DailyRecord.date == today)
    )
    record = result.scalar_one_or_none()
    if not record:
        record = DailyRecord(user_id=user.id, date=today, budget=0, actual_budget=0)
        db.add(record)
        await db.flush()

    total_cal = 0
    for item in req.items:
        meal = MealEntry(
            daily_record_id=record.id, user_id=user.id,
            meal_type=req.meal_type, food_name=item.get("name", "未知"),
            calories=item.get("calories", 0), grams=item.get("grams"),
            source="photo", photo_url=req.photo_url,
            confidence=item.get("confidence"),
        )
        db.add(meal)
        total_cal += item.get("calories", 0)

    record.total_intake += total_cal
    await db.commit()
    return {"message": "ok", "total_calories": total_cal}


@router.delete("/meals/{meal_id}")
async def delete_meal(
    meal_id: int,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(MealEntry).where(MealEntry.id == meal_id, MealEntry.user_id == user.id)
    )
    meal = result.scalar_one_or_none()
    if not meal:
        raise HTTPException(status_code=404, detail="记录不存在")

    # Update record
    record_result = await db.execute(
        select(DailyRecord).where(DailyRecord.id == meal.daily_record_id)
    )
    record = record_result.scalar_one()
    record.total_intake -= meal.calories

    await db.delete(meal)
    await db.commit()
    return {"message": "ok"}
