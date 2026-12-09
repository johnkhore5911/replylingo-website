import type { LocalizedPage } from "../types";
import { esB26 } from "./es";
import { ptB26 } from "./pt";
import { itB26 } from "./it";
import { deB26 } from "./de";
import { frB26 } from "./fr";

// Batch 26 (9 Dec 2026): 7 native pages (see ./build.ts).
export const BATCH26: Record<string, LocalizedPage[]> = {
  es: esB26,
  pt: ptB26,
  it: itB26,
  de: deB26,
  fr: frB26,
};
