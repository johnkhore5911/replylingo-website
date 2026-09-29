import { buildCoreProductFunnel } from "@/lib/analytics-derive";
import type { FunnelReport } from "@/lib/analytics-types";
import { FunnelStages } from "./FunnelStages";
import { StatBar } from "./AdminPrimitives";

const SCREEN_LABELS: Record<string, string> = {
  translate: "Translate",
  record: "Record",
  history: "History",
  settings: "Settings",
};

export function CoreProductSection({ report }: { report: FunnelReport }) {
  const stages = buildCoreProductFunnel(report);

  return (
    <div className="flex flex-col gap-6">
      <FunnelStages stages={stages} />

      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">Which tabs users reach</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Object.entries(report.coreProduct.screensReached).map(([screen, count]) => (
            <div key={screen} className="rounded-xl border border-border/70 p-3 text-center">
              <div className="text-xl font-bold text-foreground">{count.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">{SCREEN_LABELS[screen] ?? screen}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">Translate screen engagement</h3>
        <div className="rounded-xl border border-border/70 p-4">
          <div className="flex flex-col gap-3">
            <StatBar
              label="Tried the sample voice note"
              count={report.translateScreenEngagement.sampleTapped}
              pct={report.translateScreenEngagement.sampleTappedPct}
              barColorClassName="bg-primary"
              detail="of Translate reachers"
            />
            <StatBar
              label="Opened the WhatsApp tutorial"
              count={report.translateScreenEngagement.tutorialTapped}
              pct={report.translateScreenEngagement.tutorialTappedPct}
              barColorClassName="bg-chart-2"
              detail="of Translate reachers"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">Record screen usage</h3>
        <div className="rounded-xl border border-border/70 p-4">
          <div className="flex flex-col gap-3">
            <StatBar
              label="Reached Record tab"
              count={report.recordUsage.reached}
              pct={report.recordUsage.reachedPct}
              barColorClassName="bg-chart-2"
              detail="of app opens"
            />
            <StatBar
              label="Actually used it (selected audio)"
              count={report.recordUsage.audioSelected}
              pct={report.recordUsage.audioSelectedPct}
              barColorClassName="bg-primary"
              detail="of Record reachers"
            />
            <StatBar
              label="Translation succeeded"
              count={report.recordUsage.translationSucceeded}
              pct={report.recordUsage.successRate}
              barColorClassName="bg-emerald-500"
              detail="success rate of attempts"
            />
          </div>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Whisper transcription, GPT translation, and Google Cloud voice generation happen inside a
        single backend request, so they aren't tracked as separate success steps — but a failure in
        any one of them <em>is</em> tagged with which stage broke. See Translation Failures below.
      </p>
    </div>
  );
}
