"""FastAPI application factory."""

import logging
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from chainflux import __version__
from chainflux.api.errors import register_exception_handlers
from chainflux.api.routes import api_router
from chainflux.core.config import Settings, get_settings
from chainflux.core.logging import configure_logging

logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    settings: Settings = app.state.settings
    logger.info("Starting %s %s (%s)", settings.app_name, __version__, settings.environment)
    yield
    logger.info("Stopping %s", settings.app_name)


def create_app(settings: Settings | None = None) -> FastAPI:
    active_settings = settings or get_settings()
    configure_logging(active_settings.log_level)

    app = FastAPI(
        title="ChainFlux API",
        version=active_settings.api_version,
        summary="Foundation API for the ChainFlux supply-chain intelligence platform.",
        lifespan=lifespan,
    )
    app.state.settings = active_settings

    if active_settings.cors_origin_list:
        app.add_middleware(
            CORSMiddleware,
            allow_origins=active_settings.cors_origin_list,
            allow_credentials=True,
            allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
            allow_headers=["Authorization", "Content-Type", "Accept"],
        )

    register_exception_handlers(app)
    app.include_router(api_router)
    return app


app = create_app()
