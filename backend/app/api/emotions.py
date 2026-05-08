from datetime import date
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.core.database import get_db
from app.models.user import User
from app.models.emotion_event import EmotionEvent
from app.middleware.auth_middleware import get_current_user

router = APIRouter()


@router.get("/emotions/today")
async def get_today_emotion(
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    today = date.today()
    result = await db.execute(
        select(EmotionEvent).where(EmotionEvent.user_id == user.id, EmotionEvent.date == today)
        .order_by(EmotionEvent.created_at.desc()).limit(1)
    )
    event = result.scalar_one_or_none()
    if not event:
        return None
    return {"event_type": event.event_type, "message": event.message}


@router.get("/emotions/history")
async def get_emotion_history(
    limit: int = 10,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(EmotionEvent).where(EmotionEvent.user_id == user.id)
        .order_by(EmotionEvent.date.desc()).limit(limit)
    )
    events = result.scalars().all()
    return [
        {"date": str(e.date), "event_type": e.event_type, "message": e.message}
        for e in events
    ]
