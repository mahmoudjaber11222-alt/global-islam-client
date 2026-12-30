import { GLOBAL_ISLAM_URL } from "./BASE_URLS.js";

export class ApiError extends Error {
  constructor(status, message, code) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export async function api(path, { method = "GET", body, token, signal, timeout = 20000 } = {}) {
  const url = new URL(GLOBAL_ISLAM_URL + path);
  if (!path.startsWith("/") || url.origin !== new URL(GLOBAL_ISLAM_URL).origin ||
      (url.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(url.hostname))) {
    throw new ApiError(0, "Invalid API address.");
  }
  const headers = { Accept: "application/json" };
  if (token) headers.Authorization = "Bearer " + token;
  if (body !== undefined) headers["Content-Type"] = "application/json";
  const controller = new AbortController();
  const abort = () => controller.abort();
  if (signal?.aborted) abort();
  signal?.addEventListener("abort", abort);
  const timer = setTimeout(abort, timeout);
  try {
    const response = await fetch(url.href, {
      method, headers, body: JSON.stringify(body), signal: controller.signal,
      credentials: "omit", redirect: "error", cache: "no-store"
    });
    if (!response.ok) {
      if ([429, 503].includes(response.status) && response.headers.get("content-type")?.includes("application/json")) {
        const data = await response.json().catch(() => null);
        const code = data?.detail?.code;
        if (code === "AI_WARMING_UP") throw new ApiError(503, "AI is starting. Try again in about a minute.", code);
        if (code === "AI_DAILY_LIMIT") throw new ApiError(429, "Daily AI allowance used. Try again after 00:00 UTC.", code);
      }
      const messages = {
        400: "Please check the submitted details.",
        401: "Authorization required. Please sign in again.",
        403: "Access denied.",
        413: "This request is too large.",
        422: "Please check the submitted details.",
        429: "Request limit reached. Please try again later.",
        503: "The service is temporarily unavailable. Please try again later."
      };
      throw new ApiError(response.status, messages[response.status] || "The request failed. Please try again.");
    }
    if (response.status === 204 && method === "DELETE") return null;
    if (!response.headers.get("content-type")?.includes("application/json")) {
      throw new ApiError(502, "The server may be starting. Please try again shortly.");
    }
    const result = await response.json();
    if (result == null || result.success === false || result.error) {
      throw new ApiError(502, "The server could not complete this request.");
    }
    return result;
  } catch (error) {
    if (error instanceof ApiError || signal?.aborted) throw error;
    if (controller.signal.aborted) throw new ApiError(408, "The request timed out. Please try again.");
    if (error instanceof SyntaxError) throw new ApiError(502, "Unexpected server response.");
    throw new ApiError(0, "Cannot reach the service. Please try again.");
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", abort);
  }
}

export function asList(data) {
  if (!Array.isArray(data) || data.some(item => !item || typeof item !== "object" || Array.isArray(item))) {
    throw new ApiError(502, "Expected a list from the server.");
  }
  return data;
}
