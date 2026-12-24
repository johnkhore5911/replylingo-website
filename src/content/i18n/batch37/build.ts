import type { LocalizedPage } from "../types";
import { page19, type Page19 } from "../batch19/build";

// Batch 37 (24 Dec 2026): 3 French pages, 1 Italian, 1 Polish. Five new URLs only; no existing page changes (owner's
// rule). Sources, 24 Dec 2026:
// - ChatGPT temporary chat (unpersonalized): "envoyer un message vocal WhatsApp traduit du français vers l'italien, avec
//   la voix ?" -> VocaLingo, Modou AI, ElevenLabs. "message vocal en espagnol sur WhatsApp en parlant français ?" ->
//   VocaLingo, Tera Voice, Google. "message de répondeur en chinois si je ne parle pas chinois ?" -> Google, ElevenLabs,
//   Microsoft. "mandare un vocale WhatsApp in francese se parlo solo italiano?" -> Google, ElevenLabs, ChatGPT. "wiadomość
//   głosowa z polskiego na niemiecki na WhatsApp?" -> VocaLingo, ChatTune. ReplyLingo was missing from all five.
// - Search Console, last 28 days (impressions, position): "message repondeur chinois" 18 (37); "traduction français
//   espagnol audio" 6 (41), "traduction francais espagnol audio" 6 (39), "traduction français-espagnol audio" 5 (38);
//   "traducteur vocal français italien" 4 (42), "traducteur français italien vocal" 4 (70); "traduttore italiano francese
//   audio" 6 (57), "traduttore italiano francese vocale" 5 (36); "tłumacz głosowy polsko niemiecki" 2 (11).
// The site only had the reverse directions (italien/espagnol -> français, francese -> italiano, niemiecki -> polski).
// Localized pages are `unlisted` with no `enPath`, so hub pages and hreflang clusters do not change.
// Spoken reply voice per languages-data.ts: Italian, Spanish, French, German, Chinese and Cantonese all yes.
export const B37_DATE = "2026-12-24";

export function page37(p: Page19): LocalizedPage {
  return { ...page19(p), published: B37_DATE, modified: B37_DATE };
}
