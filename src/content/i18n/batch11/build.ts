import type { LocalizedPage, LocalizedSection } from "../types";

// SEO batch 11 (20 Nov 2026):
//   1. ReplyLingo vs VocaLingo               -> /replylingo-vs-vocalingo
//   2. Are voice message translator apps safe -> /are-voice-message-translator-apps-safe
// in the 11 big languages, plus one French-only page ("traduction anglais français voice") with no
// English twin. English sources of truth: src/routes/replylingo-vs-vocalingo.tsx and
// src/routes/are-voice-message-translator-apps-safe.tsx. Each <lang>.ts only holds prose; dates,
// enPath and related links are added here.

export const B11_DATE = "2026-11-20";
export const B11_EN_PATHS = ["/replylingo-vs-vocalingo", "/are-voice-message-translator-apps-safe"] as const;

// Existing English pages each page links to (resolved to the local-language equivalent when there is one).
const RELATED_EN: string[][] = [
  [
    "/best-iphone-app-to-translate-voice-messages",
    "/replylingo-vs-sayvo",
    "/whatlingo-alternative",
    "/best-apps-to-translate-whatsapp-voice-notes",
    "/google-translate-vs-replylingo-voice-messages",
    "/pricing",
  ],
  [
    "/privacy",
    "/what-is-replylingo",
    "/faq",
    "/translate-whatsapp-voice-message",
    "/best-iphone-app-to-translate-voice-messages",
  ],
];

export type Page11 = {
  slug: string;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  // Disclosure / caveat line under "Last updated" (the comparison page needs the "We make ReplyLingo" line).
  note?: string;
  sections: LocalizedSection[];
  faqs: { q: string; a: string }[];
  itemList?: { name: string; description: string }[];
};

export function batch11(updated: string, pages: [Page11, Page11]): LocalizedPage[] {
  return pages.map((p, i) => ({
    slug: p.slug,
    enPath: B11_EN_PATHS[i] as string,
    navLabel: p.navLabel,
    title: p.title,
    description: p.description,
    h1: p.h1,
    subtitle: p.subtitle,
    lastUpdated: updated,
    ...(p.note ? { note: p.note } : {}),
    published: B11_DATE,
    modified: B11_DATE,
    ...(p.itemList ? { itemList: p.itemList } : {}),
    sections: p.sections,
    faqs: p.faqs,
    related: pages.filter((_, j) => j !== i).map((x) => x.slug),
    relatedEn: RELATED_EN[i] ?? [],
  }));
}

// A page written natively for one language with NO English twin: no enPath, so it gets a
// self-only hreflang and no "read in English" link (see LocalizedPage.enPath).
export type NativePage = Page11 & { steps?: string[]; howToName?: string };

export function nativePage(updated: string, p: NativePage, relatedEn: string[]): LocalizedPage {
  return {
    slug: p.slug,
    navLabel: p.navLabel,
    title: p.title,
    description: p.description,
    h1: p.h1,
    subtitle: p.subtitle,
    lastUpdated: updated,
    ...(p.note ? { note: p.note } : {}),
    published: B11_DATE,
    modified: B11_DATE,
    ...(p.steps ? { howTo: { name: p.howToName ?? p.h1, steps: p.steps } } : {}),
    sections: p.sections,
    faqs: p.faqs,
    related: [],
    relatedEn,
  };
}
