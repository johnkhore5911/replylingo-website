import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { ADMIN_REPORT_QUERY } from "@/lib/admin-query";
import { getBonusReport, getCreditsReport } from "@/lib/analytics.functions";
import type { AccountStatus, CreditDay, CreditGroupKey } from "@/lib/analytics-types";
import { formatDateShort, formatDateTime, type DateRange } from "@/lib/date-ranges";
import { cn } from "@/lib/utils";
import { EmptyState, ErrorBanner, KpiCard, StatBar } from "./AdminPrimitives";

const GROUP_LABELS: Record<CreditGroupKey, string> = {
  zero: "0 credits",
  upTo1: "0.5 to 1 credit",
  upTo2: "1.5 to 2 credits",
  almost: "2.5 credits",
  all: "All 3 credits",
  bonus: "Took the bonus",
  blocked: "Phone already used its credits on another account",
};
const STATUS_LABELS: Record<AccountStatus, string> = {
  paid: "Paid",
  trial: "Free trial",
  ended: "Paid before, ended",
  free: "Free",
  gone: "Gone (7+ days)",
  deleted: "Account deleted",
};
type Filter = CreditGroupKey | "everyone" | "paid";

const th = "px-2 py-2 font-medium";
const headRow =
  "border-b border-border/70 text-left text-xs uppercase tracking-wide text-muted-foreground";
const userLabel = (u: { uid: string; email: string | null }) =>
  u.email ?? `Guest ${u.uid.slice(0, 8)}…`;

function Status({ status }: { status: AccountStatus }) {
  return (
    <span
      className={cn(status === "paid" ? "font-semibold text-foreground" : "text-muted-foreground")}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}

const GROUP_KEYS = Object.keys(GROUP_LABELS) as CreditGroupKey[];
const GROUP_COLUMNS: Record<CreditGroupKey, string> = {
  zero: "0",
  upTo1: "0.5–1",
  upTo2: "1.5–2",
  almost: "2.5",
  all: "All 3",
  bonus: "Bonus",
  blocked: "Phone used up",
};
const RANGES = [
  { label: "Today", days: 1 },
  { label: "2 days", days: 2 },
  { label: "4 days", days: 4 },
  { label: "7 days", days: 7 },
  { label: "2 weeks", days: 14 },
  { label: "1 month", days: 30 },
];

const sum = (days: CreditDay[], pick: (day: CreditDay) => number) =>
  days.reduce((total, day) => total + pick(day), 0);
const percent = (part: number, whole: number) => (whole > 0 ? (part / whole) * 100 : 0);

export function CreditsSection() {
  const [rangeDays, setRangeDays] = useState(7);
  const [filter, setFilter] = useState<Filter>("everyone");
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["admin-credits", tz],
    queryFn: () => getCreditsReport({ data: { tz } }),
    ...ADMIN_REPORT_QUERY,
  });

  if (isError) {
    return (
      <ErrorBanner message={error instanceof Error ? error.message : "Failed to load credits."} />
    );
  }
  if (isLoading || !data) return <EmptyState message="Loading…" />;

  const days = data.days.slice(-rangeDays);
  const firstDay = days[0]?.day ?? data.today;
  const total = sum(days, (d) => d.total);
  const paid = sum(days, (d) => d.paid);
  const groups = GROUP_KEYS.map((key) => ({
    key,
    count: sum(days, (d) => d.groups[key]),
    paid: sum(days, (d) => d.paidByGroup[key]),
  }));

  const everPaid = (s: AccountStatus) => s === "paid" || s === "ended";
  const users = data.users
    .filter((u) => u.day >= firstDay)
    .filter(
      (u) => filter === "everyone" || (filter === "paid" ? everPaid(u.status) : u.group === filter),
    )
    .slice(0, 50);
  const matching =
    filter === "everyone"
      ? total
      : filter === "paid"
        ? paid
        : (groups.find((g) => g.key === filter)?.count ?? 0);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-1" role="group" aria-label="Joined in the last">
        {RANGES.map((r) => (
          <Button
            key={r.days}
            size="sm"
            variant={r.days === rangeDays ? "default" : "outline"}
            aria-pressed={r.days === rangeDays}
            onClick={() => setRangeDays(r.days)}
          >
            {r.label}
          </Button>
        ))}
      </div>

      {total === 0 ? (
        <EmptyState message="Nobody joined in these days." />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <KpiCard label="New people" value={total.toLocaleString()} />
            <KpiCard
              label="Paid"
              value={paid.toLocaleString()}
              subValue={`${percent(paid, total).toFixed(1)}%`}
            />
            <KpiCard
              label="On a free trial now"
              value={sum(days, (d) => d.onTrial).toLocaleString()}
            />
            <KpiCard
              label="Gone, never paid"
              value={sum(days, (d) => d.gone).toLocaleString()}
              subValue="not opened for 7 days"
            />
          </div>

          <div className="flex flex-col gap-4 rounded-xl border border-border/70 p-4">
            {groups.map((g) => (
              <StatBar
                key={g.key}
                label={GROUP_LABELS[g.key]}
                count={g.count}
                pct={percent(g.count, total)}
                detail={`${g.paid.toLocaleString()} paid (${percent(g.paid, g.count).toFixed(1)}%)`}
              />
            ))}
            <p className="text-xs text-muted-foreground">
              A shared voice note costs 0.5 credit and a voice reply costs 1. Typed text is free, so
              &quot;0 credits&quot; can include people who only used text.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">Day by day</h3>
            <div className="max-h-96 overflow-auto rounded-xl border border-border/70 p-4">
              <table className="w-full text-sm">
                <thead>
                  <tr className={headRow}>
                    <th className={th}>Joined</th>
                    <th className={`${th} text-right`}>People</th>
                    {GROUP_KEYS.map((key) => (
                      <th key={key} className={`${th} text-right`}>
                        {GROUP_COLUMNS[key]}
                      </th>
                    ))}
                    <th className={`${th} text-right`}>Paid</th>
                  </tr>
                </thead>
                <tbody>
                  {[...days].reverse().map((d) => (
                    <tr key={d.day} className="border-b border-border/50 last:border-0">
                      <td className="whitespace-nowrap px-2 py-2 text-foreground">
                        {formatDateShort(`${d.day}T00:00:00`)}
                        {d.day === data.today ? " (so far)" : ""}
                      </td>
                      <td className="px-2 py-2 text-right font-semibold tabular-nums">{d.total}</td>
                      {GROUP_KEYS.map((key) => (
                        <td
                          key={key}
                          className="whitespace-nowrap px-2 py-2 text-right tabular-nums"
                        >
                          {d.groups[key]}{" "}
                          <span className="text-xs text-muted-foreground">
                            {percent(d.groups[key], d.total).toFixed(0)}%
                          </span>
                        </td>
                      ))}
                      <td className="px-2 py-2 text-right font-semibold tabular-nums">{d.paid}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Credits used until now, not only on that day. People who just joined have had less
              time to use them.
            </p>
          </div>

          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm font-semibold text-foreground">People (newest first)</h3>
              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                Show
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value as Filter)}
                  className="h-9 rounded-md border border-input bg-background px-2 text-foreground"
                >
                  <option value="everyone">Everyone</option>
                  <option value="paid">Paid</option>
                  {GROUP_KEYS.map((key) => (
                    <option key={key} value={key}>
                      {GROUP_LABELS[key]}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            {users.length === 0 ? (
              <EmptyState message="Nobody in this group." />
            ) : (
              <div className="max-h-96 overflow-auto rounded-xl border border-border/70 p-4">
                <table className="w-full text-sm">
                  <thead>
                    <tr className={headRow}>
                      <th className={th}>User</th>
                      <th className={`${th} text-right`}>Credits used</th>
                      <th className={th}>Joined</th>
                      <th className={th}>Last active</th>
                      <th className={th}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.uid} className="border-b border-border/50 last:border-0">
                        <td className="px-2 py-2 text-foreground">{userLabel(u)}</td>
                        <td className="whitespace-nowrap px-2 py-2 text-right tabular-nums">
                          {u.used} of {u.limit}
                          {u.group === "bonus" ? " (bonus)" : ""}
                        </td>
                        <td className="whitespace-nowrap px-2 py-2">
                          {formatDateTime(u.joinedAt)}
                        </td>
                        <td className="whitespace-nowrap px-2 py-2">
                          {formatDateTime(u.lastActiveAt)}
                        </td>
                        <td className="whitespace-nowrap px-2 py-2">
                          <Status status={u.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <p className="mt-2 text-xs text-muted-foreground">
              Showing {users.length.toLocaleString()} of {matching.toLocaleString()}.
            </p>
          </div>
        </>
      )}
    </div>
  );
}

export function BonusSection({ dateRange }: { dateRange: DateRange }) {
  const {
    data: bonus,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["admin-bonus", dateRange.from, dateRange.to],
    queryFn: () => getBonusReport({ data: { from: dateRange.from, to: dateRange.to } }),
    ...ADMIN_REPORT_QUERY,
  });

  if (isError) {
    return (
      <ErrorBanner message={error instanceof Error ? error.message : "Failed to load the bonus."} />
    );
  }
  if (isLoading || !bonus) return <EmptyState message="Loading…" />;
  if (bonus.wanted + bonus.shown + bonus.claimed === 0) {
    return <EmptyState message="Nobody was offered the bonus in this date range." />;
  }

  const ofClaimed = (n: number) =>
    bonus.claimed > 0 ? `${((n / bonus.claimed) * 100).toFixed(0)}% of claimed` : "";

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <KpiCard label="Said try more first" value={bonus.wanted.toLocaleString()} />
        <KpiCard
          label="Saw the bonus"
          value={bonus.shown.toLocaleString()}
          subValue={`${bonus.closed.toLocaleString()} closed it`}
        />
        <KpiCard label="Claimed it" value={bonus.claimed.toLocaleString()} />
        <KpiCard
          label="Used some"
          value={bonus.usedSome.toLocaleString()}
          subValue={ofClaimed(bonus.usedSome)}
        />
        <KpiCard
          label="Used all"
          value={bonus.usedAll.toLocaleString()}
          subValue={ofClaimed(bonus.usedAll)}
        />
        <KpiCard
          label="Paid afterwards"
          value={bonus.paid.toLocaleString()}
          subValue={ofClaimed(bonus.paid)}
        />
      </div>

      {bonus.users.length > 0 && (
        <div>
          <h3 className="mb-3 text-sm font-semibold text-foreground">
            Who claimed it (newest first)
          </h3>
          <div className="max-h-96 overflow-auto rounded-xl border border-border/70 p-4">
            <table className="w-full text-sm">
              <thead>
                <tr className={headRow}>
                  <th className={th}>User</th>
                  <th className={th}>Claimed</th>
                  <th className={`${th} text-right`}>Bonus credits used</th>
                  <th className={th}>Paid afterwards</th>
                  <th className={th}>Now</th>
                </tr>
              </thead>
              <tbody>
                {bonus.users.map((u) => (
                  <tr key={u.uid} className="border-b border-border/50 last:border-0">
                    <td className="px-2 py-2 text-foreground">{userLabel(u)}</td>
                    <td className="whitespace-nowrap px-2 py-2">{formatDateShort(u.claimedAt)}</td>
                    <td className="whitespace-nowrap px-2 py-2 text-right tabular-nums">
                      {u.used} of {u.limit}
                    </td>
                    <td className="px-2 py-2">{u.paidAfter ? "Yes" : "No"}</td>
                    <td className="whitespace-nowrap px-2 py-2">
                      <Status status={u.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {bonus.claimed > bonus.users.length && (
            <p className="mt-2 text-xs text-muted-foreground">
              Showing the newest {bonus.users.length} of {bonus.claimed.toLocaleString()}.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
