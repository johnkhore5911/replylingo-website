import type { LocalizedPage } from "../types";
import { ptB19 } from "./pt";
import { esB19 } from "./es";
import { arB19 } from "./ar";
import { ruB19 } from "./ru";
import { idB19 } from "./id";
import { frB19 } from "./fr";

// Batch 19 (1 Dec 2026): 8 localized pages; the 2 English ones are in ./en.ts.
export const BATCH19: Record<string, LocalizedPage[]> = {
  pt: ptB19,
  es: esB19,
  ar: arB19,
  ru: ruB19,
  id: idB19,
  fr: frB19,
};
