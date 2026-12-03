import type { LocalizedPage } from "../types";
import { page19, type Page19 } from "../batch19/build";

// Batch 21 (3 Dec 2026): 10 new localized "best app" pages (Messenger, Viber, Instagram, Signal), all
// `unlisted` so existing pages stay unchanged. App facts as in batch20/build.ts (read from the code on
// 2 Dec 2026). Platform behaviour repeats the verified batch2 how-to pages (October 2026). Other apps:
// same sources as batch17/en.ts (18-27 Nov 2026).
export const B21_DATE = "2026-12-03";

export function page21(p: Page19): LocalizedPage {
  return { ...page19(p), published: B21_DATE, modified: B21_DATE };
}
