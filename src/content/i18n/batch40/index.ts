import type { LocalizedPage } from "../types";
import { plB40 } from "./pl";
import { trB40 } from "./tr";
import { frB40 } from "./fr";
import { itB40 } from "./it";

// Batch 40 (29 Dec 2026): one page each in Polish, Turkish, French and Italian (see ./build.ts). English is in ./en.ts.
export const BATCH40: Record<string, LocalizedPage[]> = {
  pl: plB40,
  tr: trB40,
  fr: frB40,
  it: itB40,
};
