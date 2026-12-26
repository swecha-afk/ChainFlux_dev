import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";

import {
  ApiResponseError,
  ApiUnavailableError,
  apiBaseUrl,
  fetchHealth,
  type HealthResponse,
} from "../api/client";

type HealthPhase =
  | { kind: "loading" }
  | { kind: "success"; body: HealthResponse }
  | { kind: "unavailable"; message: string }
  | { kind: "error"; message: string };

const toneClass: Record<HealthPhase["kind"], string> = {
  loading: "text-muted",
  success: "text-positive",
  unavailable: "text-warning",
  error: "text-critical",
};

const toneLabel: Record<HealthPhase["kind"], string> = {
  loading: "Checking",
  success: "API responding",
  unavailable: "Backend unavailable",
  error: "Health check failed",
};

export function HealthPanel() {
  const [phase, setPhase] = useState<HealthPhase>({ kind: "loading" });
  const [attempt, setAttempt] = useState(0);
  const baseUrl = apiBaseUrl();

  useEffect(() => {
    const controller = new AbortController();
    setPhase({ kind: "loading" });

    fetchHealth(controller.signal)
      .then((body) => {
        if (!controller.signal.aborted) {
          setPhase({ kind: "success", body });
        }
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) {
          return;
        }
        if (error instanceof ApiUnavailableError) {
          setPhase({ kind: "unavailable", message: error.message });
          return;
        }
        if (error instanceof ApiResponseError) {
          setPhase({ kind: "error", message: error.message });
          return;
        }
        setPhase({
          kind: "error",
          message: "The health check failed before a response could be read.",
        });
      });

    return () => controller.abort();
  }, [attempt]);

  return (
    <section
      aria-labelledby="api-health-heading"
      className="border border-line bg-navy-900"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line px-4 py-3">
        <div>
          <h2 id="api-health-heading" className="text-sm font-medium text-ink">
            API health
          </h2>
          <p className="mt-1 font-mono text-xs text-faint">{baseUrl}/health</p>
        </div>
        <button
          type="button"
          onClick={() => setAttempt((value) => value + 1)}
          className="inline-flex items-center gap-2 border border-line bg-navy-850 px-3 py-1.5 text-xs font-medium text-ink hover:border-accent"
        >
          <RefreshCw aria-hidden="true" className="size-3.5" />
          Check again
        </button>
      </div>
      <div className="px-4 py-4">
        <p className={`text-sm font-medium ${toneClass[phase.kind]}`}>{toneLabel[phase.kind]}</p>
        {phase.kind === "loading" ? (
          <p className="mt-2 text-sm text-muted">Contacting the API. This waits for a real response.</p>
        ) : null}
        {phase.kind === "unavailable" ? (
          <p className="mt-2 text-sm leading-6 text-muted">{phase.message}</p>
        ) : null}
        {phase.kind === "error" ? (
          <p className="mt-2 text-sm leading-6 text-muted">{phase.message}</p>
        ) : null}
        {phase.kind === "success" ? (
          <dl className="mt-3 grid gap-2 text-sm">
            <StatusRow label="Service" value={phase.body.service} />
            <StatusRow label="Version" value={phase.body.version} />
            <StatusRow label="Environment" value={phase.body.environment} />
            <StatusRow label="API process" value="Running" />
            <StatusRow label="PostgreSQL" value="Not configured" />
            <StatusRow label="Redis" value="Not configured" />
          </dl>
        ) : null}
      </div>
    </section>
  );
}

function StatusRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[9rem_1fr] gap-3 border-b border-line/70 py-1.5 last:border-b-0">
      <dt className="text-muted">{label}</dt>
      <dd className="text-ink">{value}</dd>
    </div>
  );
}
