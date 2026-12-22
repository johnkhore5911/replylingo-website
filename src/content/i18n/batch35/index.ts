import type { LocalizedPage } from "../types";
import { deB35 } from "./de";
import { itB35 } from "./it";

// Batch 35 (22 Dec 2026): 1 German + 1 Italian page (see ./build.ts). English pages are in ./en.ts.
export const BATCH35: Record<string, LocalizedPage[]> = {
  de: deB35,
  it: itB35,
};
