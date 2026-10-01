import type { AiUsageReport, FunnelReport, TrafficReport, UserJourneyReport } from "../lib/analytics-types";

// Server-only: calls ReplyLingo_Backend's shared-secret-protected admin API.
// The secret is read from process.env here and never sent to the browser —
// the client only ever talks to our own server functions (analytics.functions.ts),
// which proxy these calls after checking the admin session cookie.
async function callBackendAdmin<T>(
  path: string,
  params: Record<string, string | undefined>,
): Promise<T> {
  const baseUrl = process.env["REPLYLINGO_API_BASE_URL"];
  const secret = process.env["REPLYLINGO_ADMIN_SECRET"];

  if (!baseUrl) {
    throw new Error("REPLYLINGO_API_BASE_URL is not configured.");
  }
  if (!secret) {
    throw new Error(
      "REPLYLINGO_ADMIN_SECRET is not configured — set it in .env.local to match the backend's ADMIN_SECRET.",
    );
  }

  const url = new URL(path, baseUrl);
  url.searchParams.set("secret", secret);
  for (const [key, value] of Object.entries(params)) {
    if (value) url.searchParams.set(key, value);
  }

  let response: Response;
  try {
    response = await fetch(url.toString(), { method: "GET" });
  } catch (error) {
    throw new Error(
      `Could not reach the ReplyLingo backend: ${error instanceof Error ? error.message : "network error"}`,
    );
  }

  const body: unknown = await response.json().catch(() => null);

  if (!response.ok || body === null || typeof body !== "object") {
    const message =
      body !== null && typeof body === "object" && "message" in body
        ? String((body as { message: unknown }).message)
        : `Backend request failed (${response.status})`;
    throw new Error(message);
  }

  return body as T;
}

export function fetchFunnelReport(from: string | undefined, to: string | undefined) {
  return callBackendAdmin<FunnelReport>("/api/admin/funnel", { from, to });
}

export function fetchUserJourney(distinctId: string) {
  return callBackendAdmin<UserJourneyReport>("/api/admin/user-journey", { distinctId });
}

export function fetchAiUsage(tz: string | undefined, days: string | undefined) {
  return callBackendAdmin<AiUsageReport>("/api/admin/ai-usage", { tz, days });
}

export function fetchTrafficReport(from: string | undefined, to: string | undefined) {
  return callBackendAdmin<TrafficReport>("/api/admin/traffic", { from, to });
}
