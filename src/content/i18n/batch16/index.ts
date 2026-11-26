import type { LocalizedPage } from "../types";
import { FREE16 } from "./free";
import { ukB16 } from "./uk";
import { deB16 } from "./de";
import { itB16 } from "./it";
import { ruB16 } from "./ru";
import { idB16 } from "./id";

// Batch 16 pages by language code; attached to each language in ../index.ts. 18 pages:
// free-app pages (es fr it nl ar pl uk) + native language-pair pages (uk 3, de 2, it 3, ru 2, id 1).
const free = (lang: string): LocalizedPage[] => (FREE16[lang] ? [FREE16[lang]] : []);

export const BATCH16: Record<string, LocalizedPage[]> = {
  es: free("es"),
  fr: free("fr"),
  it: [...free("it"), ...itB16],
  nl: free("nl"),
  ar: free("ar"),
  pl: free("pl"),
  uk: [...free("uk"), ...ukB16],
  de: deB16,
  ru: ruB16,
  id: idB16,
};
