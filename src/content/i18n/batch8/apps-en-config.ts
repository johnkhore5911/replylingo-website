import type { GuideConfig } from "../../../components/site/GuideTemplate";
import { APP_KEYS, EN_APPS, type AppKey } from "./apps";

// Builds the GuideConfig for the English "translate <app> voice message" routes from the same
// data the localized pages use, so the two can never drift apart.
export function enAppGuide(key: AppKey): GuideConfig {
  const b = EN_APPS;
  const a = b.apps[key];
  const n = a.name;
  const rb = b.routeB(n);
  return {
    path: `/${a.slug}`,
    title: a.title,
    description: a.description,
    breadcrumb: a.navLabel,
    eyebrow: "Guide",
    heading: a.h1,
    subtitle: a.subtitle,
    lastUpdated: b.updated,
    note: b.note,
    published: "2026-11-10",
    modified: "2026-11-10",
    shortAnswer: `${a.short} ${b.shortTail}`,
    howTo: { name: b.howToName(n), steps: b.howToSteps(n) },
    sections: [
      { title: b.ownTitle(n), bullets: a.own },
      {
        title: `Get a ${n} voice message into ReplyLingo`,
        numbered: true,
        steps: [
          { heading: b.routeA.heading, items: b.routeA.items },
          { heading: rb.heading, items: rb.items },
        ],
      },
      { title: b.limitsTitle, bullets: b.limits },
      {
        title: b.replyTitle,
        paragraphs: [b.reply(n)],
        links: [{ to: "/reply-to-voice-message-in-another-language", label: b.replyLabel }],
      },
    ],
    images: [],
    faqs: [...a.faqs, ...b.faqsGeneric],
    related: [
      { to: "/how-to-translate-a-voice-message", label: b.howLabel },
      { to: "/translate-whatsapp-voice-message", label: b.waLabel },
      { to: "/reply-to-voice-message-in-another-language", label: b.replyLabel },
      ...APP_KEYS.filter((k) => k !== key)
        .slice(0, 2)
        .map((k) => ({
          to: `/${b.apps[k].slug}` as never,
          label: b.apps[k].navLabel,
        })),
    ],
    ctaTitle: `Understand your next ${n} voice message`,
  };
}
