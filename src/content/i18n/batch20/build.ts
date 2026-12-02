import type { LocalizedPage } from "../types";
import { page19, type Page19 } from "../batch19/build";

// Batch 20 (2 Dec 2026): 10 new localized pages, all `unlisted` so existing pages stay unchanged.
// App facts read from the code on 2 Dec 2026: 3 one-time free credits (a translated voice message costs 0.5,
// a recorded reply 1; ReplyLingo_Backend translate.controller.js, models/Usage.js), voice messages up to
// 15 minutes, speech-to-text by Groq (OpenAI backup), translation by OpenAI, voice by Google Cloud
// (ElevenLabs for a few languages). Other apps: same sources as batch17/en.ts (18-27 Nov 2026).
export const B20_DATE = "2026-12-02";

export function page20(p: Page19): LocalizedPage {
  return { ...page19(p), published: B20_DATE, modified: B20_DATE };
}
