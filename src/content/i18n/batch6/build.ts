import type { LocalizedFaq, LocalizedPage } from "../types";
import {
  LANGUAGE_COUNT,
  LANGUAGE_REGIONS,
  REGION_ORDER,
  VOICE_COUNT,
  regionLine,
  type RegionKey,
} from "./languages-data";

// SEO batch 6 (November 2026): /pricing, /languages and /faq in every language.
// The prose is written per language (never machine-mapped); only the language list itself
// (identical in every language: native name + the app's English label) is generated here.

export const N = LANGUAGE_COUNT; // 110, from the app's own language list
export const V = VOICE_COUNT; // 55 of them also get a spoken (voice) reply

export type LanguagesText = {
  slug: string;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  lastUpdated: string;
  howTitle: string;
  howBullets: string[];
  regionTitles: Record<RegionKey, string>;
  // Label before the text-reply-only languages of a region, e.g. "Text reply only:".
  textOnlyLabel: string;
  otherTitle: string;
  otherParagraphs: string[];
  faqs: LocalizedFaq[];
  related: string[];
};

export function languagesPage(t: LanguagesText): LocalizedPage {
  return {
    slug: t.slug,
    enPath: "/languages",
    navLabel: t.navLabel,
    title: t.title,
    description: t.description,
    h1: t.h1,
    subtitle: t.subtitle,
    lastUpdated: t.lastUpdated,
    published: "2026-11-02",
    modified: "2026-11-02",
    sections: [
      { title: t.howTitle, bullets: t.howBullets },
      ...REGION_ORDER.map((k) => {
        const hasText = LANGUAGE_REGIONS[k].some((l) => !l[2]);
        const hasVoice = LANGUAGE_REGIONS[k].some((l) => l[2]);
        return {
          title: t.regionTitles[k],
          paragraphs: [
            ...(hasVoice ? [regionLine(k, true)] : []),
            ...(hasText ? [`${t.textOnlyLabel} ${regionLine(k, false)}`] : []),
          ],
        };
      }),
      { title: t.otherTitle, paragraphs: t.otherParagraphs },
    ],
    faqs: t.faqs,
    related: t.related,
  };
}
