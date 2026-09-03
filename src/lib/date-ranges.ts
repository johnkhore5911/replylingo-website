export type DateRangePreset = "today" | "7d" | "30d" | "90d" | "all" | "custom";

export type DateRange = {
  preset: DateRangePreset;
  from: string; // ISO
  to: string; // ISO
};

const DAY_MS = 24 * 60 * 60 * 1000;

// Backend has no data before analytics shipped — 2 years back is a generous
// "all time" bound without needing an actual earliest-event lookup.
const ALL_TIME_DAYS = 730;

export function presetLabel(preset: DateRangePreset): string {
  switch (preset) {
    case "today":
      return "Today";
    case "7d":
      return "Last 7 days";
    case "30d":
      return "Last 30 days";
    case "90d":
      return "Last 90 days";
    case "all":
      return "All time";
    case "custom":
      return "Custom range";
  }
}

export function rangeForPreset(preset: Exclude<DateRangePreset, "custom">): DateRange {
  const now = new Date();
  const to = now.toISOString();

  if (preset === "today") {
    const start = new Date(now);
    start.setHours(0, 0, 0, 0);
    return { preset, from: start.toISOString(), to };
  }

  const daysBack =
    preset === "7d" ? 7 : preset === "30d" ? 30 : preset === "90d" ? 90 : ALL_TIME_DAYS;
  const from = new Date(now.getTime() - daysBack * DAY_MS).toISOString();
  return { preset, from, to };
}

export function customRange(fromDate: Date, toDate: Date): DateRange {
  return { preset: "custom", from: fromDate.toISOString(), to: toDate.toISOString() };
}

export function formatDateShort(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
