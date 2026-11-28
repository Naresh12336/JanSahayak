"""Schemas for the JanSahayak language catalogue."""

from typing import Literal

from pydantic import BaseModel, Field


class Language(BaseModel):
    """Metadata and capability status for a supported catalogue language."""

    code: str = Field(..., description="Unique language identifier")
    name: str = Field(..., description="Language name in English")
    native_name: str = Field(..., description="Language name in its native script")
    scripts: list[str] = Field(
        default_factory=list,
        description="Writing systems used by the language",
    )
    status: Literal["catalogue_only", "partially_available", "available"] = Field(
        default="catalogue_only",
        description="Current implementation status",
    )
    asr_available: bool = Field(
        default=False,
        description="Whether speech recognition is operational",
    )
    tts_available: bool = Field(
        default=False,
        description="Whether speech synthesis is operational",
    )


class LanguageListResponse(BaseModel):
    """Envelope returned by GET /api/v1/languages."""

    count: int
    languages: list[Language]