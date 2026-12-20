import type { LocalizedPage } from "../types";
import { trB34 } from "./tr";
import { faB34 } from "./fa";
import { hiB34 } from "./hi";
import { urB34 } from "./ur";
import { bnB34 } from "./bn";
import { idB34 } from "./id";
import { arB34 } from "./ar";

// Batch 34 (20 Dec 2026): 10 native pages (see ./build.ts).
export const BATCH34: Record<string, LocalizedPage[]> = {
  tr: trB34,
  fa: faB34,
  hi: hiB34,
  ur: urB34,
  bn: bnB34,
  id: idB34,
  ar: arB34,
};
