"""SQLAlchemy engine, base model, and database session management."""

import logging
from collections.abc import Generator

from sqlalchemy import create_engine, text
from sqlalchemy.engine import Engine
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

from app.core.config import get_settings

logger = logging.getLogger(__name__)


class Base(DeclarativeBase):
    """Base declarative class for all SQLAlchemy ORM models."""


def _create_engine() -> Engine:
    settings = get_settings()
    url = settings.sqlalchemy_database_url
    connect_args: dict[str, object] = {}
    if isinstance(url, str) and url.startswith("sqlite"):
        connect_args["check_same_thread"] = False
    else:
        connect_args["connect_timeout"] = 5

    return create_engine(
        url,
        echo=settings.db_echo,
        pool_pre_ping=True,
        connect_args=connect_args,
    )


engine: Engine = _create_engine()
SessionLocal = sessionmaker(
    bind=engine,
    autocommit=False,
    autoflush=False,
    expire_on_commit=False,
)


def get_db() -> Generator[Session, None, None]:
    """Provide a transactional SQLAlchemy session per request."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def init_db(target_engine: Engine | None = None) -> None:
    """Register models and create database tables if they do not exist."""
    # Import ORM models here so SQLAlchemy metadata is populated before create_all.
    from app.models import user, workflow_session  # noqa: F401

    active_engine = target_engine or engine
    Base.metadata.create_all(bind=active_engine)
    logger.info("Database schema verified.")


def check_db_connection(db: Session | None = None) -> bool:
    """Verify live database connectivity using a lightweight SELECT 1 query."""
    try:
        if db is not None:
            db.execute(text("SELECT 1"))
            return True
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
            return True
    except SQLAlchemyError as exc:
        logger.warning("Database connectivity check failed: %s", exc.__class__.__name__)
        return False
