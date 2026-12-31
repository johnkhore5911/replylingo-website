import { useQuery } from "@tanstack/react-query";
import { ADMIN_REPORT_QUERY } from "@/lib/admin-query";
import { getAiUsage } from "@/lib/analytics.functions";
import type { AiCounts, AiProvider } from "@/lib/analytics-types";
import { cn } from "@/lib/utils";
import { EmptyState, ErrorBanner } from "./AdminPrimitives";

const PROVIDERS: { key: AiProvider; label: string; dot: string }[] = [
  { key: "groq", label: "Groq speech-to-text", dot: "bg-rose-500" },
  { key: "whisper", label: "OpenAI Whisper (backup)", dot: "bg-sky-500" },
  { key: "openai", label: "OpenAI translation", dot: "bg-emerald-500" },
  { key: "google_tts", label: "Google TTS", dot: "bg-amber-500" },
  { key: "elevenlabs", label: "ElevenLabs", dot: "bg-violet-500" },
];

const PERIODS: { key: "today" | "yesterday" | "last7Days"; label: string }[] = [
  { key: "today", label: "Today" },
  { key: "yesterday", label: "Yesterday" },
  { key: "last7Days", label: "Last 7 days" },
];

function formatDay(iso: string): string {
  // iso is YYYY-MM-DD in the report's timezone; render without tz shifting.
  const [y = 1970, m = 1, d = 1] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

const n = (v: number) => v.toLocaleString();

export function AiUsageSection() {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["admin-ai-usage", tz],
    queryFn: () => getAiUsage({ data: { tz } }),
    ...ADMIN_REPORT_QUERY,
  });

  if (isError) {
    return (
      <ErrorBanner
        message={error instanceof Error ? error.message : "Failed to load AI usage."}
      />
    );
  }
  if (isLoading || !data) {
    return <div className="h-40 animate-pulse rounded-2xl bg-muted/60" />;
  }

  const total = (c: AiCounts) => PROVIDERS.reduce((s, p) => s + (c[p.key] ?? 0), 0);
  const hasAny = data.daily.some((d) => total(d.counts) > 0);

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {PERIODS.map((period) => {
          const counts = data[period.key];
          return (
            <div key={period.key} className="rounded-xl border border-border/70 p-4">
              <div className="mb-3 flex items-baseline justify-between">
                <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {period.label}
                </span>
                <span className="text-xs text-muted-foreground">{n(total(counts))} calls</span>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                {PROVIDERS.map((p) => (
                  <div key={p.key}>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <span className={cn("h-2 w-2 rounded-full", p.dot)} />
                      {p.label}
                    </div>
                    <div className="text-2xl font-bold tracking-tight text-foreground">
                      {n(counts[p.key] ?? 0)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {!hasAny ? (
        <EmptyState message="No AI calls recorded yet — counts start from the first translation after deploy." />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border/70">
          <table className="w-full min-w-[520px] text-sm">
            <thead>
              <tr className="border-b border-border/70 bg-muted/40 text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-4 py-2.5 font-medium">Day</th>
                {PROVIDERS.map((p) => (
                  <th key={p.key} className="px-4 py-2.5 text-right font-medium">
                    {p.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.daily.map((d, i) => (
                <tr
                  key={d.date}
                  className={cn(
                    "border-b border-border/50 last:border-0",
                    i === 0 && "bg-primary/5",
                  )}
                >
                  <td className="px-4 py-2.5 font-medium text-foreground">
                    {formatDay(d.date)}
                    {i === 0 ? (
                      <span className="ml-2 text-xs font-normal text-muted-foreground">today</span>
                    ) : null}
                  </td>
                  {PROVIDERS.map((p) => (
                    <td key={p.key} className="px-4 py-2.5 text-right tabular-nums text-foreground">
                      {n(d.counts[p.key] ?? 0)}
                      {(d.failed[p.key] ?? 0) > 0 ? (
                        <span className="ml-1 text-xs text-destructive">
                          ({d.failed[p.key]} failed)
                        </span>
                      ) : null}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="text-xs text-muted-foreground">
        Counts every call sent to each provider (including failed ones). Days are in {data.timezone}.
        Tracking began when this feature was deployed.
      </p>
    </div>
  );
}
