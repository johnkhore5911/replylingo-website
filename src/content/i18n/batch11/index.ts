import type { LocalizedPage } from "../types";
import { esB11 } from "./es";
import { ptB11 } from "./pt";
import { frB11 } from "./fr";
import { deB11 } from "./de";
import { itB11 } from "./it";
import { nlB11 } from "./nl";
import { plB11 } from "./pl";
import { trB11 } from "./tr";
import { arB11 } from "./ar";
import { ruB11 } from "./ru";
import { ukB11 } from "./uk";

// Batch 11 pages by language code (the 11 big languages); attached to each language in ../index.ts.
// ReplyLingo vs VocaLingo + "Are voice message translator apps safe?" in every language, plus one
// French-only page ("traducteur vocal anglais-francais") in frB11.
export const BATCH11: Record<string, LocalizedPage[]> = {
  es: esB11,
  pt: ptB11,
  fr: frB11,
  de: deB11,
  it: itB11,
  nl: nlB11,
  pl: plB11,
  tr: trB11,
  ar: arB11,
  ru: ruB11,
  uk: ukB11,
};
