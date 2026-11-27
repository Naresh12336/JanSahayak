"""API v1 endpoints for planned JanSahayak service modules."""

from fastapi import APIRouter, status

from app.core.exceptions import AppError
from app.schemas.service import ServiceListResponse, ServiceModule
from app.services.catalog_service import get_planned_services, get_service_by_slug

router = APIRouter(prefix="/services", tags=["Services"])


@router.get(
    "",
    response_model=ServiceListResponse,
    summary="List the six planned JanSahayak service modules",
)
def list_services() -> ServiceListResponse:
    """Return structured metadata for all six planned citizen service modules."""
    modules = get_planned_services()
    return ServiceListResponse(count=len(modules), services=modules)


@router.get(
    "/{slug}",
    response_model=ServiceModule,
    summary="Get a single planned JanSahayak service module",
)
def get_service(slug: str) -> ServiceModule:
    """Return structured metadata for a specific planned service module."""
    service = get_service_by_slug(slug)
    if service is None:
        raise AppError(
            f"Service module '{slug}' was not found.",
            code="service_not_found",
            status_code=status.HTTP_404_NOT_FOUND,
        )
    return service
