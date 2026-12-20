import type { LocalizedPage } from "../types";
import { page19, type Page19 } from "../batch19/build";

// Batch 34 (20 Dec 2026): 10 new native "best app" pages (tr Instagram + Telegram, fa Telegram, hi Android + iPhone,
// ur Android, bn Android, id Android + Instagram, ar WhatsApp voice to text). Ten new URLs only; no existing page
// changes (owner's rule). All `unlisted` with no `enPath`, so hub pages and existing hreflang clusters stay the same.
// Sources, 20 Dec 2026:
// - Search Console, last 28 days: localized "best app" pages earn most clicks (/ar/afdal-tatbiq-litarjamat-rasael-
//   whatsapp-alsawtiya 43 clicks, 12.5% CTR; /ur/...-behtareen-app 10.5%; /pt and /es best-app pages 7-8%).
//   /ar/tahweel-rasala-sawtiya-ila-nass 40% CTR. Pair "voice translator" pages: high impressions, ~0 clicks.
// - ChatGPT temporary chat: "best Android app to translate Hindi WhatsApp voice messages" -> ReplyLingo first.
//   Turkish "best app to translate Instagram voice messages" -> Notta, Google Translate, Swift Translate; no
//   ReplyLingo (no Turkish Instagram best-app page existed).
// - AlsoAsked (US): "Is there an app to translate voice messages?", "How do I translate someone's voice message?".
// Facts kept to batch 32 wording: iPhone and Android, share from any app, 100+ languages, free to start, no account,
// synthetic reply voice (not a clone), history on the device. Instagram steps are the owner's method (batch 22).
// Other apps: same sources as batch 22 / batch 24 (their own pages, 18 Nov - 7 Dec 2026).
export const B34_DATE = "2026-12-20";

export function page34(p: Page19): LocalizedPage {
  return { ...page19(p), published: B34_DATE, modified: B34_DATE };
}
