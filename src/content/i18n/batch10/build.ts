import type { LocalizedPage, LocalizedSection } from "../types";

// SEO batch 10 (18 Nov 2026): the English page "Best iPhone app to translate voice messages"
// (/best-iphone-app-to-translate-voice-messages) in the 11 big languages.
// Each <lang>.ts only holds prose; dates, enPath and related links are added here.
// The English source of truth is src/routes/best-iphone-app-to-translate-voice-messages.tsx.

export const B10_DATE = "2026-11-18";
export const B10_EN_PATH = "/best-iphone-app-to-translate-voice-messages";

// Existing English pages this page links to (resolved to the local-language equivalent when one
// exists, otherwise they are skipped from `related`).
const RELATED_EN: string[] = [
  "/translate-voice-message-on-iphone",
  "/best-apps-to-translate-whatsapp-voice-notes",
  "/voice-message-translator-app-iphone-android",
  "/google-translate-vs-replylingo-voice-messages",
  "/whatlingo-alternative",
  "/translate-whatsapp-voice-message",
  "/pricing",
];

export type Page10 = {
  slug: string;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  // The "We make ReplyLingo..." disclosure line shown under "Last updated".
  note: string;
  sections: LocalizedSection[];
  faqs: { q: string; a: string }[];
  // HowTo JSON-LD (mirror the numbered how-to section) and ItemList JSON-LD (the six apps compared).
  howToName: string;
  steps: string[];
  itemList: { name: string; description: string }[];
};

export function batch10(updated: string, p: Page10): LocalizedPage[] {
  return [
    {
      slug: p.slug,
      enPath: B10_EN_PATH,
      navLabel: p.navLabel,
      title: p.title,
      description: p.description,
      h1: p.h1,
      subtitle: p.subtitle,
      lastUpdated: updated,
      note: p.note,
      published: B10_DATE,
      modified: B10_DATE,
      howTo: { name: p.howToName, steps: p.steps },
      itemList: p.itemList,
      sections: p.sections,
      faqs: p.faqs,
      related: [],
      relatedEn: RELATED_EN,
    },
  ];
}
