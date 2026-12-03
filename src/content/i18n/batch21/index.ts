import type { LocalizedPage } from "../types";
import { esB21 } from "./es";
import { ptB21 } from "./pt";
import { itB21 } from "./it";
import { plB21 } from "./pl";
import { frB21 } from "./fr";
import { deB21 } from "./de";
import { trB21 } from "./tr";

// Batch 21 (3 Dec 2026): 10 localized pages.
export const BATCH21: Record<string, LocalizedPage[]> = {
  es: esB21,
  pt: ptB21,
  it: itB21,
  pl: plB21,
  fr: frB21,
  de: deB21,
  tr: trB21,
};
