import type { LocalizedPage } from "../types";
import { esB28 } from "./es";
import { ptB28 } from "./pt";
import { frB28 } from "./fr";
import { deB28 } from "./de";
import { arB28 } from "./ar";

// Batch 28 (11 Dec 2026): 10 native pages (see ./build.ts).
export const BATCH28: Record<string, LocalizedPage[]> = {
  es: esB28,
  pt: ptB28,
  fr: frB28,
  de: deB28,
  ar: arB28,
};
