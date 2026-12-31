import { useQuery } from "@tanstack/react-query";
import { ADMIN_REPORT_QUERY } from "@/lib/admin-query";
import { getTrafficReport } from "@/lib/analytics.functions";
import type { DateRange } from "@/lib/date-ranges";
import { EmptyState, ErrorBanner, KpiCard, StatBar } from "./AdminPrimitives";
import { TrafficTrendChart } from "./TrafficTrendChart";

const CHANNEL_LABELS: Record<string, string> = {
  chatgpt: "ChatGPT",
  perplexity: "Perplexity",
  gemini: "Gemini",
  claude: "Claude",
  copilot: "Copilot",
  other_ai: "Other AI assistants",
  google: "Google search",
  bing: "Bing search",
  other_search: "Other search",
  social: "Social",
  other: "Other referrals",
  direct: "Direct / unknown",
};

const AI_CHANNELS = new Set(["chatgpt", "perplexity", "gemini", "claude", "copilot", "other_ai"]);

export function TrafficSourcesSection({ dateRange }: { dateRange: DateRange }) {
  return (
    <div className="flex flex-col gap-8">
      <TrafficTrendChart />
      <TrafficTables dateRange={dateRange} />
    </div>
  );
}

function TrafficTables({ dateRange }: { dateRange: DateRange }) {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["admin-traffic", dateRange.from, dateRange.to],
    queryFn: () => getTrafficReport({ data: { from: dateRange.from, to: dateRange.to } }),
    ...ADMIN_REPORT_QUERY,
  });

  if (isError) {
    return (
      <ErrorBanner
        message={error instanceof Error ? error.message : "Failed to load traffic sources."}
      />
    );
  }
  if (isLoading || !data) return <EmptyState message="Loading…" />;
  if (data.totals.visitors === 0) {
    return <EmptyState message="No website visits recorded in this date range yet." />;
  }

  const channels = Object.entries(data.channels).sort((a, b) => b[1].visitors - a[1].visitors);
  const aiVisitors = channels
    .filter(([key]) => AI_CHANNELS.has(key))
    .reduce((sum, [, s]) => sum + s.visitors, 0);
  const aiClickers = channels
    .filter(([key]) => AI_CHANNELS.has(key))
    .reduce((sum, [, s]) => sum + s.storeClickers, 0);
  const landing = Object.entries(data.landingPages)
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 8);
  const sources = Object.entries(data.sources)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <KpiCard label="Website visitors" value={data.totals.visitors.toLocaleString()} />
        <KpiCard
          label="Clicked a store button"
          value={data.totals.storeClickers.toLocaleString()}
          subValue={`${data.totals.clickRate.toFixed(1)}%`}
          trend="up"
        />
        <KpiCard
          label="From AI assistants"
          value={aiVisitors.toLocaleString()}
          subValue={`${data.totals.visitors ? ((aiVisitors / data.totals.visitors) * 100).toFixed(1) : "0.0"}%`}
        />
        <KpiCard label="AI visitors who clicked" value={aiClickers.toLocaleString()} />
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">Visitors by channel</h3>
        <div className="overflow-x-auto rounded-xl border border-border/70">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/70 text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-4 py-2.5 font-medium">Channel</th>
                <th className="px-4 py-2.5 text-right font-medium">Visitors</th>
                <th className="px-4 py-2.5 text-right font-medium">Share</th>
                <th className="px-4 py-2.5 text-right font-medium">Store clicks</th>
                <th className="px-4 py-2.5 text-right font-medium">Click rate</th>
              </tr>
            </thead>
            <tbody>
              {channels.map(([key, s]) => (
                <tr key={key} className="border-b border-border/50 last:border-0">
                  <td className="px-4 py-2.5 font-medium text-foreground">
                    {CHANNEL_LABELS[key] ?? key}
                  </td>
                  <td className="px-4 py-2.5 text-right">{s.visitors.toLocaleString()}</td>
                  <td className="px-4 py-2.5 text-right text-muted-foreground">
                    {s.visitorsPct.toFixed(1)}%
                  </td>
                  <td className="px-4 py-2.5 text-right">{s.storeClickers.toLocaleString()}</td>
                  <td className="px-4 py-2.5 text-right text-muted-foreground">
                    {s.clickRate.toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="mb-3 text-sm font-semibold text-foreground">Top landing pages</h3>
          <div className="rounded-xl border border-border/70 p-4">
            <div className="flex flex-col gap-3">
              {landing.map(([page, stats]) => (
                <StatBar
                  key={page}
                  label={page}
                  count={stats.count}
                  pct={stats.pct}
                  detail="of visitors"
                />
              ))}
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-foreground">
            Raw sources (utm_source / referrer)
          </h3>
          <div className="rounded-xl border border-border/70 p-4">
            <ul className="flex flex-col gap-2 text-sm">
              {sources.map(([source, count]) => (
                <li key={source} className="flex justify-between gap-3">
                  <span className="truncate font-medium text-foreground">{source}</span>
                  <span className="text-muted-foreground">{count.toLocaleString()} visits</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">
              Store clicks:{" "}
              {Object.entries(data.storeClicksByStore)
                .map(([store, n]) => `${store === "app_store" ? "App Store" : "Google Play"} ${n}`)
                .join(" · ") || "none yet"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
