"""Domain and settings tests that do not require a running server."""

from chainflux.core.config import Settings
from chainflux.domain.sections import SectionId
from chainflux.domain.workspace import NOVA_MART


def test_cors_origins_split_on_commas() -> None:
    settings = Settings(cors_origins=" http://localhost:5173, http://127.0.0.1:5173, ")

    assert settings.cors_origin_list == [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ]


def test_section_ids_match_the_web_shell() -> None:
    assert [section.value for section in SectionId] == [
        "command-center",
        "demand-intelligence",
        "inventory-intelligence",
        "supplier-intelligence",
        "procurement-studio",
        "risk-simulation",
        "ai-decision-workspace",
    ]


def test_novamart_is_marked_as_fictional() -> None:
    assert NOVA_MART.id == "novamart"
    assert NOVA_MART.name == "NovaMart"
    assert "Fictional" in NOVA_MART.description
