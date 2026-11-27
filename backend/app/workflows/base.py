"""Base abstractions for future citizen service workflows."""

from abc import ABC, abstractmethod
from dataclasses import dataclass, field
from enum import StrEnum
from typing import Any


class WorkflowState(StrEnum):
    """Standard lifecycle states for a JanSahayak workflow session."""

    INITIALIZED = "initialized"
    AWAITING_INPUT = "awaiting_input"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"
    CANCELLED = "cancelled"


@dataclass(slots=True)
class WorkflowContext:
    """Non-sensitive runtime context passed between workflow steps."""

    session_id: str
    service_slug: str
    language: str = "en"
    state: WorkflowState = WorkflowState.INITIALIZED
    metadata: dict[str, Any] = field(default_factory=dict)


class BaseWorkflow(ABC):
    """Interface that each upcoming JanSahayak service workflow will implement."""

    service_slug: str

    @abstractmethod
    def initialize(self, context: WorkflowContext) -> WorkflowContext:
        """Prepare initial state for a citizen workflow session."""
