"""API v1 endpoints for the JanSahayak language catalogue."""

from fastapi import APIRouter

from app.schemas.language import LanguageListResponse
from app.services.language_service import get_supported_languages

router = APIRouter(prefix="/languages", tags=["Languages"])


@router.get(
    "",
    response_model=LanguageListResponse,
    summary="List all catalogue languages and their capabilities",
)
def list_languages() -> LanguageListResponse:
    """Return the language catalogue and current speech capabilities."""
    languages = get_supported_languages()

    return LanguageListResponse(
        count=len(languages),
        languages=languages,
    )