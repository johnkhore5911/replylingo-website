import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ADMIN_REPORT_QUERY } from "@/lib/admin-query";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getNotificationAudience, sendNotification } from "@/lib/analytics.functions";
import { NOTIFICATION_PRESETS } from "@/lib/notification-presets";
import type { NotificationPlatform } from "@/lib/analytics-types";
import { cn } from "@/lib/utils";
import { ErrorBanner } from "./AdminPrimitives";

const TITLE_MAX = 65;
const BODY_MAX = 240;

const PLATFORM_OPTIONS: { value: NotificationPlatform; label: string }[] = [
  { value: "android", label: "Android" },
  { value: "ios", label: "iOS" },
  { value: "all", label: "Both" },
];

const FIELD_CLASS =
  "w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function NotificationSender() {
  const queryClient = useQueryClient();
  const [platform, setPlatform] = useState<NotificationPlatform>("android");
  const [presetId, setPresetId] = useState("sale-50");
  const [title, setTitle] = useState(NOTIFICATION_PRESETS[0]?.title ?? "");
  const [body, setBody] = useState(NOTIFICATION_PRESETS[0]?.body ?? "");

  const audience = useQuery({
    queryKey: ["admin-notification-audience"],
    queryFn: () => getNotificationAudience(),
    ...ADMIN_REPORT_QUERY,
  });

  const send = useMutation({
    mutationFn: () => sendNotification({ data: { platform, title, body } }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-notification-audience"] }),
  });

  const counts = audience.data?.counts;
  const reach = counts ? counts[platform] : null;
  const platformLabel = PLATFORM_OPTIONS.find((o) => o.value === platform)?.label ?? platform;

  function choosePreset(id: string) {
    setPresetId(id);
    const preset = NOTIFICATION_PRESETS.find((p) => p.id === id);
    if (preset) {
      setTitle(preset.title);
      setBody(preset.body);
    }
  }

  function handleSend() {
    const target =
      reach === null ? platformLabel : `${reach.toLocaleString()} ${platformLabel} users`;
    if (!window.confirm(`Send this notification to ${target}?\n\n${title}\n${body}`)) return;
    send.mutate();
  }

  const canSend =
    title.trim().length > 0 &&
    body.trim().length > 0 &&
    title.length <= TITLE_MAX &&
    body.length <= BODY_MAX &&
    !send.isPending;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <div className="flex flex-col gap-4">
        <div>
          <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Send to
          </span>
          <div className="inline-flex rounded-lg border border-border/70 p-1">
            {PLATFORM_OPTIONS.map((o) => (
              <button
                key={o.value}
                type="button"
                onClick={() => setPlatform(o.value)}
                className={cn(
                  "rounded-md px-4 py-1.5 text-sm font-medium transition-colors",
                  platform === o.value
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {o.label}
                {counts ? ` (${counts[o.value].toLocaleString()})` : ""}
              </button>
            ))}
          </div>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Ready-made notification
          </span>
          <select
            className={FIELD_CLASS}
            value={presetId}
            onChange={(e) => choosePreset(e.target.value)}
          >
            {NOTIFICATION_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
            <option value="custom">Custom (write your own)</option>
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 flex justify-between text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Title
            <span className={title.length > TITLE_MAX ? "text-destructive" : ""}>
              {title.length}/{TITLE_MAX}
            </span>
          </span>
          <input
            className={FIELD_CLASS}
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setPresetId("custom");
            }}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 flex justify-between text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Message
            <span className={body.length > BODY_MAX ? "text-destructive" : ""}>
              {body.length}/{BODY_MAX}
            </span>
          </span>
          <textarea
            rows={4}
            className={FIELD_CLASS}
            value={body}
            onChange={(e) => {
              setBody(e.target.value);
              setPresetId("custom");
            }}
          />
        </label>

        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={handleSend} disabled={!canSend}>
            {send.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            Send to {platformLabel}
            {reach !== null ? ` (${reach.toLocaleString()})` : ""}
          </Button>
          {counts && counts.unknown > 0 && platform !== "all" && (
            <span className="text-xs text-muted-foreground">
              {counts.unknown.toLocaleString()} older users have no platform recorded — only
              &ldquo;Both&rdquo; reaches them.
            </span>
          )}
        </div>

        {send.isError && (
          <ErrorBanner
            message={send.error instanceof Error ? send.error.message : "Failed to send."}
          />
        )}
        {send.data && (
          <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-foreground">
            {send.data.sent
              ? `Sent to ${send.data.totalValidTokens.toLocaleString()} devices (${send.data.totalTicketErrors} failed, ${send.data.invalidTokenCount} invalid tokens skipped).`
              : "No users with a valid push token matched — nothing was sent."}
          </p>
        )}
      </div>

      <div>
        <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Preview
        </span>
        <div className="rounded-2xl border border-border/70 bg-background p-4 shadow-sm">
          <p className="text-xs text-muted-foreground">ReplyLingo · now</p>
          <p className="mt-1 text-sm font-semibold text-foreground">{title || "Title"}</p>
          <p className="mt-0.5 text-sm text-muted-foreground">{body || "Message"}</p>
        </div>
      </div>
    </div>
  );
}
