from datetime import date
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.core.database import get_db
from app.models.user import User
from app.models.daily_record import DailyRecord
from app.middleware.auth_middleware import get_current_user
from app.services.recipe_service import generate_recipes, swap_meal

router = APIRouter()


@router.get("/recipes/today")
async def get_today_recipes(
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    today = date.today()
    result = await db.execute(
        select(DailyRecord).where(DailyRecord.user_id == user.id, DailyRecord.date == today)
    )
    record = result.scalar_one_or_none()
    budget = record.budget if record else 1800

    recipes = await generate_recipes(budget, user.dietary_prefs)
    return {"recipes": recipes, "budget": budget, "buffer": round(budget * 0.08)}


class SwapRequest(BaseModel):
    meal_type: str
    exclude_ids: list[str] = []


@router.post("/recipes/swap")
async def swap_recipe(
    req: SwapRequest,
    user: User = Depends(get_current_user),
):
    result = await swap_meal(req.meal_type, 550, req.exclude_ids)
    return {"meal_type": req.meal_type, **result}


@router.post("/recipes/refresh")
async def refresh_all(
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    today = date.today()
    result = await db.execute(
        select(DailyRecord).where(DailyRecord.user_id == user.id, DailyRecord.date == today)
    )
    record = result.scalar_one_or_none()
    budget = record.budget if record else 1800

    recipes = await generate_recipes(budget, user.dietary_prefs)
    return {"recipes": recipes, "budget": budget}
