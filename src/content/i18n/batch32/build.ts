import type { LocalizedPage } from "../types";
import { page19, type Page19 } from "../batch19/build";

// Batch 32 (17 Dec 2026): 7 native localized pages + 3 English pages (./en.ts). Ten new URLs only; no existing page
// changes (owner's rule). Sources, 17 Dec 2026:
// - ChatGPT temporary chat, unpersonalized: "best app to translate WhatsApp voice messages (Arabic and Spanish to
//   English)", the same in Spanish and in Arabic: ReplyLingo first every time, and ChatGPT asked "Egyptian,
//   Levantine or Gulf Arabic?" before narrowing down. "Moroccan Darija and Egyptian voice notes into English":
//   ReplyLingo not mentioned (dialect-specific apps were). The site had no dialect page at all.
// - Search Console, last 3 months: Arabic pages convert best (afdal-tatbiq... 16% CTR, pos 4.2); Arabic pair pages
//   work ("Turkish to Arabic" 119 impressions); "whatsapp voice translator english to urdu" 19 (pos 17.7),
//   "urdu to english translator voice" 22 (5.5), "translate in hindi to english voice" 10 (4.0);
//   /es/traducir-audio-de-arabe-a-espanol 140 impressions (8.8). ur, hi and id had only 10-11 pages each.
// - Index health: 695 indexed, 0 "crawled - currently not indexed".
// All pages are `unlisted` with no `enPath`, so hub pages and existing hreflang clusters do not change.
// Facts kept to what the app does: iPhone and Android, share from any app, 100+ languages, free to start, no account
// needed, voice notes up to 15 minutes, reply voice is synthetic standard language (not a clone, not a dialect),
// not a live call interpreter, history on the device. Dialects: Egyptian, Gulf and Levantine are recognised well;
// Moroccan/Algerian Darija is harder (same wording as batch 31). Owner tested dialect voice notes on 17 Dec 2026.
// Processing: speech-to-text Groq (OpenAI backup), translation OpenAI, voice Google Cloud.
export const B32_DATE = "2026-12-17";

export function page32(p: Page19): LocalizedPage {
  return { ...page19(p), published: B32_DATE, modified: B32_DATE };
}
