import { onboardingSlideNumbers } from "@/lib/analytics-derive";
import type { FunnelReport } from "@/lib/analytics-types";
import { StatBar } from "./AdminPrimitives";
import { cn } from "@/lib/utils";

export function OnboardingBreakdown({ report }: { report: FunnelReport }) {
  const slideNumbers = onboardingSlideNumbers(report);
  const worstDropOffSlide = slideNumbers.reduce<{ n: number; dropPct: number } | null>(
    (worst, n) => {
      const stats = report.onboardingDropOff[`slide_${n}`];
      if (!stats || stats.reached === 0) return worst;
      const dropPct = 100 - (stats.completed / stats.reached) * 100;
      if (!worst || dropPct > worst.dropPct) return { n, dropPct };
      return worst;
    },
    null,
  );

  return (
    <div className="flex flex-col gap-6">
      {worstDropOffSlide && worstDropOffSlide.dropPct > 15 && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-700 dark:text-amber-400">
          <span className="font-semibold">Screen {worstDropOffSlide.n}</span> has the highest
          drop-off — {worstDropOffSlide.dropPct.toFixed(1)}% of users who reached it never completed
          it.
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {slideNumbers.map((n) => {
          const stats = report.onboardingDropOff[`slide_${n}`];
          if (!stats) return null;
          const skipped = Math.max(0, stats.reached - stats.completed);
          const skippedPct = stats.reached > 0 ? (skipped / stats.reached) * 100 : 0;

          return (
            <div key={n} className="rounded-xl border border-border/70 p-4">
              <h3 className="mb-3 text-sm font-semibold text-foreground">Screen {n}</h3>
              <div className="flex flex-col gap-3">
                <StatBar
                  label="Viewed"
                  count={stats.reached}
                  pct={stats.reachedPct}
                  barColorClassName="bg-chart-2"
                />
                <StatBar
                  label="Completed"
                  count={stats.completed}
                  pct={stats.completedPct}
                  barColorClassName="bg-primary"
                />
                <div className="flex items-baseline justify-between text-sm">
                  <span
                    className={cn(
                      "font-medium",
                      skippedPct > 20 ? "text-destructive" : "text-muted-foreground",
                    )}
                  >
                    Skipped
                  </span>
                  <span className="text-muted-foreground">
                    <span className="font-semibold text-foreground">
                      {skipped.toLocaleString()}
                    </span>{" "}
                    {skippedPct.toFixed(1)}% of viewers
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl bg-muted/60 px-4 py-3 text-sm">
        <span className="font-semibold text-foreground">
          {report.onboardingCompletionRate.toFixed(1)}%
        </span>{" "}
        <span className="text-muted-foreground">
          of everyone who opened the app completed onboarding end to end.
        </span>
      </div>
    </div>
  );
}
