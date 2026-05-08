import datetime
from sqlalchemy import String, Float, Integer, Date, DateTime, Boolean, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy.sql import func
from app.core.database import Base


class DailyRecord(Base):
    __tablename__ = "daily_records"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    date: Mapped[datetime.date] = mapped_column(Date, nullable=False)

    budget: Mapped[float] = mapped_column(Float, nullable=False)
    actual_budget: Mapped[float] = mapped_column(Float, nullable=False)
    total_intake: Mapped[float] = mapped_column(Float, default=0.0)
    total_exercise_calories: Mapped[float] = mapped_column(Float, default=0.0)
    is_cheat_day: Mapped[bool] = mapped_column(Boolean, default=False)
    status: Mapped[str] = mapped_column(String(16), default="pending")  # pending/active/completed
    budget_floor_hit: Mapped[bool] = mapped_column(Boolean, default=False)

    created_at: Mapped[datetime.datetime] = mapped_column(
        DateTime, server_default=func.now()
    )
