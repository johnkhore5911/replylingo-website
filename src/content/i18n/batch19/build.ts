import type { LocalizedPage } from "../types";

// Shared builder for the batch 19 localized pages. Every page is `unlisted`: it is not added to the language
// home page, so pages that already get impressions stay exactly as they were (owner's rule, 1 Dec 2026).

export const B19_DATE = "2026-12-01";

export type Page19 = {
  slug: string;
  /** Only for a hreflang cluster made entirely of new pages. */
  enPath?: string;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  updated: string;
  short: [title: string, text: string];
  compare?: { title: string; note: string; headers: string[]; rows: string[][] };
  picks?: [title: string, bullets: string[]];
  extra?: [title: string, bullets: string[]][];
  steps: [title: string, steps: string[]];
  checks: [title: string, bullets: string[]];
  links: { href: string; label: string; en?: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
  relatedEn: string[];
};

export function page19(p: Page19): LocalizedPage {
  const [stepsTitle, steps] = p.steps;
  return {
    slug: p.slug,
    ...(p.enPath ? { enPath: p.enPath } : {}),
    unlisted: true,
    navLabel: p.navLabel,
    title: p.title,
    description: p.description,
    h1: p.h1,
    subtitle: p.subtitle,
    lastUpdated: p.updated,
    published: B19_DATE,
    modified: B19_DATE,
    howTo: { name: stepsTitle, steps },
    sections: [
      { title: p.short[0], paragraphs: [p.short[1]] },
      ...(p.compare
        ? [
            {
              title: p.compare.title,
              paragraphs: [p.compare.note],
              table: { headers: p.compare.headers, rows: p.compare.rows, minWidth: "40rem" },
            },
          ]
        : []),
      ...(p.picks ? [{ title: p.picks[0], bullets: p.picks[1] }] : []),
      ...(p.extra ?? []).map(([title, bullets]) => ({ title, bullets })),
      { title: stepsTitle, numbered: true, bullets: steps },
      { title: p.checks[0], bullets: p.checks[1], links: p.links.map((l) => ({ ...l })) },
    ],
    faqs: p.faqs,
    related: p.related,
    relatedEn: p.relatedEn,
  };
}
