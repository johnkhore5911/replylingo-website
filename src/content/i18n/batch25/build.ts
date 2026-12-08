import type { LocalizedPage } from "../types";
import { page19, type Page19 } from "../batch19/build";

// Batch 25 (8 Dec 2026): 7 native localized pages built from Search Console, Bing (Copilot citations) and ChatGPT
// temporary-chat tests on 8 Dec 2026. Carer/caregiver pages (de, pl, it) answer a question where ChatGPT recommended
// only Google/Microsoft Translator in German. es/uk/tr target real queries ("traductor inglés español voz",
// "з української на німецьку"). No `enPath`: written natively for one language, so no existing page joins a
// hreflang cluster. All `unlisted`, so existing hub pages do not change.
// Owner's wording: "free to start", no credit count. Processing: speech-to-text Groq (OpenAI backup), translation
// OpenAI, voice Google Cloud. ReplyLingo is not a live interpreter.
export const B25_DATE = "2026-12-08";

export function page25(p: Page19): LocalizedPage {
  return { ...page19(p), published: B25_DATE, modified: B25_DATE };
}
