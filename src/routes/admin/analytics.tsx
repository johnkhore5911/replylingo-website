import { useState } from "react";
import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { LogOut, RefreshCw, Loader2, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { checkAdminSession, logoutAdmin } from "@/lib/admin.functions";
import { ADMIN_REPORT_QUERY } from "@/lib/admin-query";
import { getFunnelReport } from "@/lib/analytics.functions";
import { rangeForPreset, type DateRange } from "@/lib/date-ranges";
import {
  AdminSection,
  ErrorBanner,
  KpiGridSkeleton,
  LoadWhenNear,
} from "@/components/admin/AdminPrimitives";
import { DateRangePicker } from "@/components/admin/DateRangePicker";
import { ExportReportButton } from "@/components/admin/ExportReportButton";
import { PaywallExportButton } from "@/components/admin/PaywallExportButton";
import { SignupBreakdown } from "@/components/admin/SignupBreakdown";
import { MonetizationSection } from "@/components/admin/MonetizationSection";
import { MonetizationByPlatformSection } from "@/components/admin/MonetizationByPlatformSection";
import { SubscriptionsSection } from "@/components/admin/SubscriptionsSection";
import { FailureBreakdown } from "@/components/admin/FailureBreakdown";
import { FailureDetails } from "@/components/admin/FailureDetails";
import { PlatformVersionBreakdown } from "@/components/admin/PlatformVersionBreakdown";
import { RetentionChart } from "@/components/admin/RetentionChart";
import { UserJourneyExplorer } from "@/components/admin/UserJourneyExplorer";
import { AiUsageSection } from "@/components/admin/AiUsageSection";
import { NotificationSender } from "@/components/admin/NotificationSender";
import { TrafficSourcesSection } from "@/components/admin/TrafficSourcesSection";
import { PurchaseSurveySection } from "@/components/admin/PurchaseSurveySection";
import { HalfOfferSection } from "@/components/admin/HalfOfferSection";
import { BonusSection, CreditsSection } from "@/components/admin/CreditsSection";

export const Route = createFileRoute("/admin/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics — ReplyLingo Admin" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  beforeLoad: async () => {
    const { authenticated } = await checkAdminSession();
    if (!authenticated) {
      throw redirect({ to: "/admin" });
    }
  },
  component: AnalyticsDashboard,
});

const SECTIONS = [
  { id: "monetization", label: "Monetization" },
  { id: "subscriptions", label: "Trials & Subs" },
  { id: "half-offer", label: "50% Offer" },
  { id: "checkout-survey", label: "Why not subscribe" },
  { id: "bonus", label: "Bonus" },
  { id: "traffic", label: "Traffic" },
  { id: "credits", label: "Credits used" },
  { id: "signup", label: "Signup" },
  { id: "retention", label: "Retention" },
  { id: "failures", label: "Failures" },
  { id: "devices", label: "Platform & Version" },
  { id: "ai-usage", label: "AI Usage" },
  { id: "notify", label: "Send Notification" },
  { id: "journey", label: "User Journey" },
] as const;

function AnalyticsDashboard() {
  const navigate = useNavigate();
  const [dateRange, setDateRange] = useState<DateRange>(() => rangeForPreset("30d"));

  const queryClient = useQueryClient();

  const { data, isLoading, isFetching, isError, error, dataUpdatedAt } = useQuery({
    queryKey: ["admin-funnel", dateRange.from, dateRange.to],
    queryFn: () =>
      getFunnelReport({ data: { from: dateRange.from, to: dateRange.to, view: "page" } }),
    ...ADMIN_REPORT_QUERY,
  });

  // Reloads only the reports that are on screen. "7 days" and the like end at
  // the moment they were picked, so refreshing moves them up to now; the new
  // range already loads its own reports, and only the others need a reload.
  function refresh() {
    const isPreset = dateRange.preset !== "custom";
    if (dateRange.preset !== "custom") setDateRange(rangeForPreset(dateRange.preset));
    void queryClient.invalidateQueries({
      predicate: ({ queryKey }) =>
        String(queryKey[0]).startsWith("admin-") &&
        !(isPreset && queryKey.includes(dateRange.from)),
    });
  }

  async function handleLogout() {
    await logoutAdmin();
    await navigate({ to: "/admin" });
  }

  return (
    <div className="min-h-screen bg-muted/20">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-bold tracking-tight text-foreground">
                ReplyLingo Analytics
              </h1>
              <p className="text-xs text-muted-foreground">
                {dataUpdatedAt
                  ? `Last updated ${new Date(dataUpdatedAt).toLocaleTimeString()}`
                  : "Loading…"}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="outline" size="sm" onClick={refresh} disabled={isFetching}>
                {isFetching ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <RefreshCw className="h-4 w-4" />
                )}
                Refresh data
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link to="/admin/support">
                  <MessageSquare className="h-4 w-4" />
                  Support inbox
                </Link>
              </Button>
              <ExportReportButton />
              <PaywallExportButton />
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
                Log out
              </Button>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <DateRangePicker value={dateRange} onChange={setDateRange} />
            <nav className="hidden flex-wrap gap-1 text-xs lg:flex">
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="rounded-full px-2.5 py-1 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  {s.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-6">
        {isError && (
          <ErrorBanner
            message={error instanceof Error ? error.message : "Failed to load analytics."}
          />
        )}

        {isLoading && !data && <KpiGridSkeleton count={13} />}

        {data && (
          <>
            <AdminSection
              title="Monetization"
              description="Paywall views, how many tap into a plan, and how many actually buy."
              className="scroll-mt-24"
            >
              <div id="monetization" className="scroll-mt-40" />
              <MonetizationSection report={data} />
              <div className="mt-6">
                <h3 className="mb-3 text-sm font-semibold text-foreground">By platform</h3>
                <MonetizationByPlatformSection
                  monetizationByPlatform={data.monetizationByPlatform}
                />
              </div>
            </AdminSection>

            <AdminSection
              title="Trials & Subscriptions"
              description="Free trials, trial-to-paid conversion and revenue, by platform and plan."
              className="scroll-mt-24"
            >
              <div id="subscriptions" className="scroll-mt-40" />
              <SubscriptionsSection subscriptions={data.subscriptions} />
            </AdminSection>

            <AdminSection
              title="50% off offer"
              description="Shown after someone cancels the payment sheet. Who saw it, who paid, and what they pay."
              className="scroll-mt-24"
            >
              <div id="half-offer" className="scroll-mt-40" />
              <LoadWhenNear>
                <HalfOfferSection dateRange={dateRange} />
              </LoadWhenNear>
            </AdminSection>

            <AdminSection
              title="Why people don't subscribe"
              description="Answers from users who started checkout and then cancelled. Not mixed with translation metrics."
              className="scroll-mt-24"
            >
              <div id="checkout-survey" className="scroll-mt-40" />
              <LoadWhenNear>
                <PurchaseSurveySection dateRange={dateRange} />
              </LoadWhenNear>
            </AdminSection>

            <AdminSection
              title='Bonus: "I wanted to try it more first"'
              description="People who gave this reason are offered their free credits back, once. Did it help?"
              className="scroll-mt-24"
            >
              <div id="bonus" className="scroll-mt-40" />
              <LoadWhenNear>
                <BonusSection dateRange={dateRange} />
              </LoadWhenNear>
            </AdminSection>

            <AdminSection
              title="Traffic Sources"
              description="Where website visitors come from (ChatGPT, search, direct…) and how many click through to an app store."
              className="scroll-mt-24"
            >
              <div id="traffic" className="scroll-mt-40" />
              <LoadWhenNear>
                <TrafficSourcesSection dateRange={dateRange} />
              </LoadWhenNear>
            </AdminSection>

            <AdminSection
              title="Credits used"
              description="New people, by the day they joined: how many free credits they used, and who paid."
              className="scroll-mt-24"
            >
              <div id="credits" className="scroll-mt-40" />
              <LoadWhenNear>
                <CreditsSection />
              </LoadWhenNear>
            </AdminSection>

            <AdminSection
              title="Signup"
              description="How new people sign up, and what happens on the signup page."
              className="scroll-mt-24"
            >
              <div id="signup" className="scroll-mt-40" />
              <SignupBreakdown report={data} />
            </AdminSection>

            <AdminSection
              title="Retention"
              description="Do people who translate once actually come back?"
              className="scroll-mt-24"
            >
              <div id="retention" className="scroll-mt-40" />
              <RetentionChart retention={data.retention} />
            </AdminSection>

            <AdminSection
              title="Translation Failures"
              description="Where the pipeline is actually breaking."
              className="scroll-mt-24"
            >
              <div id="failures" className="scroll-mt-40" />
              <FailureBreakdown report={data} />
              <div className="mt-8">
                <LoadWhenNear>
                  <FailureDetails dateRange={dateRange} />
                </LoadWhenNear>
              </div>
            </AdminSection>

            <AdminSection
              title="Platform & Version"
              description="Is one platform or app version behaving worse than the others?"
              className="scroll-mt-24"
            >
              <div id="devices" className="scroll-mt-40" />
              <PlatformVersionBreakdown
                platformBreakdown={data.platformBreakdown}
                versionBreakdown={data.versionBreakdown}
              />
            </AdminSection>

            <AdminSection
              title="AI Usage"
              description="How many times Groq, OpenAI Whisper (backup), OpenAI translation, Google TTS and ElevenLabs were called."
              className="scroll-mt-24"
            >
              <div id="ai-usage" className="scroll-mt-40" />
              <LoadWhenNear>
                <AiUsageSection />
              </LoadWhenNear>
            </AdminSection>

            <AdminSection
              title="Send Push Notification"
              description="Broadcast a sale or announcement to Android users, iOS users, or both."
              className="scroll-mt-24"
            >
              <div id="notify" className="scroll-mt-40" />
              <LoadWhenNear>
                <NotificationSender />
              </LoadWhenNear>
            </AdminSection>

            <AdminSection
              title="User Journey"
              description="One person's complete event history, by distinctId or uid. Useful when a customer has a problem."
              className="scroll-mt-24"
            >
              <div id="journey" className="scroll-mt-40" />
              <UserJourneyExplorer />
            </AdminSection>
          </>
        )}
      </main>
    </div>
  );
}
