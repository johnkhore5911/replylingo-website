import type { LocalizedPage } from "../types";
import { page19, type Page19 } from "../batch19/build";

// Batch 40 (29 Dec 2026): 1 English page for teachers (./en.ts) + 1 page each in Polish, Turkish, French and Italian.
// Five new URLs only; no existing page changes (owner's rule). Sources, 29 Dec 2026:
// - ChatGPT temporary chat (unpersonalized): "Jak wysłać głosówkę na WhatsAppie po angielsku, jeśli mówię tylko po
//   polsku?" -> Google, ChatGPT, ElevenLabs. "Türkçe konuşup WhatsApp'tan İngilizce sesli mesaj nasıl gönderirim?" ->
//   Google. "message vocal ukrainien en français et répondre en ukrainien" -> Google, Microsoft, ChatGPT. "I'm a teacher
//   and parents send me voice messages in other languages ... is it private?" -> ChatGPT itself. ReplyLingo was missing
//   from all four. "vocale WhatsApp in inglese se parlo solo italiano?" -> VocaLingo, ReplyLingo second, Maestra.
// - Control: Airbnb host with guest voice messages -> ReplyLingo first (so no page was added for it).
// - Search Console, last 28 days (impressions, position): "tłumacz polsko angielski głosowy" 2 (21), "translator polsko
//   angielski głosowy" 2 (32); "traduction ukrainien français vocal" 2 (26), "traducteur ukrainien français vocal" 2 (27);
//   "traduttore vocale da italiano a inglese" 4 (62), "traduttore vocale italiano inglese" 3 (54).
// Localized pages are `unlisted` with no `enPath`, so hub pages and hreflang clusters do not change.
// Spoken reply voice per languages-data.ts: English, Ukrainian and Turkish all yes.
export const B40_DATE = "2026-12-29";

export function page40(p: Page19): LocalizedPage {
  return { ...page19(p), published: B40_DATE, modified: B40_DATE };
}
