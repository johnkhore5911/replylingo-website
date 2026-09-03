import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { DailyTrendPoint } from "@/lib/analytics-types";
import { EmptyState } from "./AdminPrimitives";

const chartConfig = {
  appOpens: { label: "App opens", color: "var(--color-chart-1)" },
  signups: { label: "Signups", color: "var(--color-chart-2)" },
  translationsSucceeded: { label: "Translations", color: "var(--color-chart-4)" },
} satisfies ChartConfig;

function formatDayTick(day: string): string {
  const d = new Date(`${day}T00:00:00`);
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export function DailyTrendChart({ trend }: { trend: DailyTrendPoint[] }) {
  const hasAnyActivity = trend.some(
    (d) => d.appOpens > 0 || d.signups > 0 || d.translationsSucceeded > 0,
  );

  if (trend.length === 0 || !hasAnyActivity) {
    return <EmptyState message="No activity recorded yet in this date range." />;
  }

  return (
    <ChartContainer config={chartConfig} className="aspect-auto h-72 w-full">
      <LineChart data={trend} margin={{ left: 4, right: 12, top: 8 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickFormatter={formatDayTick}
          minTickGap={24}
        />
        <YAxis tickLine={false} axisLine={false} width={32} allowDecimals={false} />
        <ChartTooltip
          content={<ChartTooltipContent labelFormatter={(v) => formatDayTick(String(v))} />}
        />
        <Line
          dataKey="appOpens"
          type="monotone"
          stroke="var(--color-appOpens)"
          strokeWidth={2}
          dot={false}
        />
        <Line
          dataKey="signups"
          type="monotone"
          stroke="var(--color-signups)"
          strokeWidth={2}
          dot={false}
        />
        <Line
          dataKey="translationsSucceeded"
          type="monotone"
          stroke="var(--color-translationsSucceeded)"
          strokeWidth={2}
          dot={false}
        />
        <ChartLegend content={<ChartLegendContent />} />
      </LineChart>
    </ChartContainer>
  );
}
