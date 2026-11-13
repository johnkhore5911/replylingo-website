import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { softwareApplicationLd } from "../lib/appSchema";

// Fair comparison. Sayvo facts were taken from https://sayvo.online/ (home, support and privacy
// pages) on 13 November 2026 and are listed as the site states them. ReplyLingo facts come from
// public/llms.txt and the mobile app. Do not add anything negative about Sayvo beyond these facts,
// and re-check sayvo.online before changing any Sayvo row.
const config: GuideConfig = {
  path: "/replylingo-vs-sayvo",
  title: "ReplyLingo vs Sayvo: Which Voice Message Translator Is Better?",
  description:
    "ReplyLingo vs Sayvo compared fairly: languages, voice replies, video and text, free plan and privacy. Who should pick which voice message translator.",
  breadcrumb: "ReplyLingo vs Sayvo",
  eyebrow: "Comparison",
  heading: "ReplyLingo vs Sayvo: which voice message translator is better?",
  subtitle:
    "Two apps that translate voice messages you share from WhatsApp and other apps. Here is a fair side-by-side, and who should pick which.",
  lastUpdated: "Last updated: 13 November 2026",
  note: "Sayvo facts were taken from sayvo.online on 13 November 2026. Apps change, so check sayvo.online for its current features.",
  published: "2026-11-13",
  modified: "2026-11-13",
  shortAnswer:
    "Choose ReplyLingo if you want to reply by voice in their language, need more languages (100+), or get longer voice notes or Hindi and Punjabi messages. Choose Sayvo if you also need to translate videos or text. Both apps work from your phone's share sheet, need no account and keep your history on your phone.",
  sections: [
    {
      title: "Choose ReplyLingo if…",
      bullets: [
        "You want to answer by voice: you record in your language and ReplyLingo speaks it in theirs, in 55 languages.",
        "You need more languages: ReplyLingo translates into 100+ languages, and Sayvo lists 50+.",
        "You want the translation read aloud to you.",
        "You get longer voice notes: ReplyLingo handles voice messages up to about 3 minutes, while Sayvo's free plan limits voice messages to 1 minute after the first three.",
        "You get Hindi, Punjabi or Urdu voice messages: ReplyLingo has dedicated guides for them (see the links below).",
      ],
    },
    {
      title: "Choose Sayvo if…",
      bullets: [
        "You also need to translate video messages, including round video messages, or text messages.",
        "You want a short summary of a long voice note.",
        "You want to dictate text with the app.",
        "You prefer an app interface in one of the 14 languages Sayvo offers.",
      ],
    },
    {
      title: "How the two compare in practice",
      paragraphs: [
        "The core job is the same: share a voice message from WhatsApp, Telegram or another app into the app, and read it in your language. The difference is what comes after. ReplyLingo is built around the voice reply loop: you speak your answer and the other person hears it in their language. Sayvo covers more message types, since it also translates video and text, and adds summaries and dictation.",
        "Free plans work differently. ReplyLingo gives you 3 free translations, reset every week, and ReplyLingo Pro removes the limit. Sayvo is free with daily limits: its first 3 voice messages can be any length, and after that free voice messages are limited to 1 minute, which Sayvo Premium removes.",
      ],
      links: [
        {
          to: "/translate-hindi-punjabi-voice-message-to-english",
          label: "Translate Hindi and Punjabi voice messages to English with ReplyLingo",
        },
        {
          to: "/translate-urdu-voice-message-to-english",
          label: "Translate an Urdu voice message to English with ReplyLingo",
        },
        {
          to: "/best-apps-to-translate-whatsapp-voice-notes",
          label: "Best apps to translate WhatsApp voice notes",
        },
        { to: "/pricing", label: "ReplyLingo pricing and free plan" },
      ],
    },
    {
      title: "Sources",
      paragraphs: [
        "Sayvo facts come from Sayvo's own site, read on 13 November 2026. ReplyLingo facts come from the ReplyLingo app and this site.",
      ],
      links: [{ href: "https://sayvo.online/", label: "Sayvo's website: sayvo.online" }],
    },
  ],
  table: {
    title: "ReplyLingo vs Sayvo at a glance",
    intro: "Sayvo's column is based on sayvo.online as read on 13 November 2026.",
    minWidth: "38rem",
    headers: ["Feature", "ReplyLingo", "Sayvo"],
    rows: [
      ["Voice messages", "Yes", "Yes"],
      ["Video messages", "No", "Yes"],
      ["Text messages", "No", "Yes"],
      ["Languages", "100+ languages", "50+ languages"],
      ["App interface languages", "20", "14"],
      [
        "Reply in the other person's language",
        "Yes, spoken voice replies in 55 languages",
        "Yes, from a translation",
      ],
      ["Translation read aloud", "Yes", "Not listed on its site"],
      ["Original next to translation", "Yes", "Yes"],
      ["Short summary of a long voice note", "No", "Yes"],
      ["Dictation", "No", "Yes"],
      [
        "Voice message length",
        "Up to about 3 minutes",
        "Free: first 3 voice messages any length, then 1 minute. Premium removes the limit",
      ],
      ["Account needed", "No", "No"],
      ["History", "Stays on your phone", "Stays on your phone"],
      ["Audio and conversations", "No server copy of your conversations", "Audio is not stored"],
      ["Free plan", "3 free translations, reset every week", "Free with daily limits"],
      ["Platforms", "iPhone and Android", "iPhone and Android"],
    ],
  },
  images: [],
  faqs: [
    {
      q: "Is ReplyLingo or Sayvo better for WhatsApp voice messages?",
      a: "Both translate WhatsApp voice messages that you share into the app. ReplyLingo is better if you want to reply by voice in the other person's language, need more languages or get longer voice notes. Sayvo is better if you also need video or text translation.",
    },
    {
      q: "Does ReplyLingo translate video messages like Sayvo?",
      a: "No. ReplyLingo translates voice messages and audio only. Sayvo also translates videos, including round video messages, and text messages.",
    },
    {
      q: "Which app supports more languages?",
      a: "ReplyLingo translates into 100+ languages, with spoken voice replies in 55. Sayvo lists 50+ languages and detects each message's language automatically.",
    },
    {
      q: "Do I need an account for either app?",
      a: "No. Neither ReplyLingo nor Sayvo requires an account, and both keep your history on your phone.",
    },
    {
      q: "Which one is free?",
      a: "Both are free to start. ReplyLingo gives you 3 free translations, reset every week, and Pro removes the limit. Sayvo is free with daily limits: its first 3 voice messages can be any length, then free voice messages are limited to 1 minute.",
    },
  ],
  related: [
    {
      to: "/best-apps-to-translate-whatsapp-voice-notes",
      label: "Best apps to translate WhatsApp voice notes",
    },
    {
      to: "/best-whatsapp-voice-message-translator",
      label: "WhatsApp voice message translator: what to look for",
    },
    {
      to: "/translate-whatsapp-voice-message",
      label: "How to translate a WhatsApp voice message",
    },
    { to: "/pricing", label: "ReplyLingo pricing" },
  ],
  ctaTitle: "Try ReplyLingo on your next voice message",
};

export const Route = createFileRoute("/replylingo-vs-sayvo")({
  head: () => {
    const head = guideHead(config);
    return {
      ...head,
      scripts: [
        ...head.scripts,
        {
          type: "application/ld+json",
          children: JSON.stringify(softwareApplicationLd()),
        },
      ],
    };
  },
  component: () => <GuideTemplate config={config} />,
});
