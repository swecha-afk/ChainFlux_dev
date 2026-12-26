# ChainFlux

ChainFlux is a supply-chain intelligence platform. The current foundation
includes a FastAPI backend and a Vite/React web app.

## Run locally

Install Python 3.13 and [uv](https://docs.astral.sh/uv/), then start the API
from the repository root:

```bash
uv sync --extra dev
uv run chainflux-api
```

The API listens at <http://127.0.0.1:8000>. Check its health at
<http://127.0.0.1:8000/health>.

In another terminal, start the web app:

```bash
cd apps/web
npm install
npm run dev
```

Open <http://127.0.0.1:5173>. The web app uses the API at
<http://127.0.0.1:8000> by default.
