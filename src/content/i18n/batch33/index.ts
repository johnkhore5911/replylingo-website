import type { LocalizedPage } from "../types";
import { frB33 } from "./fr";

// Batch 33 (18 Dec 2026): 3 native French pages (see ./build.ts). English pages are in ./en.ts.
export const BATCH33: Record<string, LocalizedPage[]> = {
  fr: frB33,
};
