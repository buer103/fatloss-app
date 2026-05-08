from datetime import date, timedelta
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from app.core.database import get_db
from app.models.user import User
from app.models.daily_record import DailyRecord
from app.models.weight_record import WeightRecord
from app.middleware.auth_middleware import get_current_user

router = APIRouter()


@router.get("/insights/heatmap")
async def get_heatmap(
    weeks: int = 4,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    start_date = date.today() - timedelta(weeks=weeks * 7)
    result = await db.execute(
        select(DailyRecord).where(
            DailyRecord.user_id == user.id,
            DailyRecord.date >= start_date
        ).order_by(DailyRecord.date)
    )
    records = result.scalars().all()

    data = []
    for r in records:
        level = 1
        if r.budget > 0:
            ratio = r.total_intake / r.budget
            if ratio < 0.7: level = 1
            elif ratio < 0.9: level = 2
            elif ratio < 1.0: level = 3
            elif ratio < 1.1: level = 4
            else: level = 5
        data.append({"date": str(r.date), "intake": r.total_intake, "budget": r.budget, "level": level})

    return {"weeks": weeks, "data": data}


@router.get("/insights/patterns")
async def get_patterns(
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    # Simple mock patterns for MVP
    return {
        "patterns": [
            {"type": "weekly_peak", "day": "周一", "detail": "周一平均摄入最高"},
            {"type": "stability", "detail": "摄入波动在缩小，越来越稳"},
        ]
    }


@router.get("/insights/milestones")
async def get_milestones(
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    milestones = []
    if user.start_date:
        milestones.append({
            "date": str(user.start_date), "type": "goal_set",
            "text": f"设定目标 {user.start_weight}kg -> {user.goal_weight}kg"
        })

    # Weight milestones
    result = await db.execute(
        select(WeightRecord).where(WeightRecord.user_id == user.id)
        .order_by(WeightRecord.date)
    )
    records = result.scalars().all()

    last_milestone = 0
    for r in records:
        if user.start_weight:
            lost = user.start_weight - r.weight
            milestone = int(lost / 2.5)
            if milestone > last_milestone:
                milestones.append({
                    "date": str(r.date), "type": "weight_milestone",
                    "text": f"已减 {lost:.1f} 斤 💪"
                })
                last_milestone = milestone

    return {"milestones": milestones}
