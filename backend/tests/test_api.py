"""Tests for the JanSahayak foundation backend."""

from collections.abc import Generator

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker
from sqlalchemy.pool import StaticPool

from app.core.database import Base, get_db, init_db
from app.main import create_app
from app.models import User, WorkflowSession


@pytest.fixture()
def test_client(monkeypatch: pytest.MonkeyPatch) -> Generator[TestClient, None, None]:
    """Provide a TestClient backed by an isolated in-memory SQLite database."""
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    TestingSessionLocal = sessionmaker(
        bind=engine,
        autocommit=False,
        autoflush=False,
        expire_on_commit=False,
    )
    init_db(engine)

    import app.main as main_module

    monkeypatch.setattr(main_module, "init_db", lambda: init_db(engine))
    app = create_app()

    def override_get_db() -> Generator[Session, None, None]:
        db = TestingSessionLocal()
        try:
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_db] = override_get_db

    with TestClient(app) as client:
        yield client

    Base.metadata.drop_all(bind=engine)


def test_health_endpoint(test_client: TestClient) -> None:
    response = test_client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ok"
    assert data["service"] == "JanSahayak"
    assert data["database"] == "connected"


def test_api_v1_root(test_client: TestClient) -> None:
    response = test_client.get("/api/v1/")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "operational"
    assert data["supported_languages"] == ["en", "hi", "mr"]
    assert data["voice_status"]["configured"] is False


def test_list_services_returns_six_modules(test_client: TestClient) -> None:
    response = test_client.get("/api/v1/services")
    assert response.status_code == 200
    data = response.json()
    assert data["count"] == 6
    names = [item["name"] for item in data["services"]]
    assert names == [
        "Government Application Assistant",
        "Civic Grievance Assistant",
        "Record and Transaction Verification",
        "Scheme Discovery and Registration",
        "Identity and Document Manager",
        "Government Obligations and Benefits Tracker",
    ]


def test_unknown_service_returns_structured_error(test_client: TestClient) -> None:
    response = test_client.get("/api/v1/services/non-existent-module")
    assert response.status_code == 404
    data = response.json()
    assert data["error"]["code"] == "service_not_found"
    assert data["error"]["path"] == "/api/v1/services/non-existent-module"


def test_models_store_non_sensitive_workflow_session() -> None:
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    SessionLocal = sessionmaker(bind=engine, autocommit=False, autoflush=False)
    init_db(engine)

    with SessionLocal() as db:
        user = User(preferred_language="hi", consent_acknowledged=True, consent_version="v1")
        db.add(user)
        db.flush()

        session = WorkflowSession(
            user_id=user.id,
            service_slug="government-application-assistant",
            language="hi",
            status="initialized",
            session_metadata={"step": "foundation_placeholder"},
        )
        db.add(session)
        db.commit()
        db.refresh(session)

        assert session.user_id == user.id
        assert session.service_slug == "government-application-assistant"
        assert session.language == "hi"
