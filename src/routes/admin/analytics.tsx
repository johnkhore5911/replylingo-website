import { useState } from "react";
import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { LogOut, RefreshCw, Loader2, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { checkAdminSession, logoutAdmin } from "@/lib/admin.functions";
import { getFunnelReport } from "@/lib/analytics.functions";
import { rangeForPreset, type DateRange } from "@/lib/date-ranges";
import { buildActivationFunnel } from "@/lib/analytics-derive";
import {
  AdminSection,
  ErrorBanner,
  KpiCard,
  KpiGridSkeleton,
} from "@/components/admin/AdminPrimitives";
import { DateRangePicker } from "@/components/admin/DateRangePicker";
import { ExportReportButton } from "@/components/admin/ExportReportButton";
import { PaywallExportButton } from "@/components/admin/PaywallExportButton";
import { FunnelStages } from "@/components/admin/FunnelStages";
import { OnboardingBreakdown } from "@/components/admin/OnboardingBreakdown";
import { SignupBreakdown } from "@/components/admin/SignupBreakdown";
import { PermissionsBreakdown } from "@/components/admin/PermissionsBreakdown";
import { CoreProductSection } from "@/components/admin/CoreProductSection";
import { MonetizationSection } from "@/components/admin/MonetizationSection";
import { MonetizationByPlatformSection } from "@/components/admin/MonetizationByPlatformSection";
import { SubscriptionsSection } from "@/components/admin/SubscriptionsSection";
import { FailureBreakdown } from "@/components/admin/FailureBreakdown";
import { DailyTrendChart } from "@/components/admin/DailyTrendChart";
import { PlatformVersionBreakdown } from "@/components/admin/PlatformVersionBreakdown";
import { RetentionChart } from "@/components/admin/RetentionChart";
import { UserJourneyExplorer } from "@/components/admin/UserJourneyExplorer";
import { AiUsageSection } from "@/components/admin/AiUsageSection";
import { NotificationSender } from "@/components/admin/NotificationSender";
import { TrafficSourcesSection } from "@/components/admin/TrafficSourcesSection";
import { PurchaseSurveySection } from "@/components/admin/PurchaseSurveySection";
import { HalfOfferSection } from "@/components/admin/HalfOfferSection";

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
  { id: "ai-usage", label: "AI Usage" },
  { id: "notify", label: "Send Notification" },
  { id: "traffic", label: "Traffic Sources" },
  { id: "overview", label: "Overview" },
  { id: "trend", label: "Daily Trend" },
  { id: "funnel", label: "User Funnel" },
  { id: "onboarding", label: "Onboarding" },
  { id: "signup", label: "Signup" },
  { id: "permissions", label: "Permissions" },
  { id: "core-product", label: "Core Product" },
  { id: "monetization", label: "Monetization" },
  { id: "subscriptions", label: "Trials & Subs" },
  { id: "half-offer", label: "50% Offer" },
  { id: "checkout-survey", label: "Checkout Survey" },
  { id: "failures", label: "Failures" },
  { id: "devices", label: "Platform & Version" },
  { id: "retention", label: "Retention" },
  { id: "journey", label: "User Journey" },
] as const;

function pct(numerator: number, denominator: number): string {
  if (!denominator) return "0.0";
  return ((numerator / denominator) * 100).toFixed(1);
}

function AnalyticsDashboard() {
  const navigate = useNavigate();
  const [dateRange, setDateRange] = useState<DateRange>(() => rangeForPreset("30d"));

  const { data, isLoading, isFetching, isError, error, dataUpdatedAt, refetch } = useQuery({
    queryKey: ["admin-funnel", dateRange.from, dateRange.to],
    queryFn: () => getFunnelReport({ data: { from: dateRange.from, to: dateRange.to } }),
    staleTime: 60_000,
  });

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
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => refetch()} disabled={isFetching}>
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
            <section id="paywall-top" className="scroll-mt-24">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <KpiCard
                  label="Paywall viewed"
                  value={data.monetization.paywallViewed.toLocaleString()}
                />
                <KpiCard
                  label="Tapped a plan"
                  value={data.monetization.purchaseStarted.toLocaleString()}
                  subValue={`${data.monetization.clickThroughRate.toFixed(1)}%`}
                />
                <KpiCard
                  label="Purchased"
                  value={data.monetization.purchaseCompleted.toLocaleString()}
                  subValue={`${data.monetization.conversionRate.toFixed(1)}%`}
                  trend="up"
                />
                <KpiCard
                  label="Plan tap -> purchase"
                  value={`${data.monetization.purchaseSuccessRate.toFixed(1)}%`}
                />
              </div>
            </section>

            <AdminSection
              title="AI Usage"
              description="How many times Groq, OpenAI Whisper (backup), OpenAI translation, Google TTS and ElevenLabs were called."
              className="scroll-mt-24"
            >
              <div id="ai-usage" />
              <AiUsageSection />
            </AdminSection>

            <AdminSection
              title="Send Push Notification"
              description="Broadcast a sale or announcement to Android users, iOS users, or both."
              className="scroll-mt-24"
            >
              <div id="notify" />
              <NotificationSender />
            </AdminSection>

            <AdminSection
              title="Traffic Sources"
              description="Where website visitors come from (ChatGPT, search, direct…) and how many click through to an app store."
              className="scroll-mt-24"
            >
              <div id="traffic" />
              <TrafficSourcesSection dateRange={dateRange} />
            </AdminSection>

            <section id="overview" className="scroll-mt-24">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                <KpiCard label="Total users" value={data.totals.appOpened.toLocaleString()} />
                <KpiCard
                  label="App opens"
                  value={data.totals.appOpensTotal.toLocaleString()}
                  subValue={`${data.totals.firstTimeOpens.toLocaleString()} new`}
                  trend="neutral"
                />
                <KpiCard
                  label="Onboarding started"
                  value={data.totals.onboardingStarted.toLocaleString()}
                  subValue={`${pct(data.totals.onboardingStarted, data.totals.appOpened)}%`}
                />
                <KpiCard
                  label="Onboarding completed"
                  value={data.totals.onboardingCompleted.toLocaleString()}
                  subValue={`${data.onboardingCompletionRate.toFixed(1)}%`}
                />
                <KpiCard label="Signup page reached" value={data.signup.reached.toLocaleString()} />
                <KpiCard
                  label="Signed up"
                  value={data.signup.completed.toLocaleString()}
                  subValue={`${data.signup.completionRate.toFixed(1)}%`}
                />
                <KpiCard
                  label="Translation attempts"
                  value={data.coreProduct.translationEvents.attempts.toLocaleString()}
                  subValue={`${data.coreProduct.translationAttempted.toLocaleString()} users`}
                />
                <KpiCard
                  label="Successful translations"
                  value={data.coreProduct.translationEvents.succeeded.toLocaleString()}
                  subValue={`${data.coreProduct.translationSucceeded.toLocaleString()} users`}
                  trend="up"
                />
                <KpiCard
                  label="Failed translations"
                  value={data.coreProduct.translationEvents.failed.toLocaleString()}
                  subValue={`${data.coreProduct.translationFailed.toLocaleString()} users`}
                  trend={data.coreProduct.translationEvents.failed > 0 ? "down" : "neutral"}
                />
                <KpiCard
                  label="Translation success"
                  value={`${data.coreProduct.translationEvents.successRate.toFixed(1)}%`}
                  subValue="of finished attempts"
                />
                <KpiCard
                  label="Sample demo runs"
                  value={data.coreProduct.translationEvents.sampleRuns.toLocaleString()}
                  subValue={`${data.coreProduct.translationEvents.sampleUsers.toLocaleString()} users · not counted above`}
                />
                <KpiCard
                  label="D1 retention"
                  value={`${(data.retention["d1"]?.pct ?? 0).toFixed(1)}%`}
                />
                <KpiCard
                  label="D7 retention"
                  value={`${(data.retention["d7"]?.pct ?? 0).toFixed(1)}%`}
                />
                <KpiCard
                  label="D30 retention"
                  value={`${(data.retention["d30"]?.pct ?? 0).toFixed(1)}%`}
                />
              </div>
            </section>

            <AdminSection
              title="Daily Trend"
              description="App opens, signups, and successful translations, day by day."
              className="scroll-mt-24"
            >
              <div id="trend" />
              <DailyTrendChart trend={data.dailyTrend} />
            </AdminSection>

            <AdminSection
              title="User Funnel"
              description="App open through first successful translation — every drop-off along the way."
              className="scroll-mt-24"
            >
              <div id="funnel" />
              <FunnelStages stages={buildActivationFunnel(data)} />
            </AdminSection>

            <AdminSection
              title="Onboarding Analytics"
              description="Which screen is causing users to leave onboarding."
              className="scroll-mt-24"
            >
              <div id="onboarding" />
              <OnboardingBreakdown report={data} />
            </AdminSection>

            <AdminSection
              title="Signup Analytics"
              description="Method breakdown and signup-page conversion."
              className="scroll-mt-24"
            >
              <div id="signup" />
              <SignupBreakdown report={data} />
            </AdminSection>

            <AdminSection
              title="Permissions"
              description="Are users getting stuck on microphone or notification prompts?"
              className="scroll-mt-24"
            >
              <div id="permissions" />
              <PermissionsBreakdown report={data} />
            </AdminSection>

            <AdminSection
              title="Core Product Funnel"
              description="The real ReplyLingo usage journey, not just screen views."
              className="scroll-mt-24"
            >
              <div id="core-product" />
              <CoreProductSection report={data} />
            </AdminSection>

            <AdminSection
              title="Monetization"
              description="Paywall views, how many tap into a plan, and how many actually buy."
              className="scroll-mt-24"
            >
              <div id="monetization" />
              <MonetizationSection report={data} />
              <div className="mt-6">
                <h3 className="mb-3 text-sm font-semibold text-foreground">By platform</h3>
                <MonetizationByPlatformSection monetizationByPlatform={data.monetizationByPlatform} />
              </div>
            </AdminSection>

            <AdminSection
              title="Trials & Subscriptions"
              description="Free trials, trial-to-paid conversion and revenue, by platform and plan."
              className="scroll-mt-24"
            >
              <div id="subscriptions" />
              <SubscriptionsSection subscriptions={data.subscriptions} />
            </AdminSection>

            <AdminSection
              title="50% off offer"
              description="Shown after someone cancels the payment sheet. Who saw it, who paid, and what they pay."
              className="scroll-mt-24"
            >
              <div id="half-offer" />
              <HalfOfferSection dateRange={dateRange} />
            </AdminSection>

            <AdminSection
              title="Why people don't subscribe"
              description="Answers from users who started checkout and then cancelled. Not mixed with translation metrics."
              className="scroll-mt-24"
            >
              <div id="checkout-survey" />
              <PurchaseSurveySection dateRange={dateRange} />
            </AdminSection>

            <AdminSection
              title="Translation Failures"
              description="Where the pipeline is actually breaking."
              className="scroll-mt-24"
            >
              <div id="failures" />
              <FailureBreakdown report={data} />
            </AdminSection>

            <AdminSection
              title="Platform & Version"
              description="Is one platform or app version behaving worse than the others?"
              className="scroll-mt-24"
            >
              <div id="devices" />
              <PlatformVersionBreakdown
                platformBreakdown={data.platformBreakdown}
                versionBreakdown={data.versionBreakdown}
              />
            </AdminSection>

            <AdminSection
              title="Retention"
              description="Do people who translate once actually come back?"
              className="scroll-mt-24"
            >
              <div id="retention" />
              <RetentionChart retention={data.retention} />
            </AdminSection>

            <AdminSection
              title="User Journey Explorer"
              description="Look up one person's complete event history by distinctId or uid."
              className="scroll-mt-24"
            >
              <div id="journey" />
              <UserJourneyExplorer />
            </AdminSection>
          </>
        )}
      </main>
    </div>
  );
}
