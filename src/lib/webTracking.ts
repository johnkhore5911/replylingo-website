// First-party website visit tracking — feeds the same /api/analytics/track
// endpoint (and Event collection) as the mobile app, under its own event
// names (web_visit, store_click). No cookies, no third-party scripts: an
// anonymous id in localStorage, plus a per-session attribution record in
// sessionStorage so a store_click on page 3 is still credited to the
// ChatGPT link the visitor originally arrived from.

import { isLocalizedPrefix } from "../content/i18n/codes";

const PRODUCTION_API_BASE_URL = "https://replylingo-proxy.vercel.app";

// A dev tunnel (ngrok) or localhost URL committed in .env once silently sent
// every production visit to a dead address and tracking stopped. Never let a
// production build use one — fall back to the real API instead. For local
// testing put the tunnel URL in .env.local (it is gitignored).
function resolveApiBaseUrl(): string {
  const configured = import.meta.env["VITE_REPLYLINGO_API_BASE_URL"];
  if (!configured) return PRODUCTION_API_BASE_URL;
  if (import.meta.env.PROD && /ngrok|localhost|127\.0\.0\.1|\.local\b/i.test(configured)) {
    return PRODUCTION_API_BASE_URL;
  }
  return configured.replace(/\/+$/, "");
}

const API_BASE_URL: string = resolveApiBaseUrl();

const VISITOR_KEY = "rl_web_id";
const ATTRIBUTION_KEY = "rl_web_attribution";

export type Attribution = {
  channel: string;
  source: string; // raw utm_source or referrer host — "direct" if neither
  medium: string | null;
  campaign: string | null;
  landingPage: string;
};

// Source name (lowercased utm_source, or a referrer hostname) -> channel.
// Order matters: first match wins. Anything unmatched becomes "other".
const CHANNEL_RULES: Array<[RegExp, string]> = [
  [/chatgpt|openai/, "chatgpt"],
  [/perplexity/, "perplexity"],
  [/gemini|bard\.google|aistudio/, "gemini"],
  [/claude|anthropic/, "claude"],
  [/copilot|bing\.com\/chat/, "copilot"],
  [/deepseek|you\.com|phind|kagi|grok|x\.ai|meta\.ai/, "other_ai"],
  [/google\./, "google"],
  [/bing\./, "bing"],
  [/duckduckgo|yahoo\.|ecosia|brave\.com|yandex|baidu/, "other_search"],
  [
    /facebook|instagram|twitter|(^|\.)x\.com|t\.co$|reddit|linkedin|youtube|tiktok|pinterest|whatsapp|telegram|quora/,
    "social",
  ],
];

export function classifyChannel(source: string): string {
  const s = source.toLowerCase();
  for (const [pattern, channel] of CHANNEL_RULES) {
    if (pattern.test(s)) return channel;
  }
  return "other";
}

function safeGet(storage: Storage, key: string): string | null {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(storage: Storage, key: string, value: string): void {
  try {
    storage.setItem(key, value);
  } catch {
    // Private mode / blocked storage — tracking degrades, never throws.
  }
}

function getVisitorId(): string {
  const existing = safeGet(localStorage, VISITOR_KEY);
  if (existing) return existing;
  const id = `web_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
  safeSet(localStorage, VISITOR_KEY, id);
  return id;
}

function referrerHost(): string | null {
  if (!document.referrer) return null;
  try {
    const host = new URL(document.referrer).hostname.replace(/^www\./, "");
    // Our own pages (incl. www/non-www) are navigation, not acquisition.
    return host.endsWith("replylingo.com") ? null : host;
  } catch {
    return null;
  }
}

function isLikelyBot(): boolean {
  return (
    navigator.webdriver === true ||
    /bot|crawl|spider|headless|lighthouse/i.test(navigator.userAgent)
  );
}

function readAttribution(): Attribution | null {
  const raw = safeGet(sessionStorage, ATTRIBUTION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Attribution;
  } catch {
    return null;
  }
}

// Language of the page being viewed: first path segment for localized pages
// (/pt/...), "en" for the English site.
function pageLang(): string {
  const first = window.location.pathname.split("/")[1] ?? "";
  return isLocalizedPrefix(first) ? first : "en";
}

function send(name: string, params: Record<string, string | null>): void {
  const payload = JSON.stringify({
    name,
    distinctId: getVisitorId(),
    platform: "web",
    clientTimestamp: Date.now(),
    params: { ...params, lang: pageLang() },
  });
  try {
    // keepalive lets the request survive the page unloading — important for
    // store_click, where the tab navigates away immediately. The backend's
    // cors() handles the JSON preflight.
    void fetch(`${API_BASE_URL}/api/analytics/track`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Fire-and-forget: analytics must never break the page.
  }
}

// Call once per full page load. Fires web_visit when this is a new session
// or when the URL carries a fresh utm_source (e.g. a ChatGPT link opened in
// an already-open tab); otherwise it is just in-session navigation.
export function trackLanding(): void {
  if (typeof window === "undefined" || isLikelyBot()) return;
  if (window.location.pathname.startsWith("/admin")) return;

  const url = new URL(window.location.href);
  const utmSource = url.searchParams.get("utm_source");
  const existing = readAttribution();
  if (existing && !utmSource) return;

  const source = utmSource?.trim().toLowerCase() || referrerHost() || "direct";

  // The mobile app's Settings/Auth screens open /privacy (and /<lang>/privacy)
  // with no utm and no referrer. Those are existing users, not prospects, so
  // counting them as "direct" visitors would dilute the store-click rate.
  const isAppPrivacyOpen =
    source === "direct" && /^(\/[a-z]{2})?\/privacy\/?$/.test(url.pathname);
  if (isAppPrivacyOpen) return;

  const attribution: Attribution = {
    channel: source === "direct" ? "direct" : classifyChannel(source),
    source,
    medium: url.searchParams.get("utm_medium"),
    campaign: url.searchParams.get("utm_campaign"),
    landingPage: url.pathname,
  };
  safeSet(sessionStorage, ATTRIBUTION_KEY, JSON.stringify(attribution));

  send("web_visit", {
    channel: attribution.channel,
    source: attribution.source,
    medium: attribution.medium,
    campaign: attribution.campaign,
    landing_page: attribution.landingPage,
  });
}

export function trackStoreClick(store: "app_store" | "google_play"): void {
  if (typeof window === "undefined" || isLikelyBot()) return;
  const a = readAttribution();
  send("store_click", {
    store,
    channel: a?.channel ?? "direct",
    source: a?.source ?? "direct",
    landing_page: a?.landingPage ?? null,
    page: window.location.pathname,
  });
}
