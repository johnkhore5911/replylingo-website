import { createServerFn } from "@tanstack/react-start";
import type { HalfOfferMode, NotificationPlatform } from "./analytics-types";
import { requireAdminSession } from "./adminAuth.server";
import {
  fetchAiUsage,
  fetchBonusReport,
  fetchCreditsReport,
  fetchFailuresReport,
  fetchFunnelReport,
  fetchHalfOfferReport,
  fetchNotificationAudience,
  fetchPurchaseSurveyReport,
  fetchSupportThread,
  fetchSupportThreads,
  fetchTrafficReport,
  fetchTrafficTrend,
  fetchUserJourney,
  postHalfOfferMode,
  postNotification,
  postSupportReply,
} from "./analyticsApi.server";

export const getFunnelReport = createServerFn({ method: "GET" })
  .validator((data: unknown) => {
    const input = (data ?? {}) as { from?: unknown; to?: unknown; view?: unknown };
    const view: "page" | undefined = input.view === "page" ? "page" : undefined;
    return {
      from: typeof input.from === "string" ? input.from : undefined,
      to: typeof input.to === "string" ? input.to : undefined,
      view,
    };
  })
  .handler(async ({ data }) => {
    await requireAdminSession();
    return fetchFunnelReport(data.from, data.to, data.view);
  });

export const getUserJourney = createServerFn({ method: "GET" })
  .validator((data: unknown) => {
    const input = data as { distinctId?: unknown };
    const distinctId = typeof input?.distinctId === "string" ? input.distinctId.trim() : "";
    if (!distinctId) {
      throw new Error("distinctId is required.");
    }
    return { distinctId };
  })
  .handler(async ({ data }) => {
    await requireAdminSession();
    return fetchUserJourney(data.distinctId);
  });

export const getAiUsage = createServerFn({ method: "GET" })
  .validator((data: unknown) => {
    const input = (data ?? {}) as { tz?: unknown; days?: unknown };
    const days = typeof input.days === "number" && input.days > 0 ? Math.min(Math.floor(input.days), 90) : 14;
    return { tz: typeof input.tz === "string" ? input.tz : undefined, days };
  })
  .handler(async ({ data }) => {
    await requireAdminSession();
    return fetchAiUsage(data.tz, String(data.days));
  });

export const getTrafficReport = createServerFn({ method: "GET" })
  .validator((data: unknown) => {
    const input = (data ?? {}) as { from?: unknown; to?: unknown };
    return {
      from: typeof input.from === "string" ? input.from : undefined,
      to: typeof input.to === "string" ? input.to : undefined,
    };
  })
  .handler(async ({ data }) => {
    await requireAdminSession();
    return fetchTrafficReport(data.from, data.to);
  });

export const getTrafficTrend = createServerFn({ method: "GET" })
  .validator((data: unknown) => {
    const input = (data ?? {}) as { tz?: unknown };
    return { tz: typeof input.tz === "string" ? input.tz : undefined };
  })
  .handler(async ({ data }) => {
    await requireAdminSession();
    return fetchTrafficTrend(data.tz);
  });

export const getCreditsReport = createServerFn({ method: "GET" })
  .validator((data: unknown) => {
    const input = (data ?? {}) as { tz?: unknown };
    return { tz: typeof input.tz === "string" ? input.tz : undefined };
  })
  .handler(async ({ data }) => {
    await requireAdminSession();
    return fetchCreditsReport(data.tz);
  });

export const getBonusReport = createServerFn({ method: "GET" })
  .validator((data: unknown) => {
    const input = (data ?? {}) as { from?: unknown; to?: unknown };
    return {
      from: typeof input.from === "string" ? input.from : undefined,
      to: typeof input.to === "string" ? input.to : undefined,
    };
  })
  .handler(async ({ data }) => {
    await requireAdminSession();
    return fetchBonusReport(data.from, data.to);
  });

export const getFailuresReport = createServerFn({ method: "GET" })
  .validator((data: unknown) => {
    const input = (data ?? {}) as { from?: unknown; to?: unknown };
    return {
      from: typeof input.from === "string" ? input.from : undefined,
      to: typeof input.to === "string" ? input.to : undefined,
    };
  })
  .handler(async ({ data }) => {
    await requireAdminSession();
    return fetchFailuresReport(data.from, data.to);
  });

export const getPurchaseSurveyReport = createServerFn({ method: "GET" })
  .validator((data: unknown) => {
    const input = (data ?? {}) as { from?: unknown; to?: unknown };
    return {
      from: typeof input.from === "string" ? input.from : undefined,
      to: typeof input.to === "string" ? input.to : undefined,
    };
  })
  .handler(async ({ data }) => {
    await requireAdminSession();
    return fetchPurchaseSurveyReport(data.from, data.to);
  });

export const getHalfOfferReport = createServerFn({ method: "GET" })
  .validator((data: unknown) => {
    const input = (data ?? {}) as { from?: unknown; to?: unknown };
    return {
      from: typeof input.from === "string" ? input.from : undefined,
      to: typeof input.to === "string" ? input.to : undefined,
    };
  })
  .handler(async ({ data }) => {
    await requireAdminSession();
    return fetchHalfOfferReport(data.from, data.to);
  });

export const setHalfOfferMode = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    const input = (data ?? {}) as { platform?: unknown; mode?: unknown };
    if (input.platform !== "android" && input.platform !== "ios") throw new Error("Unknown platform.");
    if (input.mode !== "off" && input.mode !== "review" && input.mode !== "live") {
      throw new Error("Unknown mode.");
    }
    const platform: "android" | "ios" = input.platform;
    const mode: HalfOfferMode = input.mode;
    return { platform, mode };
  })
  .handler(async ({ data }) => {
    await requireAdminSession();
    return postHalfOfferMode(data);
  });

export const getNotificationAudience = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdminSession();
  return fetchNotificationAudience();
});

export const sendNotification = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    const input = (data ?? {}) as { platform?: unknown; title?: unknown; body?: unknown };
    if (input.platform !== "android" && input.platform !== "ios" && input.platform !== "all") {
      throw new Error("Choose Android, iOS or both.");
    }
    const title = typeof input.title === "string" ? input.title.trim() : "";
    const body = typeof input.body === "string" ? input.body.trim() : "";
    if (!title || !body) throw new Error("Title and message are required.");
    if (title.length > 65) throw new Error("Title must be 65 characters or fewer.");
    if (body.length > 240) throw new Error("Message must be 240 characters or fewer.");
    const platform: NotificationPlatform = input.platform;
    return { platform, title, body };
  })
  .handler(async ({ data }) => {
    await requireAdminSession();
    return postNotification(data);
  });

export const getSupportThreads = createServerFn({ method: "GET" })
  .validator((data: unknown) => {
    const input = (data ?? {}) as { needsReply?: unknown };
    return { needsReply: input.needsReply === true };
  })
  .handler(async ({ data }) => {
    await requireAdminSession();
    return fetchSupportThreads(data.needsReply);
  });

export const getSupportThread = createServerFn({ method: "GET" })
  .validator((data: unknown) => {
    const input = (data ?? {}) as { uid?: unknown };
    const uid = typeof input.uid === "string" ? input.uid.trim() : "";
    if (!uid) throw new Error("uid is required.");
    return { uid };
  })
  .handler(async ({ data }) => {
    await requireAdminSession();
    return fetchSupportThread(data.uid);
  });

export const sendSupportReply = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    const input = (data ?? {}) as { uid?: unknown; text?: unknown };
    const uid = typeof input.uid === "string" ? input.uid.trim() : "";
    const text = typeof input.text === "string" ? input.text.trim() : "";
    if (!uid || !text) throw new Error("Write a reply first.");
    if (text.length > 2000) throw new Error("Reply must be 2000 characters or fewer.");
    return { uid, text };
  })
  .handler(async ({ data }) => {
    await requireAdminSession();
    return postSupportReply(data);
  });
