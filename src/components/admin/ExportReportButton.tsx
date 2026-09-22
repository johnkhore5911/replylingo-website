import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { getFunnelReport } from "@/lib/analytics.functions";
import { presetLabel, rangeForPreset, type DateRangePreset } from "@/lib/date-ranges";
import { analyticsReportFileName, buildAnalyticsTextReport } from "@/lib/analytics-export";
import { cn } from "@/lib/utils";

const CHOICES: Array<{ value: Exclude<DateRangePreset, "custom">; description: string }> = [
  { value: "today", description: "Just today's activity." },
  { value: "7d", description: "The last week." },
  { value: "30d", description: "The last month — good default for a general check-in." },
  { value: "90d", description: "The last quarter." },
  { value: "all", description: "Everything since analytics started tracking." },
];

export function ExportReportButton() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Exclude<DateRangePreset, "custom">>("30d");
  const [includeAppContext, setIncludeAppContext] = useState(true);
  const [includePrompt, setIncludePrompt] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleDownload() {
    setIsGenerating(true);
    setErrorMessage(null);
    try {
      const range = rangeForPreset(selected);
      const report = await getFunnelReport({ data: { from: range.from, to: range.to } });
      const text = buildAnalyticsTextReport(report, presetLabel(selected), {
        includeAppContext,
        includePrompt,
      });
      const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = analyticsReportFileName(presetLabel(selected));
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setOpen(false);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to generate the report.");
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
        <Download className="h-4 w-4" />
        Export for AI
      </Button>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Export analytics as a text file</DialogTitle>
          <DialogDescription>
            Builds a plain-text summary of this dashboard that you can paste straight into another
            AI model for analysis. Answer a few questions and it'll put together the file for you.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-5">
          <div>
            <p className="mb-2 text-sm font-medium text-foreground">
              How far back do you need data?
            </p>
            <div className="flex flex-col gap-2">
              {CHOICES.map((choice) => (
                <button
                  key={choice.value}
                  type="button"
                  onClick={() => setSelected(choice.value)}
                  className={cn(
                    "flex flex-col items-start gap-0.5 rounded-lg border px-3 py-2 text-left transition-colors",
                    selected === choice.value
                      ? "border-primary bg-primary/5"
                      : "border-border/70 hover:bg-accent",
                  )}
                >
                  <span className="text-sm font-medium text-foreground">
                    {presetLabel(choice.value)}
                  </span>
                  <span className="text-xs text-muted-foreground">{choice.description}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-lg border border-border/70 p-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <Label htmlFor="include-app-context" className="text-sm font-medium">
                  Include app context
                </Label>
                <p className="text-xs text-muted-foreground">
                  What ReplyLingo does, its website, and its App Store / Google Play links — so a
                  fresh AI conversation already knows what it's looking at.
                </p>
              </div>
              <Switch
                id="include-app-context"
                checked={includeAppContext}
                onCheckedChange={setIncludeAppContext}
              />
            </div>

            <div className="flex items-start justify-between gap-3 border-t border-border/70 pt-3">
              <div>
                <Label htmlFor="include-prompt" className="text-sm font-medium">
                  Include analysis prompt
                </Label>
                <p className="text-xs text-muted-foreground">
                  Adds a ready-made prompt at the end telling the AI to analyze the data and explain
                  what's driving (or holding back) sales.
                </p>
              </div>
              <Switch
                id="include-prompt"
                checked={includePrompt}
                onCheckedChange={setIncludePrompt}
              />
            </div>
          </div>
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
                Generating…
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
