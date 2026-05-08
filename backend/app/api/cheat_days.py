from datetime import date
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.core.database import get_db
from app.models.user import User
from app.models.daily_record import DailyRecord
from app.middleware.auth_middleware import get_current_user

router = APIRouter()

MONTHLY_QUOTA = 4


class CheatDaySet(BaseModel):
    cheat_date: str  # YYYY-MM-DD


@router.get("/cheat-days/status")
async def get_cheat_status(
    user: User = Depends(get_current_user),
):
    current_month = date.today().strftime("%Y-%m")
    if user.cheat_days_month != current_month:
        used = 0
    else:
        used = user.cheat_days_used
    return {"used": used, "remaining": MONTHLY_QUOTA - used, "quota": MONTHLY_QUOTA}


@router.post("/cheat-days/set")
async def set_cheat_day(
    req: CheatDaySet,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    current_month = date.today().strftime("%Y-%m")
    if user.cheat_days_month != current_month:
        user.cheat_days_used = 0
        user.cheat_days_month = current_month

    if user.cheat_days_used >= MONTHLY_QUOTA:
        return {"error": "本月弹性日已用完"}

    cheat_date = date.fromisoformat(req.cheat_date)

    # Find or create the record
    result = await db.execute(
        select(DailyRecord).where(DailyRecord.user_id == user.id, DailyRecord.date == cheat_date)
    )
    record = result.scalar_one_or_none()
    if not record:
        record = DailyRecord(
            user_id=user.id, date=cheat_date,
            budget=user.tdee or 2000, actual_budget=user.tdee or 2000,
            is_cheat_day=True, status="active"
        )
        db.add(record)
    else:
        record.is_cheat_day = True
        record.budget = user.tdee or 2000
        record.actual_budget = user.tdee or 2000

    user.cheat_days_used += 1
    await db.commit()

    return {"message": "ok", "cheat_date": str(cheat_date), "remaining": MONTHLY_QUOTA - user.cheat_days_used}
