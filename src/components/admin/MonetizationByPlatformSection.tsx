import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { PlatformMonetizationStats } from "@/lib/analytics-types";
import { EmptyState } from "./AdminPrimitives";

const PLATFORM_LABELS: Record<string, string> = {
  ios: "iOS",
  android: "Android",
  unknown: "Unknown",
};

// Preferred column order; any unexpected platform key still renders, appended.
const PLATFORM_ORDER = ["ios", "android", "unknown"];

type Row = {
  label: string;
  get: (s: PlatformMonetizationStats) => string;
};

const EMPTY_STATS: PlatformMonetizationStats = {
  users: 0,
  paywallViewedUsers: 0,
  paywallViewedEvents: 0,
  purchaseStartedUsers: 0,
  purchaseCompletedUsers: 0,
  purchaseFailedUsers: 0,
  cancelledUsers: 0,
  conversionRate: 0,
};

const REASON_LABELS: Record<string, string> = {
  already_used_trial: "already used trial",
  offer_missing: "offer missing",
  offer_failed_to_load: "offer failed to load",
  eligibility_unknown: "eligibility unknown",
  not_eligible_or_offer_missing: "not eligible / no offer",
  unknown: "unknown",
};

const ROWS: Row[] = [
  { label: "Users (app opened)", get: (s) => s.users.toLocaleString() },
  {
    label: "Paywall views",
    get: (s) =>
      `${s.paywallViewedUsers.toLocaleString()} users / ${s.paywallViewedEvents.toLocaleString()} views`,
  },
  {
    label: "Saw the free trial (of paywall viewers)",
    get: (s) =>
      s.trialVisibility
        ? `${s.trialVisibility.trialShownRate.toFixed(1)}% (${s.trialVisibility.trialShown.toLocaleString()} of ${s.trialVisibility.viewers.toLocaleString()})`
        : "—",
  },
  {
    label: "Why no trial",
    get: (s) => {
      const reasons = Object.entries(s.trialVisibility?.notShownReasons ?? {}).sort((a, b) => b[1] - a[1]);
      return reasons.length === 0
        ? "—"
        : reasons.map(([r, n]) => `${REASON_LABELS[r] ?? r}: ${n}`).join(", ");
    },
  },
  { label: "Plan tap / checkout start", get: (s) => s.purchaseStartedUsers.toLocaleString() },
  { label: "Purchases", get: (s) => s.purchaseCompletedUsers.toLocaleString() },
  { label: "Purchase failed", get: (s) => s.purchaseFailedUsers.toLocaleString() },
  { label: "Cancellations", get: (s) => s.cancelledUsers.toLocaleString() },
  { label: "Conversion rate (purchases / paywall viewers)", get: (s) => `${s.conversionRate.toFixed(1)}%` },
];

export function MonetizationByPlatformSection({
  monetizationByPlatform,
}: {
  monetizationByPlatform: Record<string, PlatformMonetizationStats>;
}) {
  const keys = Object.keys(monetizationByPlatform);
  if (keys.length === 0) {
    return <EmptyState message="No platform-tagged monetization events in this date range yet." />;
  }
  const orderedKeys = [
    ...PLATFORM_ORDER.filter((k) => keys.includes(k)),
    ...keys.filter((k) => !PLATFORM_ORDER.includes(k)),
  ];

  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-hidden rounded-xl border border-border/70">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Metric</TableHead>
              {orderedKeys.map((k) => (
                <TableHead key={k} className="text-right">
                  {PLATFORM_LABELS[k] ?? k}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {ROWS.map((row) => (
              <TableRow key={row.label}>
                <TableCell className="font-medium text-foreground">{row.label}</TableCell>
                {orderedKeys.map((k) => (
                  <TableCell key={k} className="text-right">
                    {row.get(monetizationByPlatform[k] ?? EMPTY_STATS)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <p className="text-xs text-muted-foreground">
        &quot;Plan tap / checkout start&quot; is one merged metric: the app currently fires a single{" "}
        <code>purchase_started</code> event when the buy button is tapped (which immediately opens the
        native purchase sheet) — there is no separate event for selecting a plan card. All counts except
        paywall views are unique users; paywall views additionally show raw view events since one user can
        view the paywall more than once.
      </p>
    </div>
  );
}
