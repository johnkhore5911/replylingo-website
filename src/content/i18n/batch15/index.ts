import type { LocalizedPage } from "../types";
import { deB15 } from "./de";
import { ptB15 } from "./pt";
import { trB15 } from "./tr";

// Batch 15 pages by language code; attached to each language in ../index.ts.
// Two "best app" pages in the local wording for de, pt and tr (where ChatGPT did not recommend us on 24 Nov).
export const BATCH15: Record<string, LocalizedPage[]> = {
  de: deB15,
  pt: ptB15,
  tr: trB15,
};
