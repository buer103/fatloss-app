from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import init_db
from app.config import get_settings

settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_db()
    yield


app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health():
    return {"status": "ok", "version": settings.app_version}


# Import and register routers
from app.api import auth, user, budget, meals, exercises, weights, emotions, insights, recipes, cheat_days

app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])
app.include_router(user.router, prefix="/api/v1/user", tags=["user"])
app.include_router(budget.router, prefix="/api/v1/budget", tags=["budget"])
app.include_router(meals.router, prefix="/api/v1", tags=["meals"])
app.include_router(exercises.router, prefix="/api/v1", tags=["exercises"])
app.include_router(weights.router, prefix="/api/v1", tags=["weights"])
app.include_router(emotions.router, prefix="/api/v1", tags=["emotions"])
app.include_router(insights.router, prefix="/api/v1", tags=["insights"])
app.include_router(recipes.router, prefix="/api/v1", tags=["recipes"])
app.include_router(cheat_days.router, prefix="/api/v1", tags=["cheat_days"])
