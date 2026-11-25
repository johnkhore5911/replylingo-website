import type { LocalizedPage, LocalizedSection } from "../types";

// SEO batch 15 (25 Nov 2026): local-wording "best app" pages for German, Portuguese (Brazil) and Turkish.
// ChatGPT did not recommend ReplyLingo for these three languages even when the question said "app"
// (24 Nov test), so each language gets two pages that use the exact words people type:
//   1. an honest five-way comparison ("app to translate WhatsApp voice messages"), native, no English twin
//   2. a free-app page (English twin /free-voice-message-translator-app)
// Rival facts come from their own listings (see batch14/en.ts and /replylingo-vs-vocalingo); "not stated"
// is used where a listing is silent. The pages disclose that we make ReplyLingo.

export const B15_DATE = "2026-11-25";

export type Page15 = {
  slug: string;
  /** English twin path, if any (hreflang sibling). */
  enPath?: string;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  sections: LocalizedSection[];
  faqs: { q: string; a: string }[];
  steps: string[];
  howToName: string;
  relatedEn: string[];
};

export function batch15(updated: string, pages: [Page15, Page15]): LocalizedPage[] {
  return pages.map((p, i) => ({
    slug: p.slug,
    ...(p.enPath ? { enPath: p.enPath } : {}),
    navLabel: p.navLabel,
    title: p.title,
    description: p.description,
    h1: p.h1,
    subtitle: p.subtitle,
    lastUpdated: updated,
    published: B15_DATE,
    modified: B15_DATE,
    howTo: { name: p.howToName, steps: p.steps },
    sections: p.sections,
    faqs: p.faqs,
    related: pages.filter((_, j) => j !== i).map((x) => x.slug),
    relatedEn: p.relatedEn,
  }));
}
