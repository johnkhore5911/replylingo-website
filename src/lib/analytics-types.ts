// Mirrors the JSON shape returned by ReplyLingo_Backend's
// GET /api/admin/funnel and GET /api/admin/user-journey (see
// ReplyLingo_Backend/src/controllers/admin.controller.js). Kept in one
// place so the dashboard never guesses at field names.

export type CountPct = { count: number; pct: number };

export type SlideStats = {
  reached: number;
  reachedPct: number;
  completed: number;
  completedPct: number;
};

export type PermissionStats = {
  shown: number;
  granted: number;
  grantedPct: number;
  denied: number;
  deniedPct: number;
};

export type RetentionBucket = {
  eligible: number;
  returned: number;
  pct: number;
};

export type CoreFunnelStep = {
  key: string;
  label: string;
  count: number;
  pctOfAppOpens: number;
};

export type RecordUsage = {
  reached: number;
  reachedPct: number;
  audioSelected: number;
  audioSelectedPct: number;
  translationStarted: number;
  translationSucceeded: number;
  successRate: number;
};

export type SegmentStats = {
  appOpens: number;
  translationsAttempted: number;
  translationsSucceeded: number;
  successRate: number;
};

// "purchaseStartedUsers" covers BOTH "tapped a plan" and "checkout
// started" — with current mobile instrumentation these are the same
// purchase_started event (fired the instant the buy button is tapped,
// which is also the instant the native purchase sheet opens). There is no
// separate "selected a plan card" event, so they can't be split further
// without a mobile-app change.
export type PlatformMonetizationStats = {
  // Paywall viewers who actually saw the free trial (null = no data yet).
  trialVisibility?: {
    viewers: number;
    trialShown: number;
    trialShownRate: number;
    notShownReasons: Record<string, number>;
  } | null;
  users: number;
  paywallViewedUsers: number;
  paywallViewedEvents: number;
  purchaseStartedUsers: number;
  purchaseCompletedUsers: number;
  purchaseFailedUsers: number;
  cancelledUsers: number;
  conversionRate: number;
};

// One platform / plan / platform x plan slice of the trial + subscription funnel
// (from the RevenueCat webhook's sub_* events). All sub_* values are unique users.
export type SubscriptionSlice = {
  sub_trial_started: number;
  sub_trial_cancelled: number;
  sub_trial_expired: number;
  sub_trial_converted: number;
  sub_paid_started: number;
  sub_renewed: number;
  sub_cancelled: number;
  sub_expired: number;
  activeTrials: number;
  activeTrialsWillConvert: number;
  trialToPaidRate: number;
  revenueUsd: number;
};

export type SubscriptionsReport = {
  includesSandbox: boolean;
  activeTrials: number;
  activeTrialsWillConvert: number;
  activeTrialsCancelled: number;
  totals: Record<string, { users: number; events: number }>;
  rates: { trialToPaid: number; trialToPaidResolved: number };
  revenueUsd: number;
  byPlatform: Record<string, SubscriptionSlice>;
  byPlan: Record<string, SubscriptionSlice>;
  byPlatformPlan: Record<string, SubscriptionSlice>;
};

export type DailyTrendPoint = {
  date: string; // YYYY-MM-DD
  appOpens: number;
  signups: number;
  translationsSucceeded: number;
};

export type FunnelReport = {
  success: boolean;
  range: { from: string; to: string };
  totals: {
    appOpened: number;
    appOpensTotal: number;
    firstTimeOpens: number;
    returningOpens: number;
    onboardingStarted: number;
    onboardingCompleted: number;
    signupStarted: number;
    signupCompleted: number;
  };
  onboardingDropOff: Record<string, SlideStats>;
  onboardingCompletionRate: number;
  signup: {
    reached: number;
    completed: number;
    completionRate: number;
    // Of the people who reached the signup page.
    signedUpFromPage: number;
    loggedInFromPage: number;
    leftFromPage: number;
    byMethod: Record<string, CountPct>;
  };
  permissions: Record<string, PermissionStats>;
  coreProduct: {
    translateScreenReached: number;
    audioSelected: number;
    translationAttempted: number;
    translationSucceeded: number;
    translationFailed: number;
    // Real translations as event counts (sample demo excluded). The fields
    // above are unique users, which is what the funnel stages use.
    translationEvents: {
      attempts: number;
      succeeded: number;
      failed: number;
      noOutcome: number;
      successRate: number;
      sampleRuns: number;
      sampleUsers: number;
    };
    screensReached: Record<string, number>;
  };
  translateScreenEngagement: {
    screenReached: number;
    sampleTapped: number;
    sampleTappedPct: number;
    tutorialTapped: number;
    tutorialTappedPct: number;
  };
  monetization: {
    paywallViewed: number;
    purchaseStarted: number;
    purchaseCompleted: number;
    purchaseFailed: number;
    restorePurchase: number;
    // Client-side trial starts. NOT included in purchaseCompleted (paid only).
    trialStarted?: number;
    planSelected?: number;
    paywallDismissed?: number;
    clickThroughRate: number;
    conversionRate: number;
    purchaseSuccessRate: number;
    viewsBySource: Record<string, CountPct>;
    failuresByType: Record<string, CountPct>;
  };
  failureBreakdown: Record<string, number>;
  coreSuccessFunnel: CoreFunnelStep[];
  recordUsage: RecordUsage;
  platformBreakdown: Record<string, SegmentStats>;
  versionBreakdown: Record<string, SegmentStats>;
  monetizationByPlatform: Record<string, PlatformMonetizationStats>;
  subscriptions?: SubscriptionsReport;
  dailyTrend: DailyTrendPoint[];
  retention: Record<string, RetentionBucket>;
};

// Backend privacy rule guarantees params only ever hold safe primitives
// (never raw objects/arrays) — typed narrowly here so the value is provably
// JSON-serializable across the server-function RPC boundary.
export type JourneyEventParams = Record<string, string | number | boolean | null>;

export type JourneyEvent = {
  name: string;
  params: JourneyEventParams;
  platform: string | null;
  uid: string | null;
  at: string;
};

export type JourneySummary = {
  distinctId: string;
  uid: string | null;
  firstSeenAt: string;
  lastSeenAt: string;
  appOpens: number;
  translationAttempts: number;
  translationSuccesses: number;
  lastSuccessfulTranslationAt: string | null;
};

export type UserJourneyReport = {
  success: boolean;
  summary: JourneySummary | null;
  events: JourneyEvent[];
};

export const RETENTION_DAY_ORDER = ["d1", "d3", "d7", "d14", "d30"] as const;

export const ONBOARDING_SLIDE_COUNT = 4;

// GET /api/admin/ai-usage — per-day AI provider call counts.
export type AiProvider = "groq" | "whisper" | "openai" | "google_tts" | "elevenlabs";
export type AiCounts = Record<AiProvider, number>;

export type AiUsageReport = {
  success: boolean;
  timezone: string;
  today: AiCounts;
  yesterday: AiCounts;
  last7Days: AiCounts;
  daily: { date: string; counts: AiCounts; failed: AiCounts }[]; // newest first
};

// GET /api/admin/traffic — website visits by acquisition channel, and how
// many of those visitors clicked through to an app store.
export type TrafficChannelStats = {
  visitors: number;
  visits: number;
  storeClickers: number;
  storeClicks: number;
  clickRate: number;
  visitorsPct: number;
};

export type TrafficReport = {
  success: boolean;
  range: { from: string; to: string };
  totals: {
    visitors: number;
    visits: number;
    storeClickers: number;
    storeClicks: number;
    clickRate: number;
  };
  channels: Record<string, TrafficChannelStats>;
  landingPages: Record<string, CountPct>;
  sources: Record<string, number>;
  storeClicksByStore: Record<string, number>;
};

// GET /api/admin/traffic-trend — one response holds every range of the graph.
// null = before tracking started (unknown, not zero).
export type TrafficTrendGroup = "chatgpt" | "google" | "direct" | "other";
export type TrafficTrendPoint = {
  start: string; // YYYY-MM-DD: the day, the Monday or the 1st of the month
  visitors: Record<TrafficTrendGroup, number | null>;
  clicks: Record<TrafficTrendGroup, number | null>;
};
export type TrafficTrendReport = {
  success: boolean;
  timezone: string;
  since: string | null;
  today: string;
  day: TrafficTrendPoint[];
  week: TrafficTrendPoint[];
  month: TrafficTrendPoint[];
};

// GET /api/admin/credits — accounts created in the last 30 days, by the day
// they joined and the free credits they used.
export type CreditGroupKey = "zero" | "upTo1" | "upTo2" | "almost" | "all" | "bonus" | "blocked";
export type AccountStatus = "paid" | "trial" | "ended" | "free" | "gone" | "deleted";
export type CreditDay = {
  day: string; // YYYY-MM-DD
  total: number;
  paid: number;
  onTrial: number;
  gone: number;
  groups: Record<CreditGroupKey, number>;
  paidByGroup: Record<CreditGroupKey, number>;
};
export type CreditUser = {
  uid: string;
  email: string | null;
  used: number;
  limit: number;
  group: CreditGroupKey;
  status: AccountStatus;
  day: string;
  joinedAt: string;
  lastActiveAt: string;
};
export type CreditsReport = {
  success: boolean;
  today: string;
  days: CreditDay[];
  users: CreditUser[];
};

// GET /api/admin/bonus — the "I wanted to try it more first" bonus.
export type BonusUser = {
  uid: string;
  email: string | null;
  claimedAt: string;
  used: number;
  limit: number;
  paidAfter: boolean;
  status: AccountStatus;
};
export type BonusReport = {
  success: boolean;
  range: { from: string; to: string };
  wanted: number;
  shown: number;
  closed: number;
  claimed: number;
  usedSome: number;
  usedAll: number;
  paid: number;
  users: BonusUser[];
};

// GET /api/admin/failures — every failed translation, why, and on which phone.
export type FailureTally = { key: string; count: number; people: number };
export type FailureRow = {
  distinctId: string;
  uid: string | null;
  at: string;
  error: string;
  reason: string;
  device: string | null; // null = app older than 2.8.1
  osVersion: string | null;
  platform: string | null;
  appVersion: string | null;
  fileType: string | null;
  fileSize: string | null;
  seconds: number | null;
  attempts: number | null;
  leftApp: boolean;
};
export type FailureType = FailureTally & {
  leftApp: number;
  withDevice: number;
  reasons: FailureTally[];
  devices: FailureTally[];
  rows: FailureRow[];
};
export type FailuresReport = {
  success: boolean;
  range: { from: string; to: string };
  total: number;
  types: FailureType[];
};

// GET /api/admin/purchase-survey — answers to the post-purchase-abandonment
// survey ("what stopped you from subscribing?"), shown only after a user
// cancels checkout. Separate from the funnel/translation report.
export type PurchaseSurveyCount = { count: number; pct: number };

export type PurchaseSurveyReport = {
  success: boolean;
  range: { from: string; to: string };
  totals: {
    responses: number;
    withFeedback: number;
    shown: number;
    submitted: number;
    skipped: number;
    responseRate: number;
  };
  byReason: Record<string, PurchaseSurveyCount>;
  byPlatform: Record<string, PurchaseSurveyCount>;
  byPlan: Record<string, PurchaseSurveyCount>;
  byUseCase: Record<string, PurchaseSurveyCount>;
  useCaseAnswered: number;
  reasonByPlatform: Record<string, Record<string, number>>;
  recentFeedback: {
    text: string;
    reason: string;
    useCase: string | null;
    platform: string;
    plan: string | null;
    appVersion: string | null;
    at: string;
  }[];
};

// GET /api/admin/half-offer — the 50% off offer shown after a cancelled checkout.
export type HalfOfferMode = "off" | "review" | "live";

export type HalfOfferPlatformStats = {
  mode: HalfOfferMode;
  unlocked: number;
  shown: number;
  checkout: number;
  buyers: number;
  renewals: number;
  conversion: number;
  revenueUsd: number;
};

export type HalfOfferPayment = {
  at: string;
  uid: string;
  email: string | null;
  platform: string | null;
  plan: string | null;
  productId: string | null;
  type: "first" | "renewal";
  revenueUsd: number;
  status: "active" | "cancelled" | "changed_plan" | "ended" | "deleted";
  expiresAt: string | null;
};

export type HalfOfferReport = {
  success: boolean;
  range: { from: string; to: string };
  byPlatform: { android: HalfOfferPlatformStats; ios: HalfOfferPlatformStats };
  newFullPriceSubscribers: number;
  payments: HalfOfferPayment[];
};

// POST /api/admin/send-notification and GET /api/admin/notification-audience.
export type NotificationPlatform = "android" | "ios" | "all";

export type NotificationAudience = {
  success: boolean;
  counts: { android: number; ios: number; unknown: number; all: number };
};

export type SendNotificationResult = {
  success: boolean;
  platform: NotificationPlatform;
  sent: boolean;
  totalTargetUsers: number;
  invalidTokenCount: number;
  totalValidTokens: number;
  totalTickets: number;
  totalTicketErrors: number;
};

// GET /api/admin/support/threads, /thread and POST /reply — Help & feedback inbox.
export type SupportPlan = "free" | "trial" | "paid" | "deleted";

export type SupportThreadSummary = {
  uid: string;
  email: string | null;
  isGuest: boolean;
  plan: SupportPlan;
  appLanguage: string | null;
  platform: string | null;
  appVersion: string | null;
  lastText: string;
  lastSender: "user" | "admin";
  lastAt: string;
  messageCount: number;
  unread: number;
  needsReply: boolean;
};

export type SupportThreadList = {
  success: boolean;
  threads: SupportThreadSummary[];
  needsReplyCount: number;
};

export type SupportMessageRow = {
  id: string;
  sender: "user" | "admin";
  text: string;
  createdAt: string;
  platform?: string | null;
  appVersion?: string | null;
};

export type SupportThreadDetail = {
  success: boolean;
  user: { email: string | null; isGuest: boolean; plan: SupportPlan; appLanguage: string | null } | null;
  messages: SupportMessageRow[];
};

export type SupportReplyResult = {
  success: boolean;
  message: SupportMessageRow;
  pushed: boolean;
};
