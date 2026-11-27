"""Environment-based application configuration."""

from functools import lru_cache
from typing import Annotated

from pydantic import Field, field_validator
from pydantic_settings import BaseSettings, NoDecode, SettingsConfigDict
from sqlalchemy.engine import URL


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
        case_sensitive=False,
    )

    app_name: str = "JanSahayak"
    app_env: str = "development"
    app_version: str = "0.1.0"
    log_level: str = "INFO"

    # Database configuration (never hardcoded with real secrets)
    database_url: str | None = None
    postgres_user: str = "jansahayak"
    postgres_password: str = ""
    postgres_db: str = "jansahayak_db"
    postgres_host: str = "localhost"
    postgres_port: int = 5432
    db_echo: bool = False

    # CORS configuration for the frontend
    cors_origins: Annotated[list[str], NoDecode] = Field(
        default_factory=lambda: ["http://localhost:3000", "http://localhost:5173"]
    )

    # Optional voice/AI provider configuration (foundation starts without these)
    gemini_api_key: str | None = None
    asr_provider: str = "unconfigured"
    asr_api_key: str | None = None
    tts_provider: str = "unconfigured"
    tts_api_key: str | None = None

    @field_validator("cors_origins", mode="before")
    @classmethod
    def parse_cors_origins(cls, value: object) -> list[str]:
        if isinstance(value, str):
            stripped = value.strip()
            if not stripped:
                return []
            if stripped.startswith("[") and stripped.endswith("]"):
                import json

                parsed = json.loads(stripped)
                return [str(item).strip() for item in parsed if str(item).strip()]
            return [origin.strip() for origin in stripped.split(",") if origin.strip()]
        if isinstance(value, list):
            return [str(origin).strip() for origin in value if str(origin).strip()]
        return ["http://localhost:3000", "http://localhost:5173"]

    @property
    def sqlalchemy_database_url(self) -> str | URL:
        """Return explicit DATABASE_URL or construct a safe PostgreSQL URL."""
        if self.database_url:
            return self.database_url
        return URL.create(
            drivername="postgresql+psycopg",
            username=self.postgres_user,
            password=self.postgres_password or None,
            host=self.postgres_host,
            port=self.postgres_port,
            database=self.postgres_db,
        )


@lru_cache
def get_settings() -> Settings:
    """Return cached application settings."""
    return Settings()
