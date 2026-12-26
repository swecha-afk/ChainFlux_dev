# ChainFlux

### Autonomous Supply Chain Intelligence Platform

**Predict. Optimise. Orchestrate.**

ChainFlux is an AI-powered supply chain intelligence platform designed
to help businesses make better operational decisions through demand
forecasting, inventory optimisation, supplier intelligence, procurement
planning and risk simulation.

The platform aims to transform fragmented supply chain data into
actionable operational insights by combining deterministic analytical
engines, optimisation algorithms and agentic AI workflows.

Rather than functioning as another static analytics dashboard, ChainFlux
is being developed as a decision-support system that can analyse supply
chain conditions, identify operational risks, evaluate alternative
scenarios and generate evidence-backed recommendations.

------------------------------------------------------------------------

## Table of Contents

-   [Overview](#overview)
-   [The Problem](#the-problem)
-   [Our Solution](#our-solution)
-   [Product Modules](#product-modules)
-   [Demonstration Environment](#demonstration-environment)
-   [System Architecture](#system-architecture)
-   [Technology Stack](#technology-stack)
-   [Repository Structure](#repository-structure)
-   [Getting Started](#getting-started)
-   [API Documentation](#api-documentation)
-   [Testing and Quality Assurance](#testing-and-quality-assurance)
-   [Development Roadmap](#development-roadmap)
-   [Engineering Principles](#engineering-principles)
-   [Current Implementation Status](#current-implementation-status)
-   [Future Direction](#future-direction)

------------------------------------------------------------------------

## Overview

Modern supply chains operate across multiple interconnected systems
involving suppliers, warehouses, inventory, customer orders,
transportation networks and procurement processes.

Decisions made in one part of the supply chain can have significant
consequences elsewhere. A sudden increase in demand can create inventory
shortages, supplier delays can disrupt replenishment schedules, and
poorly coordinated procurement decisions can increase operational costs.

ChainFlux aims to address these challenges through a unified
intelligence layer that connects operational data with analytical models
and decision-support workflows.

The platform is being designed around five core capabilities:

1.  **Predictive Intelligence:** Forecast future demand using historical
    sales patterns and statistical and machine learning models.
2.  **Inventory Intelligence:** Evaluate stock positions, calculate
    replenishment requirements and identify potential stockout risks.
3.  **Supplier Intelligence:** Analyse supplier reliability, delivery
    performance and procurement dependencies.
4.  **Optimisation:** Generate procurement and replenishment
    recommendations under operational constraints.
5.  **Agentic Decision Support:** Coordinate analytical engines through
    AI agents to produce contextual, evidence-backed recommendations.

The long-term objective is to create an integrated platform where supply
chain decisions are not only visualised but also analysed, evaluated and
explained.

------------------------------------------------------------------------

## The Problem

Businesses frequently encounter supply chain challenges such as:

-   Demand fluctuations that make inventory planning difficult.
-   Excess inventory that increases storage and working capital
    requirements.
-   Stockouts that result in lost sales and disrupted operations.
-   Supplier delays that affect replenishment schedules.
-   Procurement decisions made without considering multiple operational
    constraints.
-   Limited visibility into disruptions across interconnected warehouses
    and suppliers.
-   Fragmented analytical workflows that make it difficult to evaluate
    alternative decisions.

Traditional reporting systems primarily explain what has already
happened. Supply chain teams also need tools that help them understand
what could happen next and what actions they should consider.

ChainFlux is being built to bridge this gap between operational
visibility and intelligent decision-making.

------------------------------------------------------------------------

## Our Solution

ChainFlux follows a modular architecture in which individual analytical
engines are responsible for specific supply chain problems.

Each engine is intended to produce structured outputs that can be
consumed by other engines, displayed in the application or passed to an
AI orchestration layer.

The proposed workflow is:

1.  Ingest and validate operational data.
2.  Transform raw records into structured analytical datasets.
3.  Execute forecasting, inventory, supplier and risk-analysis
    workflows.
4.  Generate recommendations using optimisation algorithms.
5.  Coordinate relevant analytical tools through an agentic decision
    layer.
6.  Present results, assumptions and supporting evidence through a
    unified interface.
7.  Allow users to review and approve recommendations before any
    external operational action.

The architecture prioritises deterministic calculations for critical
business decisions, with LLMs used for orchestration, contextual
interpretation and explanation.

------------------------------------------------------------------------

## Product Modules

ChainFlux is organised into seven major application modules.

### 1. Command Center

The central operational workspace for monitoring supply chain
performance.

Planned capabilities: - Consolidated supply chain performance
indicators. - Demand and inventory summaries. - Supplier performance
monitoring. - Procurement activity overview. - Operational alerts and
risk indicators. - Decision and recommendation summaries.

### 2. Demand Intelligence

Designed to forecast future product demand using historical order
information.

Planned capabilities: - Historical demand analysis. - Time-series
forecasting. - Product-level demand predictions. - Multiple forecasting
model comparisons. - Forecast accuracy evaluation. - Identification of
demand trends and seasonality. - Configurable forecasting horizons.

Forecasting models will be evaluated using metrics such as MAE, RMSE,
WAPE and forecast bias.

### 3. Inventory Intelligence

Designed to monitor inventory availability and determine replenishment
requirements.

Planned capabilities: - Inventory position calculations. - Stock
availability monitoring. - Days-of-cover calculations. - Safety stock
estimation. - Reorder point calculations. - Stockout and overstock risk
classification. - ABC/XYZ inventory segmentation. - Replenishment
recommendations.

### 4. Supplier Intelligence

Designed to evaluate supplier reliability and identify procurement
dependencies.

Planned capabilities: - Supplier delivery performance analysis. -
On-time delivery measurement. - Lead-time variability analysis. -
Supplier reliability scoring. - Supplier risk classification. - Purchase
order and shipment performance analysis. - Supplier comparison.

### 5. Procurement Studio

Designed to support procurement planning through constrained
optimisation.

Planned capabilities: - Recommended purchase quantities. - Minimum order
quantity constraints. - Supplier capacity constraints. - Warehouse
inventory requirements. - Procurement cost evaluation. - Purchase order
planning. - Alternative procurement scenarios.

The optimisation layer will explicitly report infeasible solutions
rather than silently producing recommendations that violate operational
constraints.

### 6. Risk & Simulation Lab

Designed to analyse supply chain disruptions and evaluate alternative
scenarios.

Planned capabilities: - Supplier disruption scenarios. - Demand surge
simulations. - Warehouse-level inventory disruption analysis. -
Lead-time variation scenarios. - Supply network dependency analysis. -
Scenario comparison. - Risk propagation analysis.

### 7. AI Decision Workspace

The proposed agentic intelligence layer connecting ChainFlux's
analytical capabilities.

Planned capabilities: - Natural-language operational queries. -
Tool-based access to analytical engines. - Multi-step decision
workflows. - Contextual recommendation generation. - Evidence-backed
explanations. - Scenario evaluation. - Human approval workflows.

The AI layer is intended to orchestrate deterministic analytical tools
rather than independently invent business metrics or execute unverified
operational decisions.

------------------------------------------------------------------------

## Demonstration Environment

ChainFlux uses **NovaMart**, a fictional multi-warehouse electronics
retailer, as its demonstration enterprise.

NovaMart provides a consistent business context for developing and
testing the platform's supply chain workflows.

The planned demonstration environment includes:

-   Multiple warehouses.
-   Product catalogues.
-   Customer orders.
-   Inventory records.
-   Supplier information.
-   Purchase orders.
-   Shipment records.
-   Historical demand information.

The synthetic dataset will support reproducible experiments, analytical
validation and scenario-based testing without depending on confidential
enterprise data.

NovaMart is a fictional demonstration business and is not an actual
customer or commercial deployment.

------------------------------------------------------------------------

## System Architecture

ChainFlux follows a modular monolithic architecture designed to keep the
initial system straightforward to develop, test and deploy.

The architecture separates the presentation layer, API layer, business
logic and data infrastructure.

### High-Level Architecture

``` text
                  CHAINFLUX PLATFORM
                         |
             +-----------+-----------+
             |                       |
        React Frontend          FastAPI Backend
             |                       |
       Dashboard UI             API Layer
       Module Navigation        Request Validation
       API Client               Error Handling
             |                       |
             +-----------+-----------+
                         |
                 Business Logic Layer
                         |
       +-----------------+-----------------+
       |                 |                 |
   Forecasting       Inventory          Supplier
     Engine           Engine            Intelligence
       |                 |                 |
       +-----------------+-----------------+
                         |
              Procurement Optimisation
                         |
                Risk & Simulation
                         |
               Agentic Decision Layer
                         |
              Structured Recommendations
```

*The diagram represents the intended target architecture. The analytical
engines and orchestration layer are planned components, not part of the
current implementation.*

### Architectural Components

**Frontend Layer**

Responsible for application navigation, dashboards, user interaction and
API communication.

**API Layer**

Provides HTTP endpoints, request validation, structured responses, error
handling and service coordination.

**Business Logic Layer**

Contains domain-specific analytical calculations, forecasting
algorithms, optimisation routines and decision workflows.

**Data Layer**

Planned to manage structured supply chain records, historical
transactions and analytical outputs using PostgreSQL.

**Agentic Orchestration Layer**

Planned to coordinate analytical tools and translate business queries
into structured workflows using LangGraph and LLM integrations.

------------------------------------------------------------------------

## Technology Stack

  Component                       Technology
  ------------------------------- ---------------------------
  Frontend                        React, TypeScript
  Build Tool                      Vite
  Styling                         Tailwind CSS
  UI Icons                        Lucide React
  Backend                         Python, FastAPI
  Data Validation                 Pydantic
  Configuration                   Pydantic Settings
  Database (planned)              PostgreSQL
  ORM (planned)                   SQLAlchemy
  Database Migrations (planned)   Alembic
  Forecasting (planned)           Statistical and ML models
  Agentic AI (planned)            LangGraph
  LLM Integration (planned)       Gemini API
  Testing                         Pytest, HTTPX
  Code Quality                    Ruff
  Python Environment              uv

------------------------------------------------------------------------

## Repository Structure

``` text
ChainFlux/
│
├── apps/
│   └── web/
│       ├── public/
│       ├── src/
│       │   ├── api/
│       │   ├── components/
│       │   ├── sections.ts
│       │   ├── App.tsx
│       │   ├── main.tsx
│       │   └── index.css
│       ├── package.json
│       ├── vite.config.ts
│       └── .env.example
│
├── chainflux/
│   ├── api/
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── app.py
│   │   ├── deps.py
│   │   └── errors.py
│   │
│   ├── core/
│   │   ├── config.py
│   │   └── logging.py
│   │
│   ├── domain/
│   │   ├── sections.py
│   │   └── workspace.py
│   │
│   └── main.py
│
├── tests/
│   └── backend/
│       ├── test_foundation.py
│       └── test_health.py
│
├── .env.example
├── .gitignore
├── .python-version
├── pyproject.toml
└── README.md
```

The repository structure will evolve as additional domain engines, data
models, migrations and integrations are implemented.

------------------------------------------------------------------------

## Getting Started

### Prerequisites

Install the following tools:

-   Python 3.13
-   Node.js (compatible with the Vite version in the project)
-   npm
-   uv

### 1. Clone the Repository

``` bash
git clone https://github.com/swecha-afk/ChainFlux.git

cd ChainFlux
```

### 2. Configure the Backend

Create a virtual environment and install backend dependencies:

``` bash
uv sync --extra dev
```

Create a local environment file:

``` bash
cp .env.example .env
```

The backend uses environment-driven configuration.

Default configuration:

``` env
CHAINFLUX_ENVIRONMENT=development
CHAINFLUX_LOG_LEVEL=INFO
CHAINFLUX_API_HOST=127.0.0.1
CHAINFLUX_API_PORT=8000
CHAINFLUX_CORS_ORIGINS=http://127.0.0.1:5173,http://localhost:5173
```

### 3. Configure the Frontend

Navigate to the frontend directory:

``` bash
cd apps/web
```

Install dependencies:

``` bash
npm install
```

Create the frontend environment file:

``` bash
cp .env.example .env
```

Default frontend configuration:

``` env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

### 4. Start the Backend

From the repository root:

``` bash
uv run chainflux-api
```

The API will be available at:

``` text
http://127.0.0.1:8000
```

### 5. Start the Frontend

Open a second terminal:

``` bash
cd apps/web

npm run dev
```

The frontend will be available at:

``` text
http://localhost:5173
```

### Windows PowerShell Commands

On Windows, run these commands from the repository root in PowerShell:

``` powershell
Copy-Item .env.example .env
uv sync --extra dev
```

Then install and start the frontend in a separate terminal:

``` powershell
cd apps\web
npm.cmd install
Copy-Item .env.example .env
npm.cmd run dev
```

Start the backend from another terminal opened at the repository root:

``` powershell
uv run chainflux-api
```

------------------------------------------------------------------------

## API Documentation

ChainFlux uses FastAPI to expose its backend functionality.

The currently implemented endpoint is:

  -----------------------------------------------------------------------
  Method                  Endpoint                Description
  ----------------------- ----------------------- -----------------------
  GET                     `/health`               Returns API process
                                                  health and dependency
                                                  configuration status

  -----------------------------------------------------------------------

The health endpoint reports the API process status and explicitly
identifies PostgreSQL and Redis as not configured in the current
foundation.

Interactive API documentation is available through:

``` text
http://127.0.0.1:8000/docs
```

Additional API endpoints will be introduced as the data and analytical
modules are implemented.

------------------------------------------------------------------------

## Testing and Quality Assurance

ChainFlux uses automated tests and static analysis to validate the
backend foundation.

### Run Backend Tests

``` bash
uv run pytest
```

### Run Ruff

``` bash
uv run ruff check chainflux tests
```

### Automatically Fix Supported Lint Issues

``` bash
uv run ruff check chainflux tests --fix
```

### Build the Frontend

``` bash
cd apps/web

npm run build
```

The initial test suite covers:

-   API health response validation.
-   OpenAPI health endpoint registration.
-   Structured error handling.
-   CORS configuration parsing.
-   Consistency between frontend navigation and backend domain sections.
-   NovaMart demonstration environment identification.

------------------------------------------------------------------------

## Development Roadmap

ChainFlux is being developed through incremental implementation
milestones.

  -----------------------------------------------------------------------
  Phase                   Milestone               Objective
  ----------------------- ----------------------- -----------------------
  1                       Foundation              Frontend, backend,
                                                  configuration and
                                                  application structure

  2                       Data Foundation         PostgreSQL, data
                                                  models, migrations and
                                                  NovaMart datasets

  3                       Demand Forecasting      Forecasting algorithms,
                                                  evaluation and demand
                                                  predictions

  4                       Inventory Intelligence  Stock analysis, safety
                                                  stock and replenishment
                                                  calculations

  5                       Supplier Intelligence   Supplier performance
                                                  and reliability
                                                  analysis

  6                       Procurement             Constraint-aware
                          Optimisation            procurement
                                                  recommendations

  7                       Risk & Simulation       Disruption modelling
                                                  and scenario evaluation

  8                       Agentic Decision Engine LangGraph-based
                                                  analytical
                                                  orchestration

  9                       Document Intelligence   Structured document
                                                  extraction and
                                                  contextual retrieval

  10                      Productionisation       Integration,
                                                  evaluation, security
                                                  and deployment
                                                  readiness
  -----------------------------------------------------------------------

Each milestone will include implementation, automated testing,
documentation and verification before subsequent functionality is
treated as complete.

------------------------------------------------------------------------

## Engineering Principles

ChainFlux follows several engineering principles:

**1. Deterministic Business Logic**

Critical calculations such as demand forecasting, inventory position and
procurement quantities should be reproducible and independently
testable.

**2. Evidence-Backed AI**

AI-generated explanations and recommendations should reference actual
analytical outputs rather than fabricated figures.

**3. Modular Architecture**

Each analytical capability should have clearly defined interfaces and
responsibilities.

**4. Data Integrity**

Data ingestion, validation and transformations should preserve
traceability and enforce domain constraints.

**5. Explicit Constraints**

Optimisation workflows should communicate infeasibility, assumptions and
violated constraints instead of returning misleading solutions.

**6. Human-in-the-Loop Decisions**

The system is designed to support operational decisions. Recommendations
should require appropriate review and approval before external actions
are taken.

**7. Reproducibility**

Synthetic datasets, evaluation procedures and scenario simulations
should be reproducible to enable reliable testing and comparison.

------------------------------------------------------------------------

## Current Implementation Status

The current repository contains the initial application foundation.

### Implemented

-   React and TypeScript frontend.
-   Vite-based development and production build configuration.
-   Seven-section application navigation.
-   Responsive dashboard shell.
-   FastAPI application factory and backend entry point.
-   Pydantic-based configuration management.
-   CORS configuration.
-   Structured API error handling.
-   API health endpoint.
-   Frontend-to-backend health integration.
-   Initial backend test suite.

### Not Yet Implemented

-   PostgreSQL connectivity and persistence.
-   Database models and migrations.
-   NovaMart operational data ingestion.
-   Demand forecasting models.
-   Inventory optimisation calculations.
-   Supplier performance models.
-   Procurement optimisation engine.
-   Supply chain risk simulation.
-   LangGraph workflows.
-   LLM and Gemini integrations.
-   Document intelligence and RAG.
-   Production authentication and authorisation.

The current application is an architectural foundation. The product
modules describe the intended capabilities and should not be interpreted
as completed functionality.

------------------------------------------------------------------------

## Future Direction

The long-term vision for ChainFlux is to evolve into an integrated
supply chain decision intelligence platform.

By combining structured operational data, forecasting models,
constrained optimisation, simulation and agentic orchestration,
ChainFlux aims to help organisations move from reactive reporting toward
proactive and explainable supply chain decisions.

The platform will prioritise measurable analytical performance,
transparent assumptions, reproducible results and responsible
automation.

**ChainFlux --- Predict. Optimise. Orchestrate.**

------------------------------------------------------------------------

## Author

**Swecha Sanjay**

GitHub: https://github.com/swecha-afk

Project Repository: https://github.com/swecha-afk/ChainFlux

------------------------------------------------------------------------

*ChainFlux is an actively developing software project. Features
described as planned or under development are not necessarily available
in the current release.*
