import datetime
from sqlalchemy import String, Float, Integer, Date, DateTime, Boolean, JSON
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy.sql import func
from app.core.database import Base


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    email: Mapped[str] = mapped_column(String(256), unique=True, nullable=False, index=True)
    password_hash: Mapped[str] = mapped_column(String(256), nullable=False)
    nickname: Mapped[str] = mapped_column(String(64), nullable=False)

    # Body data
    height: Mapped[float | None] = mapped_column(Float)
    birth_date: Mapped[datetime.date | None] = mapped_column(Date)
    gender: Mapped[str | None] = mapped_column(String(4))  # '男' / '女'

    # Goal
    goal_weight: Mapped[float | None] = mapped_column(Float)
    start_weight: Mapped[float | None] = mapped_column(Float)
    start_date: Mapped[datetime.date | None] = mapped_column(Date)
    target_days: Mapped[int | None] = mapped_column(Integer)
    activity_level: Mapped[int] = mapped_column(Integer, default=1)  # 1-5

    # Preferences
    dietary_prefs: Mapped[dict | None] = mapped_column(JSON, default=dict)

    # Computed values
    tdee: Mapped[float | None] = mapped_column(Float)
    bmr: Mapped[float | None] = mapped_column(Float)
    min_calories: Mapped[float | None] = mapped_column(Float)
    cumulative_deficit: Mapped[float] = mapped_column(Float, default=0.0)
    personal_fat_coefficient: Mapped[float] = mapped_column(Float, default=7700.0)

    # Cheat days
    cheat_days_used: Mapped[int] = mapped_column(Integer, default=0)
    cheat_days_month: Mapped[str | None] = mapped_column(String(7))

    # Theme
    theme: Mapped[str] = mapped_column(String(16), default="a")  # a / b / c

    created_at: Mapped[datetime.datetime] = mapped_column(
        DateTime, server_default=func.now()
    )
    updated_at: Mapped[datetime.datetime] = mapped_column(
        DateTime, server_default=func.now(), onupdate=func.now()
    )
