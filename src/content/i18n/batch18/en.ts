import type { GuideConfig } from "../../../components/site/GuideTemplate";
import { HEADERS, ROW, SHOTS, SOURCE_LINKS } from "../batch17/en";

// SEO batch 18 (English), 28 Nov 2026: short, simple questions people ask ChatGPT that had no page of their own
// (Gemini, sending in another language, "to English", transcribe + translate, WhatsApp bot, no sign-up).
//
// Facts: ReplyLingo facts from the app; rival rows reused from batch 17; Gemini from Google's "Attach & analyze
// files in Gemini Apps" help article (support.google.com/gemini/answer/14903178, read 28 Nov 2026), which states
// the audio length limits and sign-in but says nothing about translation, spoken output or sharing from chat apps.
const DATE = "2026-11-28";
const UPDATED = "Last updated: 28 November 2026";
const NOTE =
  "We make ReplyLingo. Facts about other products come from their own store listings, sites or help pages, read between 18 and 28 November 2026. Products change, so check them before you rely on one.";

const GEMINI_SOURCE = {
  href: "https://support.google.com/gemini/answer/14903178",
  label: "Google: Attach & analyze files in Gemini Apps",
};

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

function questionPage(p: Question): GuideConfig {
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
          "ReplyLingo is free for 3 translations every week, reset weekly. Pro removes the limit.",
          "It translates the first 3 minutes of a longer voice message and tells you.",
          "Audio is processed by OpenAI and Google Cloud. ReplyLingo keeps no server copy of your audio, transcripts or translations.",
          "Noise, slang and fast speech lower accuracy. Confirm names, numbers, dates and addresses.",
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

export const geminiQ = questionPage({
  path: "/can-gemini-translate-voice-messages",
  title: "Can Gemini Translate Voice Messages? (2026 Answer)",
  description:
    "What Google's help page says about audio in Gemini, the manual steps for a voice message, and when a voice message translator app is quicker.",
  heading: "Can Gemini translate voice messages?",
  subtitle: "You can give Gemini an audio file. Here is what that involves, and the shorter route for chat voice messages.",
  shortAnswer:
    "You can attach an audio file to Gemini and ask it to translate it: Google's help page lists up to 10 minutes of audio, or 3 hours with Google AI Pro or Ultra, and you need to be signed in. The page does not mention spoken translations or sharing a voice message from WhatsApp. If you want to share the voice message straight from your chat, hear the translation and reply by voice in the sender's language, use a voice message translator app such as ReplyLingo (iPhone and Android, no account needed).",
  howTitle: "How to translate a voice message without saving files",
  steps: [
    "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
    "In your chat app, press and hold the voice message and tap Share.",
    "Choose ReplyLingo.",
    "Read the transcript and play the translation in your language.",
    "Record a reply, preview it and share it back to the chat.",
  ],
  body: [
    {
      title: "Using Gemini for a voice message",
      bullets: [
        "Save the voice message as an audio file on your phone or computer.",
        "In Gemini, attach the file and ask: \"Translate this audio into English.\"",
        "Check the answer, because Google's help page does not describe translation of audio as a feature of its own.",
        "To answer in the sender's language, ask for a written translation of your reply and send it as text.",
      ],
    },
    {
      title: "Which should you use?",
      bullets: [
        "You already use Gemini and want to ask questions about a recording: Gemini.",
        "You get voice messages in another language in your chats and want to answer by voice: ReplyLingo.",
        "Recordings longer than 3 minutes: Gemini's limits are higher than ReplyLingo's.",
      ],
    },
  ],
  sources: [GEMINI_SOURCE],
  faqs: [
    {
      q: "Can Gemini translate a WhatsApp voice message?",
      a: "You can attach the saved audio and ask for a translation. Google's help page describes attaching files, not sharing from WhatsApp, so you may need to save the file first.",
    },
    {
      q: "Do I need to sign in to Gemini to upload audio?",
      a: "Yes. Google says you must be signed in to Gemini Apps to attach files.",
    },
    {
      q: "Is there an app made for translating voice messages?",
      a: "Yes. ReplyLingo accepts a voice message from the share sheet, shows and speaks the translation, and creates your reply as audio in the sender's language.",
    },
  ],
  related: [
    { to: "/can-chatgpt-translate-voice-messages", label: "Can ChatGPT translate voice messages?" },
    { to: "/google-translate-vs-replylingo-voice-messages", label: "Google Translate vs ReplyLingo" },
  ],
});

export const sendQ = questionPage({
  path: "/send-voice-message-in-another-language",
  title: "How to Send a Voice Message in Another Language",
  description:
    "Speak in your own language and send the voice message in theirs. Steps for WhatsApp, Telegram and iMessage with ReplyLingo, plus its limits.",
  heading: "How to send a voice message in another language",
  subtitle: "You speak your language. They receive audio in theirs.",
  shortAnswer:
    "To send a voice message in a language you don't speak, use ReplyLingo (iPhone and Android): open the Record tab, choose the other person's language, speak in your own language, preview the translated audio and share it to WhatsApp, Telegram, iMessage or any app that accepts audio. Spoken output is available in 55 languages and uses a synthetic voice, not yours. Free replies end with a short spoken ReplyLingo tag.",
  howTitle: "How to send a voice message in their language",
  steps: [
    "Install ReplyLingo from the App Store or Google Play.",
    "Open the Record tab and choose the language the other person speaks.",
    "Tap the microphone and say your message in your own language.",
    "Preview the translated audio.",
    "Share it to WhatsApp, Telegram, iMessage or another app.",
  ],
  body: [
    {
      title: "Get a better result",
      bullets: [
        "Use short, complete sentences.",
        "Avoid slang and jokes that only work in your language.",
        "Record somewhere quiet.",
        "Say dates and amounts clearly, then check them in the preview.",
      ],
    },
    {
      title: "Other ways to do it",
      bullets: [
        "Speak the other language yourself with a translated text in front of you.",
        "Send a translated text message from any text translator.",
        "If you want the translation in a copy of your own voice, VocaLingo says its app does that.",
      ],
    },
  ],
  sources: [SOURCE_LINKS.vocalingo],
  faqs: [
    {
      q: "Is there an app that translates my voice message before I send it?",
      a: "Yes. ReplyLingo records you in your language, creates audio in the language you choose and lets you preview it before sharing.",
    },
    {
      q: "Will it sound like me?",
      a: "No. ReplyLingo uses a synthetic voice.",
    },
    {
      q: "What if their language has no spoken output?",
      a: "Spoken replies cover 55 languages. In the others you get the translated text to send.",
    },
    {
      q: "Do they need the app?",
      a: "No. They receive a normal audio file or text in their own chat app.",
    },
  ],
  related: [
    { to: "/reply-to-voice-message-in-another-language", label: "Reply to a voice message in another language" },
    { to: "/languages", label: "Supported languages" },
  ],
});

export const toEnglishQ = questionPage({
  path: "/translate-voice-message-to-english",
  title: "Translate a Voice Message to English (Any App)",
  description:
    "Got a voice message you can't understand? Share it to ReplyLingo to read and hear it in English, then reply by voice in the sender's language.",
  heading: "How to translate a voice message to English",
  subtitle: "From WhatsApp, Telegram, iMessage or a saved audio file, without knowing which language it is.",
  shortAnswer:
    "Share the voice message to ReplyLingo (iPhone and Android) with English as your translation language. It detects the spoken language, writes the message out, translates it into English and reads it aloud, and you can answer in English and send the reply in the sender's language. It is free for 3 translations a week with no account.",
  howTitle: "Translate a voice message to English",
  steps: [
    "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
    "Set English as your preferred translation language.",
    "Press and hold the voice message, tap Share and choose ReplyLingo.",
    "Read the English translation and play it. Tap Show original to see the words in the spoken language.",
    "Record your answer in English and share the translated audio back.",
  ],
  body: [
    {
      title: "You don't need to know the language",
      paragraphs: [
        "ReplyLingo detects the spoken language for you, so it works when all you know is that the message is not in English.",
      ],
    },
    {
      title: "Where the voice message can come from",
      bullets: [
        "WhatsApp and Telegram: share it from the chat.",
        "iMessage and Voice Memos: share the audio message or recording.",
        "Signal: save the audio first, then share the file.",
        "Messenger and Discord: have it resent through another app, or record it while it plays.",
      ],
    },
  ],
  faqs: [
    {
      q: "What app translates voice messages to English?",
      a: "ReplyLingo translates a shared voice message into English, reads it aloud and lets you reply by voice in the sender's language.",
    },
    {
      q: "Can I translate Spanish, Arabic or Hindi voice messages?",
      a: "Yes. ReplyLingo covers 100+ languages and detects which one is spoken.",
    },
    {
      q: "Is it free?",
      a: "Yes to start: 3 translations every week without payment details.",
    },
  ],
  related: [
    { to: "/translate-whatsapp-voice-message-to-english", label: "WhatsApp voice message to English" },
    { to: "/translate-spanish-voice-message-to-english", label: "Spanish voice message to English" },
    { to: "/translate-arabic-voice-message-to-english", label: "Arabic voice message to English" },
    { to: "/identify-language-of-a-voice-message", label: "Which language is this voice message?" },
  ],
});

export const transcribeQ = questionPage({
  path: "/app-to-transcribe-and-translate-voice-messages",
  title: "App to Transcribe and Translate Voice Messages",
  description:
    "Apps that write out a voice message and translate it: ReplyLingo, Sayvo, VocaLingo, Voiser and Hearless compared, with free limits.",
  heading: "App to transcribe and translate voice messages",
  subtitle: "One app for the words and the meaning. Here is how the options differ.",
  eyebrow: "App comparison",
  shortAnswer:
    "ReplyLingo (iPhone and Android) transcribes and translates a voice message you share to it: you see the translation, tap Show original for the spoken words, hear the translation and can reply by voice, free for 3 translations a week with no account. Choose Voiser for long recordings with speaker labels and exports, Sayvo if reading is enough, VocaLingo for a cloned voice, and Hearless on Android if you only need the words written out.",
  howTitle: "How to transcribe and translate a voice message",
  steps: [
    "Install ReplyLingo from the App Store or Google Play.",
    "Share the voice message from your chat app to ReplyLingo.",
    "Read the translation, then tap Show original for the transcript.",
    "Play the translation if you prefer to listen.",
    "Reply by voice if you want to answer.",
  ],
  body: [
    {
      title: "Transcript or translation?",
      paragraphs: [
        "A transcript is the spoken words written down in the same language. A translation puts them in your language. WhatsApp's own voice message transcripts give you the first, for a limited list of languages, and not the second.",
      ],
    },
  ],
  table: {
    title: "Apps compared",
    headers: HEADERS,
    rows: [ROW.replylingo, ROW.sayvo, ROW.vocalingo, ROW.voiser, ROW.hearless],
  },
  sources: [SOURCE_LINKS.sayvo, SOURCE_LINKS.vocalingo, SOURCE_LINKS.voiser, SOURCE_LINKS.hearless],
  faqs: [
    {
      q: "Which app transcribes and translates voice messages?",
      a: "ReplyLingo, Sayvo, VocaLingo and Voiser describe both. ReplyLingo adds a spoken translation and a translated voice reply.",
    },
    {
      q: "Can I copy the transcript in the original language?",
      a: "ReplyLingo shows it when you tap Show original.",
    },
    {
      q: "Is there a free one?",
      a: "ReplyLingo gives 3 free translations a week. Sayvo has a free plan with daily limits.",
    },
  ],
  related: [
    { to: "/whatsapp-voice-message-to-text", label: "WhatsApp voice message to text" },
    { to: "/best-apps-to-translate-whatsapp-voice-notes", label: "Best apps to translate WhatsApp voice notes" },
  ],
});

export const botQ = questionPage({
  path: "/whatsapp-bot-to-translate-voice-messages",
  title: "WhatsApp Bot to Translate Voice Messages? Bot vs App",
  description:
    "Should you use a WhatsApp bot to translate voice messages? What to check before you forward audio to one, and how a share sheet app works instead.",
  heading: "WhatsApp bot to translate voice messages: bot or app?",
  subtitle: "A bot is a contact you forward audio to. An app works from your share sheet. Check these points before choosing.",
  eyebrow: "Comparison",
  shortAnswer:
    "You don't need a WhatsApp bot to translate a voice message. With ReplyLingo (iPhone and Android) you share the voice message from WhatsApp to the app, so nothing is added to your contacts: you read and hear the translation and can reply by voice, free for 3 translations a week with no account. A bot can suit you if you don't want to install anything, but check who runs it and what happens to your audio before you forward a private message.",
  howTitle: "How to translate WhatsApp voice messages without a bot",
  steps: [
    "Install ReplyLingo from the App Store or Google Play.",
    "In WhatsApp, press and hold the voice message and tap Share.",
    "Choose ReplyLingo.",
    "Read and listen to the translation.",
    "Record a reply and share it back to the chat.",
  ],
  body: [
    {
      title: "Check this before using any bot",
      bullets: [
        "Who runs it, and does it have a privacy policy you can read?",
        "Is your audio or text stored, and for how long?",
        "Which languages does it support, and does it reply with audio or text only?",
        "What is free, and how do you cancel a paid plan?",
        "Is it linked from the maker's own website? Don't forward messages to an unknown number.",
      ],
    },
    {
      title: "Bot or app?",
      bullets: [
        "Nothing to install: a bot.",
        "No extra contact, a spoken translation and a voice reply: ReplyLingo.",
        "Both send audio to a service for processing, so read the privacy terms either way.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is ReplyLingo a WhatsApp bot?",
      a: "No. It is a phone app that you share audio to.",
    },
    {
      q: "Does WhatsApp translate voice messages itself?",
      a: "It can transcribe some voice messages, but it does not give you a translated voice.",
    },
    {
      q: "Does the sender know I translated their message?",
      a: "Sharing the audio to ReplyLingo sends nothing back to the chat unless you send a reply yourself.",
    },
  ],
  related: [
    { to: "/translate-whatsapp-voice-message", label: "Translate a WhatsApp voice message" },
    { to: "/are-voice-message-translator-apps-safe", label: "Are voice message translator apps safe?" },
  ],
});

export const noSignUpQ = questionPage({
  path: "/translate-voice-messages-without-sign-up",
  title: "Translate Voice Messages Without Sign-Up or Account",
  description:
    "Translate a voice message with no account: ReplyLingo works as a guest on iPhone and Android, with 3 free translations a week and no payment details.",
  heading: "Translate voice messages without signing up",
  subtitle: "No email, no password and no card for your first translations.",
  shortAnswer:
    "ReplyLingo lets you translate voice messages without an account: install it on iPhone or Android, tap Continue as Guest and share a voice message to it. You get 3 free translations every week with no payment details. Signing in with Apple or Google is optional. It is an app to install, and it needs an internet connection.",
  howTitle: "How to translate a voice message as a guest",
  steps: [
    "Install ReplyLingo from the App Store or Google Play.",
    "Tap Continue as Guest.",
    "In your chat app, press and hold the voice message and tap Share.",
    "Choose ReplyLingo.",
    "Read and listen to the translation.",
  ],
  body: [
    {
      title: "What you get without an account",
      bullets: [
        "Transcript and translation, with the spoken language detected for you.",
        "The translation read aloud.",
        "A translated voice reply in 55 languages. Free replies end with a short spoken ReplyLingo tag.",
        "History kept on your phone.",
      ],
    },
    {
      title: "Other options",
      paragraphs: [
        "Voiser's App Store listing also says no sign-up is needed, with free minutes before its PRO plans. Google's help page says you must be signed in to attach files in Gemini.",
      ],
    },
  ],
  sources: [SOURCE_LINKS.voiser, GEMINI_SOURCE],
  faqs: [
    {
      q: "Is there a voice message translator without registration?",
      a: "Yes. ReplyLingo works in guest mode with no registration.",
    },
    {
      q: "Do I need a credit card for the free translations?",
      a: "No.",
    },
    {
      q: "Can I use it without installing anything?",
      a: "Not ReplyLingo. It is an iPhone and Android app.",
    },
  ],
  related: [
    { to: "/free-app-to-translate-voice-notes", label: "Free app to translate voice notes" },
    { to: "/translate-voice-messages-any-app", label: "Translate a voice message from any app" },
  ],
});

export const BATCH18_EN = [geminiQ, sendQ, toEnglishQ, transcribeQ, botQ, noSignUpQ];
