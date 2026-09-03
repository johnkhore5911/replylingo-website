import { Mic, Bell } from "lucide-react";
import type { FunnelReport } from "@/lib/analytics-types";
import { StatBar, EmptyState } from "./AdminPrimitives";

const PERMISSION_META: Record<string, { label: string; icon: typeof Mic }> = {
  microphone: { label: "Microphone", icon: Mic },
  notification: { label: "Notifications", icon: Bell },
};

export function PermissionsBreakdown({ report }: { report: FunnelReport }) {
  const entries = Object.entries(report.permissions);
  const anyShown = entries.some(([, stats]) => stats.shown > 0);

  if (!anyShown) {
    return <EmptyState message="No permission prompts recorded in this date range yet." />;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {entries.map(([type, stats]) => {
        const meta = PERMISSION_META[type] ?? { label: type, icon: Mic };
        const Icon = meta.icon;
        return (
          <div key={type} className="rounded-xl border border-border/70 p-4">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
              <Icon className="h-4 w-4 text-primary" />
              {meta.label}
            </h3>
            <div className="flex flex-col gap-3">
              <StatBar label="Shown" count={stats.shown} pct={100} barColorClassName="bg-chart-2" />
              <StatBar
                label="Granted"
                count={stats.granted}
                pct={stats.grantedPct}
                barColorClassName="bg-emerald-500"
                detail="of shown"
              />
              <StatBar
                label="Denied"
                count={stats.denied}
                pct={stats.deniedPct}
                barColorClassName="bg-destructive"
                detail="of shown"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
