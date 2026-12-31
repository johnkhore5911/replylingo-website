import { useState } from "react";
import { Search, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getUserJourney } from "@/lib/analytics.functions";
import type { JourneyEventParams, UserJourneyReport } from "@/lib/analytics-types";
import { formatDateTime } from "@/lib/date-ranges";
import { EmptyState, ErrorBanner } from "./AdminPrimitives";

function eventLabel(name: string): string {
  return name.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

// Events without any details arrive without params at all.
function metadataSummary(params: JourneyEventParams | undefined): string | null {
  const entries = Object.entries(params ?? {}).filter(
    ([, v]) => v !== null && v !== undefined && v !== "",
  );
  if (entries.length === 0) return null;
  return entries.map(([k, v]) => `${k}: ${String(v)}`).join(" · ");
}

export function UserJourneyExplorer() {
  const [distinctId, setDistinctId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<UserJourneyReport | null>(null);
  const [searchedId, setSearchedId] = useState<string | null>(null);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = distinctId.trim();
    if (!trimmed) return;

    setLoading(true);
    setError(null);
    try {
      const report = await getUserJourney({ data: { distinctId: trimmed } });
      setResult(report);
      setSearchedId(trimmed);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load this user's journey.");
      setResult(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <form onSubmit={handleSearch} className="flex flex-wrap items-center gap-2">
        <Input
          value={distinctId}
          onChange={(e) => setDistinctId(e.target.value)}
          placeholder="Paste a distinctId (or uid)…"
          className="max-w-sm"
        />
        <Button type="submit" disabled={loading || !distinctId.trim()}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
          Search
        </Button>
      </form>

      {error && <ErrorBanner message={error} />}

      {!error && searchedId && result && result.events.length === 0 && (
        <EmptyState message={`No events found for "${searchedId}".`} />
      )}

      {result && result.summary && (
        <div className="grid grid-cols-2 gap-3 rounded-xl bg-muted/60 p-4 sm:grid-cols-3">
          <SummaryStat label="First seen" value={formatDateTime(result.summary.firstSeenAt)} />
          <SummaryStat label="Last seen" value={formatDateTime(result.summary.lastSeenAt)} />
          <SummaryStat label="App opens" value={String(result.summary.appOpens)} />
          <SummaryStat
            label="Translation attempts"
            value={String(result.summary.translationAttempts)}
          />
          <SummaryStat
            label="Successful translations"
            value={String(result.summary.translationSuccesses)}
          />
          <SummaryStat
            label="Last success"
            value={
              result.summary.lastSuccessfulTranslationAt
                ? formatDateTime(result.summary.lastSuccessfulTranslationAt)
                : "Never"
            }
          />
          {result.summary.uid && (
            <div className="col-span-full">
              <Badge variant="secondary" className="font-mono text-xs">
                uid: {result.summary.uid}
              </Badge>
            </div>
          )}
        </div>
      )}

      {result && result.events.length > 0 && (
        <ol className="relative flex flex-col gap-0 border-l border-border pl-5">
          {result.events.map((event, i) => {
            const meta = metadataSummary(event.params);
            return (
              <li key={i} className="relative pb-5 last:pb-0">
                <span className="absolute -left-[26px] top-1 h-2.5 w-2.5 rounded-full border-2 border-background bg-primary" />
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="text-sm font-semibold text-foreground">
                    {eventLabel(event.name)}
                  </span>
                  <span className="text-xs text-muted-foreground">{formatDateTime(event.at)}</span>
                  {event.platform && (
                    <Badge variant="outline" className="text-[10px]">
                      {event.platform}
                    </Badge>
                  )}
                </div>
                {meta && <p className="mt-0.5 text-xs text-muted-foreground">{meta}</p>}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

function SummaryStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-muted-foreground">{label}</div>
      <div className="text-sm font-semibold text-foreground">{value}</div>
    </div>
  );
}
