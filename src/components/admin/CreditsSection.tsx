import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ADMIN_REPORT_QUERY } from "@/lib/admin-query";
import { getCreditsReport } from "@/lib/analytics.functions";
import type { AccountStatus, CreditGroupKey } from "@/lib/analytics-types";
import { formatDateShort, type DateRange } from "@/lib/date-ranges";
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

// Both sections read the same report, so together they cost one request.
function useCreditsReport(dateRange: DateRange) {
  return useQuery({
    queryKey: ["admin-credits", dateRange.from, dateRange.to],
    queryFn: () => getCreditsReport({ data: { from: dateRange.from, to: dateRange.to } }),
    ...ADMIN_REPORT_QUERY,
  });
}

function Status({ status }: { status: AccountStatus }) {
  return (
    <span
      className={cn(status === "paid" ? "font-semibold text-foreground" : "text-muted-foreground")}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}

export function CreditsSection({ dateRange }: { dateRange: DateRange }) {
  const [filter, setFilter] = useState<Filter>("everyone");
  const { data, isLoading, isError, error } = useCreditsReport(dateRange);

  if (isError) {
    return (
      <ErrorBanner message={error instanceof Error ? error.message : "Failed to load credits."} />
    );
  }
  if (isLoading || !data) return <EmptyState message="Loading…" />;
  const { credits } = data;
  if (credits.total === 0) return <EmptyState message="Nobody joined in this date range." />;

  const everPaid = (s: AccountStatus) => s === "paid" || s === "ended";
  const matching = credits.users.filter(
    (u) => filter === "everyone" || (filter === "paid" ? everPaid(u.status) : u.group === filter),
  );
  const users = matching.slice(0, 50);
  const total =
    filter === "everyone"
      ? credits.total
      : filter === "paid"
        ? credits.paid
        : (credits.groups.find((g) => g.key === filter)?.count ?? 0);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <KpiCard label="New people" value={credits.total.toLocaleString()} />
        <KpiCard
          label="Paid"
          value={credits.paid.toLocaleString()}
          subValue={`${credits.paidPct.toFixed(1)}%`}
        />
        <KpiCard label="On a free trial now" value={credits.onTrial.toLocaleString()} />
        <KpiCard
          label="Gone, never paid"
          value={credits.gone.toLocaleString()}
          subValue="not opened for 7 days"
        />
      </div>

      <div className="flex flex-col gap-4 rounded-xl border border-border/70 p-4">
        {credits.groups.map((g) => (
          <StatBar
            key={g.key}
            label={GROUP_LABELS[g.key]}
            count={g.count}
            pct={g.pct}
            detail={`${g.paid.toLocaleString()} paid (${g.paidPct.toFixed(1)}%)`}
          />
        ))}
        <p className="text-xs text-muted-foreground">
          A shared voice note costs 0.5 credit and a voice reply costs 1. Typed text is free, so
          &quot;0 credits&quot; can include people who only used text.
        </p>
      </div>

      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-foreground">People (last active first)</h3>
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            Show
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as Filter)}
              className="h-9 rounded-md border border-input bg-background px-2 text-foreground"
            >
              <option value="everyone">Everyone</option>
              <option value="paid">Paid</option>
              {credits.groups.map((g) => (
                <option key={g.key} value={g.key}>
                  {GROUP_LABELS[g.key]}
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
                    <td className="whitespace-nowrap px-2 py-2">{formatDateShort(u.joinedAt)}</td>
                    <td className="whitespace-nowrap px-2 py-2">
                      {formatDateShort(u.lastActiveAt)}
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
          Showing {users.length.toLocaleString()} of {total.toLocaleString()}.
        </p>
      </div>
    </div>
  );
}

export function BonusSection({ dateRange }: { dateRange: DateRange }) {
  const { data, isLoading, isError, error } = useCreditsReport(dateRange);

  if (isError) {
    return (
      <ErrorBanner message={error instanceof Error ? error.message : "Failed to load the bonus."} />
    );
  }
  if (isLoading || !data) return <EmptyState message="Loading…" />;
  const { bonus } = data;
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
