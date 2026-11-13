import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { LANGUAGE_COUNT, VOICE_COUNT, regionLine, LANGUAGE_REGIONS, type RegionKey } from "../content/i18n/batch6/languages-data";

const TEXT_ONLY = LANGUAGE_COUNT - VOICE_COUNT;

const region = (title: string, k: RegionKey) => ({
  title,
  paragraphs: [
    ...(LANGUAGE_REGIONS[k].some((l) => l[2]) ? [regionLine(k, true)] : []),
    ...(LANGUAGE_REGIONS[k].some((l) => !l[2]) ? [`Text reply only: ${regionLine(k, false)}`] : []),
  ],
});

const config: GuideConfig = {
  path: "/languages",
  title: "Languages ReplyLingo Supports: Full List by Region",
  description: `Translate into ${LANGUAGE_COUNT} languages, with voice replies in ${VOICE_COUNT}. The full list by region, from Spanish and Arabic to Hindi, Yoruba and Swahili.`,
  breadcrumb: "Languages",
  eyebrow: "Languages",
  heading: "Languages ReplyLingo supports",
  subtitle: `Translate into ${LANGUAGE_COUNT} languages, with spoken voice replies in ${VOICE_COUNT} of them.`,
  lastUpdated: "Last updated: November 2026",
  published: "2026-11-02",
  modified: "2026-11-02",
  shortAnswer: `ReplyLingo translates into ${LANGUAGE_COUNT} languages, and speaks the translation aloud in ${VOICE_COUNT} of them; in the other ${TEXT_ONLY} you get the translated text only. You can pick any of the ${LANGUAGE_COUNT} as your own language or as the language of your reply, and ReplyLingo detects the language of an incoming voice message by itself. The list below is the one in the app, grouped by region.`,
  sections: [
    {
      title: "How languages work in ReplyLingo",
      bullets: [
        "You choose one language to read and hear translations in, called Preferred Translation Language in the app's settings. The language picker is searchable and shows each language in its own name and in English.",
        `Voice replies work in ${VOICE_COUNT} languages. When you reply in a text-only language you get the translated text, with a button to share it, but no audio. These languages carry a "Text reply only" tag in the picker.`,
        "When you reply, you speak your own language and ReplyLingo translates it and, where a voice exists, speaks it in the language of the person who wrote to you, which it has already detected.",
        'Languages with less speech data carry a small "Beta" tag in the app: transcription and translation can be less accurate there.',
        "Accuracy is best for widely spoken languages with clear audio, and varies for less common languages and strong dialects.",
      ],
    },
    region("Europe", "europe"),
    region("Middle East", "middleEast"),
    region("Central Asia", "centralAsia"),
    region("South Asia", "southAsia"),
    region("East Asia", "eastAsia"),
    region("Southeast Asia", "southeastAsia"),
    region("Africa", "africa"),
    region("Americas and Oceania", "americasOceania"),
    {
      title: "Languages not on the list",
      paragraphs: [
        "The list above is what you can select in the app. Incoming voice messages are recognized automatically and can sometimes be in other languages or regional varieties as well, but coverage is not guaranteed, so test a real message with your 3 free translations, reset every week, before relying on it.",
        "The app's own menus and buttons are translated into 20 languages, a smaller set than the languages above.",
      ],
    },
  ],
  images: [],
  faqs: [
    {
      q: "How many languages does ReplyLingo support?",
      a: `You can translate into ${LANGUAGE_COUNT} languages, with voice replies in ${VOICE_COUNT} of them. Incoming messages are auto-detected, and some languages outside the list may also work.`,
    },
    {
      q: "Do I need to select the language of the voice message?",
      a: "No. ReplyLingo detects the spoken language itself. You only choose the language you want to read and hear.",
    },
    {
      q: "Does ReplyLingo support Hindi and Punjabi?",
      a: "Yes, with voice replies. Hindi, Punjabi, Bengali, Gujarati, Marathi, Tamil, Telugu, Kannada, Malayalam and Urdu are all on the list, and all have a spoken voice.",
    },
    {
      q: "Is every language spoken aloud?",
      a: `No. Voice replies are available in ${VOICE_COUNT} languages. In the other ${TEXT_ONLY}, such as Persian, Zulu, Irish, Yoruba or Nepali, you get the translated text only, with a button to share it.`,
    },
    {
      q: "Is Arabic supported, including dialects?",
      a: "Arabic is on the list, with a voice. Dialect speech is harder for any speech recognition system, so results vary, and names and numbers are worth double-checking.",
    },
  ],
  related: [
    { to: "/translate-whatsapp-voice-message-to-english", label: "Translate a voice message to English" },
    { to: "/translate-hindi-punjabi-voice-message-to-english", label: "Hindi and Punjabi voice messages" },
    { to: "/pricing", label: "Pricing and free trial" },
    { to: "/faq", label: "ReplyLingo FAQ" },
  ],
  ctaTitle: "Try your language with 3 free translations, reset every week",
};

export const Route = createFileRoute("/languages")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
