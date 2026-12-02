import type { LocalizedPage } from "../types";
import { esB20 } from "./es";
import { frB20 } from "./fr";
import { deB20 } from "./de";
import { itB20 } from "./it";
import { nlB20 } from "./nl";
import { arB20 } from "./ar";
import { hiB20 } from "./hi";
import { urB20 } from "./ur";
import { ukB20 } from "./uk";

// Batch 20 (2 Dec 2026): 10 localized pages.
export const BATCH20: Record<string, LocalizedPage[]> = {
  es: esB20,
  fr: frB20,
  de: deB20,
  it: itB20,
  nl: nlB20,
  ar: arB20,
  hi: hiB20,
  ur: urB20,
  uk: ukB20,
};
