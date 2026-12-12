import type { LocalizedPage } from "../types";
import { esB29, ptB29, plB29, itB29 } from "./localized";

// Batch 29 (12 Dec 2026): 5 native localized pages (see ./localized.ts). English pages are in ./en.ts.
export const BATCH29: Record<string, LocalizedPage[]> = {
  es: esB29,
  pt: ptB29,
  pl: plB29,
  it: itB29,
};
