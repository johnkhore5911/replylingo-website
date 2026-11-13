import type { FunnelReport } from "./analytics-types";
import { RETENTION_DAY_ORDER } from "./analytics-types";
import { failureLabel, onboardingSlideNumbers } from "./analytics-derive";
import { formatDateShort } from "./date-ranges";

function pct(n: number): string {
  return `${n.toFixed(1)}%`;
}

function ratio(numerator: number, denominator: number): string {
  if (!denominator) return "0.0%";
  return pct((numerator / denominator) * 100);
}

function num(n: number): string {
  return n.toLocaleString();
}

function heading(title: string): string {
  const bar = "=".repeat(60);
  return `${bar}\n${title}\n${bar}`;
}

function table(rows: string[][], headers?: string[]): string {
  const all = headers ? [headers, ...rows] : rows;
  if (all.length === 0) return "";
  const colCount = Math.max(...all.map((r) => r.length));
  const widths = Array.from({ length: colCount }, (_, col) =>
    Math.max(...all.map((r) => (r[col] ?? "").length)),
  );
  const line = (r: string[]) => r.map((cell, i) => (cell ?? "").padEnd(widths[i] ?? 0)).join("   ");
  const lines: string[] = [];
  if (headers) {
    lines.push(line(headers));
    lines.push(widths.map((w) => "-".repeat(w)).join("   "));
  }
  for (const r of rows) lines.push(line(r));
  return lines.join("\n");
}

function sortByCountDesc<T extends { count: number }>(entries: Array<[string, T]>) {
  return [...entries].sort((a, b) => b[1].count - a[1].count);
}

export type ExportOptions = {
  includeAppContext: boolean;
  includePrompt: boolean;
};

function buildAppContextBlock(): string {
  return [
    heading("ABOUT THE APP"),
    [
      "Name: ReplyLingo",
      "Website: https://www.replylingo.com",
      "iOS App Store: https://apps.apple.com/in/app/replylingo-voice-translator/id6796236720",
      "Google Play: https://play.google.com/store/apps/details?id=com.johnnykhore.replylingo",
      "",
      "What it does: ReplyLingo is an AI voice-message translator for WhatsApp and other",
      "messaging apps. A user shares a voice note into ReplyLingo and it transcribes,",
      "translates, and speaks it back in the user's own language in seconds — then",
      "translates and speaks the user's recorded reply back in the sender's language too.",
      "Supports 100+ languages. Free to start: 3 free translations, reset every week; a Pro",
      "subscription removes the limit. Voice notes and transcripts are processed",
      "transiently (via OpenAI and Google Cloud) and not stored server-side.",
    ].join("\n"),
  ].join("\n\n");
}

/**
 * Builds a plain-text snapshot of the funnel report, formatted to be pasted
 * directly into another LLM's chat for analysis. Optionally includes an
 * "about the app" block (so a fresh AI conversation has product context)
 * and a ready-made analysis prompt at the end.
 */
export function buildAnalyticsTextReport(
  report: FunnelReport,
  rangeLabel: string,
  options: ExportOptions,
): string {
  const sections: string[] = [];
  const generatedAt = new Date();
  const from = formatDateShort(report.range.from);
  const to = formatDateShort(report.range.to);

  sections.push(
    [
      "REPLYLINGO — ANALYTICS DATA EXPORT",
      `Generated: ${generatedAt.toLocaleString()}`,
      `Range: ${rangeLabel} (${from} -> ${to})`,
    ].join("\n"),
  );

  if (options.includeAppContext) {
    sections.push(buildAppContextBlock());
  }

  // Overview
  sections.push(
    [
      heading("OVERVIEW"),
      table([
        ["Total users (app opened)", num(report.totals.appOpened)],
        [
          "App opens (total)",
          `${num(report.totals.appOpensTotal)}  (${num(report.totals.firstTimeOpens)} first-time, ${num(report.totals.returningOpens)} returning)`,
        ],
        [
          "Onboarding started",
          `${num(report.totals.onboardingStarted)}  (${ratio(report.totals.onboardingStarted, report.totals.appOpened)} of app opens)`,
        ],
        [
          "Onboarding completed",
          `${num(report.totals.onboardingCompleted)}  (${pct(report.onboardingCompletionRate)} completion rate)`,
        ],
        ["Signup page reached", num(report.signup.reached)],
        [
          "Signed up",
          `${num(report.signup.completed)}  (${pct(report.signup.completionRate)} of signup page)`,
        ],
        [
          "Translation attempts",
          `${num(report.coreProduct.translationEvents.attempts)}  (${num(report.coreProduct.translationAttempted)} users)`,
        ],
        [
          "Successful translations",
          `${num(report.coreProduct.translationEvents.succeeded)}  (${num(report.coreProduct.translationSucceeded)} users)`,
        ],
        [
          "Failed translations",
          `${num(report.coreProduct.translationEvents.failed)}  (${num(report.coreProduct.translationFailed)} users)`,
        ],
        [
          "Attempts with no outcome (limit reached / app closed)",
          num(report.coreProduct.translationEvents.noOutcome),
        ],
        [
          "Translation success rate (of finished attempts)",
          pct(report.coreProduct.translationEvents.successRate),
        ],
        [
          "Sample demo runs (excluded from the above)",
          `${num(report.coreProduct.translationEvents.sampleRuns)}  (${num(report.coreProduct.translationEvents.sampleUsers)} users)`,
        ],
      ]),
    ].join("\n\n"),
  );

  // Daily trend
  if (report.dailyTrend.length > 0) {
    sections.push(
      [
        heading("DAILY TREND"),
        table(
          report.dailyTrend.map((d) => [
            d.date,
            num(d.appOpens),
            num(d.signups),
            num(d.translationsSucceeded),
          ]),
          ["Date", "App Opens", "Signups", "Successful Translations"],
        ),
      ].join("\n\n"),
    );
  }

  // Activation funnel
  {
    const total = report.totals.appOpened;
    const slide = (n: number) => report.onboardingDropOff[`slide_${n}`]?.completed ?? 0;
    const steps: Array<{ label: string; count: number }> = [
      { label: "App opened", count: report.totals.appOpened },
      { label: "Onboarding started", count: report.totals.onboardingStarted },
      ...onboardingSlideNumbers(report).map((n) => ({
        label: `Onboarding screen ${n} completed`,
        count: slide(n),
      })),
      { label: "Onboarding completed", count: report.totals.onboardingCompleted },
      { label: "Signup page reached", count: report.signup.reached },
      { label: "Signed up", count: report.signup.completed },
      { label: "Translate/Record used", count: report.coreProduct.translateScreenReached },
      { label: "Audio selected", count: report.coreProduct.audioSelected },
      { label: "Translation started", count: report.coreProduct.translationAttempted },
      { label: "Translation succeeded", count: report.coreProduct.translationSucceeded },
    ];
    let previous: number | null = null;
    const rows = steps.map((s) => {
      const dropOff = previous === null ? 0 : Math.max(0, previous - s.count);
      const dropOffPct = previous === null ? "-" : ratio(dropOff, previous);
      previous = s.count;
      return [
        s.label,
        num(s.count),
        ratio(s.count, total),
        previous === null ? "-" : `${num(dropOff)} (${dropOffPct})`,
      ];
    });
    sections.push(
      [
        heading("ACTIVATION FUNNEL (app open -> first successful translation)"),
        table(rows, ["Stage", "Count", "% of Total", "Drop-off vs. prev. stage"]),
      ].join("\n\n"),
    );
  }

  // Onboarding breakdown
  {
    const rows = onboardingSlideNumbers(report).map((n) => {
      const s = report.onboardingDropOff[`slide_${n}`];
      if (!s) return [`Screen ${n}`, "-", "-", "-", "-"];
      const skipped = Math.max(0, s.reached - s.completed);
      return [
        `Screen ${n}`,
        num(s.reached),
        num(s.completed),
        pct(s.completedPct),
        `${num(skipped)} (${ratio(skipped, s.reached)})`,
      ];
    });
    sections.push(
      [
        heading("ONBOARDING BREAKDOWN"),
        table(rows, ["Screen", "Viewed", "Completed", "Completed %", "Skipped"]),
      ].join("\n\n"),
    );
  }

  // Signup breakdown
  {
    const rows = sortByCountDesc(Object.entries(report.signup.byMethod)).map(([method, s]) => [
      method,
      num(s.count),
      pct(s.pct),
    ]);
    sections.push(
      [
        heading("SIGNUP BREAKDOWN"),
        `Signup page reached: ${num(report.signup.reached)}   Signed up: ${num(report.signup.completed)}   Completion rate: ${pct(report.signup.completionRate)}`,
        rows.length > 0
          ? "\nBy method:\n" + table(rows, ["Method", "Count", "%"])
          : "No signup method data.",
      ].join("\n"),
    );
  }

  // Permissions
  {
    const rows = Object.entries(report.permissions).map(([name, p]) => [
      name,
      num(p.shown),
      `${num(p.granted)} (${pct(p.grantedPct)})`,
      `${num(p.denied)} (${pct(p.deniedPct)})`,
    ]);
    sections.push(
      [
        heading("PERMISSIONS"),
        rows.length > 0
          ? table(rows, ["Permission", "Shown", "Granted", "Denied"])
          : "No permission prompt data.",
      ].join("\n\n"),
    );
  }

  // Core product / translate screen engagement
  sections.push(
    [
      heading("CORE PRODUCT ENGAGEMENT"),
      table([
        ["Translate screen reached", num(report.translateScreenEngagement.screenReached)],
        [
          "Sample tapped",
          `${num(report.translateScreenEngagement.sampleTapped)}  (${pct(report.translateScreenEngagement.sampleTappedPct)})`,
        ],
        [
          "Tutorial tapped",
          `${num(report.translateScreenEngagement.tutorialTapped)}  (${pct(report.translateScreenEngagement.tutorialTappedPct)})`,
        ],
        ["Record screen reached", num(report.recordUsage.reached)],
        [
          "Audio selected",
          `${num(report.recordUsage.audioSelected)}  (${pct(report.recordUsage.audioSelectedPct)})`,
        ],
        ["Translation started", num(report.recordUsage.translationStarted)],
        [
          "Translation succeeded",
          `${num(report.recordUsage.translationSucceeded)}  (${pct(report.recordUsage.successRate)} success rate)`,
        ],
      ]),
    ].join("\n\n"),
  );

  // Monetization
  {
    const viewRows = sortByCountDesc(Object.entries(report.monetization.viewsBySource)).map(
      ([source, s]) => [source, num(s.count), pct(s.pct)],
    );
    const failureRows = sortByCountDesc(Object.entries(report.monetization.failuresByType)).map(
      ([type, s]) => [type, num(s.count), pct(s.pct)],
    );
    sections.push(
      [
        heading("MONETIZATION"),
        table([
          ["Paywall viewed", num(report.monetization.paywallViewed)],
          [
            "Tapped a plan",
            `${num(report.monetization.purchaseStarted)}  (${pct(report.monetization.clickThroughRate)} click-through)`,
          ],
          [
            "Purchase completed",
            `${num(report.monetization.purchaseCompleted)}  (${pct(report.monetization.conversionRate)} conversion of views)`,
          ],
          ["Purchase success rate (of started)", pct(report.monetization.purchaseSuccessRate)],
          ["Purchase failed", num(report.monetization.purchaseFailed)],
          ["Restore purchase", num(report.monetization.restorePurchase)],
        ]),
        viewRows.length > 0
          ? "\nPaywall views by source:\n" + table(viewRows, ["Source", "Count", "%"])
          : "",
        failureRows.length > 0
          ? "\nPurchase failures by type:\n" + table(failureRows, ["Type", "Count", "%"])
          : "",
      ]
        .filter(Boolean)
        .join("\n\n"),
    );
  }

  // Trials & subscriptions (RevenueCat webhook events)
  {
    const sub = report.subscriptions;
    if (sub) {
      const rows = Object.entries(sub.byPlatformPlan).map(([key, s]) => [
        key,
        num(s.sub_trial_started),
        num(s.activeTrials),
        num(s.sub_trial_cancelled),
        num(s.sub_trial_expired),
        num(s.sub_trial_converted),
        pct(s.trialToPaidRate),
        num(s.sub_paid_started),
        num(s.sub_renewed),
        "$" + s.revenueUsd.toFixed(2),
      ]);
      sections.push(
        [
          heading("TRIALS & SUBSCRIPTIONS"),
          table(
            [
              ["Trials started", num(sub.totals["sub_trial_started"]?.users ?? 0)],
              ["Active trials now", num(sub.activeTrials) + " (" + num(sub.activeTrialsWillConvert) + " will convert)"],
              ["Trial -> paid", pct(sub.rates.trialToPaid) + " (" + pct(sub.rates.trialToPaidResolved) + " of finished trials)"],
              ["Revenue (paid only, USD)", "$" + sub.revenueUsd.toFixed(2)],
            ],
            ["Metric", "Value"],
          ),
          rows.length > 0
            ? table(rows, [
                "Platform:Plan",
                "Trials Started",
                "Active Trials",
                "Trial Cancelled",
                "Trial Expired",
                "Trial Converted",
                "Trial->Paid",
                "Paid Starts",
                "Renewals",
                "Revenue",
              ])
            : "No trial or subscription events in this range.",
          "Note: a free trial is never counted as a purchase or revenue. Source: RevenueCat webhook.",
        ].join("\n\n"),
      );
    }
  }

  // Monetization by platform
  {
    const rows = Object.entries(report.monetizationByPlatform).map(([key, s]) => [
      key,
      num(s.users),
      `${num(s.paywallViewedUsers)} users / ${num(s.paywallViewedEvents)} views`,
      num(s.purchaseStartedUsers),
      num(s.purchaseCompletedUsers),
      num(s.purchaseFailedUsers),
      num(s.cancelledUsers),
      pct(s.conversionRate),
    ]);
    sections.push(
      [
        heading("MONETIZATION BY PLATFORM"),
        rows.length > 0
          ? table(rows, [
              "Platform",
              "Users",
              "Paywall Views",
              "Plan Tap/Checkout Start",
              "Purchases",
              "Purchase Failed",
              "Cancellations",
              "Conversion Rate",
            ])
          : "No platform-tagged monetization data.",
        'Note: "Plan tap / checkout start" is one merged metric — the app fires a single',
        "purchase_started event when the buy button is tapped, with no separate plan-card-selection",
        "event. All counts are unique users except paywall views, which also show raw view-event counts.",
      ].join("\n\n"),
    );
  }

  // Failure breakdown
  {
    const total = Object.values(report.failureBreakdown).reduce((a, b) => a + b, 0);
    const rows = Object.entries(report.failureBreakdown)
      .sort((a, b) => b[1] - a[1])
      .map(([type, count]) => [failureLabel(type), num(count), ratio(count, total)]);
    sections.push(
      [
        heading("TRANSLATION FAILURES (pipeline breakdown)"),
        rows.length > 0
          ? table(rows, ["Failure type", "Count", "% of failures"])
          : "No translation failures in this range.",
      ].join("\n\n"),
    );
  }

  // Platform & version
  {
    const platformRows = Object.entries(report.platformBreakdown).map(([name, s]) => [
      name,
      num(s.appOpens),
      num(s.translationsAttempted),
      num(s.translationsSucceeded),
      pct(s.successRate),
    ]);
    const versionRows = Object.entries(report.versionBreakdown).map(([name, s]) => [
      name,
      num(s.appOpens),
      num(s.translationsAttempted),
      num(s.translationsSucceeded),
      pct(s.successRate),
    ]);
    sections.push(
      [
        heading("PLATFORM & VERSION"),
        "By platform:\n" +
          (platformRows.length > 0
            ? table(platformRows, [
                "Platform",
                "App Opens",
                "Attempts",
                "Succeeded",
                "Success Rate",
              ])
            : "No data."),
        "\nBy app version:\n" +
          (versionRows.length > 0
            ? table(versionRows, ["Version", "App Opens", "Attempts", "Succeeded", "Success Rate"])
            : "No data."),
      ].join("\n\n"),
    );
  }

  // Retention
  {
    const rows: string[][] = [];
    for (const d of RETENTION_DAY_ORDER) {
      const r = report.retention[d];
      if (!r) continue;
      rows.push([d.toUpperCase(), num(r.eligible), num(r.returned), pct(r.pct)]);
    }
    sections.push(
      [
        heading("RETENTION"),
        rows.length > 0
          ? table(rows, ["Day", "Eligible", "Returned", "% Returned"])
          : "No retention data for this range.",
      ].join("\n\n"),
    );
  }

  // Prompt for the AI model reading this file
  if (options.includePrompt) {
    sections.push(
      [
        heading("PROMPT — PASTE THIS WHOLE FILE INTO YOUR AI MODEL"),
        [
          "You are a product growth analyst reviewing exported analytics data for",
          "ReplyLingo" +
            (options.includeAppContext
              ? ' (see "ABOUT THE APP" above for what it is, its website, and its App Store / Google Play listings).'
              : ", an AI voice-message translator app for WhatsApp and other messaging apps."),
          "Everything above this line is a real data export from the ReplyLingo admin",
          `dashboard, covering: ${rangeLabel} (${from} to ${to}).`,
          "",
          "My main question: my sales/revenue are not growing the way I want. Using ONLY",
          "the numbers above, help me understand why, and answer:",
          "1. Revenue trend: based on the daily trend and monetization numbers, is growth",
          "   flat, declining, or growing too slowly — and at which stage (traffic, signup,",
          "   activation, or paywall conversion) is the trend actually breaking down?",
          "2. Root cause: what is the single most likely reason sales aren't increasing —",
          "   e.g. not enough app opens, a funnel drop-off before the paywall, a weak",
          "   paywall conversion rate, high purchase failures, poor retention/repeat usage,",
          "   or a reliability problem (failed translations) driving churn? Point to the",
          "   exact numbers that support your answer.",
          "3. Funnel health: where are the largest drop-offs across onboarding, signup, and",
          "   first translation, and which single fix would move the needle most on sales?",
          "4. Monetization detail: how is paywall click-through, conversion, and purchase",
          "   failure/restore rate trending, and where is the biggest revenue leak?",
          "5. Reliability: what does the translation failure breakdown say about pipeline",
          "   health (transcription vs. translation vs. voice generation vs. network), and",
          "   is that likely hurting retention, reviews, or willingness to pay?",
          "6. Retention: how do D1/D7/D30 compare to typical consumer mobile app benchmarks,",
          "   and what does that imply about repeat usage and lifetime value?",
          "7. Platform/version: is any platform or app version notably underperforming?",
          "8. Give me 3 concrete, prioritized action items for this week to move sales up,",
          "   each tied to a specific number from the data above — no generic advice.",
        ].join("\n"),
      ].join("\n\n"),
    );
  }

  return sections.join("\n\n\n");
}

export function analyticsReportFileName(rangeLabel: string): string {
  const slug = rangeLabel
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const date = new Date().toISOString().slice(0, 10);
  return `replylingo-analytics-${slug}-${date}.txt`;
}
