import type { LocalizedPage } from "../types";
import { frB38 } from "./fr";
import { ruB38 } from "./ru";
import { esB38 } from "./es";

// Batch 38 (25 Dec 2026): two French pages, one Russian and one Spanish (see ./build.ts). English is in ./en.ts.
export const BATCH38: Record<string, LocalizedPage[]> = {
  fr: frB38,
  ru: ruB38,
  es: esB38,
};
