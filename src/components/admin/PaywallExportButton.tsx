import { useState } from "react";
import { Download, Loader2, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  getAiUsage,
  getFunnelReport,
  getPurchaseSurveyReport,
  getTrafficReport,
} from "@/lib/analytics.functions";
import {
  PAYWALL_PRESETS,
  buildPaywallTextReport,
  daysForPreset,
  paywallReportFileName,
  type PaywallDay,
  type PaywallPresetValue,
} from "@/lib/paywall-export";
import { cn } from "@/lib/utils";

const CONCURRENCY = 4;

export function PaywallExportButton() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<PaywallPresetValue>("2w");
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleDownload() {
    setIsGenerating(true);
    setErrorMessage(null);
    try {
      const windows = daysForPreset(selected);
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      // The AI-usage endpoint counts back from now, so it needs enough days to
      // reach the oldest requested day (e.g. 'yesterday' -> 2).
      const aiDays = Math.min(windows.length + 1, 90);
      const ai = await getAiUsage({ data: { tz, days: aiDays } }).catch(() => null);

      const days: PaywallDay[] = new Array(windows.length);
      let done = 0;
      let next = 0;
      setProgress({ done: 0, total: windows.length });

      async function worker() {
        while (next < windows.length) {
          const i = next++;
          const w = windows[i]!;
          const range = { from: w.from, to: w.to };
          const [funnel, traffic, survey] = await Promise.all([
            getFunnelReport({ data: range }),
            getTrafficReport({ data: range }).catch(() => null),
            getPurchaseSurveyReport({ data: range }).catch(() => null),
          ]);
          days[i] = { window: w, funnel, traffic, survey };
          setProgress({ done: ++done, total: windows.length });
        }
      }
      await Promise.all(Array.from({ length: Math.min(CONCURRENCY, windows.length) }, worker));

      const label = PAYWALL_PRESETS.find((p) => p.value === selected)?.label ?? selected;
      const text = buildPaywallTextReport(days, ai, label);
      const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = paywallReportFileName(label);
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setOpen(false);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to generate the paywall export.");
    } finally {
      setIsGenerating(false);
      setProgress(null);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !isGenerating && setOpen(v)}>
      <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
        <Wallet className="h-4 w-4" />
        Export paywall
      </Button>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Export paywall data (day by day)</DialogTitle>
          <DialogDescription>
            Downloads a .txt with one block per day — paywall funnel, AI usage, traffic sources,
            platform split, checkout survey and failures — newest day first.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-2">
          {PAYWALL_PRESETS.map((p) => (
            <button
              key={p.value}
              type="button"
              disabled={isGenerating}
              onClick={() => setSelected(p.value)}
              className={cn(
                "rounded-lg border px-3 py-2 text-left text-sm font-medium transition-colors",
                selected === p.value
                  ? "border-primary bg-primary/5"
                  : "border-border/70 hover:bg-accent",
              )}
            >
              {p.label}
            </button>
          ))}
        </div>

        {errorMessage && <p className="text-sm text-destructive">{errorMessage}</p>}

        <DialogFooter>
          <Button variant="ghost" size="sm" onClick={() => setOpen(false)} disabled={isGenerating}>
            Cancel
          </Button>
          <Button size="sm" onClick={handleDownload} disabled={isGenerating}>
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {progress ? `Day ${progress.done}/${progress.total}…` : "Generating…"}
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Download .txt
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
