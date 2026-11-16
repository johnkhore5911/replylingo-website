import type { LocalizedPage, LocalizedSection } from "../types";

// SEO batch 9 (16 Nov 2026): three new pages in every language.
//   1. translate a voicemail                       -> /translate-voicemail
//   2. WhatsApp voice message transcript language  -> /whatsapp-voice-message-transcript-language
//   3. save a voice message out of Messenger, Instagram, Telegram and WhatsApp
//                                                  -> /save-voice-message-messenger-instagram-telegram
// Each <lang>.ts only holds prose; dates, enPath and related links are added here.

export const B9_DATE = "2026-11-16";

export const B9_EN_PATHS = [
  "/translate-voicemail",
  "/whatsapp-voice-message-transcript-language",
  "/save-voice-message-messenger-instagram-telegram",
] as const;

// Existing English pages each new page links to (resolved to the local-language equivalent when there is one).
const RELATED_EN: string[][] = [
  [
    "/translate-voice-message-on-iphone",
    "/translate-whatsapp-voice-message-android",
    "/translate-audio-file-or-voice-memo",
    "/multilingual-voicemail-greeting",
    "/reply-to-voice-message-in-another-language",
  ],
  [
    "/whatsapp-voice-message-transcripts",
    "/can-whatsapp-translate-voice-messages",
    "/whatsapp-voice-message-to-text",
    "/translate-whatsapp-voice-message",
    "/reply-to-voice-message-in-another-language",
  ],
  [
    "/translate-messenger-voice-message",
    "/translate-instagram-voice-message",
    "/translate-telegram-voice-message",
    "/translate-whatsapp-voice-message",
    "/translate-audio-file-or-voice-memo",
  ],
];

export type Page9 = {
  slug: string;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  sections: LocalizedSection[];
  faqs: { q: string; a: string }[];
  // HowTo JSON-LD steps (mirror the numbered section). Pages 1 and 3 only.
  steps?: string[];
  howToName?: string;
};

export function batch9(updated: string, pages: [Page9, Page9, Page9]): LocalizedPage[] {
  return pages.map((p, i) => ({
    slug: p.slug,
    enPath: B9_EN_PATHS[i] as string,
    navLabel: p.navLabel,
    title: p.title,
    description: p.description,
    h1: p.h1,
    subtitle: p.subtitle,
    lastUpdated: updated,
    published: B9_DATE,
    modified: B9_DATE,
    ...(p.steps ? { howTo: { name: p.howToName ?? p.h1, steps: p.steps } } : {}),
    sections: p.sections,
    faqs: p.faqs,
    related: pages.filter((_, j) => j !== i).map((x) => x.slug),
    relatedEn: RELATED_EN[i],
  }));
}
