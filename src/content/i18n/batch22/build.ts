import type { LocalizedPage } from "../types";
import { page19, type Page19 } from "../batch19/build";

// Batch 22 (5 Dec 2026): 10 new localized "best app" pages (Android, Telegram, Instagram, Viber,
// Messenger). All `unlisted` so existing pages stay unchanged. Owner's wording: say "free to start",
// give no credit count and no audio length. Instagram steps (screen record, extract the audio, share
// the audio file) are the owner's own method; the app's share menu accepts audio files.
// Platform behaviour repeats the verified how-to pages; other apps: same sources as batch17/en.ts.
export const B22_DATE = "2026-12-05";

export function page22(p: Page19): LocalizedPage {
  return { ...page19(p), published: B22_DATE, modified: B22_DATE };
}
