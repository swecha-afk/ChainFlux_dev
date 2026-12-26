"""Liveness endpoint.

The response reports the API process only. Database and Redis are reported as
not configured because they are not installed or connected.
"""

from fastapi import APIRouter

from chainflux.api.deps import SettingsDep
from chainflux.api.schemas.health import HealthChecks, HealthDependencies, HealthResponse
from chainflux.core.config import Settings

router = APIRouter(tags=["health"])


def build_health(settings: Settings) -> HealthResponse:
    return HealthResponse(
        status="ok",
        service=settings.app_name,
        version=settings.api_version,
        environment=settings.environment,
        checks=HealthChecks(api="ok"),
        dependencies=HealthDependencies(database="not_configured", redis="not_configured"),
    )


@router.get("/health", response_model=HealthResponse)
def health(settings: SettingsDep) -> HealthResponse:
    return build_health(settings)
