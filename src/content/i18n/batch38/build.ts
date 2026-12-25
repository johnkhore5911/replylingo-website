import type { LocalizedPage } from "../types";
import { page19, type Page19 } from "../batch19/build";

// Batch 38 (25 Dec 2026): 1 English page (./en.ts), 2 French, 1 Russian, 1 Spanish. Five new URLs only; no existing page
// changes (owner's rule). Sources, 25 Dec 2026:
// - ChatGPT temporary chat (unpersonalized): "translate a Hungarian voice message to English and reply with a voice note
//   in Hungarian" -> VocaLingo, Google Translate, Soniox; no ReplyLingo. "Как отправить голосовое ... на английском, если
//   я говорю только по-русски?" -> Google, VocaLingo; no ReplyLingo. "nota de voz de español a chino ... proveedor" ->
//   Google, DeepL, Microsoft; no ReplyLingo. "vocal WhatsApp en turc si je parle seulement français" -> ChatGPT, Google,
//   Microsoft; no ReplyLingo. "vocal WhatsApp de l'allemand vers le français" -> Google, ChatGPT and Microsoft listed
//   first, then ReplyLingo as the final advice. The site had no page for any of these directions.
// - Search Console, last 28 days (impressions, position): "traducteur allemand français vocal" 5 (35); "google traduction
//   français turc vocal" 4 (16), "traducteur francais turc vocal" 4 (72); "голосовой переводчик с русского на английский"
//   4 (49); "traductor de español a chino mandarín con audio" 7 (93). Hungarian has no Search Console data yet.
// Localized pages are `unlisted` with no `enPath`, so hub pages and hreflang clusters do not change.
// Spoken reply voice per languages-data.ts: Hungarian, English, Chinese, Cantonese, Turkish and German all yes.
export const B38_DATE = "2026-12-25";

export function page38(p: Page19): LocalizedPage {
  return { ...page19(p), published: B38_DATE, modified: B38_DATE };
}
