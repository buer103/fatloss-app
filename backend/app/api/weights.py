from datetime import date, timedelta
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.core.database import get_db
from app.models.user import User
from app.models.weight_record import WeightRecord
from app.middleware.auth_middleware import get_current_user

router = APIRouter()


class WeightCreate(BaseModel):
    weight: float


@router.post("/weights")
async def record_weight(
    req: WeightCreate,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    today = date.today()

    # Check existing
    result = await db.execute(
        select(WeightRecord).where(WeightRecord.user_id == user.id, WeightRecord.date == today)
    )
    existing = result.scalar_one_or_none()

    # Compute 7-day moving average
    recent_result = await db.execute(
        select(WeightRecord).where(WeightRecord.user_id == user.id)
        .order_by(WeightRecord.date.desc()).limit(7)
    )
    recent = list(reversed(recent_result.scalars().all()))
    recent_weights = [r.weight for r in recent]
    recent_weights.append(req.weight)
    avg_7d = round(sum(recent_weights[-7:]) / min(len(recent_weights), 7), 1)

    # Expected weight based on cumulative deficit
    expected = None
    if user.start_weight and user.personal_fat_coefficient:
        expected = round(user.start_weight - user.cumulative_deficit / user.personal_fat_coefficient, 1)

    if existing:
        existing.weight = req.weight
        existing.moving_avg_7d = avg_7d
        existing.expected_weight = expected
    else:
        record = WeightRecord(
            user_id=user.id, date=today,
            weight=req.weight, moving_avg_7d=avg_7d,
            expected_weight=expected
        )
        db.add(record)

    await db.commit()

    total_lost = round((user.start_weight or req.weight) - req.weight, 1)
    weekly_change = round((recent_weights[0] - req.weight) / max(len(recent_weights) / 7, 1), 2) if len(recent_weights) >= 2 else 0

    return {
        "weight": req.weight, "moving_avg_7d": avg_7d,
        "expected_weight": expected, "total_lost": total_lost,
        "weekly_change": weekly_change,
    }


@router.get("/weights/trend")
async def get_weight_trend(
    days: int = 30,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(WeightRecord).where(WeightRecord.user_id == user.id)
        .order_by(WeightRecord.date.desc()).limit(days)
    )
    records = list(reversed(result.scalars().all()))

    return {
        "records": [
            {"date": str(r.date), "weight": r.weight, "avg_7d": r.moving_avg_7d, "expected": r.expected_weight}
            for r in records
        ],
        "goal_weight": user.goal_weight,
        "start_weight": user.start_weight,
        "start_date": str(user.start_date) if user.start_date else None,
    }


@router.get("/weights/list")
async def get_weight_list(
    limit: int = 30,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(WeightRecord).where(WeightRecord.user_id == user.id)
        .order_by(WeightRecord.date.desc()).limit(limit)
    )
    records = result.scalars().all()
    return [
        {"date": str(r.date), "weight": r.weight, "avg_7d": r.moving_avg_7d}
        for r in reversed(records)
    ]
