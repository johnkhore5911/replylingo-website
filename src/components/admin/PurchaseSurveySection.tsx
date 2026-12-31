import { useQuery } from "@tanstack/react-query";
import { ADMIN_REPORT_QUERY } from "@/lib/admin-query";
import { getPurchaseSurveyReport } from "@/lib/analytics.functions";
import type { DateRange } from "@/lib/date-ranges";
import type { PurchaseSurveyCount } from "@/lib/analytics-types";
import { EmptyState, ErrorBanner, KpiCard, StatBar } from "./AdminPrimitives";

// The backend stores fixed codes; the app shows localized labels, so the
// dashboard maps the codes to plain English for reading.
const REASON_LABELS: Record<string, string> = {
  too_expensive: "Too expensive",
  not_often: "Don't need it often enough",
  want_trial: "Wanted to try it more first",
  quality: "Translation / result not good enough",
  unsure: "Wasn't sure what they were getting",
  payment_issue: "Payment / Google Play / App Store issue",
  other: "Something else",
};

const USE_CASE_LABELS: Record<string, string> = {
  understand_message: "Understand a foreign-language voice message",
  translate_to_reply: "Translate a message so they can reply",
  voice_reply: "Create a translated voice reply",
  communicate: "Communicate with someone who speaks another language",
  just_trying: "Just trying the app",
  other: "Other",
};

const PLATFORM_LABELS: Record<string, string> = { android: "Android", ios: "iOS" };
const PLAN_LABELS: Record<string, string> = { annual: "Yearly", monthly: "Monthly" };

const labelOf = (map: Record<string, string>, key: string) => map[key] ?? key;

function sorted(entries: Record<string, PurchaseSurveyCount>) {
  return Object.entries(entries).sort((a, b) => b[1].count - a[1].count);
}

export function PurchaseSurveySection({ dateRange }: { dateRange: DateRange }) {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["admin-purchase-survey", dateRange.from, dateRange.to],
    queryFn: () => getPurchaseSurveyReport({ data: { from: dateRange.from, to: dateRange.to } }),
    ...ADMIN_REPORT_QUERY,
  });

  if (isError) {
    return (
      <ErrorBanner
        message={error instanceof Error ? error.message : "Failed to load survey responses."}
      />
    );
  }
  if (isLoading || !data) return <EmptyState message="Loading…" />;
  if (data.totals.responses === 0) {
    return (
      <EmptyState
        message={
          data.totals.shown > 0
            ? `The survey was shown ${data.totals.shown.toLocaleString()} time(s) in this range but nobody has answered yet.`
            : "No survey responses in this date range yet. They appear after someone starts checkout and cancels."
        }
      />
    );
  }

  const reasons = sorted(data.byReason);
  const topReason = reasons.find(([, s]) => s.count > 0);
  const platforms = sorted(data.byPlatform).filter(([, s]) => s.count > 0);
  const plans = sorted(data.byPlan).filter(([, s]) => s.count > 0);
  const useCases = sorted(data.byUseCase);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <KpiCard label="Survey responses" value={data.totals.responses.toLocaleString()} />
        <KpiCard
          label="Top reason"
          value={topReason ? labelOf(REASON_LABELS, topReason[0]) : "—"}
          {...(topReason ? { subValue: `${topReason[1].pct.toFixed(1)}%` } : {})}
        />
        <KpiCard
          label="Left a written note"
          value={data.totals.withFeedback.toLocaleString()}
        />
        <KpiCard
          label="Answered when shown"
          value={`${data.totals.responseRate.toFixed(1)}%`}
          subValue={`${data.totals.responses.toLocaleString()} of ${data.totals.shown.toLocaleString()}`}
        />
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">
          Why are people who start checkout not paying?
        </h3>
        <div className="rounded-xl border border-border/70 p-4">
          <div className="flex flex-col gap-3">
            {reasons.map(([key, s]) => (
              <StatBar
                key={key}
                label={labelOf(REASON_LABELS, key)}
                count={s.count}
                pct={s.pct}
                barColorClassName={key === topReason?.[0] ? "bg-primary" : "bg-chart-2"}
                detail="of responses"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="mb-3 text-sm font-semibold text-foreground">By platform</h3>
          <div className="rounded-xl border border-border/70 p-4">
            <div className="flex flex-col gap-3">
              {platforms.map(([key, s]) => (
                <StatBar
                  key={key}
                  label={labelOf(PLATFORM_LABELS, key)}
                  count={s.count}
                  pct={s.pct}
                  detail="of responses"
                />
              ))}
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border/70 text-left text-xs uppercase tracking-wide text-muted-foreground">
                    <th className="py-2 pr-3 font-medium">Reason</th>
                    {platforms.map(([key]) => (
                      <th key={key} className="px-2 py-2 text-right font-medium">
                        {labelOf(PLATFORM_LABELS, key)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {reasons
                    .filter(([, s]) => s.count > 0)
                    .map(([reason]) => (
                      <tr key={reason} className="border-b border-border/50 last:border-0">
                        <td className="py-2 pr-3 text-foreground">
                          {labelOf(REASON_LABELS, reason)}
                        </td>
                        {platforms.map(([platform]) => (
                          <td key={platform} className="px-2 py-2 text-right">
                            {(data.reasonByPlatform[platform]?.[reason] ?? 0).toLocaleString()}
                          </td>
                        ))}
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">By package</h3>
            <div className="rounded-xl border border-border/70 p-4">
              {plans.length === 0 ? (
                <p className="text-sm text-muted-foreground">No package information yet.</p>
              ) : (
                <div className="flex flex-col gap-3">
                  {plans.map(([key, s]) => (
                    <StatBar
                      key={key}
                      label={labelOf(PLAN_LABELS, key)}
                      count={s.count}
                      pct={s.pct}
                      barColorClassName="bg-chart-2"
                      detail="of responses"
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">
              What they were trying to do
            </h3>
            <div className="rounded-xl border border-border/70 p-4">
              {data.useCaseAnswered === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Nobody has answered this optional question yet.
                </p>
              ) : (
                <div className="flex flex-col gap-3">
                  {useCases.map(([key, s]) => (
                    <StatBar
                      key={key}
                      label={labelOf(USE_CASE_LABELS, key)}
                      count={s.count}
                      pct={s.pct}
                      barColorClassName="bg-emerald-500"
                      detail={`of ${data.useCaseAnswered.toLocaleString()} who answered`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">
          What people wrote ({data.recentFeedback.length} most recent)
        </h3>
        {data.recentFeedback.length === 0 ? (
          <EmptyState message="Nobody has left a written note in this date range yet." />
        ) : (
          <ul className="flex flex-col gap-3">
            {data.recentFeedback.map((item, i) => (
              <li key={`${item.at}-${i}`} className="rounded-xl border border-border/70 p-4">
                {/* Rendered as plain text — React escapes it, so user input can't inject markup. */}
                <p className="whitespace-pre-wrap break-words text-sm text-foreground">
                  {item.text}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {labelOf(REASON_LABELS, item.reason)}
                  {" · "}
                  {labelOf(PLATFORM_LABELS, item.platform)}
                  {item.plan ? ` · ${labelOf(PLAN_LABELS, item.plan)}` : ""}
                  {item.useCase ? ` · ${labelOf(USE_CASE_LABELS, item.useCase)}` : ""}
                  {" · "}
                  {new Date(item.at).toLocaleString()}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
