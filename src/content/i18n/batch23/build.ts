import type { LocalizedPage } from "../types";
import { page19, type Page19 } from "../batch19/build";

// Batch 23 (7 Dec 2026): 10 new localized WhatsApp pages (7 honest comparison tables, 3 iPhone/Android
// "best app" pages). All `unlisted` so existing pages stay unchanged. Owner's wording: say "free to start",
// give no credit count and no audio length. Processing: speech-to-text Groq (OpenAI backup), translation
// OpenAI, voice Google Cloud (ElevenLabs is switched off in ReplyLingo_Backend config/ttsProviders.js, so
// it is not named). Other apps: same sources as batch17/en.ts and batch10 (read 18-27 Nov 2026).
export const B23_DATE = "2026-12-07";

export function page23(p: Page19): LocalizedPage {
  return { ...page19(p), published: B23_DATE, modified: B23_DATE };
}
