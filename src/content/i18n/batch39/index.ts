import type { LocalizedPage } from "../types";
import { frB39 } from "./fr";
import { deB39 } from "./de";
import { ptB39 } from "./pt";
import { idB39 } from "./id";

// Batch 39 (27 Dec 2026): one page each in French, German, Portuguese and Indonesian (see ./build.ts). English: ./en.ts.
export const BATCH39: Record<string, LocalizedPage[]> = {
  fr: frB39,
  de: deB39,
  pt: ptB39,
  id: idB39,
};
