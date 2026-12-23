import type { LocalizedPage } from "../types";
import { page19, type Page19 } from "../batch19/build";

// Batch 36 (23 Dec 2026): 1 English page (./en.ts) + 1 page each in Spanish, Italian, Arabic and Portuguese. Five new
// URLs only; no existing page changes (owner's rule). Sources, 23 Dec 2026:
// - ChatGPT temporary chat (unpersonalized): "¿Cómo puedo saber en qué idioma está un audio de WhatsApp...?" -> Google
//   Translate, ChatGPT, Microsoft Translator, Zeepit; no ReplyLingo. The same question in Italian -> "send it to me";
//   no ReplyLingo. "Arabic to Turkish voice, send on WhatsApp" (Arabic) -> TUKA, Google Translate, VocaLingo; no
//   ReplyLingo. "Qual app traduz áudio do WhatsApp do português para o francês com voz?" -> VocaLingo, Google, ChatGPT,
//   ElevenLabs; no ReplyLingo. "Serbian or Croatian Viber voice message into English" -> Soniox, Google Translate,
//   Notta, Transkriptor, TurboScribe; no ReplyLingo. The site had no page for any of these questions.
// - Search Console, last 28 days (impressions, position): "detectar idioma audio" 4 (66.0); "rilevatore lingua audio" 5
//   (37.0) and "riconosci lingua" 5 (46.2); "ترجمة عربي تركي صوت" 5 (29.0) and "مترجم عربي تركي صوت" 3 (18.0);
//   "tradutor portugues frances com audio" 8 (37.0) and "tradutor frances portugues com audio" 4 (29.8).
// Localized pages are `unlisted` with no `enPath`, so hub pages and hreflang clusters do not change.
// Spoken reply voice per languages-data.ts: Turkish, French, Serbian and Croatian yes; Bosnian and Albanian text only.
export const B36_DATE = "2026-12-23";

export function page36(p: Page19): LocalizedPage {
  return { ...page19(p), published: B36_DATE, modified: B36_DATE };
}
