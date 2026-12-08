import type { LocalizedPage } from "../types";
import { deB25 } from "./de";
import { plB25 } from "./pl";
import { itB25 } from "./it";
import { esB25 } from "./es";
import { ukB25 } from "./uk";
import { trB25 } from "./tr";

// Batch 25 (8 Dec 2026): 7 native pages, no English twins (see ./build.ts).
export const BATCH25: Record<string, LocalizedPage[]> = {
  de: deB25,
  pl: plB25,
  it: itB25,
  es: esB25,
  uk: ukB25,
  tr: trB25,
};
