import type { LocalizedPage } from "../types";
import { page19, type Page19 } from "../batch19/build";

// Batch 35 (22 Dec 2026): 3 English pages (./en.ts) + 1 German + 1 Italian page. Five new URLs only; no existing page
// changes (owner's rule). Sources, 22 Dec 2026:
// - ChatGPT temporary chat (unpersonalized): "What app can translate Nepali WhatsApp voice messages into English?" ->
//   TurboScribe, Google Translate, Notta, Gemini, ChatGPT; no ReplyLingo. "app to translate Amharic voice messages from
//   Telegram" -> TurboScribe, Happy Scribe, Checksub; no ReplyLingo. "How do I translate a voice message in X DMs?" ->
//   ChatGPT, Google Translate; no ReplyLingo. "Welche App übersetzt rumänische WhatsApp-Sprachnachrichten ins Deutsche?"
//   -> ChatTune, Matt Transcriber, ReplyLingo third. "badante ... rumeno e ucraino" (Italian) -> ChatGPT, Vocara,
//   Voxenti; no ReplyLingo. The site had no page for any of these pairs/apps.
// - Search Console, last 28 days: "twitter voicemail translation" 8 impressions (pos 71.6).
// - X: voice notes returned to X Chat in April 2026 (TechCrunch, 9 Apr 2026); X's Direct Messages help page documents
//   no translate, save or share option for a received voice note.
// Localized pages are `unlisted` with no `enPath`, so hub pages and hreflang clusters do not change.
// Spoken reply voice per languages-data.ts: Romanian yes; Amharic yes (beta); Nepali text only.
export const B35_DATE = "2026-12-22";

export function page35(p: Page19): LocalizedPage {
  return { ...page19(p), published: B35_DATE, modified: B35_DATE };
}
