export const DEFAULT_API_BASE_URL = "http://127.0.0.1:8000";

export interface HealthResponse {
  status: "ok";
  service: string;
  version: string;
  environment: string;
  checks: {
    api: "ok";
  };
  dependencies: {
    database: "not_configured";
    redis: "not_configured";
  };
}

export class ApiUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ApiUnavailableError";
  }
}

export class ApiResponseError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiResponseError";
    this.status = status;
  }
}

export function apiBaseUrl(): string {
  const configured = import.meta.env.VITE_API_BASE_URL;
  if (typeof configured === "string" && configured.trim() !== "") {
    return configured.trim().replace(/\/$/, "");
  }
  return DEFAULT_API_BASE_URL;
}

function readErrorMessage(payload: unknown, status: number): string {
  const fallback = `The health check returned HTTP ${status}.`;
  if (typeof payload !== "object" || payload === null || !("error" in payload)) {
    return fallback;
  }
  const error = payload.error;
  if (typeof error !== "object" || error === null || !("message" in error)) {
    return fallback;
  }
  return typeof error.message === "string" ? error.message : fallback;
}

function isHealthResponse(value: unknown): value is HealthResponse {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const body = value as Partial<HealthResponse>;
  return (
    body.status === "ok" &&
    typeof body.service === "string" &&
    typeof body.version === "string" &&
    typeof body.environment === "string" &&
    body.checks?.api === "ok" &&
    body.dependencies?.database === "not_configured" &&
    body.dependencies?.redis === "not_configured"
  );
}

export async function fetchHealth(signal?: AbortSignal): Promise<HealthResponse> {
  const baseUrl = apiBaseUrl();
  let endpoint: URL;
  try {
    endpoint = new URL("/health", `${baseUrl}/`);
  } catch {
    throw new ApiResponseError(`The API base URL is not a valid URL: ${baseUrl}`, 0);
  }

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw error;
    }
    throw new ApiUnavailableError(
      "The ChainFlux API did not respond. Start the backend before expecting a healthy result.",
    );
  }

  const payload: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiResponseError(readErrorMessage(payload, response.status), response.status);
  }

  if (!isHealthResponse(payload)) {
    throw new ApiResponseError(
      "The health response did not match the foundation contract.",
      response.status,
    );
  }

  return payload;
}
