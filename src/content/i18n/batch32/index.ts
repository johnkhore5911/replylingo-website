import type { LocalizedPage } from "../types";
import { arB32 } from "./ar";
import { frB32 } from "./fr";
import { esB32 } from "./es";
import { urB32 } from "./ur";
import { hiB32 } from "./hi";
import { idB32 } from "./id";

// Batch 32 (17 Dec 2026): 7 native pages (see ./build.ts). English pages are in ./en.ts.
export const BATCH32: Record<string, LocalizedPage[]> = {
  ar: arB32,
  fr: frB32,
  es: esB32,
  ur: urB32,
  hi: hiB32,
  id: idB32,
};
