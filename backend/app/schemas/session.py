"""Schemas for non-sensitive user preferences and workflow sessions."""

import uuid
from datetime import datetime
from typing import Any

from pydantic import BaseModel, ConfigDict


class UserRead(BaseModel):
    """Non-sensitive user preferences representation."""

    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    preferred_language: str
    consent_acknowledged: bool
    consent_version: str | None = None
    created_at: datetime
    updated_at: datetime


class WorkflowSessionRead(BaseModel):
    """Non-sensitive workflow session representation."""

    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    user_id: uuid.UUID | None = None
    service_slug: str
    language: str
    status: str
    session_metadata: dict[str, Any] | None = None
    created_at: datetime
    updated_at: datetime
