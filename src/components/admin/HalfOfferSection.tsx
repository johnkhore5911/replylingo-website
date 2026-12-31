import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ADMIN_REPORT_QUERY } from "@/lib/admin-query";
import { Button } from "@/components/ui/button";
import { getHalfOfferReport, setHalfOfferMode } from "@/lib/analytics.functions";
import type { DateRange } from "@/lib/date-ranges";
import type { HalfOfferMode, HalfOfferPayment } from "@/lib/analytics-types";
import { EmptyState, ErrorBanner, KpiCard } from "./AdminPrimitives";

const PLATFORM_LABELS: Record<string, string> = { android: "Android", ios: "iOS" };
const PLAN_LABELS: Record<string, string> = { annual: "Yearly", monthly: "Monthly" };
const MODES: { value: HalfOfferMode; label: string; help: string }[] = [
  { value: "off", label: "Off", help: "Nobody sees the offer. People who bought it keep Pro and their price." },
  { value: "review", label: "Review", help: "Every free user sees it in Settings. Only for store review." },
  { value: "live", label: "Live", help: "Only people who cancelled the payment sheet see it." },
];
const STATUS_LABELS: Record<HalfOfferPayment["status"], string> = {
  active: "Active",
  cancelled: "Cancelled, still has Pro",
  changed_plan: "Moved to full price",
  ended: "Ended",
  deleted: "Account deleted",
};

const usd = (value: number) => `$${value.toFixed(2)}`;
const th = "px-2 py-2 font-medium";

function ModeSwitch({ platform, mode }: { platform: "android" | "ios"; mode: HalfOfferMode }) {
  const queryClient = useQueryClient();
  const change = useMutation({
    mutationFn: (next: HalfOfferMode) => setHalfOfferMode({ data: { platform, mode: next } }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-half-offer"] }),
  });

  return (
    <div className="flex flex-col gap-2 rounded-xl border border-border/70 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm font-semibold text-foreground">{PLATFORM_LABELS[platform]}</span>
        <div className="flex gap-2" role="group" aria-label={`${PLATFORM_LABELS[platform]} switch`}>
          {MODES.map((m) => (
            <Button
              key={m.value}
              size="sm"
              variant={m.value === mode ? "default" : "outline"}
              aria-pressed={m.value === mode}
              disabled={change.isPending || m.value === mode}
              onClick={() => change.mutate(m.value)}
            >
              {m.label}
            </Button>
          ))}
        </div>
      </div>
      <p className="text-xs text-muted-foreground">{MODES.find((m) => m.value === mode)?.help}</p>
      {change.isError ? (
        <ErrorBanner
          message={change.error instanceof Error ? change.error.message : "Could not change the switch."}
        />
      ) : null}
    </div>
  );
}

export function HalfOfferSection({ dateRange }: { dateRange: DateRange }) {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["admin-half-offer", dateRange.from, dateRange.to],
    queryFn: () => getHalfOfferReport({ data: { from: dateRange.from, to: dateRange.to } }),
    ...ADMIN_REPORT_QUERY,
  });

  if (isError) {
    return (
      <ErrorBanner
        message={error instanceof Error ? error.message : "Failed to load the 50% off report."}
      />
    );
  }
  if (isLoading || !data) return <EmptyState message="Loading…" />;

  const platforms = [
    ["android", data.byPlatform.android],
    ["ios", data.byPlatform.ios],
  ] as const;
  const sum = (key: "shown" | "buyers" | "revenueUsd") =>
    data.byPlatform.android[key] + data.byPlatform.ios[key];
  const shown = sum("shown");
  const buyers = sum("buyers");

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-3 lg:grid-cols-2">
        {platforms.map(([key, s]) => (
          <ModeSwitch key={key} platform={key} mode={s.mode} />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <KpiCard label="Saw the offer" value={shown.toLocaleString()} />
        <KpiCard
          label="Bought at 50% off"
          value={buyers.toLocaleString()}
          {...(shown > 0
            ? { subValue: `${((buyers / shown) * 100).toFixed(1)}% of people who saw it` }
            : {})}
        />
        <KpiCard label="Money from the offer" value={usd(sum("revenueUsd"))} />
        <KpiCard
          label="New full-price buyers"
          value={data.newFullPriceSubscribers.toLocaleString()}
          subValue="If this falls, people cancel to get 50% off"
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-border/70 p-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/70 text-left text-xs uppercase tracking-wide text-muted-foreground">
              <th className={th}>Platform</th>
              <th className={`${th} text-right`}>Cancelled payment</th>
              <th className={`${th} text-right`}>Saw offer</th>
              <th className={`${th} text-right`}>Opened payment</th>
              <th className={`${th} text-right`}>Bought</th>
              <th className={`${th} text-right`}>Renewals</th>
              <th className={`${th} text-right`}>Money</th>
            </tr>
          </thead>
          <tbody>
            {platforms.map(([key, s]) => (
              <tr key={key} className="border-b border-border/50 last:border-0">
                <td className="px-2 py-2 text-foreground">{PLATFORM_LABELS[key]}</td>
                <td className="px-2 py-2 text-right">{s.unlocked.toLocaleString()}</td>
                <td className="px-2 py-2 text-right">{s.shown.toLocaleString()}</td>
                <td className="px-2 py-2 text-right">{s.checkout.toLocaleString()}</td>
                <td className="px-2 py-2 text-right">
                  {s.buyers.toLocaleString()} ({s.conversion.toFixed(1)}%)
                </td>
                <td className="px-2 py-2 text-right">{s.renewals.toLocaleString()}</td>
                <td className="px-2 py-2 text-right">{usd(s.revenueUsd)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">Payments (newest first)</h3>
        {data.payments.length === 0 ? (
          <EmptyState message="Nobody has bought the 50% off plan in this date range yet." />
        ) : (
          <div className="overflow-x-auto rounded-xl border border-border/70 p-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/70 text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <th className={th}>Date</th>
                  <th className={th}>User</th>
                  <th className={th}>Platform</th>
                  <th className={th}>Plan</th>
                  <th className={th}>Payment</th>
                  <th className={`${th} text-right`}>Paid</th>
                  <th className={th}>Now</th>
                </tr>
              </thead>
              <tbody>
                {data.payments.map((p, i) => (
                  <tr key={`${p.uid}-${p.at}-${i}`} className="border-b border-border/50 last:border-0">
                    <td className="whitespace-nowrap px-2 py-2">{new Date(p.at).toLocaleString()}</td>
                    <td className="px-2 py-2 text-foreground">{p.email ?? `Guest ${p.uid.slice(0, 8)}…`}</td>
                    <td className="px-2 py-2">{PLATFORM_LABELS[p.platform ?? ""] ?? "—"}</td>
                    <td className="px-2 py-2">{PLAN_LABELS[p.plan ?? ""] ?? "—"}</td>
                    <td className="px-2 py-2">{p.type === "renewal" ? "Renewal" : "First payment"}</td>
                    <td className="px-2 py-2 text-right">{usd(p.revenueUsd)}</td>
                    <td className="px-2 py-2">{STATUS_LABELS[p.status]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
