import type { LocalizedPage } from "../types";
import { esB23 } from "./es";
import { frB23 } from "./fr";
import { itB23 } from "./it";
import { nlB23 } from "./nl";
import { plB23 } from "./pl";
import { ruB23 } from "./ru";
import { ukB23 } from "./uk";
import { arB23 } from "./ar";

// Batch 23 (7 Dec 2026): 10 localized WhatsApp pages.
export const BATCH23: Record<string, LocalizedPage[]> = {
  es: esB23,
  fr: frB23,
  it: itB23,
  nl: nlB23,
  pl: plB23,
  ru: ruB23,
  uk: ukB23,
  ar: arB23,
};
