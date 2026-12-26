"""Process entrypoint for the ChainFlux API."""

import uvicorn

from chainflux.core.config import get_settings


def main() -> None:
    settings = get_settings()
    uvicorn.run(
        "chainflux.api.app:app",
        host=settings.api_host,
        port=settings.api_port,
        reload=settings.environment == "development",
    )
