import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { SegmentStats } from "@/lib/analytics-types";
import { EmptyState } from "./AdminPrimitives";

const PLATFORM_LABELS: Record<string, string> = {
  ios: "iOS",
  android: "Android",
  unknown: "Unknown",
};

function SegmentTable({
  title,
  segments,
  labelFor = (key: string) => key,
}: {
  title: string;
  segments: Record<string, SegmentStats>;
  labelFor?: (key: string) => string;
}) {
  const rows = Object.entries(segments).sort((a, b) => b[1].appOpens - a[1].appOpens);

  if (rows.length === 0) {
    return (
      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>
        <EmptyState message="No data in this date range yet." />
      </div>
    );
  }

  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>
      <div className="overflow-hidden rounded-xl border border-border/70">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>{title === "Platform" ? "Platform" : "App version"}</TableHead>
              <TableHead className="text-right">App opens</TableHead>
              <TableHead className="text-right">Translations attempted</TableHead>
              <TableHead className="text-right">Succeeded</TableHead>
              <TableHead className="text-right">Success rate</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(([key, stats]) => (
              <TableRow key={key}>
                <TableCell className="font-medium text-foreground">{labelFor(key)}</TableCell>
                <TableCell className="text-right">{stats.appOpens.toLocaleString()}</TableCell>
                <TableCell className="text-right">
                  {stats.translationsAttempted.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  {stats.translationsSucceeded.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">{stats.successRate.toFixed(1)}%</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export function PlatformVersionBreakdown({
  platformBreakdown,
  versionBreakdown,
}: {
  platformBreakdown: Record<string, SegmentStats>;
  versionBreakdown: Record<string, SegmentStats>;
}) {
  return (
    <div className="flex flex-col gap-8">
      <SegmentTable
        title="Platform"
        segments={platformBreakdown}
        labelFor={(p) => PLATFORM_LABELS[p] ?? p}
      />
      <SegmentTable
        title="App version"
        segments={versionBreakdown}
        labelFor={(v) => (v === "unknown" ? "Unknown" : `v${v}`)}
      />
    </div>
  );
}
