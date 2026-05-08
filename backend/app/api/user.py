import datetime
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.models.user import User
from app.middleware.auth_middleware import get_current_user
from app.services.user_service import compute_bmr, compute_tdee, get_min_calories

router = APIRouter()


class ProfileUpdate(BaseModel):
    height: float | None = None
    weight: float | None = None
    birth_date: str | None = None  # YYYY-MM-DD
    gender: str | None = None
    activity_level: int | None = None
    nickname: str | None = None


class GoalRequest(BaseModel):
    goal_weight: float
    target_days: int


@router.get("/profile")
async def get_profile(user: User = Depends(get_current_user)):
    return {
        "id": user.id,
        "email": user.email,
        "nickname": user.nickname,
        "height": user.height,
        "birth_date": str(user.birth_date) if user.birth_date else None,
        "gender": user.gender,
        "goal_weight": user.goal_weight,
        "start_weight": user.start_weight,
        "start_date": str(user.start_date) if user.start_date else None,
        "target_days": user.target_days,
        "activity_level": user.activity_level,
        "dietary_prefs": user.dietary_prefs or {},
        "tdee": user.tdee,
        "bmr": user.bmr,
        "min_calories": user.min_calories,
        "theme": user.theme,
        "has_goal": user.goal_weight is not None,
    }


@router.put("/profile")
async def update_profile(
    req: ProfileUpdate,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    if req.nickname is not None:
        user.nickname = req.nickname
    if req.height is not None:
        user.height = req.height
    if req.weight is not None:
        user.start_weight = req.weight  # current weight = start_weight initially
    if req.birth_date is not None:
        user.birth_date = datetime.date.fromisoformat(req.birth_date)
    if req.gender is not None:
        user.gender = req.gender
    if req.activity_level is not None:
        user.activity_level = req.activity_level

    # Recompute if we have enough data
    if user.height and user.birth_date and user.gender:
        age = datetime.date.today().year - user.birth_date.year
        user.bmr = round(compute_bmr(user.height, user.start_weight or 70, age, user.gender), 1)
        user.tdee = round(compute_tdee(user.bmr, user.activity_level), 1)
        user.min_calories = get_min_calories(user.gender)

    await db.commit()
    return {"message": "ok"}


@router.put("/goal")
async def set_goal(
    req: GoalRequest,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    if not user.tdee or not user.min_calories:
        raise HTTPException(status_code=400, detail="请先完善身体数据")

    # Feasibility check
    from app.services.budget_engine import check_feasibility

    # Use current weight: if start_weight not set, need profile first
    current_weight = user.start_weight
    if current_weight is None:
        raise HTTPException(status_code=400, detail="请先在个人资料中设置当前体重")

    result = check_feasibility(
        current_weight, req.goal_weight, req.target_days,
        user.tdee, user.min_calories
    )

    if not result["feasible"]:
        return {
            "feasible": False,
            "reason": result["reason"],
            "min_days": result["min_days"],
            "suggestions": result.get("suggestions", []),
        }

    # Accept the goal
    user.goal_weight = req.goal_weight
    user.start_weight = current_weight
    user.start_date = datetime.date.today()
    user.target_days = req.target_days
    user.cumulative_deficit = 0.0

    await db.commit()

    return {
        "feasible": True,
        "daily_budget": result["daily_budget"],
        "estimated_date": result["estimated_date"],
        "daily_deficit": result["daily_deficit"],
        "risk_level": result["risk_level"],
    }


@router.put("/preferences")
async def update_preferences(
    prefs: dict,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    user.dietary_prefs = prefs
    await db.commit()
    return {"message": "ok"}


@router.put("/theme")
async def update_theme(
    theme: dict,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    user.theme = theme.get("theme", "a")
    await db.commit()
    return {"theme": user.theme}
