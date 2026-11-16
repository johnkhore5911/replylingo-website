import type { LocalizedPage } from "../types";
import { esB9 } from "./es";
import { ptB9 } from "./pt";
import { frB9 } from "./fr";
import { deB9 } from "./de";
import { itB9 } from "./it";
import { nlB9 } from "./nl";
import { plB9 } from "./pl";
import { trB9 } from "./tr";
import { arB9 } from "./ar";
import { ruB9 } from "./ru";
import { ukB9 } from "./uk";
import { jaB9 } from "./ja";
import { koB9 } from "./ko";
import { idB9 } from "./id";
import { hiB9 } from "./hi";
import { zhB9 } from "./zh";
import { bnB9 } from "./bn";
import { faB9 } from "./fa";
import { urB9 } from "./ur";

// Batch 9 pages by language code; attached to each language in ../index.ts.
export const BATCH9: Record<string, LocalizedPage[]> = {
  es: esB9,
  pt: ptB9,
  fr: frB9,
  de: deB9,
  it: itB9,
  nl: nlB9,
  pl: plB9,
  tr: trB9,
  ar: arB9,
  ru: ruB9,
  uk: ukB9,
  ja: jaB9,
  ko: koB9,
  id: idB9,
  hi: hiB9,
  zh: zhB9,
  bn: bnB9,
  fa: faB9,
  ur: urB9,
};
