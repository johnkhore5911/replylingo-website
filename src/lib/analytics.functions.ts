import { createServerFn } from "@tanstack/react-start";
import { requireAdminSession } from "./adminAuth.server";
import { fetchAiUsage, fetchFunnelReport, fetchTrafficReport, fetchUserJourney } from "./analyticsApi.server";

export const getFunnelReport = createServerFn({ method: "GET" })
  .validator((data: unknown) => {
    const input = (data ?? {}) as { from?: unknown; to?: unknown };
    return {
      from: typeof input.from === "string" ? input.from : undefined,
      to: typeof input.to === "string" ? input.to : undefined,
    };
  })
  .handler(async ({ data }) => {
    await requireAdminSession();
    return fetchFunnelReport(data.from, data.to);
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
    const input = (data ?? {}) as { tz?: unknown };
    return { tz: typeof input.tz === "string" ? input.tz : undefined };
  })
  .handler(async ({ data }) => {
    await requireAdminSession();
    return fetchAiUsage(data.tz, "14");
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
