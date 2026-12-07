import type { LocalizedPage } from "../types";
import { esB24 } from "./es";
import { ptB24 } from "./pt";
import { frB24 } from "./fr";
import { deB24 } from "./de";

// Batch 24 (7 Dec 2026): 7 localized twins of the three new English pages.
export const BATCH24: Record<string, LocalizedPage[]> = {
  es: esB24,
  pt: ptB24,
  fr: frB24,
  de: deB24,
};
