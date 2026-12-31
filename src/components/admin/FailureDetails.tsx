import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { ADMIN_REPORT_QUERY } from "@/lib/admin-query";
import { failureLabel } from "@/lib/analytics-derive";
import { getFailuresReport } from "@/lib/analytics.functions";
import type { FailureTally } from "@/lib/analytics-types";
import { formatDateTime, type DateRange } from "@/lib/date-ranges";
import { EmptyState, ErrorBanner } from "./AdminPrimitives";

const PLATFORM_LABELS: Record<string, string> = { android: "Android", ios: "iOS" };
const SIZE_LABELS: Record<string, string> = {
  lt_100kb: "under 100 KB",
  lt_500kb: "under 500 KB",
  lt_1mb: "under 1 MB",
  lt_2mb: "under 2 MB",
  lt_4mb: "under 4 MB",
  gte_4mb: "over 4 MB",
};
const th = "px-2 py-2 font-medium";
const headRow =
  "border-b border-border/70 text-left text-xs uppercase tracking-wide text-muted-foreground";

function TallyTable({
  title,
  rows,
  empty,
}: {
  title: string;
  rows: FailureTally[];
  empty: string;
}) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>
      {rows.length === 0 ? (
        <EmptyState message={empty} />
      ) : (
        <div className="max-h-80 overflow-auto rounded-xl border border-border/70 p-4">
          <table className="w-full text-sm">
            <thead>
              <tr className={headRow}>
                <th className={th}>{title}</th>
                <th className={`${th} text-right`}>Times</th>
                <th className={`${th} text-right`}>People</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.key} className="border-b border-border/50 last:border-0">
                  <td className="break-words px-2 py-2 text-foreground">{r.key}</td>
                  <td className="px-2 py-2 text-right tabular-nums">{r.count}</td>
                  <td className="px-2 py-2 text-right tabular-nums">{r.people}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export function FailureDetails({ dateRange }: { dateRange: DateRange }) {
  const [picked, setPicked] = useState<string | null>(null);
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["admin-failures", dateRange.from, dateRange.to],
    queryFn: () => getFailuresReport({ data: { from: dateRange.from, to: dateRange.to } }),
    ...ADMIN_REPORT_QUERY,
  });

  if (isError) {
    return (
      <ErrorBanner
        message={error instanceof Error ? error.message : "Failed to load the errors."}
      />
    );
  }
  if (isLoading || !data) return <EmptyState message="Loading…" />;
  const type = data.types.find((t) => t.key === picked) ?? data.types[0];
  if (!type) return null;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-1" role="group" aria-label="Error">
        {data.types.map((t) => (
          <Button
            key={t.key}
            size="sm"
            variant={t === type ? "default" : "outline"}
            aria-pressed={t === type}
            onClick={() => setPicked(t.key)}
          >
            {failureLabel(t.key)} ({t.count})
          </Button>
        ))}
      </div>

      <p className="text-sm text-muted-foreground">
        {type.count.toLocaleString()} failures for {type.people.toLocaleString()} people. In{" "}
        {type.leftApp.toLocaleString()} of them the person left the app while it was loading.
      </p>

      <div className="grid gap-6 lg:grid-cols-2">
        <TallyTable title="Reason" rows={type.reasons} empty="No reason recorded." />
        <TallyTable
          title="Phone"
          rows={type.devices}
          empty="No phone recorded yet. The app sends it from version 2.8.1."
        />
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">Each failure (newest first)</h3>
        <div className="max-h-96 overflow-auto rounded-xl border border-border/70 p-4">
          <table className="w-full text-sm">
            <thead>
              <tr className={headRow}>
                <th className={th}>When</th>
                <th className={th}>Phone</th>
                <th className={th}>App</th>
                <th className={th}>Reason</th>
                <th className={th}>File</th>
                <th className={`${th} text-right`}>Tried for</th>
                <th className={th}>User id</th>
              </tr>
            </thead>
            <tbody>
              {type.rows.map((r, i) => (
                <tr key={`${r.at}-${i}`} className="border-b border-border/50 last:border-0">
                  <td className="whitespace-nowrap px-2 py-2">{formatDateTime(r.at)}</td>
                  <td className="px-2 py-2 text-foreground">
                    {r.device ?? "Not recorded"}
                    <span className="block text-xs text-muted-foreground">
                      {PLATFORM_LABELS[r.platform ?? ""] ?? "Unknown"} {r.osVersion ?? ""}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-2 py-2">{r.appVersion ?? "—"}</td>
                  <td className="px-2 py-2">
                    {r.reason}
                    {r.leftApp ? (
                      <span className="block text-xs text-muted-foreground">Left the app</span>
                    ) : null}
                  </td>
                  <td className="whitespace-nowrap px-2 py-2">
                    {r.fileType ?? "—"}
                    <span className="block text-xs text-muted-foreground">
                      {SIZE_LABELS[r.fileSize ?? ""] ?? r.fileSize ?? ""}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-2 py-2 text-right tabular-nums">
                    {r.seconds === null ? "—" : `${r.seconds}s`}
                    {r.attempts && r.attempts > 1 ? (
                      <span className="block text-xs text-muted-foreground">
                        {r.attempts} tries
                      </span>
                    ) : null}
                  </td>
                  <td className="px-2 py-2 font-mono text-xs">
                    {(r.uid ?? r.distinctId).slice(0, 10)}…
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Showing {type.rows.length.toLocaleString()} of {type.count.toLocaleString()}.
        </p>
      </div>
    </div>
  );
}
