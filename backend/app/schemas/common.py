"""Common API response schemas."""

from datetime import datetime
from typing import Any

from pydantic import BaseModel, Field


class HealthResponse(BaseModel):
    """Health check payload returned by GET /health."""

    status: str = Field(..., examples=["ok"])
    service: str = Field(..., examples=["JanSahayak"])
    version: str = Field(..., examples=["0.1.0"])
    environment: str = Field(..., examples=["development"])
    database: str = Field(..., examples=["connected"])
    timestamp: datetime


class VoiceStatus(BaseModel):
    """Current readiness state of optional voice & AI providers."""

    configured: bool
    asr_provider: str
    tts_provider: str
    llm_configured: bool
    message: str


class ApiInfoResponse(BaseModel):
    """Metadata payload returned by GET /api/v1/."""

    name: str
    version: str
    status: str
    supported_languages: list[str]
    voice_status: VoiceStatus
    endpoints: dict[str, str]


class ErrorDetail(BaseModel):
    """Structured error body."""

    code: str
    message: str
    path: str
    details: Any = None


class ErrorResponse(BaseModel):
    """Standard error envelope."""

    error: ErrorDetail
