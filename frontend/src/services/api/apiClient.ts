/**
 * Base API client — connects to the Express backend.
 * Set NEXT_PUBLIC_API_URL in frontend/.env.local to point to the backend.
 */

export function getApiBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, "");
  if (configured) {
    return configured.endsWith("/api") ? configured : `${configured}/api`;
  }

  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (
      host &&
      host !== "localhost" &&
      host !== "127.0.0.1" &&
      !host.includes("vercel.app") &&
      !host.includes("netlify.app")
    ) {
      return `http://${host}:5000/api`;
    }
  }

  return "http://localhost:5000/api";
}

export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const direct = localStorage.getItem("intern-ai-token");
    if (direct) return direct;
    const raw = localStorage.getItem("auth-storage") || localStorage.getItem("intern-ai-auth");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.state?.accessToken ?? parsed?.accessToken ?? null;
  } catch {
    return null;
  }
}

interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  params?: Record<string, string | number | boolean | undefined>;
  headers?: Record<string, string>;
  timeoutMs?: number;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public code?: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiRequest<T = unknown>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { method = "GET", body, params, headers = {}, timeoutMs = 10000 } = options;

  let url = `${getApiBaseUrl()}${endpoint}`;
  if (params) {
    const qs = Object.entries(params)
      .filter(([, v]) => v !== undefined && v !== "")
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
      .join("&");
    if (qs) url += `?${qs}`;
  }

  const token = getAuthToken();
  const reqHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    ...headers,
  };
  if (token) reqHeaders["Authorization"] = `Bearer ${token}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      method,
      headers: reqHeaders,
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
    clearTimeout(timer);

    const data = await res
      .json()
      .catch(() => ({ success: false, message: "Invalid JSON response" }));

    if (!res.ok || !data.success) {
      throw new ApiError(data.message ?? "Request failed", res.status, data.error?.code);
    }

    return data as T;
  } catch (err: unknown) {
    clearTimeout(timer);
    if (err instanceof ApiError) throw err;
    throw new ApiError("Backend server is offline or unreachable", 503, "NETWORK_ERROR");
  }
}

export const api = {
  get: <T>(url: string, params?: RequestOptions["params"]) =>
    apiRequest<T>(url, { method: "GET", params }),
  post: <T>(url: string, body?: unknown) =>
    apiRequest<T>(url, { method: "POST", body }),
  put: <T>(url: string, body?: unknown) =>
    apiRequest<T>(url, { method: "PUT", body }),
  patch: <T>(url: string, body?: unknown) =>
    apiRequest<T>(url, { method: "PATCH", body }),
  delete: <T>(url: string) =>
    apiRequest<T>(url, { method: "DELETE" }),
};
