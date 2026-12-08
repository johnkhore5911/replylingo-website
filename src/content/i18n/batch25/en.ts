import type { GuideConfig } from "../../../components/site/GuideTemplate";
import { SHOTS } from "../batch17/en";

// SEO batch 25 (English), 8 Dec 2026. Sources: ChatGPT temporary-chat tests (8 Dec: VOCARA named for an Italian
// carer question; German carer question named only Google/Microsoft Translator), AlsoAsked ("Can iTranslate Voice
// to text?", US, 8 Dec) and the roadmap's open "caregivers" page. New URLs only, kept out of GUIDE_LINKS.
//
// Owner's wording: "free to start", no credit count. Processing: speech-to-text Groq (OpenAI backup), translation
// OpenAI, voice Google Cloud. Competitor facts: iTranslate Voice US App Store listing (read 8 Dec 2026); VOCARA's
// Product Hunt page (read 8 Dec 2026). Only what those pages state; "Not stated" otherwise.
const DATE = "2026-12-08";
const UPDATED = "Last updated: 8 December 2026";
const NOTE =
  "We make ReplyLingo. Facts about other apps come from their own store listings or product pages, read on 8 December 2026. Apps change, so check each listing before you rely on it.";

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

function page25(p: Question): GuideConfig {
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
          "Noise, accents and fast speech lower accuracy. Confirm names, numbers, dates and addresses with the sender.",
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
  "In WhatsApp or another chat app, press and hold the voice message and tap Share.",
  "Choose ReplyLingo in the share sheet.",
  "Read the transcript and play the translation in your language.",
  "Record a reply in your own language, preview it and share it back to the chat.",
];

export const caregiversQ = page25({
  path: "/voice-message-translator-for-caregivers",
  title: "Voice Message Translator for Caregivers and Families",
  description:
    "Your parent's caregiver sends voice messages in Polish, Ukrainian, Romanian or Spanish? Understand each one in your language and reply by voice in theirs.",
  heading: "Voice message translator for caregivers and the families they work for",
  subtitle: "When the caregiver and the family don't share a language, voice notes are where things get lost. Here's how to understand every one.",
  eyebrow: "Use case",
  shortAnswer:
    "If a live-in or home caregiver sends you voice messages in a language you don't speak, share each one from WhatsApp to ReplyLingo (iPhone and Android): you read and hear it in your language, record your answer in your own language, and the app turns it into a voice message in the caregiver's language to send back. The caregiver needs no app. For a face-to-face chat in the kitchen, a live translator such as Google Translate's conversation mode is the better tool. ReplyLingo is our app and free to start.",
  howTitle: "How to translate a caregiver's voice message and reply",
  steps: STEPS,
  body: [
    {
      title: "Where this helps most",
      bullets: [
        "Evening updates from a live-in caregiver: how your parent ate and slept, medication, shopping, a doctor's visit.",
        "Family members who live far away and want to know exactly what was said.",
        "Short, clear answers by voice, without typing long messages in a language you don't know.",
        "Caregivers who speak Polish, Ukrainian, Romanian, Bulgarian, Slovak, Spanish, Tagalog and many other languages: the app detects the language of each voice message.",
        "The caregiver can use ReplyLingo the same way to understand the family's voice messages.",
      ],
    },
    {
      title: "Translator for live conversation, or for voice messages?",
      paragraphs: [
        "Google Translate and Microsoft Translator are free and built for talking face to face. They don't take a voice message that is already sitting in a chat, so you would have to play it aloud near the phone. ReplyLingo works the other way round: it takes the voice message from the share sheet and gives you a spoken reply to send back. Many families use both.",
      ],
    },
    {
      title: "Medication and emergencies",
      bullets: [
        "Machine translation can get a dose, a drug name or a time wrong. Ask the caregiver to confirm anything medical, or call the doctor or care agency.",
        "In an emergency, call your local emergency number, not a translation app.",
      ],
    },
  ],
  faqs: [
    { q: "Is there an app to translate my caregiver's voice messages?", a: "Yes. With ReplyLingo you share the voice message from WhatsApp, read and hear it in your language, and reply by voice in the caregiver's language." },
    { q: "Does the caregiver need to install anything?", a: "No. They receive a normal voice message in their own language." },
    { q: "Which languages does it handle?", a: "ReplyLingo translates 100+ languages and speaks replies in most of them, including Polish, Ukrainian, Romanian, Bulgarian, Slovak, Spanish and Tagalog. See the languages page for the full list." },
    { q: "Can I use it for a live conversation with the caregiver?", a: "It isn't a live interpreter. For talking face to face, use Google Translate's or Microsoft Translator's conversation mode." },
    { q: "Is it free?", a: "ReplyLingo is free to start with no account. Current plans are shown in the app." },
  ],
  related: [
    { to: "/voice-message-translator-for-family", label: "Voice message translator for family" },
    { to: "/reply-to-voice-message-in-another-language", label: "Reply to a voice message in another language" },
    { to: "/languages", label: "Supported languages" },
  ],
});

export const vocaraVs = page25({
  path: "/replylingo-vs-vocara",
  title: "ReplyLingo vs VOCARA: Voice Message Translator Compared",
  description:
    "ReplyLingo or VOCARA for translating WhatsApp voice messages? What each does, platforms, voice replies and offline use, from their own pages.",
  heading: "ReplyLingo vs VOCARA",
  subtitle: "Both take a WhatsApp voice message from the share sheet. They are built for different jobs.",
  eyebrow: "Comparison",
  shortAnswer:
    "Choose ReplyLingo if you mainly get voice messages in another language and want to reply by voice in that language: it works on iPhone and Android, translates the voice message and turns your spoken answer into a voice message in the other person's language. Choose VOCARA if you're on Android and want an all-round travel translator: its product page describes a camera and photo translator, a live conversation mode, offline use and WhatsApp voice message translation in 38 languages. ReplyLingo is our app.",
  howTitle: "How to translate a voice message and reply with ReplyLingo",
  steps: STEPS,
  body: [
    {
      title: "Which one fits you",
      bullets: [
        "You receive voice notes from family, a partner, a caregiver or a client and want to answer by voice in their language: ReplyLingo.",
        "You use an iPhone: ReplyLingo (VOCARA's page mentions Android only).",
        "You travel and want to point the camera at menus and signs, or talk face to face: VOCARA.",
        "You need translation without an internet connection: VOCARA's page says it works offline on Android. ReplyLingo needs a connection.",
      ],
    },
  ],
  table: {
    title: "ReplyLingo and VOCARA side by side",
    headers: ["", "ReplyLingo (ours)", "VOCARA"],
    rows: [
      ["Platforms", "iPhone and Android", "Android"],
      ["WhatsApp voice message from the share sheet", "Yes", "Yes"],
      ["Spoken reply in the other person's language, to send back", "Yes, synthetic voice", "Not stated"],
      ["Languages", "100+ for translation", "38"],
      ["Camera and photo translation", "No", "Yes"],
      ["Live conversation mode", "No", "Yes"],
      ["Offline", "No", "Yes, on Android"],
      ["Account needed", "No", "No registration required"],
      ["Free use", "Free to start", "Free tier, with Premium"],
    ],
  },
  sources: [
    { href: "https://www.producthunt.com/products/vocara-ai-camera-translator", label: "VOCARA on Product Hunt" },
  ],
  faqs: [
    { q: "Is VOCARA available on iPhone?", a: "Its product page describes it as an Android app and doesn't mention iPhone. ReplyLingo is on both iPhone and Android." },
    { q: "Can VOCARA reply to a voice message by voice?", a: "Its page says you can speak and hear an AI voice translation, but doesn't say you can send a translated voice reply back into the chat. ReplyLingo does that." },
    { q: "Which works offline?", a: "VOCARA's page says it works offline on Android. ReplyLingo needs an internet connection." },
    { q: "Which is better for WhatsApp voice notes?", a: "Both take the voice note from Share. ReplyLingo adds a spoken reply in the other person's language; VOCARA adds camera and live conversation tools." },
  ],
  related: [
    { to: "/replylingo-vs-sayvo", label: "ReplyLingo vs Sayvo" },
    { to: "/replylingo-vs-vocalingo", label: "ReplyLingo vs VocaLingo" },
    { to: "/best-android-app-to-translate-whatsapp-audio", label: "Best Android app to translate WhatsApp audio" },
  ],
});

export const iTranslateVs = page25({
  path: "/replylingo-vs-itranslate",
  title: "ReplyLingo vs iTranslate Voice: Voice Messages vs Live Talk",
  description:
    "Can iTranslate Voice translate a WhatsApp voice message? What its App Store listing says, how it differs from ReplyLingo, and which one to use.",
  heading: "ReplyLingo vs iTranslate Voice",
  subtitle: "One is made for speaking live, the other for voice messages someone already sent you.",
  eyebrow: "Comparison",
  shortAnswer:
    "iTranslate Voice is a live speech translator: its App Store listing describes speaking and getting a translation in real time in over 40 languages, with a phrasebook and transcripts, and it needs an internet connection and a Pro subscription for full use. The listing doesn't mention translating a voice message or audio file from WhatsApp. ReplyLingo (iPhone and Android) is made for that: share the voice message, read and hear it in your language, and reply with a voice message in the other person's language. ReplyLingo is our app.",
  howTitle: "How to translate a WhatsApp voice message with ReplyLingo",
  steps: STEPS,
  body: [
    {
      title: "Can iTranslate Voice turn voice into text?",
      paragraphs: [
        "Yes, for what you say into it: the listing describes transcripts of your spoken translations that you can export, copy or share. It doesn't describe transcribing a voice message that someone else sent you in a chat app.",
      ],
    },
    {
      title: "Which one fits you",
      bullets: [
        "You're traveling and want to speak to someone in front of you: iTranslate Voice.",
        "Voice notes arrive in WhatsApp, Telegram or another app in a language you don't know: ReplyLingo.",
        "You want to answer with a voice message in their language: ReplyLingo.",
        "You're on Android: ReplyLingo (iTranslate Voice is listed on the App Store).",
      ],
    },
  ],
  table: {
    title: "ReplyLingo and iTranslate Voice side by side",
    headers: ["", "ReplyLingo (ours)", "iTranslate Voice"],
    rows: [
      ["Made for", "Voice messages already sent to you", "Speaking live and hearing the translation"],
      ["Platforms", "iPhone and Android", "iPhone, iPad, Apple silicon Mac, Apple Vision"],
      ["Voice message or audio file from WhatsApp", "Yes, from the share sheet", "Not stated"],
      ["Spoken reply to send back into the chat", "Yes, synthetic voice", "No"],
      ["Languages", "100+ for translation", "Over 40, per its description"],
      ["Internet", "Required", "Required"],
      ["Price", "Free to start", "Pro: $9.99 a month with a 7-day trial, or $39.99 a year (US listing)"],
    ],
  },
  sources: [
    { href: "https://apps.apple.com/us/app/itranslate-voice/id522626820", label: "iTranslate Voice on the App Store" },
  ],
  faqs: [
    { q: "Can iTranslate Voice translate WhatsApp voice messages?", a: "Its App Store listing doesn't mention voice messages or audio files. It's built for live speech. ReplyLingo takes WhatsApp voice messages from the share sheet." },
    { q: "Can iTranslate Voice do voice to text?", a: "It shows transcripts of what you speak into it, which you can export or share." },
    { q: "Is iTranslate Voice free?", a: "It's free to download with in-app purchases. The US listing shows Pro at $9.99 a month with a 7-day free trial, or $39.99 a year." },
    { q: "Is ReplyLingo a live translator like iTranslate Voice?", a: "No. ReplyLingo translates voice messages after they're sent and lets you reply by voice." },
  ],
  related: [
    { to: "/real-time-voice-translator-vs-voice-message-translator", label: "Real-time voice translator or voice message translator?" },
    { to: "/google-translate-vs-replylingo-voice-messages", label: "Google Translate vs ReplyLingo" },
    { to: "/replylingo-vs-microsoft-translator", label: "ReplyLingo vs Microsoft Translator" },
  ],
});
