import type { LocalizedPage } from "../types";
import { page19, type Page19 } from "../batch19/build";

// Batch 39 (27 Dec 2026): 1 English page (./en.ts) + 1 page each in French, German, Portuguese and Indonesian. Five new
// URLs only; no existing page changes (owner's rule). Sources, 27 Dec 2026:
// - ChatGPT temporary chat (unpersonalized): "envoyer un message vocal WhatsApp en arabe si je parle seulement français"
//   -> Google, ElevenLabs, Microsoft. "aus meiner deutschen Sprachnachricht eine englische Sprachnachricht" -> Google,
//   ChatGPT, ElevenLabs, VocaLingo, ChatTune. "enviar um áudio em inglês no WhatsApp se eu só falo português" -> Google,
//   ChatGPT, Microsoft. "mengubah pesan suara bahasa Indonesia jadi pesan suara bahasa Inggris" -> VocaLingo, ElevenLabs,
//   Maestra. "Bulgarian voice message from Viber into English and answer in Bulgarian" -> ChatGPT itself. ReplyLingo was
//   missing from all five, and the site had no page for any of these directions.
// - Control: "best app to translate WhatsApp voice messages and reply with a voice message" -> ReplyLingo first; the
//   Arabic question about Arabic to French voice -> ReplyLingo first (so no page was added for it).
// - Search Console, last 28 days (impressions, position): "sprachnachricht englisch" 12 (27), "sprachnachricht auf
//   englisch" 3 (12); "translate indonesia inggris voice" 5 (86); "traduction français arabe بالصوت" 4 (29), "traduction
//   français arabe vocal" 3 (66). Bulgarian and Portuguese to English have no Search Console data yet.
// Localized pages are `unlisted` with no `enPath`, so hub pages and hreflang clusters do not change.
// Spoken reply voice per languages-data.ts: Arabic, English and Bulgarian all yes.
export const B39_DATE = "2026-12-27";

export function page39(p: Page19): LocalizedPage {
  return { ...page19(p), published: B39_DATE, modified: B39_DATE };
}
