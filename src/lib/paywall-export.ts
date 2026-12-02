import type {
  AiProvider,
  AiUsageReport,
  FunnelReport,
  PurchaseSurveyReport,
  TrafficReport,
} from "./analytics-types";
import { failureLabel } from "./analytics-derive";

export type PaywallPresetValue =
  | "today"
  | "yesterday"
  | "this-week"
  | "7d"
  | "2w"
  | "3w"
  | "4w"
  | "2m"
  | "3m";

export const PAYWALL_PRESETS: Array<{ value: PaywallPresetValue; label: string; days: number }> = [
  { value: "today", label: "Today", days: 1 },
  { value: "yesterday", label: "Yesterday", days: 1 },
  { value: "this-week", label: "This week (Mon – today)", days: 0 },
  { value: "7d", label: "Last 7 days", days: 7 },
  { value: "2w", label: "Last 2 weeks", days: 14 },
  { value: "3w", label: "Last 3 weeks", days: 21 },
  { value: "4w", label: "Last 4 weeks", days: 28 },
  { value: "2m", label: "Last 2 months", days: 60 },
  { value: "3m", label: "Last 3 months", days: 90 },
];

export type DayWindow = {
  key: string; // YYYY-MM-DD (local)
  label: string; // e.g. "Fri, Oct 23"
  isToday: boolean;
  from: string; // ISO
  to: string; // ISO
};

function dayKey(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

/** Local-day windows for a preset, newest first. */
export function daysForPreset(preset: PaywallPresetValue): DayWindow[] {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let count: number;
  let offset = 0;
  if (preset === "yesterday") {
    count = 1;
    offset = 1;
  } else if (preset === "this-week") {
    count = ((todayStart.getDay() + 6) % 7) + 1; // Monday = 1
  } else {
    count = PAYWALL_PRESETS.find((p) => p.value === preset)?.days ?? 1;
  }

  const windows: DayWindow[] = [];
  for (let i = offset; i < offset + count; i++) {
    const start = new Date(todayStart.getFullYear(), todayStart.getMonth(), todayStart.getDate() - i);
    const next = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 1);
    const isToday = i === 0;
    windows.push({
      key: dayKey(start),
      label: start.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }),
      isToday,
      from: start.toISOString(),
      to: (isToday ? now : new Date(next.getTime() - 1)).toISOString(),
    });
  }
  return windows;
}

export type PaywallDay = {
  window: DayWindow;
  funnel: FunnelReport;
  traffic: TrafficReport | null;
  survey: PurchaseSurveyReport | null;
};

const PROVIDERS: Array<[AiProvider, string]> = [
  ["groq", "Groq speech-to-text"],
  ["whisper", "OpenAI Whisper (backup)"],
  ["openai", "OpenAI translation"],
  ["google_tts", "Google TTS"],
  ["elevenlabs", "ElevenLabs"],
];

function pct(n: number): string {
  return `${n.toFixed(1)}%`;
}

function num(n: number): string {
  return n.toLocaleString();
}

function table(rows: string[][], headers?: string[]): string {
  const all = headers ? [headers, ...rows] : rows;
  if (all.length === 0) return "";
  const colCount = Math.max(...all.map((r) => r.length));
  const widths = Array.from({ length: colCount }, (_, col) =>
    Math.max(...all.map((r) => (r[col] ?? "").length)),
  );
  const line = (r: string[]) => r.map((c, i) => (c ?? "").padEnd(widths[i] ?? 0)).join("    ");
  const lines: string[] = [];
  if (headers) lines.push(line(headers));
  for (const r of rows) lines.push(line(r));
  return lines.join("\n");
}

function sortedEntries<T extends { count: number }>(rec: Record<string, T>) {
  return Object.entries(rec).sort((a, b) => b[1].count - a[1].count);
}

function buildDay(day: PaywallDay, ai: AiUsageReport | null): string {
  const { funnel: f, traffic: t, survey: s, window: w } = day;
  const out: string[] = [];
  const bar = "=".repeat(60);
  out.push(`${bar}\n${w.label}${w.isToday ? " (today, partial)" : ""}  [${w.key}]\n${bar}`);

  // Paywall KPIs
  out.push(
    table([
      ["Paywall viewed", num(f.monetization.paywallViewed)],
      [
        "Tapped a plan",
        `${num(f.monetization.purchaseStarted)}  (${pct(f.monetization.clickThroughRate)})`,
      ],
      [
        "Purchased",
        `${num(f.monetization.purchaseCompleted)}  (${pct(f.monetization.conversionRate)})`,
      ],
      ["Plan tap -> purchase", pct(f.monetization.purchaseSuccessRate)],
    ]),
  );

  // AI usage
  const aiDay = ai?.daily.find((d) => d.date === w.key);
  if (aiDay) {
    out.push(
      "AI usage (calls):\n" +
        table(
          [PROVIDERS.map(([k]) => num(aiDay.counts[k] ?? 0))],
          PROVIDERS.map(([, label]) => label),
        ),
    );
  }

  // Traffic
  if (t) {
    const channelRows = sortedEntries(
      Object.fromEntries(Object.entries(t.channels).map(([k, v]) => [k, { ...v, count: v.visitors }])),
    ).map(([name, c]) => [
      name,
      num(c.visitors),
      pct(c.visitorsPct),
      num(c.storeClickers),
      pct(c.clickRate),
    ]);
    const landing = sortedEntries(t.landingPages)
      .map(([path, c]) => `  ${path}  ${num(c.count)} (${pct(c.pct)} of visitors)`)
      .join("\n");
    const sources = Object.entries(t.sources)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => `  ${k}: ${num(v)} visits`)
      .join("\n");
    const stores = Object.entries(t.storeClicksByStore)
      .map(([k, v]) => `${k} ${num(v)}`)
      .join(" · ");
    out.push(
      [
        "Traffic sources (website):",
        table([
          ["Website visitors", num(t.totals.visitors)],
          ["Clicked a store button", `${num(t.totals.storeClickers)}  (${pct(t.totals.clickRate)})`],
        ]),
        channelRows.length > 0
          ? table(channelRows, ["Channel", "Visitors", "Share", "Store clicks", "Click rate"])
          : "No website visitors.",
        landing ? `Top landing pages:\n${landing}` : "",
        sources ? `Raw sources (utm_source / referrer):\n${sources}` : "",
        stores ? `Store clicks: ${stores}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    );
  }

  // Monetization by platform
  const platRows = Object.entries(f.monetizationByPlatform).map(([name, p]) => [
    name,
    num(p.users),
    `${num(p.paywallViewedUsers)} users / ${num(p.paywallViewedEvents)} views`,
    num(p.purchaseStartedUsers),
    num(p.purchaseCompletedUsers),
    num(p.purchaseFailedUsers),
    num(p.cancelledUsers),
    pct(p.conversionRate),
  ]);
  out.push(
    "Paywall by platform:\n" +
      (platRows.length > 0
        ? table(platRows, [
            "Platform",
            "Users (app opened)",
            "Paywall views",
            "Plan tap / checkout start",
            "Purchases",
            "Purchase failed",
            "Cancellations",
            "Conversion",
          ])
        : "No platform-tagged data."),
  );

  // Checkout survey
  if (s) {
    const reasons = sortedEntries(s.byReason)
      .filter(([, c]) => c.count > 0)
      .map(([k, c]) => `  ${k}: ${num(c.count)} (${pct(c.pct)})`)
      .join("\n");
    const notes = s.recentFeedback.map((n) => `  - [${n.platform}] ${n.reason}: ${n.text}`).join("\n");
    out.push(
      [
        "Why people don't subscribe (checkout survey):",
        `  Responses: ${num(s.totals.responses)} · answered when shown: ${pct(s.totals.responseRate)} (${num(s.totals.submitted)} of ${num(s.totals.shown)}) · written notes: ${num(s.totals.withFeedback)}`,
        reasons ? `Reasons:\n${reasons}` : "  No responses.",
        notes ? `Written notes:\n${notes}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    );
  }

  // Failures
  const failTotal = Object.values(f.failureBreakdown).reduce((a, b) => a + b, 0);
  out.push(
    failTotal > 0
      ? `Translation failures (${num(failTotal)} total):\n` +
          Object.entries(f.failureBreakdown)
            .sort((a, b) => b[1] - a[1])
            .map(([k, v]) => `  ${failureLabel(k)}: ${num(v)} (${pct((v / failTotal) * 100)})`)
            .join("\n")
      : "Translation failures: none",
  );

  // Platform success
  const platSuccess = Object.entries(f.platformBreakdown).map(([name, p]) => [
    name,
    num(p.appOpens),
    num(p.translationsAttempted),
    num(p.translationsSucceeded),
    pct(p.successRate),
  ]);
  out.push(
    "Platform:\n" +
      (platSuccess.length > 0
        ? table(platSuccess, ["Platform", "App opens", "Attempted", "Succeeded", "Success rate"])
        : "No data."),
  );

  return out.join("\n\n");
}

export function buildPaywallTextReport(
  days: PaywallDay[],
  ai: AiUsageReport | null,
  rangeLabel: string,
): string {
  const first = days[days.length - 1]?.window.key;
  const last = days[0]?.window.key;
  const totals = days.reduce(
    (a, d) => ({
      views: a.views + d.funnel.monetization.paywallViewed,
      taps: a.taps + d.funnel.monetization.purchaseStarted,
      bought: a.bought + d.funnel.monetization.purchaseCompleted,
    }),
    { views: 0, taps: 0, bought: 0 },
  );
  const header = [
    "REPLYLINGO — PAYWALL EXPORT (day by day, newest first)",
    `Generated: ${new Date().toLocaleString()}`,
    `Range: ${rangeLabel} (${first} -> ${last}, ${days.length} day${days.length === 1 ? "" : "s"})`,
    `Totals across range (sum of daily counts; users active on several days are counted once per day): paywall viewed ${num(totals.views)} · tapped a plan ${num(totals.taps)} · purchased ${num(totals.bought)}`,
  ].join("\n");
  return [header, ...days.map((d) => buildDay(d, ai))].join("\n\n\n") + "\n";
}

export function paywallReportFileName(rangeLabel: string): string {
  const slug = rangeLabel
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `replylingo-paywall-${slug}-${dayKey(new Date())}.txt`;
}
