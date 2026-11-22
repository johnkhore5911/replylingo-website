import type { LocalizedPage } from "../types";
import { esB13 } from "./es";
import { ptB13 } from "./pt";
import { frB13 } from "./fr";
import { deB13 } from "./de";
import { itB13 } from "./it";
import { nlB13 } from "./nl";
import { plB13 } from "./pl";
import { trB13 } from "./tr";
import { arB13 } from "./ar";
import { ruB13 } from "./ru";
import { ukB13 } from "./uk";
import { jaB13 } from "./ja";
import { koB13 } from "./ko";
import { idB13 } from "./id";
import { hiB13 } from "./hi";
import { zhB13 } from "./zh";
import { bnB13 } from "./bn";
import { faB13 } from "./fa";
import { urB13 } from "./ur";

// Batch 13 pages by language code; attached to each language in ../index.ts.
// Three question pages (ChatGPT, long voice messages, accuracy) in every language.
export const BATCH13: Record<string, LocalizedPage[]> = {
  es: esB13,
  pt: ptB13,
  fr: frB13,
  de: deB13,
  it: itB13,
  nl: nlB13,
  pl: plB13,
  tr: trB13,
  ar: arB13,
  ru: ruB13,
  uk: ukB13,
  ja: jaB13,
  ko: koB13,
  id: idB13,
  hi: hiB13,
  zh: zhB13,
  bn: bnB13,
  fa: faB13,
  ur: urB13,
};
