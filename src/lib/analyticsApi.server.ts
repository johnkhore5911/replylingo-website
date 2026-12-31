import type {
  AiUsageReport,
  BonusReport,
  CreditsReport,
  FailuresReport,
  FunnelReport,
  HalfOfferMode,
  HalfOfferReport,
  NotificationAudience,
  PurchaseSurveyReport,
  SendNotificationResult,
  SupportReplyResult,
  SupportThreadDetail,
  SupportThreadList,
  TrafficReport,
  TrafficTrendReport,
  UserJourneyReport,
} from "../lib/analytics-types";

// Server-only: calls ReplyLingo_Backend's shared-secret-protected admin API.
// The secret is read from process.env here and never sent to the browser —
// the client only ever talks to our own server functions (analytics.functions.ts),
// which proxy these calls after checking the admin session cookie.
async function callBackendAdmin<T>(
  path: string,
  params: Record<string, string | undefined>,
  jsonBody?: unknown,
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
    response =
      jsonBody === undefined
        ? await fetch(url.toString(), { method: "GET" })
        : await fetch(url.toString(), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(jsonBody),
          });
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

// view "page" skips the parts only the text exports need.
export function fetchFunnelReport(
  from: string | undefined,
  to: string | undefined,
  view: "page" | undefined,
) {
  return callBackendAdmin<FunnelReport>("/api/admin/funnel", { from, to, view });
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

export function fetchTrafficTrend(tz: string | undefined) {
  return callBackendAdmin<TrafficTrendReport>("/api/admin/traffic-trend", { tz });
}

export function fetchCreditsReport(tz: string | undefined) {
  return callBackendAdmin<CreditsReport>("/api/admin/credits", { tz });
}

export function fetchBonusReport(from: string | undefined, to: string | undefined) {
  return callBackendAdmin<BonusReport>("/api/admin/bonus", { from, to });
}

export function fetchFailuresReport(from: string | undefined, to: string | undefined) {
  return callBackendAdmin<FailuresReport>("/api/admin/failures", { from, to });
}

export function fetchPurchaseSurveyReport(from: string | undefined, to: string | undefined) {
  return callBackendAdmin<PurchaseSurveyReport>("/api/admin/purchase-survey", { from, to });
}

export function fetchHalfOfferReport(from: string | undefined, to: string | undefined) {
  return callBackendAdmin<HalfOfferReport>("/api/admin/half-offer", { from, to });
}

export function postHalfOfferMode(input: { platform: "android" | "ios"; mode: HalfOfferMode }) {
  return callBackendAdmin<{ success: boolean }>("/api/admin/half-offer/mode", {}, input);
}

export function fetchNotificationAudience() {
  return callBackendAdmin<NotificationAudience>("/api/admin/notification-audience", {});
}

export function postNotification(input: {
  platform: "android" | "ios" | "all";
  title: string;
  body: string;
}) {
  return callBackendAdmin<SendNotificationResult>("/api/admin/send-notification", {}, input);
}

export function fetchSupportThreads(needsReply: boolean) {
  return callBackendAdmin<SupportThreadList>("/api/admin/support/threads", {
    needsReply: needsReply ? "1" : undefined,
  });
}

export function fetchSupportThread(uid: string) {
  return callBackendAdmin<SupportThreadDetail>("/api/admin/support/thread", { uid });
}

export function postSupportReply(input: { uid: string; text: string }) {
  return callBackendAdmin<SupportReplyResult>("/api/admin/support/reply", {}, input);
}
