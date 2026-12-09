import type { GuideConfig } from "../../../components/site/GuideTemplate";
import { SHOTS } from "../batch17/en";

// SEO batch 26 (English), 9 Dec 2026. Sources: ChatGPT temporary-chat tests on 9 Dec 2026 (English question about a
// mother-in-law's Russian voice notes: ReplyLingo first, Voxenti second; Spanish question: ReplyLingo first,
// ChatTune second) and Search Console queries for the last 3 months ("romantic message translator", "romantic text
// translator", "partner translator"). New URLs only, kept out of GUIDE_LINKS.
//
// Owner's wording: "free to start", no credit count. Processing: speech-to-text Groq (OpenAI backup), translation
// OpenAI, voice Google Cloud. Competitor facts: Voxenti's App Store description (mirrored on applion.jp, version
// 1.1.2, read 9 Dec 2026) and ChatTune's Google Play listing (version 1.0.130, read 9 Dec 2026). Only what those
// pages state; "Not stated" otherwise.
const DATE = "2026-12-09";
const UPDATED = "Last updated: 9 December 2026";
const NOTE =
  "We make ReplyLingo. Facts about other apps come from their own store listings, read on 9 December 2026. Apps change, so check each listing before you rely on it.";

type Rel = NonNullable<GuideConfig["related"]>[number];

type Question = {
  path: string;
  title: string;
  description: string;
  heading: string;
  subtitle: string;
  eyebrow?: string;
  shortAnswer: string;
  howTitle: string;
  steps: string[];
  body: { title: string; paragraphs?: string[]; bullets?: string[] }[];
  table?: { title: string; headers: string[]; rows: string[][] };
  sources?: { href: string; label: string }[];
  faqs: { q: string; a: string }[];
  related: Rel[];
};

function page26(p: Question): GuideConfig {
  return {
    path: p.path,
    title: p.title,
    description: p.description,
    breadcrumb: p.heading,
    eyebrow: p.eyebrow ?? "Quick answer",
    heading: p.heading,
    subtitle: p.subtitle,
    lastUpdated: UPDATED,
    note: NOTE,
    published: DATE,
    modified: DATE,
    shortAnswer: p.shortAnswer,
    howTo: { name: p.howTitle, steps: p.steps },
    sections: [
      { title: p.howTitle, numbered: true, steps: [{ heading: "With ReplyLingo", items: p.steps }], screenshot: SHOTS },
      ...p.body,
      {
        title: "Good to know",
        bullets: [
          "ReplyLingo is free to start on iPhone and Android, with no account needed.",
          "Audio is processed by AI services: speech-to-text by Groq (OpenAI as backup), translation by OpenAI and the spoken voice by Google Cloud. ReplyLingo keeps no server copy of your audio, transcripts or translations.",
          "Translating and recording need an internet connection. Noise, accents and fast speech lower accuracy, so confirm names, numbers, dates and addresses with the sender.",
        ],
      },
      ...(p.sources ? [{ title: "Sources", links: p.sources }] : []),
    ],
    ...(p.table ? { table: { ...p.table, minWidth: "56rem" } } : {}),
    images: [],
    faqs: p.faqs,
    related: [
      ...p.related,
      { to: "/free-voice-message-translator-app", label: "Free voice message translator app" },
      { to: "/pricing", label: "ReplyLingo pricing and free plan" },
    ],
    ctaTitle: "Try ReplyLingo on your next voice message",
  };
}

const STEPS = [
  "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
  "In WhatsApp or another chat app, press and hold the voice message and tap Share (on iPhone: Forward, then Share).",
  "Choose ReplyLingo in the share sheet.",
  "Read the transcript and play the translation in your language.",
  "Record a reply in your own language, preview it and share the translated voice message back to the chat.",
];

export const voxentiVs = page26({
  path: "/replylingo-vs-voxenti",
  title: "ReplyLingo vs Voxenti: Which Voice Message Translator?",
  description:
    "ReplyLingo or Voxenti for WhatsApp voice messages? Platforms, spoken voice replies, languages, offline use and price, compared from each app's own listing.",
  heading: "ReplyLingo vs Voxenti",
  subtitle: "Both translate a WhatsApp voice message you share to them. They differ in how you answer, and on which phone.",
  eyebrow: "Comparison",
  shortAnswer:
    "Choose ReplyLingo if you want to answer a voice message with a voice message: you record your reply in your own language and it becomes a spoken voice message in the other person's language, on iPhone or Android, in 100+ languages. Choose Voxenti if you have an iPhone on iOS 26 or later and want offline, on-device translation into one of its 19 languages; its replies are written messages (dictated or typed) that Claude drafts in the sender's language. ReplyLingo is our app.",
  howTitle: "How to translate a voice message and reply by voice with ReplyLingo",
  steps: STEPS,
  body: [
    {
      title: "Which one fits you",
      bullets: [
        "You want to send back a voice message the other person can just listen to: ReplyLingo.",
        "You or the person you're helping uses Android: ReplyLingo. Voxenti is listed for iPhone only and needs iOS 26 or later.",
        "Your contact speaks a language outside Voxenti's 19 (for example Tagalog, Urdu, Punjabi, Romanian or Vietnamese): ReplyLingo translates 100+ languages.",
        "You want translation with no internet connection on an iPhone: Voxenti's free mode runs on the device once language packs are downloaded. ReplyLingo needs a connection.",
        "You want the reply written for you from a short instruction like \"say no politely\": Voxenti's Claude mode does that as text.",
      ],
    },
    {
      title: "The real difference: a spoken reply",
      paragraphs: [
        "Voice notes are usually sent by people who prefer talking to typing: a parent, an in-law, a caregiver, a partner. Voxenti's listing describes replies as messages you dictate or type and it writes in the other language, with a back-translation so you can check it. ReplyLingo turns your spoken answer into audio in their language, so the conversation stays in voice messages on both sides.",
      ],
    },
  ],
  table: {
    title: "ReplyLingo and Voxenti side by side",
    headers: ["", "ReplyLingo (ours)", "Voxenti"],
    rows: [
      ["Platforms", "iPhone and Android", "iPhone only, iOS 26.0 or later"],
      ["Voice message from WhatsApp or another app", "Yes, from the share sheet", "Yes, Forward then Share"],
      ["Reply sent back as a voice message in their language", "Yes, synthetic voice", "No: written reply (dictate or type)"],
      ["Languages", "100+ for translation", "19"],
      ["Offline", "No", "Yes, free on-device mode after downloading language packs"],
      ["AI translation", "OpenAI", "Claude (10 free translations, then packs or Pro: 300 a month)"],
      ["Account needed", "No", "No"],
      ["Price", "Free to start", "Free on-device mode; Claude translations paid after 10"],
    ],
  },
  sources: [
    { href: "https://apps.apple.com/app/id6841552781", label: "Voxenti: Voice Translator on the App Store" },
  ],
  faqs: [
    { q: "Is Voxenti available on Android?", a: "Its App Store listing is for iPhone and needs iOS 26 or later. No Android version is mentioned. ReplyLingo is on both iPhone and Android." },
    { q: "Can Voxenti reply with a voice message?", a: "Its listing describes written replies: you dictate or type, and Claude writes the message in the sender's language. ReplyLingo sends your reply as a spoken voice message in their language." },
    { q: "Which one works offline?", a: "Voxenti's free mode uses on-device speech recognition and Apple's translator and works offline once language packs are downloaded. ReplyLingo needs an internet connection." },
    { q: "How many languages does each support?", a: "Voxenti lists 19 languages. ReplyLingo translates 100+ languages and speaks replies in most of them." },
    { q: "Which is better for a mother-in-law or grandparent who only sends voice notes?", a: "ReplyLingo, because they hear your answer as a voice message in their own language instead of having to read a translated text." },
  ],
  related: [
    { to: "/replylingo-vs-chattune", label: "ReplyLingo vs ChatTune" },
    { to: "/best-iphone-app-to-translate-voice-messages", label: "Best iPhone app to translate voice messages" },
    { to: "/reply-to-voice-message-in-another-language", label: "Reply to a voice message in another language" },
  ],
});

export const chattuneVs = page26({
  path: "/replylingo-vs-chattune",
  title: "ReplyLingo vs ChatTune: WhatsApp Voice Note Translators",
  description:
    "ReplyLingo or ChatTune for WhatsApp voice notes? iPhone or Android, how each works, languages, ads and privacy, compared from their own store listings.",
  heading: "ReplyLingo vs ChatTune",
  subtitle: "Both translate WhatsApp voice notes and let you answer with a translated voice message. They work in very different ways.",
  eyebrow: "Comparison",
  shortAnswer:
    "Choose ReplyLingo if you use an iPhone, use other chat apps besides WhatsApp, or need one of 100+ languages: you share the voice message to the app, hear it in your language and reply by voice in theirs. Choose ChatTune if you're on Android, only use WhatsApp and want translations laid over the chat itself; it needs Android's Accessibility permission, shows ads and can work offline with language packs. ReplyLingo is our app.",
  howTitle: "How to translate a WhatsApp voice note and reply by voice with ReplyLingo",
  steps: STEPS,
  body: [
    {
      title: "Which one fits you",
      bullets: [
        "You have an iPhone: ReplyLingo. ChatTune is an Android app on Google Play.",
        "Voice messages come from Telegram, Messenger, Instagram, Signal or Viber too: ReplyLingo works with any app that can share audio. ChatTune's listing says its features are intended for WhatsApp.",
        "You'd rather not give an app Accessibility access to read your screen: ReplyLingo only sees the voice messages you share to it.",
        "You want typed WhatsApp messages translated inside the chat as you scroll: ChatTune.",
        "You need translation without internet on Android: ChatTune's on-device mode. ReplyLingo needs a connection.",
      ],
    },
    {
      title: "Share sheet or screen overlay?",
      paragraphs: [
        "ChatTune uses Android's AccessibilityService to read the visible WhatsApp screen and place translations over the chat bubbles. ReplyLingo works through the normal share sheet: you choose each voice message you want translated, and nothing else in the chat is read. Both let you record your answer and send it as a voice message in the other person's language.",
      ],
    },
  ],
  table: {
    title: "ReplyLingo and ChatTune side by side",
    headers: ["", "ReplyLingo (ours)", "ChatTune"],
    rows: [
      ["Platforms", "iPhone and Android", "Android 9 and up"],
      ["Chat apps", "Any app that can share audio", "WhatsApp"],
      ["How it gets the voice note", "Share sheet, one message at a time", "Accessibility overlay on the WhatsApp screen"],
      ["Reply as a translated voice message", "Yes", "Yes"],
      ["Typed chat messages translated in place", "No", "Yes"],
      ["Languages", "100+ for translation", "33 listed"],
      ["Offline", "No", "Yes, with downloaded language packs"],
      ["AI translation", "OpenAI", "Google Gemini, when AI mode is on"],
      ["Account needed", "No", "No"],
    ],
  },
  sources: [
    { href: "https://play.google.com/store/apps/details?id=com.avenzasoft.chattune", label: "ChatTune: WhatsApp Translator on Google Play" },
  ],
  faqs: [
    { q: "Is ChatTune available on iPhone?", a: "It's listed on Google Play for Android 9 and up. ReplyLingo is on both iPhone and Android." },
    { q: "Does ChatTune work with Telegram or Messenger?", a: "Its listing says its translation features are intended for WhatsApp. ReplyLingo translates voice messages from any app that can share audio, including Telegram, Messenger, Instagram, Signal and Viber." },
    { q: "Why does ChatTune need Accessibility permission?", a: "Its listing explains it reads the visible WhatsApp interface to place translations over messages. ReplyLingo doesn't need that permission because you share each voice message to it." },
    { q: "Can both reply with a translated voice message?", a: "Yes. Both let you record in your language and send a voice message in the other person's language." },
    { q: "Which supports more languages?", a: "ChatTune lists 33 languages. ReplyLingo translates 100+ languages." },
  ],
  related: [
    { to: "/replylingo-vs-voxenti", label: "ReplyLingo vs Voxenti" },
    { to: "/best-android-app-to-translate-whatsapp-audio", label: "Best Android app to translate WhatsApp audio" },
    { to: "/whatlingo-alternative", label: "WhatLingo alternative" },
  ],
});

export const romanticTranslator = page26({
  path: "/romantic-message-translator",
  title: "Romantic Message Translator: Love Notes in Their Language",
  description:
    "Translate romantic voice notes from a partner who speaks another language and reply by voice in theirs. Tips to keep love messages sweet, not robotic.",
  heading: "Romantic message translator for couples who don't share a language",
  subtitle: "Understand every sweet voice note from your partner, and answer in their language with your own words.",
  eyebrow: "Use case",
  shortAnswer:
    "To translate romantic messages with a partner who speaks another language, share their voice note from WhatsApp to ReplyLingo (iPhone and Android): you read and hear it in your language, then say your answer in your own language and it becomes a voice message in theirs. For typed love notes, use the app's text translation and read the result back before you send it. Keep sentences short and say who you mean (\"I miss you\" rather than \"miss u\"), because nicknames and slang translate badly. ReplyLingo is our app and free to start.",
  howTitle: "How to translate your partner's voice note and answer by voice",
  steps: STEPS,
  body: [
    {
      title: "Make it sound loving, not like a machine",
      bullets: [
        "Speak in full, simple sentences: \"I can't wait to see you on Friday\" translates better than \"can't wait 4 fri\".",
        "Keep pet names as they are. \"Babe\", \"cariño\" or \"habibi\" often get translated literally, so say them and accept that they stay in your language.",
        "Avoid idioms and jokes the first time. \"You're the apple of my eye\" may come out strange; \"you mean everything to me\" won't.",
        "Read the transcript of your own reply before you send it, so a misheard word doesn't change the meaning.",
        "Learn a few words yourself. A translated message plus \"te amo\" or \"je t'aime\" in your own voice means a lot.",
      ],
    },
    {
      title: "Where couples use it",
      bullets: [
        "Long-distance relationships, where voice notes replace calls across time zones.",
        "Early dating with someone you met while travelling or online.",
        "Talking to your partner's parents, who send voice notes in their language.",
        "Planning visits: dates, flight times and addresses. Check these twice with your partner.",
      ],
    },
    {
      title: "Privacy for personal messages",
      paragraphs: [
        "Only the voice notes you choose to share are sent for translation. ReplyLingo doesn't keep a server copy of the audio, transcripts or translations; your history stays on your phone, where you can delete it.",
      ],
    },
  ],
  faqs: [
    { q: "Is there a romantic message translator app?", a: "ReplyLingo translates your partner's voice notes and lets you answer by voice in their language, so the conversation stays personal. It works on iPhone and Android and is free to start." },
    { q: "Can I send a love message in my partner's language with my voice?", a: "You record in your own language and ReplyLingo creates a spoken message in theirs with a synthetic voice. It isn't a copy of your own voice." },
    { q: "Will the translation keep the romantic tone?", a: "Simple, clear sentences keep their meaning and warmth well. Slang, nicknames and idioms are where translations go wrong, so keep those short or leave them in your language." },
    { q: "Does my partner need the app?", a: "No. They receive a normal voice message in their language. They can use ReplyLingo the same way to understand yours." },
    { q: "Which languages can I use?", a: "ReplyLingo translates 100+ languages and speaks replies in most of them. See the languages page for the full list." },
  ],
  related: [
    { to: "/voice-message-translator-for-couples", label: "Voice message translator for couples" },
    { to: "/translator-for-long-distance-relationship", label: "Translator for a long-distance relationship" },
    { to: "/languages", label: "Supported languages" },
  ],
});
