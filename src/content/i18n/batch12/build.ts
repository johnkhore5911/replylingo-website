import type { LocalizedPage } from "../types";

// SEO batch 12 (21 Nov 2026): "translate a [source language] voice message into [reader's language]"
// pages written natively for es, pt, ar and fr. They have no English twin (no enPath), so each carries
// a self-only hreflang and no "read in English" link. Each <lang>.ts holds the prose that is unique
// to a language pair; this builder adds the structure shared by every page.
//
// App facts used (verified in ReplyLingo-Mobile, see memory/project_seo_batches): share from the chat
// (long-press, Share, pick ReplyLingo); the source language is detected automatically; "Show original"
// shows the transcript in the spoken language; the preferred translation language is a setting; the
// reply is recorded in the user's language, translated and spoken (synthetic voice) in the sender's
// language, then shared back; messages over ~3 minutes are trimmed to the first 3 minutes.

export const B12_DATE = "2026-11-21";

export type Pair12 = {
  slug: string;
  /** Source language without article, e.g. "francés". */
  l: string;
  /** Source language with article, e.g. "el francés". */
  lThe: string;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  whyTitle: string;
  why: string[];
  who: string[];
  /** Page-specific tips shown before the shared tips. */
  tips?: string[];
  /** Page-specific FAQs. The first one is the "is there an app" question. */
  faqs: { q: string; a: string }[];
  /** Extra existing slugs of the same language to link to. */
  extraRelated?: string[];
  /** Optional link to a related existing guide shown at the end of the "why" section. */
  links?: { href: string; label: string }[];
};

export type Ui12 = {
  updated: string;
  shortTitle: string;
  stepsTitle: string;
  replyTitle: string;
  whoTitle: string;
  tipsTitle: string;
  short: (p: Pair12) => string;
  steps: (p: Pair12) => string[];
  howTo: (p: Pair12) => string;
  reply: (p: Pair12) => string;
  tips: string[];
  /** Shared FAQs added after the page-specific ones (WhatsApp, price, length, privacy). */
  faqs: (p: Pair12) => { q: string; a: string }[];
  /** Existing slugs of this language that every page links to. */
  baseRelated: string[];
  relatedEn: string[];
};

export function pairs12(ui: Ui12, list: Pair12[], date: string = B12_DATE): LocalizedPage[] {
  return list.map((p) => ({
    slug: p.slug,
    navLabel: p.navLabel,
    title: p.title,
    description: p.description,
    h1: p.h1,
    subtitle: p.subtitle,
    lastUpdated: ui.updated,
    published: date,
    modified: date,
    howTo: { name: ui.howTo(p), steps: ui.steps(p) },
    sections: [
      { title: ui.shortTitle, paragraphs: [ui.short(p)] },
      { title: ui.stepsTitle, numbered: true, bullets: ui.steps(p) },
      {
        title: p.whyTitle,
        paragraphs: p.why,
        ...(p.links ? { links: p.links } : {}),
      },
      { title: ui.replyTitle, paragraphs: [ui.reply(p)] },
      { title: ui.whoTitle, bullets: p.who },
      { title: ui.tipsTitle, bullets: [...(p.tips ?? []), ...ui.tips] },
    ],
    faqs: [...p.faqs, ...ui.faqs(p)],
    related: [
      ...list.filter((x) => x.slug !== p.slug).map((x) => x.slug),
      ...(p.extraRelated ?? []),
      ...ui.baseRelated,
    ],
    relatedEn: ui.relatedEn,
  }));
}
