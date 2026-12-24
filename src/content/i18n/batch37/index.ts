import type { LocalizedPage } from "../types";
import { frB37 } from "./fr";
import { itB37 } from "./it";
import { plB37 } from "./pl";

// Batch 37 (24 Dec 2026): three French pages, one Italian and one Polish (see ./build.ts).
export const BATCH37: Record<string, LocalizedPage[]> = {
  fr: frB37,
  it: itB37,
  pl: plB37,
};
