import datetime
from sqlalchemy import String, Float, Integer, DateTime, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy.sql import func
from app.core.database import Base


class MealEntry(Base):
    __tablename__ = "meal_entries"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    daily_record_id: Mapped[int] = mapped_column(Integer, ForeignKey("daily_records.id"), nullable=False, index=True)
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id"), nullable=False, index=True)

    meal_type: Mapped[str] = mapped_column(String(16), nullable=False)  # breakfast/lunch/dinner/snack
    food_name: Mapped[str] = mapped_column(String(128), nullable=False)
    calories: Mapped[float] = mapped_column(Float, nullable=False)
    grams: Mapped[float | None] = mapped_column(Float)
    source: Mapped[str] = mapped_column(String(16), default="manual")  # manual/photo/recommended
    photo_url: Mapped[str | None] = mapped_column(String(512))
    confidence: Mapped[float | None] = mapped_column(Float)  # AI recognition confidence

    created_at: Mapped[datetime.datetime] = mapped_column(
        DateTime, server_default=func.now()
    )
