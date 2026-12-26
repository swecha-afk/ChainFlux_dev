"""Demo workspace identity.

NovaMart is fictional. This module does not load operational data.
"""

from dataclasses import dataclass


@dataclass(frozen=True, slots=True)
class Workspace:
    id: str
    name: str
    description: str


NOVA_MART = Workspace(
    id="novamart",
    name="NovaMart",
    description=(
        "Fictional Indian multi-warehouse electronics retailer used as the "
        "ChainFlux demonstration enterprise."
    ),
)
