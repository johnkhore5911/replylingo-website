import type { LocalizedPage, LocalizedSection } from "../types";

// SEO batch 13 (22 Nov 2026): three question pages in every language.
//   1. can ChatGPT translate a voice message?   -> /can-chatgpt-translate-voice-messages
//   2. translate a long voice message           -> /translate-long-voice-message
//   3. how accurate is voice message translation -> /how-accurate-is-voice-message-translation
// Each <lang>.ts only holds prose; dates, enPath and related links are added here.

export const B13_DATE = "2026-11-22";

export const B13_EN_PATHS = [
  "/can-chatgpt-translate-voice-messages",
  "/translate-long-voice-message",
  "/how-accurate-is-voice-message-translation",
] as const;

// Existing English pages each new page links to (resolved to the local-language equivalent when there is one).
const RELATED_EN: string[][] = [
  [
    "/can-whatsapp-translate-voice-messages",
    "/translate-whatsapp-voice-message",
    "/are-voice-message-translator-apps-safe",
    "/free-voice-message-translator-app",
  ],
  [
    "/how-to-translate-a-voice-message",
    "/translate-audio-file-or-voice-memo",
    "/translate-whatsapp-voice-message",
    "/understand-voice-message-in-another-language",
  ],
  [
    "/are-voice-message-translator-apps-safe",
    "/identify-language-of-a-voice-message",
    "/languages",
    "/translate-whatsapp-voice-message",
  ],
];

export type Page13 = {
  slug: string;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  sections: LocalizedSection[];
  faqs: { q: string; a: string }[];
  // HowTo JSON-LD steps (mirror the numbered section). Pages 1 and 2 only.
  steps?: string[];
  howToName?: string;
};

export function batch13(updated: string, pages: [Page13, Page13, Page13]): LocalizedPage[] {
  return pages.map((p, i) => ({
    slug: p.slug,
    enPath: B13_EN_PATHS[i] as string,
    navLabel: p.navLabel,
    title: p.title,
    description: p.description,
    h1: p.h1,
    subtitle: p.subtitle,
    lastUpdated: updated,
    published: B13_DATE,
    modified: B13_DATE,
    ...(p.steps ? { howTo: { name: p.howToName ?? p.h1, steps: p.steps } } : {}),
    sections: p.sections,
    faqs: p.faqs,
    related: pages.filter((_, j) => j !== i).map((x) => x.slug),
    relatedEn: RELATED_EN[i] ?? [],
  }));
}
