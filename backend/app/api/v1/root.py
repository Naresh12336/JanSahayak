"""API v1 root metadata endpoint."""

from fastapi import APIRouter, Depends

from app.core.config import Settings, get_settings
from app.schemas.common import ApiInfoResponse
from app.services.voice_service import get_voice_status

router = APIRouter(tags=["API v1"])


@router.get(
    "/",
    response_model=ApiInfoResponse,
    summary="JanSahayak API v1 overview",
)
def read_api_root(settings: Settings = Depends(get_settings)) -> ApiInfoResponse:
    """Return API version metadata, supported languages, and voice readiness."""
    return ApiInfoResponse(
        name=f"{settings.app_name} API",
        version=settings.app_version,
        status="operational",
        supported_languages=["en", "hi", "mr"],
        voice_status=get_voice_status(settings),
        endpoints={
            "health": "/health",
            "api_root": "/api/v1/",
            "services": "/api/v1/services",
        },
    )
