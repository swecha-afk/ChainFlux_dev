"""Shared FastAPI dependencies."""

from typing import Annotated

from fastapi import Depends, Request

from chainflux.core.config import Settings


def get_request_settings(request: Request) -> Settings:
    settings = getattr(request.app.state, "settings", None)
    if not isinstance(settings, Settings):
        raise RuntimeError("Application settings were not initialised")
    return settings


SettingsDep = Annotated[Settings, Depends(get_request_settings)]
