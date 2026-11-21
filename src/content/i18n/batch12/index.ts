import type { LocalizedPage } from "../types";
import { esB12 } from "./es";
import { ptB12 } from "./pt";
import { frB12 } from "./fr";
import { arB12 } from "./ar";

// Batch 12 pages by language code; attached to each language in ../index.ts.
// 13 native "translate a [language] voice message into [reader's language]" pages, no English twin:
// es 3 (fr, ro, zh), pt 3 (es, fr, uk), ar 4 (en, fr, tr, ur), fr 3 (pt, tr, zh).
export const BATCH12: Record<string, LocalizedPage[]> = {
  es: esB12,
  pt: ptB12,
  fr: frB12,
  ar: arB12,
};
