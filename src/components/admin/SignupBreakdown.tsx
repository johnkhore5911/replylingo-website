import { Cell, Pie, PieChart } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { FunnelReport } from "@/lib/analytics-types";
import { EmptyState } from "./AdminPrimitives";

const METHOD_LABELS: Record<string, string> = {
  google: "Google",
  apple: "Apple",
  guest: "Guest",
};

const METHOD_COLORS = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
];

export function SignupBreakdown({ report }: { report: FunnelReport }) {
  const methods = Object.entries(report.signup.byMethod).sort((a, b) => b[1].count - a[1].count);

  if (methods.length === 0) {
    return <EmptyState message="No completed signups in this date range yet." />;
  }

  const chartConfig = methods.reduce<ChartConfig>((config, [method], index) => {
    config[method] = {
      label: METHOD_LABELS[method] ?? method,
      color: METHOD_COLORS[index % METHOD_COLORS.length] ?? "var(--color-chart-5)",
    };
    return config;
  }, {});

  const chartData = methods.map(([method, stats]) => ({
    method,
    label: METHOD_LABELS[method] ?? method,
    count: stats.count,
    pct: stats.pct,
  }));

  return (
    <div className="grid items-center gap-6 sm:grid-cols-[220px_1fr]">
      <ChartContainer config={chartConfig} className="mx-auto aspect-square h-48 w-48">
        <PieChart>
          <ChartTooltip content={<ChartTooltipContent nameKey="method" hideLabel />} />
          <Pie
            data={chartData}
            dataKey="count"
            nameKey="method"
            innerRadius={48}
            outerRadius={80}
            strokeWidth={2}
          >
            {chartData.map((entry) => (
              <Cell key={entry.method} fill={`var(--color-${entry.method})`} />
            ))}
          </Pie>
        </PieChart>
      </ChartContainer>

      <div className="flex flex-col gap-3">
        {chartData.map((entry) => (
          <div key={entry.method} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 font-medium text-foreground">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: chartConfig[entry.method]?.color }}
              />
              {entry.label}
            </span>
            <span className="text-muted-foreground">
              <span className="font-semibold text-foreground">{entry.count.toLocaleString()}</span>{" "}
              · {entry.pct}%
            </span>
          </div>
        ))}
        <p className="mt-2 border-t border-border pt-3 text-sm text-muted-foreground">
          Of {report.signup.reached.toLocaleString()} people who reached the signup page:{" "}
          <span className="font-semibold text-foreground">
            {report.signup.signedUpFromPage.toLocaleString()} signed up (
            {report.signup.completionRate.toFixed(1)}%)
          </span>
          , {report.signup.loggedInFromPage.toLocaleString()} logged back in,{" "}
          {report.signup.leftFromPage.toLocaleString()} left.
        </p>
      </div>
    </div>
  );
}
