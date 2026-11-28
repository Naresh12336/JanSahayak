"""API v1 router registration."""

from fastapi import APIRouter

from app.api.v1 import languages, root, services

api_v1_router = APIRouter(prefix="/api/v1")

api_v1_router.include_router(root.router)
api_v1_router.include_router(services.router)
api_v1_router.include_router(languages.router)