"""Backend foundation tests.

These tests import FastAPI and are expected to run only after development
dependencies are installed.
"""

from collections.abc import Iterator

import pytest
from fastapi.testclient import TestClient

from chainflux.api.app import create_app
from chainflux.api.errors import AppError
from chainflux.core.config import Settings


@pytest.fixture
def client() -> Iterator[TestClient]:
    application = create_app(Settings(environment="test"))
    with TestClient(application) as test_client:
        yield test_client


def test_health_reports_process_only(client: TestClient) -> None:
    response = client.get("/health")

    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "ok"
    assert body["service"] == "ChainFlux"
    assert body["environment"] == "test"
    assert body["checks"] == {"api": "ok"}
    assert body["dependencies"] == {
        "database": "not_configured",
        "redis": "not_configured",
    }


def test_openapi_lists_health(client: TestClient) -> None:
    response = client.get("/openapi.json")

    assert response.status_code == 200
    assert "/health" in response.json()["paths"]


def test_unknown_route_returns_json_error(client: TestClient) -> None:
    response = client.get("/missing")

    assert response.status_code == 404
    assert response.json()["error"]["code"] == "not_found"


def test_app_error_uses_public_code() -> None:
    application = create_app(Settings())

    @application.get("/_raise")
    def raise_conflict() -> None:
        raise AppError("The operation was rejected", status_code=409, code="conflict")

    with TestClient(application) as test_client:
        response = test_client.get("/_raise")

    assert response.status_code == 409
    assert response.json()["error"] == {
        "code": "conflict",
        "message": "The operation was rejected",
    }


def test_unexpected_error_hides_exception_text() -> None:
    application = create_app(Settings())

    @application.get("/_crash")
    def crash() -> None:
        raise RuntimeError("database password hidden-value")

    with TestClient(application, raise_server_exceptions=False) as test_client:
        response = test_client.get("/_crash")

    assert response.status_code == 500
    body = response.json()
    assert body["error"]["code"] == "internal_error"
    assert "hidden-value" not in response.text
