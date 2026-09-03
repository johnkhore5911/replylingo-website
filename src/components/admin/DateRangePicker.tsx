import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  customRange,
  rangeForPreset,
  type DateRange,
  type DateRangePreset,
} from "@/lib/date-ranges";

const PRESETS: Array<{ value: Exclude<DateRangePreset, "custom">; label: string }> = [
  { value: "today", label: "Today" },
  { value: "7d", label: "7 days" },
  { value: "30d", label: "30 days" },
  { value: "90d", label: "90 days" },
  { value: "all", label: "All time" },
];

export function DateRangePicker({
  value,
  onChange,
}: {
  value: DateRange;
  onChange: (range: DateRange) => void;
}) {
  const [customOpen, setCustomOpen] = useState(false);
  const [fromInput, setFromInput] = useState(() => value.from.slice(0, 10));
  const [toInput, setToInput] = useState(() => value.to.slice(0, 10));

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex flex-wrap items-center gap-1 rounded-lg bg-muted p-1">
        {PRESETS.map((preset) => (
          <button
            key={preset.value}
            type="button"
            onClick={() => {
              setCustomOpen(false);
              onChange(rangeForPreset(preset.value));
            }}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              value.preset === preset.value
                ? "bg-background text-foreground shadow"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {preset.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setCustomOpen((v) => !v)}
          className={cn(
            "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
            value.preset === "custom"
              ? "bg-background text-foreground shadow"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          Custom
        </button>
      </div>

      {customOpen && (
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border p-1.5">
          <Input
            type="date"
            value={fromInput}
            onChange={(e) => setFromInput(e.target.value)}
            className="h-8 w-[9.5rem]"
          />
          <span className="text-sm text-muted-foreground">to</span>
          <Input
            type="date"
            value={toInput}
            onChange={(e) => setToInput(e.target.value)}
            className="h-8 w-[9.5rem]"
          />
          <Button
            size="sm"
            onClick={() => {
              if (!fromInput || !toInput) return;
              const from = new Date(`${fromInput}T00:00:00`);
              const to = new Date(`${toInput}T23:59:59.999`);
              if (from > to) return;
              onChange(customRange(from, to));
              setCustomOpen(false);
            }}
          >
            Apply
          </Button>
        </div>
      )}
    </div>
  );
}
