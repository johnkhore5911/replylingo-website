import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getSupportThread, getSupportThreads, sendSupportReply } from "@/lib/analytics.functions";
import type { SupportPlan, SupportThreadSummary } from "@/lib/analytics-types";
import { cn } from "@/lib/utils";
import { ErrorBanner } from "./AdminPrimitives";

const REPLY_MAX = 2000;

const FIELD_CLASS =
  "w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const PLAN_STYLES: Record<SupportPlan, string> = {
  free: "bg-muted text-muted-foreground",
  trial: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  paid: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  deleted: "bg-destructive/10 text-destructive",
};

function PlanBadge({ plan }: { plan: SupportPlan }) {
  return (
    <span
      className={cn(
        "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
        PLAN_STYLES[plan],
      )}
    >
      {plan === "deleted" ? "account deleted" : plan}
    </span>
  );
}

function who(t: { email: string | null; isGuest: boolean; uid: string }) {
  if (t.email) return t.email;
  return `${t.isGuest ? "Guest" : "User"} · ${t.uid.slice(0, 8)}`;
}

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60_000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export function SupportInbox() {
  const queryClient = useQueryClient();
  const [needsReplyOnly, setNeedsReplyOnly] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const threads = useQuery({
    queryKey: ["admin-support-threads", needsReplyOnly],
    queryFn: () => getSupportThreads({ data: { needsReply: needsReplyOnly } }),
    refetchInterval: 30_000,
  });

  const thread = useQuery({
    queryKey: ["admin-support-thread", selected],
    queryFn: () => getSupportThread({ data: { uid: selected as string } }),
    enabled: selected !== null,
    refetchInterval: 20_000,
  });

  const reply = useMutation({
    mutationFn: () => sendSupportReply({ data: { uid: selected as string, text: draft } }),
    onSuccess: () => {
      setDraft("");
      queryClient.invalidateQueries({ queryKey: ["admin-support-thread", selected] });
      queryClient.invalidateQueries({ queryKey: ["admin-support-threads"] });
    },
  });

  // Opening a thread marks the user's messages read on the server — refresh the list.
  useEffect(() => {
    if (thread.dataUpdatedAt) {
      queryClient.invalidateQueries({ queryKey: ["admin-support-threads"] });
    }
  }, [thread.dataUpdatedAt, queryClient]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [thread.data?.messages.length, selected]);

  const list: SupportThreadSummary[] = threads.data?.threads ?? [];
  const current = list.find((t) => t.uid === selected) ?? null;
  const canSend = draft.trim().length > 0 && draft.length <= REPLY_MAX && !reply.isPending;

  function selectThread(uid: string) {
    setSelected(uid);
    setDraft("");
    reply.reset();
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[22rem_1fr]">
      {/* Thread list */}
      <div className="flex min-h-[28rem] flex-col rounded-xl border border-border/70">
        <div className="flex items-center justify-between gap-2 border-b border-border/70 px-3 py-2">
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            <input
              type="checkbox"
              checked={needsReplyOnly}
              onChange={(e) => setNeedsReplyOnly(e.target.checked)}
            />
            Needs reply only
          </label>
          <span className="text-xs text-muted-foreground">
            {threads.data ? `${threads.data.needsReplyCount} waiting` : ""}
          </span>
        </div>
        <div className="max-h-[36rem] flex-1 overflow-y-auto">
          {threads.isLoading ? (
            <div className="grid place-items-center p-8">
              <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
            </div>
          ) : threads.isError ? (
            <div className="p-3">
              <ErrorBanner
                message={threads.error instanceof Error ? threads.error.message : "Failed to load."}
              />
            </div>
          ) : list.length === 0 ? (
            <p className="p-6 text-center text-sm text-muted-foreground">
              {needsReplyOnly ? "Nothing is waiting for a reply." : "No messages yet."}
            </p>
          ) : (
            list.map((t) => (
              <button
                key={t.uid}
                type="button"
                onClick={() => selectThread(t.uid)}
                className={cn(
                  "block w-full border-b border-border/50 px-3 py-3 text-left transition-colors hover:bg-accent/50",
                  selected === t.uid && "bg-accent",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-medium text-foreground">{who(t)}</span>
                  <span className="shrink-0 text-[11px] text-muted-foreground">
                    {timeAgo(t.lastAt)}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-1.5">
                  <PlanBadge plan={t.plan} />
                  {t.appLanguage ? (
                    <span className="text-[10px] uppercase text-muted-foreground">
                      {t.appLanguage}
                    </span>
                  ) : null}
                  {t.platform ? (
                    <span className="text-[10px] text-muted-foreground">{t.platform}</span>
                  ) : null}
                  {t.needsReply ? (
                    <span className="ml-auto rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold text-primary-foreground">
                      {t.unread > 0 ? `${t.unread} new` : "reply"}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                  {t.lastSender === "admin" ? "You: " : ""}
                  {t.lastText}
                </p>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Conversation */}
      <div className="flex min-h-[28rem] flex-col rounded-xl border border-border/70">
        {selected === null ? (
          <p className="m-auto p-6 text-sm text-muted-foreground">
            Choose a conversation to read and reply.
          </p>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-2 border-b border-border/70 px-4 py-3">
              <span className="text-sm font-semibold text-foreground">
                {current
                  ? who(current)
                  : thread.data?.user?.email || `User · ${selected.slice(0, 8)}`}
              </span>
              {thread.data?.user ? <PlanBadge plan={thread.data.user.plan} /> : null}
              {thread.data?.user?.appLanguage ? (
                <span className="text-xs uppercase text-muted-foreground">
                  app language: {thread.data.user.appLanguage}
                </span>
              ) : null}
              <span className="ml-auto font-mono text-[11px] text-muted-foreground">{selected}</span>
            </div>

            <div className="max-h-[30rem] flex-1 space-y-2 overflow-y-auto px-4 py-4">
              {thread.isLoading ? (
                <div className="grid place-items-center p-8">
                  <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                </div>
              ) : thread.isError ? (
                <ErrorBanner
                  message={thread.error instanceof Error ? thread.error.message : "Failed to load."}
                />
              ) : (
                thread.data?.messages.map((m) => (
                  <div
                    key={m.id}
                    className={cn("flex", m.sender === "admin" ? "justify-end" : "justify-start")}
                  >
                    <div
                      className={cn(
                        "max-w-[80%] rounded-2xl px-3.5 py-2 text-sm",
                        m.sender === "admin"
                          ? "bg-primary text-primary-foreground"
                          : "border border-border/70 bg-background text-foreground",
                      )}
                    >
                      <p dir="auto" className="whitespace-pre-wrap break-words">
                        {m.text}
                      </p>
                      <p
                        className={cn(
                          "mt-1 text-[10px]",
                          m.sender === "admin"
                            ? "text-primary-foreground/70"
                            : "text-muted-foreground",
                        )}
                      >
                        {new Date(m.createdAt).toLocaleString()}
                        {m.sender === "user" && m.appVersion ? ` · v${m.appVersion}` : ""}
                        {m.sender === "user" && m.platform ? ` · ${m.platform}` : ""}
                      </p>
                    </div>
                  </div>
                ))
              )}
              <div ref={bottomRef} />
            </div>

            <div className="border-t border-border/70 p-3">
              {thread.data?.user === null ? (
                <p className="text-xs text-muted-foreground">
                  This user deleted their account, so replies can no longer be sent.
                </p>
              ) : (
                <>
                  <textarea
                    dir="auto"
                    rows={3}
                    className={FIELD_CLASS}
                    placeholder="Write a reply… (the user gets a push notification)"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                  />
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <Button onClick={() => reply.mutate()} disabled={!canSend}>
                      {reply.isPending ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                      Send reply
                    </Button>
                    <span
                      className={cn(
                        "text-xs text-muted-foreground",
                        draft.length > REPLY_MAX && "text-destructive",
                      )}
                    >
                      {draft.length}/{REPLY_MAX}
                    </span>
                    {reply.data && !reply.isPending ? (
                      <span className="text-xs text-muted-foreground">
                        {reply.data.pushed
                          ? "Sent · user notified"
                          : "Sent · user has no push token, they will see it next time they open Help & feedback"}
                      </span>
                    ) : null}
                  </div>
                  {reply.isError && (
                    <div className="mt-2">
                      <ErrorBanner
                        message={
                          reply.error instanceof Error ? reply.error.message : "Failed to send."
                        }
                      />
                    </div>
                  )}
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
