import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { SubscriptionSlice, SubscriptionsReport } from "@/lib/analytics-types";
import { EmptyState, KpiCard } from "./AdminPrimitives";

const LABELS: Record<string, string> = {
  ios: "iOS",
  android: "Android",
  monthly: "Monthly",
  annual: "Annual",
  unknown: "Unknown",
};

const labelFor = (key: string) =>
  key
    .split(":")
    .map((part) => LABELS[part] ?? part)
    .join(" · ");

const ORDER = ["ios", "android", "monthly", "annual", "unknown"];
const orderKeys = (keys: string[]) =>
  [...keys].sort((a, b) => {
    const ra = ORDER.indexOf(a.split(":")[0] ?? "");
    const rb = ORDER.indexOf(b.split(":")[0] ?? "");
    return (ra === -1 ? 99 : ra) - (rb === -1 ? 99 : rb) || a.localeCompare(b);
  });

const usd = (n: number) =>
  n.toLocaleString(undefined, { style: "currency", currency: "USD", minimumFractionDigits: 2 });

type Row = { label: string; hint?: string; get: (s: SubscriptionSlice) => string };

// Trials and revenue are kept strictly apart: only the last row carries money.
const ROWS: Row[] = [
  { label: "Trials started", get: (s) => s.sub_trial_started.toLocaleString() },
  {
    label: "Active trials now",
    hint: "will convert = auto-renew still on",
    get: (s) =>
      `${s.activeTrials.toLocaleString()} (${s.activeTrialsWillConvert.toLocaleString()} will convert)`,
  },
  { label: "Trials cancelled", get: (s) => s.sub_trial_cancelled.toLocaleString() },
  { label: "Trials expired (not converted)", get: (s) => s.sub_trial_expired.toLocaleString() },
  { label: "Trials converted to paid", get: (s) => s.sub_trial_converted.toLocaleString() },
  { label: "Trial → paid", get: (s) => `${s.trialToPaidRate.toFixed(1)}%` },
  { label: "Paid starts (no trial)", get: (s) => s.sub_paid_started.toLocaleString() },
  { label: "Renewals", get: (s) => s.sub_renewed.toLocaleString() },
  { label: "Paid cancelled", get: (s) => s.sub_cancelled.toLocaleString() },
  { label: "Paid expired", get: (s) => s.sub_expired.toLocaleString() },
  { label: "Revenue", get: (s) => usd(s.revenueUsd) },
];

function SliceTable({ slices }: { slices: Record<string, SubscriptionSlice> }) {
  const keys = orderKeys(Object.keys(slices));
  if (keys.length === 0) return <EmptyState message="No data for this view yet." />;
  return (
    <div className="overflow-x-auto rounded-xl border border-border/70">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Metric</TableHead>
            {keys.map((k) => (
              <TableHead key={k} className="whitespace-nowrap text-right">
                {labelFor(k)}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {ROWS.map((row) => (
            <TableRow key={row.label}>
              <TableCell className="font-medium text-foreground" title={row.hint}>
                {row.label}
              </TableCell>
              {keys.map((k) => {
                const slice = slices[k];
                return (
                  <TableCell key={k} className="whitespace-nowrap text-right">
                    {slice ? row.get(slice) : "-"}
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export function SubscriptionsSection({ subscriptions }: { subscriptions?: SubscriptionsReport | undefined }) {
  if (!subscriptions) {
    return (
      <EmptyState message="Subscription data is not available from the backend yet. Deploy the latest backend." />
    );
  }
  const { totals, rates } = subscriptions;
  const trialStarted = totals["sub_trial_started"]?.users ?? 0;
  const noData =
    Object.values(totals).every((t) => t.users === 0) && subscriptions.activeTrials === 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <KpiCard label="Trials started" value={trialStarted.toLocaleString()} />
        <KpiCard
          label="Active trials now"
          value={subscriptions.activeTrials.toLocaleString()}
          subValue={`${subscriptions.activeTrialsWillConvert.toLocaleString()} will convert`}
        />
        <KpiCard
          label="Trial → paid"
          value={`${rates.trialToPaid.toFixed(1)}%`}
          subValue={`${rates.trialToPaidResolved.toFixed(1)}% of finished trials`}
        />
        <KpiCard label="Revenue (paid only)" value={usd(subscriptions.revenueUsd)} />
      </div>

      {noData ? (
        <EmptyState message="No trial or subscription events in this date range yet." />
      ) : (
        <>
          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">Platform vs plan</h3>
            <SliceTable slices={subscriptions.byPlatformPlan} />
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <h3 className="mb-3 text-sm font-semibold text-foreground">By platform</h3>
              <SliceTable slices={subscriptions.byPlatform} />
            </div>
            <div>
              <h3 className="mb-3 text-sm font-semibold text-foreground">By plan</h3>
              <SliceTable slices={subscriptions.byPlan} />
            </div>
          </div>
        </>
      )}

      <p className="text-xs text-muted-foreground">
        Source: RevenueCat webhook events (authoritative, since they happen while the app is closed).
        Counts are unique users in the selected range; &quot;Active trials now&quot; is live, not
        range-based. A free trial is never counted as a purchase or as revenue: revenue comes only from
        paid starts, trial conversions and renewals.
        {subscriptions.includesSandbox
          ? " Includes sandbox/test purchases."
          : " Sandbox/test purchases are excluded."}
      </p>
    </div>
  );
}
