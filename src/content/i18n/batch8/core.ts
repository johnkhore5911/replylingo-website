import type {
  LocalizedFaq,
  LocalizedLanguage,
  LocalizedPage,
  LocalizedSection,
  LocalizedUi,
} from "../types";

// SEO batch 8: new language homes for languages the app UI already supports (ja, ko, id, hi, zh, bn, fa, ur).
// Each language gets a hub plus the three core pages, written natively (not machine-mapped):
//   1. translate a WhatsApp voice message   -> /translate-whatsapp-voice-message
//   2. understand a voice message in another language -> /understand-voice-message-in-another-language
//   3. best app for WhatsApp voice notes    -> /best-apps-to-translate-whatsapp-voice-notes
// This file only adds the shared plumbing (dates, enPath, related, howTo); all prose lives in <lang>.ts.

export type CorePage = {
  slug: string;
  navLabel: string;
  title: string; // <= 60 chars
  description: string; // <= 155 chars
  h1: string;
  subtitle: string;
  sections: LocalizedSection[];
  faqs: LocalizedFaq[];
};

export type CoreText = {
  lang: string;
  locale: string;
  ogLocale: string;
  dir: "ltr" | "rtl";
  ui: LocalizedUi;
  hubSections: LocalizedSection[];
  hubFaqs: LocalizedFaq[];
  updated: string;
  steps: string[]; // the six how-to steps, reused by pages 1 and 2
  howToNames: [string, string];
  pages: [CorePage, CorePage, CorePage];
};

const DATE = "2026-11-10";
const EN_PATHS = [
  "/translate-whatsapp-voice-message",
  "/understand-voice-message-in-another-language",
  "/best-apps-to-translate-whatsapp-voice-notes",
] as const;

export function coreLanguage(t: CoreText): LocalizedLanguage {
  const pages: LocalizedPage[] = t.pages.map((p, i) => ({
    slug: p.slug,
    enPath: EN_PATHS[i] as string,
    navLabel: p.navLabel,
    title: p.title,
    description: p.description,
    h1: p.h1,
    subtitle: p.subtitle,
    lastUpdated: t.updated,
    published: DATE,
    modified: DATE,
    ...(i < 2 ? { howTo: { name: t.howToNames[i] as string, steps: t.steps } } : {}),
    sections: p.sections,
    faqs: p.faqs,
    related: t.pages.filter((_, j) => j !== i).map((x) => x.slug),
  }));
  return {
    lang: t.lang,
    locale: t.locale,
    ogLocale: t.ogLocale,
    dir: t.dir,
    ui: t.ui,
    hubSections: t.hubSections,
    hubFaqs: t.hubFaqs,
    pages,
  };
}
