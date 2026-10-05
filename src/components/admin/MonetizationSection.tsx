import type { FunnelReport } from "@/lib/analytics-types";
import { buildMonetizationFunnel } from "@/lib/analytics-derive";
import { FunnelStages } from "./FunnelStages";
import { EmptyState, KpiCard, StatBar } from "./AdminPrimitives";

const SOURCE_LABELS: Record<string, string> = {
  free_limit: "Hit free limit (automatic)",
  free_limit_banner: "Tapped free-limit banner",
  settings: "Settings",
  post_auth_welcome: "Welcome screen upgrade",
  home_pro_pill: "Home Pro pill",
  home_plan_banner: "Home plan banner",
  second_translation: "2nd translation nudge",
  value_nudge: "Value nudge (after a real result)",
  credits_chip: "Tapped credits chip",
  header_icon: "Tapped header icon",
  unknown: "Unknown",
};

export function MonetizationSection({ report }: { report: FunnelReport }) {
  const { monetization } = report;
  const stages = buildMonetizationFunnel(report);

  const sources = Object.entries(monetization.viewsBySource).sort(
    (a, b) => b[1].count - a[1].count,
  );
  const failures = Object.entries(monetization.failuresByType).sort(
    (a, b) => b[1].count - a[1].count,
  );

  if (monetization.paywallViewed === 0) {
    return <EmptyState message="No paywall views in this date range yet." />;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <KpiCard label="Paywall viewed" value={monetization.paywallViewed.toLocaleString()} />
        <KpiCard
          label="Tapped a plan"
          value={monetization.purchaseStarted.toLocaleString()}
          subValue={`${monetization.clickThroughRate.toFixed(1)}%`}
        />
        <KpiCard
          label="Free trials started"
          value={(monetization.trialStarted ?? 0).toLocaleString()}
          subValue={`${(
            monetization.paywallViewed
              ? ((monetization.trialStarted ?? 0) / monetization.paywallViewed) * 100
              : 0
          ).toFixed(1)}% of views`}
          trend="up"
        />
        <KpiCard
          label="Paid purchases (no trial)"
          value={monetization.purchaseCompleted.toLocaleString()}
          subValue={`${monetization.conversionRate.toFixed(1)}%`}
        />
        <KpiCard
          label="Left without buying"
          value={(monetization.paywallDismissed ?? 0).toLocaleString()}
          subValue={`${(monetization.planSelected ?? 0).toLocaleString()} picked a plan`}
        />
        <KpiCard
          label="Plan tap -> purchase"
          value={`${monetization.purchaseSuccessRate.toFixed(1)}%`}
        />
      </div>

      <FunnelStages stages={stages} />

      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">
          Where the paywall was shown from
        </h3>
        {sources.length === 0 ? (
          <EmptyState message="No source data yet." />
        ) : (
          <div className="rounded-xl border border-border/70 p-4">
            <div className="flex flex-col gap-3">
              {sources.map(([source, stats]) => (
                <StatBar
                  key={source}
                  label={SOURCE_LABELS[source] ?? source}
                  count={stats.count}
                  pct={stats.pct}
                  barColorClassName="bg-primary"
                  detail="of paywall views"
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {failures.length > 0 && (
        <div>
          <h3 className="mb-3 text-sm font-semibold text-foreground">Why purchases failed</h3>
          <div className="rounded-xl border border-border/70 p-4">
            <div className="flex flex-col gap-3">
              {failures.map(([type, stats]) => (
                <StatBar
                  key={type}
                  label={type === "user_cancelled" ? "User cancelled" : type}
                  count={stats.count}
                  pct={stats.pct}
                  barColorClassName="bg-destructive"
                  detail="of failed purchases"
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
