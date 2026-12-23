import type { LocalizedPage } from "../types";
import { esB36 } from "./es";
import { itB36 } from "./it";
import { arB36 } from "./ar";
import { ptB36 } from "./pt";

// Batch 36 (23 Dec 2026): one page each in Spanish, Italian, Arabic and Portuguese (see ./build.ts). English is in ./en.ts.
export const BATCH36: Record<string, LocalizedPage[]> = {
  es: esB36,
  it: itB36,
  ar: arB36,
  pt: ptB36,
};
