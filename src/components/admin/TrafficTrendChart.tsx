import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/button";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { ADMIN_REPORT_QUERY } from "@/lib/admin-query";
import { getTrafficTrend } from "@/lib/analytics.functions";
import type { TrafficTrendGroup, TrafficTrendPoint } from "@/lib/analytics-types";
import { EmptyState, ErrorBanner, KpiCard } from "./AdminPrimitives";

const GROUPS: TrafficTrendGroup[] = ["chatgpt", "google", "direct", "other"];

const chartConfig = {
  chatgpt: { label: "ChatGPT", theme: { light: "#257de0", dark: "#338ced" } },
  google: { label: "Google", theme: { light: "#f47230", dark: "#e76624" } },
  direct: { label: "Direct", theme: { light: "#00b894", dark: "#00a888" } },
  other: { label: "Other", theme: { light: "#f2a600", dark: "#d28e05" } },
} satisfies ChartConfig;

type Unit = "day" | "week" | "month";
const RANGES: { label: string; unit: Unit; points: number }[] = [
  { label: "7 days", unit: "day", points: 7 },
  { label: "2 weeks", unit: "day", points: 14 },
  { label: "1 month", unit: "day", points: 30 },
  { label: "2 months", unit: "week", points: 9 },
  { label: "3 months", unit: "week", points: 13 },
  { label: "6 months", unit: "month", points: 6 },
  { label: "1 year", unit: "month", points: 12 },
];
const METRICS = [
  { value: "visitors", label: "Visitors" },
  { value: "clicks", label: "Store clicks" },
] as const;

function pointLabel(start: string, unit: Unit): string {
  const date = new Date(`${start}T00:00:00`);
  if (unit === "month")
    return date.toLocaleDateString(undefined, { month: "short", year: "numeric" });
  const short = date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  return unit === "week" ? `Week of ${short}` : short;
}

const shown = (value: number | null) => (value === null ? "–" : value.toLocaleString());

export function TrafficTrendChart() {
  const [range, setRange] = useState(RANGES[0]!);
  const [metric, setMetric] = useState<(typeof METRICS)[number]["value"]>("visitors");
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["admin-traffic-trend", tz],
    queryFn: () => getTrafficTrend({ data: { tz } }),
    ...ADMIN_REPORT_QUERY,
  });

  if (isError) {
    return (
      <ErrorBanner
        message={error instanceof Error ? error.message : "Failed to load the traffic graph."}
      />
    );
  }
  if (isLoading || !data) return <div className="h-96 animate-pulse rounded-2xl bg-muted/60" />;
  if (!data.since) return <EmptyState message="No website visits recorded yet." />;

  const points = data[range.unit].slice(-range.points);
  const chartData = points.map((p) => ({ start: p.start, ...p[metric] }));
  const today = data.day[data.day.length - 1];
  const yesterday = data.day[data.day.length - 2];
  const card = (label: string, group: TrafficTrendGroup, p: TrafficTrendPoint | undefined) => (
    <KpiCard
      label={label}
      value={shown(p?.visitors[group] ?? null)}
      subValue={`${shown(p?.clicks[group] ?? null)} store clicks`}
    />
  );

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {card("ChatGPT today so far", "chatgpt", today)}
        {card("ChatGPT yesterday", "chatgpt", yesterday)}
        {card("Google today so far", "google", today)}
        {card("Google yesterday", "google", yesterday)}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1" role="group" aria-label="Graph range">
          {RANGES.map((r) => (
            <Button
              key={r.label}
              size="sm"
              variant={r === range ? "default" : "outline"}
              aria-pressed={r === range}
              onClick={() => setRange(r)}
            >
              {r.label}
            </Button>
          ))}
        </div>
        <div className="flex gap-1" role="group" aria-label="What to count">
          {METRICS.map((m) => (
            <Button
              key={m.value}
              size="sm"
              variant={m.value === metric ? "default" : "outline"}
              aria-pressed={m.value === metric}
              onClick={() => setMetric(m.value)}
            >
              {m.label}
            </Button>
          ))}
        </div>
      </div>

      <ChartContainer config={chartConfig} className="aspect-auto h-72 w-full">
        <LineChart data={chartData} margin={{ left: 4, right: 16, top: 8 }}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="start"
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => pointLabel(String(v), range.unit === "week" ? "day" : range.unit)}
            minTickGap={24}
          />
          <YAxis tickLine={false} axisLine={false} width={36} allowDecimals={false} />
          <ChartTooltip
            content={
              <ChartTooltipContent labelFormatter={(v) => pointLabel(String(v), range.unit)} />
            }
          />
          {GROUPS.map((group) => (
            <Line
              key={group}
              dataKey={group}
              type="linear"
              stroke={`var(--color-${group})`}
              strokeWidth={2}
              dot={{ r: 4, strokeWidth: 0, fill: `var(--color-${group})` }}
              isAnimationActive={false}
            />
          ))}
          <ChartLegend content={<ChartLegendContent />} />
        </LineChart>
      </ChartContainer>

      <p className="text-xs text-muted-foreground">
        One point is one {range.unit}. The last {range.unit} isn&apos;t finished yet, so it looks
        lower. Tracking started on {pointLabel(data.since, "day")}.
      </p>

      <details className="rounded-xl border border-border/70 p-4 text-sm">
        <summary className="cursor-pointer font-medium text-foreground">Show as a table</summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/70 text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-2 py-2 font-medium">{range.unit}</th>
                {GROUPS.map((g) => (
                  <th key={g} className="px-2 py-2 text-right font-medium">
                    {chartConfig[g].label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...points].reverse().map((p) => (
                <tr key={p.start} className="border-b border-border/50 last:border-0">
                  <td className="whitespace-nowrap px-2 py-2">{pointLabel(p.start, range.unit)}</td>
                  {GROUPS.map((g) => (
                    <td key={g} className="px-2 py-2 text-right tabular-nums">
                      {shown(p[metric][g])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
