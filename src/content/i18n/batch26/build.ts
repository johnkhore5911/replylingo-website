import type { LocalizedPage } from "../types";
import { page19, type Page19 } from "../batch19/build";

// Batch 26 (9 Dec 2026): 7 native localized pages built from Search Console (last 3 months), Bing and ChatGPT
// temporary-chat tests on 9 Dec 2026. es/pt "ReplyLingo vs ChatTune" join the hreflang cluster of the new English
// page /replylingo-vs-chattune (all three are new). The others are written natively for one language (no `enPath`):
// it/de voice-translator pages mirror es/fr pages that already exist ("traductor de voz inglés español"); es
// Portuguese↔Spanish answers "traductor portugués español voz/audio"; the two fr voicemail pages answer
// "message répondeur en anglais / en espagnol". All `unlisted`, so existing hub pages do not change.
// Owner's wording: "free to start", no credit count. Processing: speech-to-text Groq (OpenAI backup), translation
// OpenAI, voice Google Cloud. ReplyLingo is not a live interpreter.
export const B26_DATE = "2026-12-09";

export function page26(p: Page19): LocalizedPage {
  return { ...page19(p), published: B26_DATE, modified: B26_DATE };
}
