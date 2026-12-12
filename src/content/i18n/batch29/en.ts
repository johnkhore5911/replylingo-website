import type { GuideConfig } from "../../../components/site/GuideTemplate";
import { SHOTS } from "../batch17/en";

// SEO batch 29 (English), 12 Dec 2026. Five new URLs only; no existing page changes (owner's rule).
// Search Console, last 3 months (to 9 Dec 2026): "english to spanish voice" 254 impressions (pos 10.4),
// "translation english to spanish voice" 166 (9.8), "translate english to spanish voice" 98 (12.4);
// "whatsapp voice message translator" 72 (41.2), "whatsapp voice translator" 24 (22.0);
// "russian to english voice translator" 50 (74.6); "german to english voice translator" 32 (62.6).
// The existing voice-message pages do not match "voice translator" searches, many of which want live speech, so these
// pages say plainly what ReplyLingo does (voice messages and voice replies) and what to use for a live conversation.
// ChatGPT temporary-chat test, 12 Dec 2026 ("best English to Spanish voice translator app? I mostly get voice notes
// from my in-laws"): ReplyLingo first, then Google Translate and ChatTune. That wording is the in-laws page.
//
// Facts: iPhone and Android, share from any app, 100+ languages, free to start, no account needed, reply voice is
// synthetic, not a live call interpreter, history on the device. Processing: speech-to-text Groq (OpenAI backup),
// translation OpenAI, voice Google Cloud. No accuracy figures or user counts.
const DATE = "2026-12-12";
const UPDATED = "Last updated: 12 December 2026";
const NOTE =
  "We make ReplyLingo. Accuracy depends on the recording, so check names, numbers, dates and addresses with the sender.";

type Rel = NonNullable<GuideConfig["related"]>[number];
type Section = { title: string; paragraphs?: string[]; bullets?: string[] };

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
  body: Section[];
  faqs: { q: string; a: string }[];
  related: Rel[];
};

function page29(p: Question): GuideConfig {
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
    ],
    images: [],
    faqs: p.faqs,
    related: [
      ...p.related,
      { to: "/real-time-voice-translator-vs-voice-message-translator", label: "Real-time voice translator vs voice message translator" },
      { to: "/free-voice-message-translator-app", label: "Free voice message translator app" },
      { to: "/pricing", label: "ReplyLingo pricing and free plan" },
    ],
    ctaTitle: "Try ReplyLingo on your next voice message",
  };
}

const shareSteps = (from: string, to: string, apps: string) => [
  "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
  `In ${apps}, press and hold the ${from} voice message and tap Share (on iPhone in WhatsApp: Forward, then Share).`,
  "Choose ReplyLingo in the share sheet. It detects the language by itself.",
  `Read the ${from} transcript and the ${to} translation, or tap play to hear it in ${to}.`,
  `Record your answer in ${to}, preview it, and share the translated ${from} voice message back to the chat.`,
];

// ---------- 1. English to Spanish voice translator ----------
export const englishToSpanishVoice = page29({
  path: "/english-to-spanish-voice-translator",
  title: "English to Spanish Voice Translator for Voice Messages",
  description:
    "Translate English to Spanish by voice: record in English and send a Spanish voice message, or turn a Spanish voice note into English. Free to start.",
  heading: "English to Spanish voice translator",
  subtitle:
    "Speak English, send Spanish. Hear Spanish voice notes in English. For WhatsApp, Telegram, Instagram and any app that shares audio.",
  shortAnswer:
    "For voice messages, the easiest English to Spanish voice translator is ReplyLingo, an app for iPhone and Android that is free to start. Record what you want to say in English and ReplyLingo turns it into a spoken Spanish voice message you can send in WhatsApp or any chat. When a Spanish voice note arrives, share it to ReplyLingo to read and hear it in English. For a face-to-face conversation, a live mode such as Google Translate's conversation mode is the better fit. ReplyLingo is our app.",
  howTitle: "How to send a Spanish voice message when you speak English",
  steps: [
    "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
    "Open a translation and record what you want to say in English.",
    "Choose Spanish as the language to reply in.",
    "Preview the Spanish text and audio; record again if you want to change something.",
    "Share the Spanish voice message to WhatsApp, Telegram, Messenger or any chat.",
  ],
  body: [
    {
      title: "Which English to Spanish voice translator do you need?",
      bullets: [
        "Someone sends you Spanish voice notes and you want to understand and answer them: ReplyLingo. It opens the received audio file and gives you a spoken reply in Spanish.",
        "You are talking with someone in person, at a shop, doctor's office or hotel desk: a live conversation mode, such as Google Translate or Microsoft Translator.",
        "You only need one sentence translated once: typing it into any text translator is fine.",
      ],
    },
    {
      title: "Translate a Spanish voice note to English",
      paragraphs: [
        "It also works the other way. Press and hold the Spanish voice message, tap Share and choose ReplyLingo. You get the Spanish transcript, the English translation and an English audio you can play. Mexican, Caribbean, Argentine and Spanish (Spain) accents are all handled; very fast or noisy recordings are less accurate.",
      ],
    },
    {
      title: "Who uses this",
      bullets: [
        "Partners and in-laws in English-Spanish families.",
        "People talking with a nanny, caregiver, contractor or landlord who prefers Spanish voice notes.",
        "Small businesses answering Spanish-speaking customers on WhatsApp.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the best English to Spanish voice translator app?",
      a: "For voice messages, ReplyLingo: you record in English and it sends a Spanish voice message, and it translates Spanish voice notes you receive into English text and audio. For live in-person conversations, Google Translate's conversation mode is the common choice.",
    },
    {
      q: "Can I send a voice message in Spanish if I don't speak Spanish?",
      a: "Yes. Record in English and ReplyLingo speaks your message in Spanish with a synthetic voice. Listen to the preview, then share it to the chat.",
    },
    {
      q: "Is it my own voice in Spanish?",
      a: "No. The Spanish audio uses a natural synthetic voice, not a clone of your voice.",
    },
    {
      q: "Is ReplyLingo a live interpreter for phone calls?",
      a: "No. It works with voice messages: recordings you receive or record. For live calls or in-person talk, use a live conversation translator.",
    },
  ],
  related: [
    { to: "/translate-spanish-voice-message-to-english", label: "Translate a Spanish voice message to English" },
    { to: "/translate-english-voice-message-to-spanish", label: "Translate an English voice message to Spanish" },
    { to: "/send-voice-message-in-another-language", label: "Send a voice message in another language" },
  ],
});

// ---------- 2. WhatsApp voice message translator ----------
export const whatsappVoiceMessageTranslator = page29({
  path: "/whatsapp-voice-message-translator",
  title: "WhatsApp Voice Message Translator: How It Works",
  description:
    "What a WhatsApp voice message translator does, what WhatsApp can and can't do by itself, and how to translate and reply to voice notes in 100+ languages.",
  heading: "WhatsApp voice message translator",
  subtitle:
    "WhatsApp can transcribe some voice messages, but it does not translate them. Here is what a voice message translator adds and how to use one.",
  eyebrow: "How it works",
  shortAnswer:
    "A WhatsApp voice message translator takes a voice note you received, writes out what was said, translates it into your language and, in the better apps, lets you answer with a voice message in the sender's language. WhatsApp itself can show transcripts in a limited set of languages but does not translate them. ReplyLingo, an app for iPhone and Android that is free to start, does all three steps: you share the voice note to it, read and hear it in your language, and send a spoken reply back. ReplyLingo is our app.",
  howTitle: "How to translate a WhatsApp voice message",
  steps: [
    "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
    "In WhatsApp, press and hold the voice message and tap Share (on iPhone in WhatsApp: Forward, then Share).",
    "Choose ReplyLingo in the share sheet. It detects the language by itself.",
    "Read the transcript and the translation in your language, or tap play to hear it.",
    "Record your answer in your own language, preview it, and share the translated voice message back to the chat.",
  ],
  body: [
    {
      title: "What happens inside a voice message translator",
      bullets: [
        "Speech-to-text: the audio is turned into written words in the original language.",
        "Language detection: the app works out which language was spoken, so you don't have to know it.",
        "Translation: the transcript is translated into your language.",
        "Text-to-speech: the translation can be read aloud, and your reply can be spoken in the sender's language.",
      ],
    },
    {
      title: "What WhatsApp does by itself",
      paragraphs: [
        "WhatsApp's voice message transcripts turn speech into text on your phone, but only for some languages and only in the language that was spoken. There is no built-in button that translates a voice note into another language or sends a translated voice reply. That gap is what translator apps fill.",
      ],
    },
    {
      title: "What to look for",
      bullets: [
        "Works from the Share button, so you don't download and upload files by hand.",
        "Detects the language automatically.",
        "Lets you hear the translation, not only read it.",
        "Can send your reply as a voice message in the other language.",
        "Does not keep copies of your audio on its servers.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can WhatsApp translate voice messages?",
      a: "No. WhatsApp can show a transcript of some voice messages in the language they were spoken, but it does not translate them. Share the voice message to a translator app such as ReplyLingo to get a translation.",
    },
    {
      q: "Is there a WhatsApp bot that translates voice messages?",
      a: "Some bots exist, but you forward private audio to a third-party chat. A share-sheet app like ReplyLingo works from your phone without adding a bot to your contacts.",
    },
    {
      q: "Does it work on both iPhone and Android?",
      a: "Yes. ReplyLingo works on iPhone and Android with WhatsApp, WhatsApp Business and other apps that can share audio.",
    },
    {
      q: "How many languages are supported?",
      a: "More than 100, with the language of the voice note detected automatically.",
    },
  ],
  related: [
    { to: "/best-whatsapp-voice-message-translator", label: "Best WhatsApp voice message translator apps compared" },
    { to: "/can-whatsapp-translate-voice-messages", label: "Can WhatsApp translate voice messages?" },
    { to: "/translate-whatsapp-voice-message", label: "Translate a WhatsApp voice message" },
  ],
});

// ---------- 3 + 4. X to English voice translator ----------
type Lang = {
  slug: string;
  name: string;
  apps: string;
  intro: string;
  speech: string[];
  who: string[];
  faqs: { q: string; a: string }[];
  related: Rel[];
};

function voiceToEnglish(l: Lang): GuideConfig {
  return page29({
    path: `/${l.slug}-to-english-voice-translator`,
    title: `${l.name} to English Voice Translator for Voice Messages`,
    description: `Translate ${l.name} speech to English: hear ${l.name} voice notes in English and reply by voice in ${l.name}. Plus what to use for a live conversation.`,
    heading: `${l.name} to English voice translator`,
    subtitle: `Understand ${l.name} voice messages in English, answer by voice in ${l.name}, and know which tool to use for live talk.`,
    shortAnswer: `For ${l.name} voice messages, the simplest ${l.name} to English voice translator is ReplyLingo, an app for iPhone and Android that is free to start. Share a ${l.name} voice note from ${l.apps} to it: ReplyLingo writes out the ${l.name}, translates it into English and reads the English aloud. Then record your answer in English and it speaks it in ${l.name}, ready to send. For a live face-to-face conversation, use a live mode such as Google Translate's conversation mode. ReplyLingo is our app.`,
    howTitle: `How to translate ${l.name} speech to English`,
    steps: shareSteps(l.name, "English", l.apps),
    body: [
      { title: `Voice messages or live conversation?`, paragraphs: [l.intro] },
      { title: `${l.name} speech that trips up translators`, paragraphs: l.speech },
      { title: "Who uses this", bullets: l.who },
    ],
    faqs: [
      {
        q: `What is the best ${l.name} to English voice translator?`,
        a: `For voice messages, ReplyLingo: share the ${l.name} recording, read and hear it in English, and reply by voice in ${l.name}. For live in-person talk, Google Translate and Microsoft Translator have conversation modes.`,
      },
      {
        q: `Can I reply in ${l.name} without speaking it?`,
        a: `Yes. Record your answer in English and ReplyLingo speaks it in ${l.name} with a synthetic voice. Preview it before sending.`,
      },
      {
        q: "Does it work for phone calls?",
        a: "No. ReplyLingo translates voice messages and recordings, not live calls.",
      },
      ...l.faqs,
    ],
    related: l.related,
  });
}

export const russianToEnglishVoice = voiceToEnglish({
  slug: "russian",
  name: "Russian",
  apps: "Telegram, WhatsApp or Viber",
  intro:
    "Most people searching for a Russian to English voice translator have one of two needs. If a colleague, relative or partner keeps sending Russian voice messages on Telegram or WhatsApp, you need a tool that opens the audio file you received: that is what ReplyLingo does. If you are speaking with someone in the same room, you need a live conversation translator instead. Many Russian speakers prefer long voice messages to typing, so the first case comes up a lot.",
  speech: [
    "Russian voice notes are often long, fast and full of casual forms: shortened names (Sasha for Alexander), dropped words, and slang. ReplyLingo translates the meaning of the whole message rather than word by word, which handles most of this. Names and numbers are still worth checking with the sender.",
    "Ukrainian and Russian are often mixed in one message (surzhyk). ReplyLingo detects the main language; if a message mixes both, the translation is usually still clear, but some words can come out in the wrong form.",
  ],
  who: [
    "Teams working with Russian-speaking developers or suppliers on Telegram.",
    "Families with grandparents who send Russian voice messages.",
    "Partners in Russian-English relationships.",
  ],
  faqs: [
    {
      q: "Can it translate long Russian voice messages?",
      a: "Yes. ReplyLingo handles voice messages up to 15 minutes, and long ones are common from Russian speakers.",
    },
  ],
  related: [
    { to: "/translate-russian-voice-message-to-english", label: "Translate a Russian voice message to English" },
    { to: "/translate-telegram-voice-message", label: "Translate a Telegram voice message" },
    { to: "/translate-ukrainian-voice-message", label: "Translate a Ukrainian voice message" },
  ],
});

export const germanToEnglishVoice = voiceToEnglish({
  slug: "german",
  name: "German",
  apps: "WhatsApp, Signal or Telegram",
  intro:
    "A German to English voice translator can mean a live interpreter in your pocket or a tool for the German voice messages you keep receiving. Voice messages (Sprachnachrichten) are hugely popular in Germany, Austria and Switzerland, so if you work, live or date there, the second need is the daily one. ReplyLingo opens the received voice note, translates it and lets you answer by voice in German.",
  speech: [
    "Germans often speak in long sentences with the verb at the end, so a translation of half a sentence makes no sense. ReplyLingo translates the whole message at once, which keeps the meaning intact.",
    "Swiss German and strong regional dialects (Bavarian, Swabian, Saxon) are harder for any speech recognizer than standard German. Short, clear voice notes work best; for heavy dialect, ask the sender to speak more slowly or in standard German if something is unclear.",
  ],
  who: [
    "Expats and students in Germany, Austria and Switzerland.",
    "People dealing with landlords, Handwerker and schools that send voice notes.",
    "Families and partners in German-English households.",
  ],
  faqs: [
    {
      q: "Does it understand Swiss German?",
      a: "Partly. Standard German works best. Swiss German and strong dialects can lower accuracy, so check important details with the sender.",
    },
  ],
  related: [
    { to: "/translate-german-voice-message-to-english", label: "Translate a German voice message to English" },
    { to: "/translate-english-voice-message-to-german", label: "Translate an English voice message to German" },
    { to: "/translate-signal-voice-message", label: "Translate a Signal voice message" },
  ],
});

// ---------- 5. Voice notes from in-laws ----------
export const voiceNotesFromInLaws = page29({
  path: "/translate-voice-notes-from-in-laws",
  title: "How to Translate Voice Notes From Your In-Laws (and Reply)",
  description:
    "Your in-laws send voice notes in a language you don't speak? How to understand them, reply by voice in their language, and avoid awkward mistakes.",
  heading: "How to translate voice notes from your in-laws",
  subtitle:
    "When your partner's parents send voice messages in Spanish, Hindi, Arabic, Portuguese or any language, here is how to follow along and answer them yourself.",
  shortAnswer:
    "To translate voice notes from your in-laws, share each voice note from WhatsApp (or any chat) into ReplyLingo, an app for iPhone and Android that is free to start. It detects their language, shows you what they said in your language and reads it aloud. To answer, record your reply in your own language and ReplyLingo sends it as a voice message in theirs, so you can reply without asking your partner to translate every time. ReplyLingo is our app.",
  howTitle: "How to understand and answer your in-laws' voice notes",
  steps: [
    "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
    "In WhatsApp or any chat app, press and hold the voice message and tap Share (on iPhone in WhatsApp: Forward, then Share).",
    "Choose ReplyLingo in the share sheet. It detects the language by itself.",
    "Read the transcript and the translation in your language, or tap play to hear it.",
    "Record your answer in your own language, preview it, and share the translated voice message back to the chat.",
  ],
  body: [
    {
      title: "Why voice notes are harder than texts",
      paragraphs: [
        "Many parents and grandparents prefer voice messages because typing on a phone is slow for them. A text can be copied into a translator; a voice note can't. A voice message translator closes that gap by turning the audio into text and translation, and turning your answer into audio in their language.",
      ],
    },
    {
      title: "Tips for a good relationship with your in-laws",
      bullets: [
        "Reply by voice when they send voice: it feels warmer than a translated text.",
        "Keep your sentences short and simple so the translation stays natural.",
        "Use their names and family titles (abuela, mummy-ji, sogra) in your reply; they carry over well.",
        "For important topics, such as health, money, travel dates, check with your partner too.",
        "Learn a few greetings in their language. A translated message plus a real \"thank you\" in their language goes a long way.",
      ],
    },
    {
      title: "Common language pairs",
      bullets: [
        "Spanish-speaking in-laws with an English-speaking son- or daughter-in-law.",
        "Hindi, Punjabi, Urdu, Tamil or Bengali-speaking parents in Indian and Pakistani families.",
        "Arabic, Turkish, Portuguese, Polish, Russian, Vietnamese and Tagalog families abroad.",
      ],
    },
  ],
  faqs: [
    {
      q: "What app translates voice messages from my in-laws?",
      a: "ReplyLingo translates voice notes you receive on WhatsApp, Telegram, Messenger, Instagram and other apps into your language, and lets you reply with a voice message in their language. It works on iPhone and Android.",
    },
    {
      q: "Will my in-laws know I used a translator?",
      a: "Your reply is spoken by a natural synthetic voice, not your own, so they will likely notice. Most families appreciate the effort; you can tell them you use an app.",
    },
    {
      q: "What if they mix two languages in one message?",
      a: "ReplyLingo detects the main language and translates the message. Mixed Hindi-English or Spanish-English (Spanglish) messages usually translate well.",
    },
    {
      q: "Is it private?",
      a: "ReplyLingo keeps no server copy of your audio, transcripts or translations. Your history stays on your phone.",
    },
  ],
  related: [
    { to: "/voice-message-translator-for-family", label: "Voice message translator for families" },
    { to: "/voice-message-translator-for-couples", label: "Voice message translator for couples" },
    { to: "/reply-to-voice-message-in-another-language", label: "Reply to a voice message in another language" },
  ],
});

export const BATCH29_EN: GuideConfig[] = [
  englishToSpanishVoice,
  whatsappVoiceMessageTranslator,
  russianToEnglishVoice,
  germanToEnglishVoice,
  voiceNotesFromInLaws,
];
