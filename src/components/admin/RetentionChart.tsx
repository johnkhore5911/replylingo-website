import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { FunnelReport } from "@/lib/analytics-types";
import { RETENTION_DAY_ORDER } from "@/lib/analytics-types";
import { EmptyState } from "./AdminPrimitives";

const chartConfig = {
  pct: { label: "Retention", color: "var(--color-chart-1)" },
} satisfies ChartConfig;

export function RetentionChart({ retention }: { retention: FunnelReport["retention"] }) {
  const data = RETENTION_DAY_ORDER.map((key) => {
    const bucket = retention[key];
    return {
      day: key.toUpperCase(),
      pct: bucket?.pct ?? 0,
      eligible: bucket?.eligible ?? 0,
      returned: bucket?.returned ?? 0,
    };
  });

  const hasEligibleCohort = data.some((d) => d.eligible > 0);

  if (!hasEligibleCohort) {
    return (
      <EmptyState message="No cohort is old enough yet in this range to measure retention (e.g. D30 needs users who first opened the app 30+ days ago)." />
    );
  }

  return (
    <ChartContainer config={chartConfig} className="aspect-auto h-64 w-full">
      <BarChart data={data} margin={{ left: 4, right: 4, top: 8 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="day" tickLine={false} axisLine={false} />
        <YAxis
          tickLine={false}
          axisLine={false}
          width={36}
          tickFormatter={(v: number) => `${v}%`}
          domain={[0, (max: number) => Math.max(10, Math.ceil(max / 10) * 10)]}
        />
        <ChartTooltip
          content={
            <ChartTooltipContent
              formatter={(value, _name, item) => {
                const row = item.payload as { returned: number; eligible: number };
                return `${value}% (${row.returned}/${row.eligible} users)`;
              }}
            />
          }
        />
        <Bar dataKey="pct" fill="var(--color-pct)" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}
