import type { LocalizedPage } from "../types";
import { trB22 } from "./tr";
import { ruB22 } from "./ru";
import { plB22 } from "./pl";
import { deB22 } from "./de";
import { frB22 } from "./fr";
import { itB22 } from "./it";
import { esB22 } from "./es";

// Batch 22 (5 Dec 2026): 10 localized pages.
export const BATCH22: Record<string, LocalizedPage[]> = {
  tr: trB22,
  ru: ruB22,
  pl: plB22,
  de: deB22,
  fr: frB22,
  it: itB22,
  es: esB22,
};
