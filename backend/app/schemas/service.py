"""Schemas for the six planned JanSahayak service modules."""

from pydantic import BaseModel, Field


class ServiceModule(BaseModel):
    """Structured metadata describing a planned JanSahayak service module."""

    id: str = Field(..., description="Stable identifier for the module")
    slug: str = Field(..., description="URL-safe route slug")
    order: int = Field(..., ge=1, description="Display order on dashboard")
    name: str = Field(..., description="Official module name in English")
    category: str = Field(..., description="Functional domain category")
    status: str = Field(..., description="Current implementation phase")
    summary: str = Field(..., description="Concise citizen-facing summary")
    capabilities_planned: list[str] = Field(
        default_factory=list,
        description="Planned capabilities for upcoming implementation phases",
    )
    supported_languages: list[str] = Field(
        default_factory=list,
        description=(
            "Languages included in the JanSahayak catalogue. "
            "This does not imply operational ASR or TTS support."
        ),
    )


class ServiceListResponse(BaseModel):
    """Envelope returned by GET /api/v1/services."""

    count: int
    services: list[ServiceModule]
