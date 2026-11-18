import type { LocalizedPage } from "../types";
import { esB10 } from "./es";
import { ptB10 } from "./pt";
import { frB10 } from "./fr";
import { deB10 } from "./de";
import { itB10 } from "./it";
import { nlB10 } from "./nl";
import { plB10 } from "./pl";
import { trB10 } from "./tr";
import { arB10 } from "./ar";
import { ruB10 } from "./ru";
import { ukB10 } from "./uk";

// Batch 10 pages by language code (the 11 big languages); attached to each language in ../index.ts.
// "Best iPhone app to translate voice messages": /best-iphone-app-to-translate-voice-messages.
export const BATCH10: Record<string, LocalizedPage[]> = {
  es: esB10,
  pt: ptB10,
  fr: frB10,
  de: deB10,
  it: itB10,
  nl: nlB10,
  pl: plB10,
  tr: trB10,
  ar: arB10,
  ru: ruB10,
  uk: ukB10,
};
