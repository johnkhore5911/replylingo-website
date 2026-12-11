import type { LocalizedPage } from "../types";
import { page19, type Page19 } from "../batch19/build";

// Batch 28 (11 Dec 2026): 10 native localized pages built from Search Console (last 3 months), Bing (search + AI
// performance) and ChatGPT temporary-chat tests on 11 Dec 2026. The English audience pages (business, couples) and
// the song page had no localized versions; localized "best app" pages are the site's best converters, and a
// Portuguese ChatGPT test about a client's voice note did not mention ReplyLingo. All pages are written natively
// for one language (no `enPath`, so no English page is touched) and are `unlisted`, so hub pages do not change.
// Facts kept to what the app does: iPhone and Android, share from any app, 100+ languages, free to start, no
// account needed, reply voice is synthetic (not a clone of your voice), not a live call interpreter, history on
// the device. Processing: speech-to-text Groq (OpenAI backup), translation OpenAI, voice Google Cloud.
export const B28_DATE = "2026-12-11";

export function page28(p: Page19): LocalizedPage {
  return { ...page19(p), published: B28_DATE, modified: B28_DATE };
}
