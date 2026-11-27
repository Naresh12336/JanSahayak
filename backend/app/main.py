"""JanSahayak FastAPI application entrypoint."""

import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.health import router as health_router
from app.api.v1 import api_v1_router
from app.core.config import get_settings
from app.core.database import init_db
from app.core.exceptions import register_exception_handlers
from app.core.logging import configure_logging

settings = get_settings()
configure_logging(settings.log_level)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(_app: FastAPI):
    """Initialize database schema and log application startup/shutdown."""
    logger.info(
        "Starting %s backend (env=%s, version=%s)",
        settings.app_name,
        settings.app_env,
        settings.app_version,
    )
    try:
        init_db()
    except Exception as exc:  # pragma: no cover - defensive startup guard
        logger.warning(
            "Database schema initialization deferred (database unreachable at startup: %s)",
            exc.__class__.__name__,
        )
    yield
    logger.info("Shutting down %s backend", settings.app_name)


def create_app() -> FastAPI:
    """Create and configure the JanSahayak FastAPI application."""
    application = FastAPI(
        title=f"{settings.app_name} API",
        version=settings.app_version,
        description=(
            "Foundation API for JanSahayak, a multilingual, voice-first "
            "personal government services agent for Indian citizens."
        ),
        lifespan=lifespan,
    )

    application.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    register_exception_handlers(application)

    application.include_router(health_router)
    application.include_router(api_v1_router)

    return application


app = create_app()
