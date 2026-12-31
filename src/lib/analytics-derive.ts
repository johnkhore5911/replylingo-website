import type { FunnelReport } from "./analytics-types";

export type FunnelStage = {
  key: string;
  label: string;
  count: number;
  pctOfTotal: number;
  dropOffCount: number;
  dropOffPct: number;
};

function pct(numerator: number, denominator: number): number {
  if (!denominator) return 0;
  return Math.round((numerator / denominator) * 1000) / 10;
}

function toStages(
  total: number,
  raw: Array<{ key: string; label: string; count: number }>,
): FunnelStage[] {
  const stages: FunnelStage[] = [];
  let previous: number | null = null;

  for (const step of raw) {
    const dropOffCount = previous === null ? 0 : Math.max(0, previous - step.count);
    const dropOffPct = previous === null ? 0 : pct(dropOffCount, previous);
    stages.push({
      key: step.key,
      label: step.label,
      count: step.count,
      pctOfTotal: pct(step.count, total),
      dropOffCount,
      dropOffPct,
    });
    previous = step.count;
  }

  return stages;
}

/** Paywall funnel: viewed -> tapped into a purchase -> actually bought.
 * Denominator is paywall views, not app opens, since the interesting
 * question here is "of people who saw the paywall, how many converted." */
export function buildMonetizationFunnel(report: FunnelReport): FunnelStage[] {
  const total = report.monetization.paywallViewed;
  return toStages(total, [
    { key: "paywall_viewed", label: "Paywall viewed", count: report.monetization.paywallViewed },
    { key: "purchase_started", label: "Tapped a plan", count: report.monetization.purchaseStarted },
    {
      // A free trial start is a conversion step but NOT a paid purchase, so
      // it is shown here as its own stage and never merged into revenue.
      key: "trial_or_purchase",
      label: "Started free trial or bought",
      count: (report.monetization.trialStarted ?? 0) + report.monetization.purchaseCompleted,
    },
  ]);
}

export function onboardingSlideNumbers(report: FunnelReport): number[] {
  return Object.keys(report.onboardingDropOff)
    .map((key) => Number(key.replace("slide_", "")))
    .filter((n) => Number.isFinite(n))
    .sort((a, b) => a - b);
}

export const KNOWN_FAILURE_LABELS: Record<string, string> = {
  invalid_audio: "Invalid audio",
  audio_too_long: "Audio too long",
  network_error: "Network error",
  authentication_error: "Authentication error",
  server_error: "Server error",
  timeout: "Timeout",
  whisper_error: "Whisper (transcription)",
  translation_error: "Translation (GPT)",
  google_tts_error: "Google Cloud TTS (voice)",
  elevenlabs_error: "ElevenLabs (voice fallback)",
  unknown_error: "Unknown error",
};

export function failureLabel(errorType: string): string {
  return KNOWN_FAILURE_LABELS[errorType] ?? errorType;
}
