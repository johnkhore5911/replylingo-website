import type { FunnelReport } from "@/lib/analytics-types";
import { failureLabel } from "@/lib/analytics-derive";
import { EmptyState, StatBar } from "./AdminPrimitives";

export function FailureBreakdown({ report }: { report: FunnelReport }) {
  const entries = Object.entries(report.failureBreakdown)
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1]);

  const total = entries.reduce((sum, [, count]) => sum + count, 0);

  if (entries.length === 0) {
    return <EmptyState message="No translation failures recorded in this date range. 🎉" />;
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-xl bg-muted/60 px-4 py-3 text-sm">
        <span className="font-semibold text-foreground">{total.toLocaleString()}</span>{" "}
        <span className="text-muted-foreground">
          total failed audio uploads / translations in this range
        </span>
      </div>
      <div className="flex flex-col gap-3">
        {entries.map(([errorType, count]) => (
          <StatBar
            key={errorType}
            label={failureLabel(errorType)}
            count={count}
            pct={total > 0 ? (count / total) * 100 : 0}
            barColorClassName="bg-destructive"
            detail="of failures"
          />
        ))}
      </div>
    </div>
  );
}
