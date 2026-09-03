import { ArrowDown } from "lucide-react";
import type { FunnelStage } from "@/lib/analytics-derive";
import { cn } from "@/lib/utils";

export function FunnelStages({ stages }: { stages: FunnelStage[] }) {
  const maxCount = Math.max(1, ...stages.map((s) => s.count));

  return (
    <div className="flex flex-col">
      {stages.map((stage, index) => {
        const widthPct = Math.max(4, (stage.count / maxCount) * 100);
        const isFirst = index === 0;
        const heavyDropOff = stage.dropOffPct >= 40;

        return (
          <div key={stage.key}>
            {!isFirst && (
              <div className="flex items-center gap-2 py-1.5 pl-1 text-xs text-muted-foreground">
                <ArrowDown className="h-3.5 w-3.5 shrink-0" />
                {stage.dropOffCount > 0 ? (
                  <span className={cn(heavyDropOff && "font-semibold text-destructive")}>
                    −{stage.dropOffCount.toLocaleString()} dropped off (
                    {stage.dropOffPct.toFixed(1)}%)
                  </span>
                ) : (
                  <span>No drop-off</span>
                )}
              </div>
            )}
            <div className="rounded-xl border border-border/70 bg-card p-3.5">
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-semibold text-foreground">{stage.label}</span>
                <span className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {stage.count.toLocaleString()}
                  </span>{" "}
                  users · {stage.pctOfTotal.toFixed(1)}% of total
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-gradient-primary transition-all"
                  style={{ width: `${widthPct}%` }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
