import type { GuideConfig } from "../../../components/site/GuideTemplate";
import { APP_SCREEN } from "../../appScreens";

// SEO batch 17 (English), 27 Nov 2026: "app" pages for the questions where ChatGPT did NOT name ReplyLingo
// first on 27 Nov (Telegram, Viber, Discord, free voice notes, Android WhatsApp audio: not named;
// Signal #2, Messenger #3), plus /replylingo-vs-voiser.
//
// Competitor facts: Sayvo and Voiser App Store listings (read 27 Nov 2026); Sayvo platforms from sayvo.online
// (18 Nov); VocaLingo own pages (20 Nov); Hearless Google Play, Microsoft Translator App Store (24 Nov);
// Google Translate App Store listing (27 Nov). Platform behaviour (Signal, Viber, Messenger, Discord) repeats
// the verified how-to pages. Rules: only what those pages state, "Not stated" otherwise, disclose that we make
// ReplyLingo, say where another tool is the better pick, never list ReplyLingo prices.
const DATE = "2026-11-27";
const UPDATED = "Last updated: 27 November 2026";
const NOTE =
  "We make ReplyLingo. Facts about other apps come from their own store listings or sites, read between 18 and 27 November 2026. Apps change, so check each listing before you pay.";

export const SHOTS = [
  {
    ...APP_SCREEN.translate,
    alt: "ReplyLingo showing a translated voice message with the language detected and a Play Translation button",
    caption: "ReplyLingo: read and hear the translation",
  },
  {
    ...APP_SCREEN.record,
    alt: "ReplyLingo recording a voice reply that is translated and spoken in the sender's language",
    caption: "ReplyLingo: reply by voice in their language",
  },
];

export const HEADERS = ["App", "How the voice message gets in", "Translation", "Spoken translated reply", "Free use", "Platforms"];

export const ROW = {
  replylingo: [
    "ReplyLingo (ours)",
    "Share sheet, or share a saved audio file",
    "100+ languages, text and spoken",
    "Yes, 55 languages, synthetic voice",
    "3 translations a week",
    "iPhone and Android",
  ],
  sayvo: [
    "Sayvo",
    "Share from a messenger, or open a file",
    "Yes, text next to the transcript",
    "Not stated",
    "Daily limits; after the first 3, free voice messages up to 1 minute",
    "iPhone and Android",
  ],
  vocalingo: [
    "VocaLingo",
    "Share from a messenger, upload or record",
    "Yes, 100+ languages per its listing",
    "Yes, in a cloned voice",
    "Its pages describe free tokens and a Premium plan, with differing details",
    "iPhone, Android and web",
  ],
  voiser: [
    "Voiser",
    "Share from another app, upload a file or paste a link",
    "Transcript, then translated into 120+ languages",
    "Not stated",
    "Free minutes to try, then PRO",
    "iPhone (listing read); check your store",
  ],
  google: [
    "Google Translate",
    "Voice message import not stated; you type, dictate or play it aloud",
    "Yes, text and conversation",
    "Not for a received voice message",
    "Free",
    "iPhone and Android",
  ],
  hearless: [
    "Hearless",
    "Voice note to text",
    "Not described on its listing",
    "No",
    "First 2 minutes, then minute packs",
    "Android",
  ],
};

export const SOURCE_LINKS = {
  sayvo: { href: "https://apps.apple.com/app/id6758563180", label: "Sayvo on the App Store" },
  vocalingo: { href: "https://www.vocalingo.app/", label: "VocaLingo home page" },
  voiser: { href: "https://apps.apple.com/app/id6472647355", label: "Voiser on the App Store" },
  google: { href: "https://apps.apple.com/app/id414706506", label: "Google Translate on the App Store" },
  hearless: { href: "https://play.google.com/store/apps/details?id=com.hearless.app", label: "Hearless on Google Play" },
};

type Rel = NonNullable<GuideConfig["related"]>[number];

type Platform = {
  path: string;
  name: string; // "Telegram"
  title: string;
  description: string;
  heading: string;
  subtitle: string;
  shortAnswer: string;
  howTitle: string;
  steps: string[];
  platformTitle: string;
  platformParagraphs: string[];
  pickBullets: string[];
  rows: string[][];
  sources: { href: string; label: string }[];
  faqs: { q: string; a: string }[];
  howToLink: Rel;
  related: Rel[];
};

export function appPage(p: Platform): GuideConfig {
  return {
    path: p.path,
    title: p.title,
    description: p.description,
    breadcrumb: p.heading,
    eyebrow: "App comparison",
    heading: p.heading,
    subtitle: p.subtitle,
    lastUpdated: UPDATED,
    note: NOTE,
    published: DATE,
    modified: DATE,
    shortAnswer: p.shortAnswer,
    howTo: { name: p.howTitle, steps: p.steps },
    itemList: p.rows.map((r) => ({ name: r[0] as string, description: `${r[1]}. Translation: ${r[2]}.` })),
    sections: [
      { title: "Which one should you pick?", bullets: p.pickBullets },
      { title: p.platformTitle, paragraphs: p.platformParagraphs, links: [p.howToLink] },
      { title: p.howTitle, numbered: true, steps: [{ heading: "With ReplyLingo", items: p.steps }], screenshot: SHOTS },
      {
        title: "Before you trust a translation",
        bullets: [
          "ReplyLingo translates the first 3 minutes of a longer voice message and tells you.",
          "Any translator app sends the audio to a service to process it. ReplyLingo uses OpenAI and Google Cloud and keeps no server copy of your audio, transcripts or translations.",
          "Noise, slang and fast speech lower accuracy. Confirm names, numbers, dates and addresses with the sender.",
        ],
      },
      {
        title: "Sources",
        paragraphs: [
          "ReplyLingo facts come from the ReplyLingo app and this site. \"Not stated\" means the page we read does not say.",
        ],
        links: p.sources,
      },
    ],
    table: { title: "Apps compared", headers: HEADERS, minWidth: "56rem", rows: p.rows },
    images: [],
    faqs: p.faqs,
    related: [
      p.howToLink,
      ...p.related,
      { to: "/free-voice-message-translator-app", label: "Free voice message translator app" },
      { to: "/pricing", label: "ReplyLingo pricing and free plan" },
    ],
    ctaTitle: "Try ReplyLingo on your next voice message",
  };
}

export const telegramApp = appPage({
  path: "/best-app-to-translate-telegram-voice-messages",
  name: "Telegram",
  title: "Best App to Translate Telegram Voice Messages (2026)",
  description:
    "Which app translates Telegram voice messages? ReplyLingo, Sayvo, VocaLingo, Voiser and Google Translate compared: sharing, replies and free use.",
  heading: "Best app to translate Telegram voice messages",
  subtitle: "You got a Telegram voice message you can't understand. Here is a fair comparison of the apps that can translate it.",
  shortAnswer:
    "To translate a Telegram voice message and answer it by voice, use ReplyLingo (iPhone and Android): share the voice message to the app, read and hear it in your language, then record a reply that is spoken in the sender's language. It is free for 3 translations a week with no account. Choose Sayvo if you only need to read the translation, VocaLingo if you want the audio in a cloned voice, and Voiser for long recordings you want as a searchable transcript.",
  howTitle: "How to translate a Telegram voice message",
  steps: [
    "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
    "In Telegram, press and hold the voice message and choose Share or Forward. If you only see Telegram chats, save the file first and share it from your Files app.",
    "Select ReplyLingo in the share sheet.",
    "Read the transcript and play the translation in your language.",
    "Record a reply in your own language, preview it and share it back to the Telegram chat.",
  ],
  platformTitle: "What Telegram itself gives you",
  platformParagraphs: [
    "Telegram's translation tools are built around typed text. A voice message is audio, so it has to become text before anything can translate it. If your version of Telegram can turn the voice message into text, you can translate that text, but you get no spoken translation and no translated voice reply.",
  ],
  pickBullets: [
    "Understand and answer by voice: ReplyLingo.",
    "Just read a quick translation: Sayvo works from the share sheet too.",
    "Hear the translation in a cloned voice: VocaLingo.",
    "Long recordings, speaker names, summaries and exports: Voiser.",
    "Typed Telegram messages: Telegram's own translation or Google Translate.",
  ],
  rows: [ROW.replylingo, ROW.sayvo, ROW.vocalingo, ROW.voiser, ROW.google],
  sources: [SOURCE_LINKS.sayvo, SOURCE_LINKS.vocalingo, SOURCE_LINKS.voiser, SOURCE_LINKS.google],
  faqs: [
    {
      q: "Is there an app to translate Telegram voice messages?",
      a: "Yes. ReplyLingo, Sayvo and VocaLingo all accept a voice message shared from a messenger. ReplyLingo reads the translation aloud and lets you reply by voice in the sender's language.",
    },
    {
      q: "Is there a free app for Telegram voice translation?",
      a: "ReplyLingo gives 3 free translations every week without an account. Sayvo has a free plan with daily limits.",
    },
    {
      q: "Do I need a Telegram bot?",
      a: "No. ReplyLingo is a phone app that works from your share sheet, so you don't add a bot to your chats.",
    },
    {
      q: "Does it work for voice messages in groups and channels?",
      a: "If you can share or save the audio, ReplyLingo can translate it, whether it came from a private chat, a group or a channel.",
    },
  ],
  howToLink: { to: "/translate-telegram-voice-message", label: "Step-by-step: translate a Telegram voice message" },
  related: [{ to: "/replylingo-vs-sayvo", label: "ReplyLingo vs Sayvo" }],
});

export const viberApp = appPage({
  path: "/best-app-to-translate-viber-voice-messages",
  name: "Viber",
  title: "Best App to Translate Viber Voice Messages (2026)",
  description:
    "Which app translates Viber voice messages? ReplyLingo, VocaLingo, Voiser and Google Translate compared, with the honest catch about saving Viber audio.",
  heading: "Best app to translate Viber voice messages",
  subtitle: "Viber makes the audio harder to get out than other chat apps. Here is what works, and which app to use.",
  shortAnswer:
    "The catch with Viber is getting the audio out: its Help Center lists no Save or Share option for a voice message on a phone. If you can resend the message through WhatsApp or Telegram, or get the file from Viber for computer, ReplyLingo translates it, reads it aloud and lets you reply by voice (iPhone and Android, 3 free translations a week). VocaLingo says its app accepts voice messages shared from Viber, so try it if you want to share straight from Viber.",
  howTitle: "How to translate a Viber voice message",
  steps: [
    "Install ReplyLingo from the App Store or Google Play.",
    "Get the audio out of Viber: ask the sender to resend it through WhatsApp or Telegram, or find it in the media folder of Viber for computer and send the file to your phone.",
    "Press and hold the message or open the file, tap Share and choose ReplyLingo.",
    "Read the transcript and listen to the translation.",
    "Record a reply in your own language and share the translated audio.",
  ],
  platformTitle: "What Viber itself gives you",
  platformParagraphs: [
    "Viber translates typed messages. Its voice message transcription is listed for Viber Plus on iPhone and does not translate the audio. On a computer, received voice messages are kept in a folder you can open from the desktop settings.",
  ],
  pickBullets: [
    "Share straight from Viber: VocaLingo says it supports this.",
    "Translate and answer by voice once you have the audio: ReplyLingo.",
    "A transcript of a saved file with translation: Voiser.",
    "Typed Viber messages: Viber's own Translate option.",
  ],
  rows: [ROW.replylingo, ROW.vocalingo, ROW.voiser, ROW.google],
  sources: [SOURCE_LINKS.vocalingo, SOURCE_LINKS.voiser, SOURCE_LINKS.google],
  faqs: [
    {
      q: "Is there an app to translate Viber voice messages?",
      a: "Yes. VocaLingo says it accepts Viber voice messages from the share sheet. ReplyLingo translates them once the audio is available as a file or resent through WhatsApp or Telegram.",
    },
    {
      q: "Can Viber translate voice messages?",
      a: "Viber translates typed messages, not voice messages. Its transcription feature is for Viber Plus on iPhone and gives text in the original language.",
    },
    {
      q: "Can I record the playback instead?",
      a: "Yes. Play the message and record it with Voice Memos or an Android recorder in a quiet room, then share the recording to ReplyLingo.",
    },
    {
      q: "Is it free?",
      a: "ReplyLingo gives 3 free translations every week with no account.",
    },
  ],
  howToLink: { to: "/translate-viber-voice-message", label: "Step-by-step: translate a Viber voice message" },
  related: [{ to: "/replylingo-vs-vocalingo", label: "ReplyLingo vs VocaLingo" }],
});

export const discordApp = appPage({
  path: "/best-app-to-translate-discord-voice-messages",
  name: "Discord",
  title: "Best App to Translate Discord Voice Messages (2026)",
  description:
    "Translate Discord voice messages: when a Discord bot is better, when a phone app like ReplyLingo works, and how to get the audio out of Discord.",
  heading: "Best app to translate Discord voice messages",
  subtitle: "Bot or phone app? The right choice depends on whether you moderate a server or just need to understand one message.",
  shortAnswer:
    "If you want every voice message in a server translated automatically, use a Discord translation bot and check its own page for languages and privacy. If you just need to understand and answer a voice message someone sent you, a phone app such as ReplyLingo works with one extra step: ask the sender to resend it as a WhatsApp or Telegram voice message or audio file, or record it while it plays, then share it to ReplyLingo. ReplyLingo does not translate live voice channels.",
  howTitle: "How to translate a Discord voice message",
  steps: [
    "Install ReplyLingo from the App Store or Google Play.",
    "Ask the sender to resend the message through WhatsApp or Telegram or as an audio file, or record it with your phone's voice recorder while it plays.",
    "Share the audio to ReplyLingo.",
    "Read the transcript and listen to the translation.",
    "Record a reply in your own language and send the translated audio.",
  ],
  platformTitle: "What Discord itself gives you",
  platformParagraphs: [
    "Discord does not translate voice messages itself, and as far as we could confirm its mobile app has no built-in download button for them. A normal audio file attached to a message can be downloaded and shared like any other attachment.",
  ],
  pickBullets: [
    "Automatic translation inside a server: a Discord bot.",
    "One voice message you want to understand and answer: ReplyLingo.",
    "An attached audio file you want as a transcript with translation: Voiser.",
    "Live talk in a voice channel: neither ReplyLingo nor these voice message apps are made for that.",
  ],
  rows: [ROW.replylingo, ROW.voiser, ROW.google],
  sources: [SOURCE_LINKS.voiser, SOURCE_LINKS.google],
  faqs: [
    {
      q: "Is there an app to translate Discord voice messages?",
      a: "There are Discord bots for in-server translation, and phone apps such as ReplyLingo for a single message once you have the audio as a file, a resend or a recording.",
    },
    {
      q: "Does ReplyLingo work as a Discord bot?",
      a: "No. It is an iPhone and Android app that translates audio you share to it.",
    },
    {
      q: "Can it translate Discord voice chat live?",
      a: "No. ReplyLingo translates recorded voice messages and audio files, not live voice channels.",
    },
    {
      q: "Is it free?",
      a: "ReplyLingo gives 3 free translations every week with no account.",
    },
  ],
  howToLink: { to: "/translate-discord-voice-message", label: "Step-by-step: translate a Discord voice message" },
  related: [{ to: "/translate-voice-messages-any-app", label: "Translate a voice message from any app" }],
});

export const signalApp = appPage({
  path: "/best-app-to-translate-signal-voice-messages",
  name: "Signal",
  title: "Best App to Translate Signal Voice Messages (2026)",
  description:
    "Which app translates Signal voice messages? ReplyLingo, Sayvo, Voiser and Google Translate compared, plus how to save Signal audio and what stays private.",
  heading: "Best app to translate Signal voice messages",
  subtitle: "Signal lets you save the audio but does not translate it. These are the options, with the privacy trade-off.",
  shortAnswer:
    "Save the Signal voice message, then share it to ReplyLingo (iPhone and Android): you read and hear it in your language and can reply by voice in the sender's language, with 3 free translations a week and no account. Sayvo also names Signal on its listing if you only want to read the translation. Remember that any translator app processes the audio outside Signal's end-to-end encryption, so skip it for very sensitive messages.",
  howTitle: "How to translate a Signal voice message",
  steps: [
    "Install ReplyLingo from the App Store or Google Play.",
    "In Signal, select the voice message and save it: on iPhone the share icon and Save Audio, on Android the three-dot menu and Save.",
    "Open the saved file in your Files or Downloads app, tap Share and choose ReplyLingo.",
    "Read the transcript and listen to the translation.",
    "Record a reply in your own language, preview it and share it back to Signal.",
  ],
  platformTitle: "What Signal itself gives you",
  platformParagraphs: [
    "Signal's Support Center explains how to view and save media, including voice messages. It lists no built-in translation or transcription for voice messages.",
    "ReplyLingo keeps no server copy of your audio, transcripts or translations, but the audio is sent to OpenAI and Google Cloud while it is translated. Sayvo's listing says audio passes through its server to OpenAI and is not stored.",
  ],
  pickBullets: [
    "Understand and reply by voice: ReplyLingo.",
    "Read a translation from the share sheet: Sayvo.",
    "Transcript of a saved file, translated: Voiser.",
    "Nothing may leave Signal: do not use any translator app; ask the sender to type the message.",
  ],
  rows: [ROW.replylingo, ROW.sayvo, ROW.voiser, ROW.google],
  sources: [SOURCE_LINKS.sayvo, SOURCE_LINKS.voiser, SOURCE_LINKS.google],
  faqs: [
    {
      q: "Is there an app to translate Signal voice messages?",
      a: "Yes. Save the audio from Signal and share it to ReplyLingo, or use another translator app that accepts audio, such as Sayvo.",
    },
    {
      q: "Can Signal translate voice messages?",
      a: "No. Signal lists no built-in translation for voice messages.",
    },
    {
      q: "Is translating a Signal message private?",
      a: "It leaves Signal's end-to-end encryption while it is translated. ReplyLingo keeps no server copy and uses OpenAI and Google Cloud for processing.",
    },
    {
      q: "Is it free?",
      a: "ReplyLingo gives 3 free translations every week with no account.",
    },
  ],
  howToLink: { to: "/translate-signal-voice-message", label: "Step-by-step: translate a Signal voice message" },
  related: [{ to: "/are-voice-message-translator-apps-safe", label: "Are voice message translator apps safe?" }],
});

export const messengerApp = appPage({
  path: "/best-app-to-translate-messenger-voice-messages",
  name: "Messenger",
  title: "Best App to Translate Messenger Voice Messages (2026)",
  description:
    "Which app translates Facebook Messenger voice messages? An honest comparison, what Messenger can do itself, and how to get the audio into a translator.",
  heading: "Best app to translate Facebook Messenger voice messages",
  subtitle: "Messenger can write a voice message out, but it will not translate it. Here is how to get it into your language.",
  shortAnswer:
    "Messenger can transcribe a voice message but does not translate it, and its Help Center describes no Save or Share-to-other-apps option for voice messages. To translate one with ReplyLingo (iPhone and Android), ask for it again through WhatsApp or Telegram or record it while it plays, then share it to the app: you read and hear it in your language and can reply by voice. 3 translations a week are free. If you only need a few words, transcribe in Messenger and paste the text into a translator.",
  howTitle: "How to translate a Messenger voice message",
  steps: [
    "Install ReplyLingo from the App Store or Google Play.",
    "Ask the sender to record the message again in WhatsApp or Telegram, or play it with the volume up and record it with Voice Memos or your Android recorder.",
    "Open the message or recording, tap Share and choose ReplyLingo.",
    "Read the transcript and listen to the translation.",
    "Record a reply in your own language and send the translated audio.",
  ],
  platformTitle: "What Messenger itself gives you",
  platformParagraphs: [
    "Touch and hold a received voice message and tap Transcribe to get the text. Meta says a transcribed voice message is shared with Meta to produce the text, including in end-to-end encrypted chats. Forward sends the message to another Messenger chat only and does not give you an audio file.",
  ],
  pickBullets: [
    "One short message, free: Messenger's Transcribe, then Google Translate on the text.",
    "Spoken translation and a voice reply: ReplyLingo, with a resend or a recording.",
    "A recording you want as a transcript with translation: Voiser.",
    "Typed Messenger messages: any text translator.",
  ],
  rows: [ROW.replylingo, ROW.voiser, ROW.vocalingo, ROW.google],
  sources: [SOURCE_LINKS.voiser, SOURCE_LINKS.vocalingo, SOURCE_LINKS.google],
  faqs: [
    {
      q: "Is there an app to translate Messenger voice messages?",
      a: "Yes, with a workaround: record the playback or have the message resent through WhatsApp or Telegram, then share the audio to ReplyLingo.",
    },
    {
      q: "Can Messenger translate voice messages by itself?",
      a: "No. It can transcribe them, but not translate them.",
    },
    {
      q: "Can I share a Messenger voice message directly to a translator?",
      a: "Messenger's Help Center describes no option to share a voice message to another app, so use a resend or a recording.",
    },
    {
      q: "Is it free?",
      a: "ReplyLingo gives 3 free translations every week with no account.",
    },
  ],
  howToLink: { to: "/translate-messenger-voice-message", label: "Step-by-step: translate a Messenger voice message" },
  related: [{ to: "/translate-voice-messages-any-app", label: "Translate a voice message from any app" }],
});

export const freeNotesApp = appPage({
  path: "/free-app-to-translate-voice-notes",
  name: "voice notes",
  title: "Free App to Translate Voice Notes: What Is Really Free",
  description:
    "Free apps to translate voice notes compared: ReplyLingo, Sayvo, Voiser, Google Translate and WhatsApp transcripts, with each free limit stated plainly.",
  heading: "Free app to translate voice notes: what is really free",
  subtitle: "\"Free\" means different things. Here is what each option gives you before you pay.",
  shortAnswer:
    "Yes. For a voice note you received, ReplyLingo is free for 3 translations every week on iPhone and Android with no account: it writes the message out, translates it, reads it aloud and can answer by voice. Sayvo has a free plan with daily limits (free voice messages up to 1 minute after the first 3). Google Translate is free without limits for text, but you have to type, dictate or play the voice note to it.",
  howTitle: "How to translate a voice note for free",
  steps: [
    "Install ReplyLingo and continue as a guest. No payment details are needed.",
    "In your chat app, press and hold the voice note and tap Share.",
    "Choose ReplyLingo.",
    "Read and listen to the translation.",
    "Reply by voice if you like. Free replies end with a short spoken ReplyLingo tag.",
  ],
  platformTitle: "The free routes without a translator app",
  platformParagraphs: [
    "WhatsApp's voice message transcripts are free but give text in the spoken language, not a translation. You can copy that text into Google Translate or Microsoft Translator, both free, if your language is covered.",
  ],
  pickBullets: [
    "A few voice notes a week, with spoken translation and voice reply: ReplyLingo.",
    "Several short messages a day, reading only: Sayvo's free plan.",
    "Free translation, and you don't mind typing or playing audio aloud: Google Translate.",
    "Android and you only need the words written out: Hearless gives the first 2 minutes free.",
  ],
  rows: [ROW.replylingo, ROW.sayvo, ROW.voiser, ROW.google, ROW.hearless],
  sources: [SOURCE_LINKS.sayvo, SOURCE_LINKS.voiser, SOURCE_LINKS.google, SOURCE_LINKS.hearless],
  faqs: [
    {
      q: "Is there a free app to translate voice notes?",
      a: "Yes. ReplyLingo is free for 3 translations every week with no account, and Sayvo has a free plan with daily limits.",
    },
    {
      q: "Is Google Translate a free option?",
      a: "Yes, it is free for text and live speech, but its listing does not state that it accepts a voice message from your chat, so you do that step by hand.",
    },
    {
      q: "What happens after the free translations?",
      a: "ReplyLingo's free translations reset every week. Pro removes the limit, and the price is shown in the app before you subscribe.",
    },
    {
      q: "Do I need a credit card?",
      a: "Not for ReplyLingo's free plan.",
    },
  ],
  howToLink: { to: "/free-voice-message-translator-app", label: "ReplyLingo's free plan explained" },
  related: [{ to: "/best-apps-to-translate-whatsapp-voice-notes", label: "Best apps to translate WhatsApp voice notes" }],
});

export const androidApp = appPage({
  path: "/best-android-app-to-translate-whatsapp-audio",
  name: "Android",
  title: "Best Android App to Translate WhatsApp Audio (2026)",
  description:
    "Best Android app to transcribe and translate WhatsApp audio: ReplyLingo, VocaLingo, Sayvo, Hearless and Google Translate compared fairly.",
  heading: "Best Android app to transcribe and translate WhatsApp audio",
  subtitle: "Share a WhatsApp voice message on Android and get it in your language. Here is how the options differ.",
  shortAnswer:
    "On Android, ReplyLingo transcribes and translates a WhatsApp voice message you share to it, reads the translation aloud and lets you reply by voice in the sender's language, with 3 free translations a week and no account. Pick Hearless if you only want speech written as text (it offers a Roman script option), VocaLingo if you want a cloned voice, and Sayvo if reading the translation is enough.",
  howTitle: "How to translate WhatsApp audio on Android",
  steps: [
    "Install ReplyLingo from Google Play and continue as a guest.",
    "In WhatsApp, press and hold the voice message and tap Share.",
    "Choose ReplyLingo.",
    "Read the transcript, tap Show original for the spoken language, and play the translation.",
    "Record a reply, preview it and share it back to the chat.",
  ],
  platformTitle: "What WhatsApp gives you on Android",
  platformParagraphs: [
    "WhatsApp can transcribe voice messages for a limited list of languages (Settings, Chats, Voice message transcripts). The transcript stays in the spoken language, so a message in a language you don't speak still needs translating.",
  ],
  pickBullets: [
    "Translate and reply by voice: ReplyLingo.",
    "Speech written out in Roman script: Hearless offers that option.",
    "Translation in a cloned voice: VocaLingo.",
    "Quick read-only translation: Sayvo.",
    "Typed text and live conversation: Google Translate.",
  ],
  rows: [ROW.replylingo, ROW.vocalingo, ROW.sayvo, ROW.hearless, ROW.google],
  sources: [SOURCE_LINKS.vocalingo, SOURCE_LINKS.sayvo, SOURCE_LINKS.hearless, SOURCE_LINKS.google],
  faqs: [
    {
      q: "Which Android app translates WhatsApp audio?",
      a: "ReplyLingo, VocaLingo and Sayvo accept a shared voice message. ReplyLingo adds a spoken translation and a translated voice reply, free for 3 translations a week.",
    },
    {
      q: "Can Android translate WhatsApp voice messages without another app?",
      a: "WhatsApp can transcribe some languages but does not give you a translated voice. A translator app does that.",
    },
    {
      q: "Does ReplyLingo run on Samsung, Xiaomi and other Android phones?",
      a: "It is on Google Play and uses the normal Android share sheet.",
    },
    {
      q: "Is it free?",
      a: "Free for 3 translations a week; Pro removes the limit.",
    },
  ],
  howToLink: {
    to: "/translate-whatsapp-voice-message-android",
    label: "Step-by-step: translate a WhatsApp voice message on Android",
  },
  related: [{ to: "/replylingo-vs-hearless", label: "ReplyLingo vs Hearless" }],
});

const voiserBase = appPage({
  path: "/replylingo-vs-voiser",
  name: "Voiser",
  title: "ReplyLingo vs Voiser: Voice Messages or Transcription?",
  description:
    "ReplyLingo vs Voiser compared fairly: voice message translation and replies versus transcription with speaker labels, exports and summaries.",
  heading: "ReplyLingo vs Voiser: which one do you need?",
  subtitle: "Both accept a voice message shared from another app. They are built for different jobs.",
  shortAnswer:
    "Choose ReplyLingo if you want to understand a voice message and answer it: it translates, reads the translation aloud and speaks your reply in the sender's language. Choose Voiser if you work with recordings: its listing describes transcripts in 85+ languages with speaker labels, timestamps, summaries, questions about the transcript, translation into 120+ languages and exports to PDF, DOCX, TXT and subtitles.",
  howTitle: "How to translate a voice message with ReplyLingo",
  steps: [
    "Install ReplyLingo from the App Store or Google Play.",
    "Share the voice message from your chat app to ReplyLingo.",
    "Read and listen to the translation.",
    "Record a reply and share it back.",
  ],
  platformTitle: "Data and accounts",
  platformParagraphs: [
    "Voiser's listing says no sign-up is needed, audio and transcripts are sent to its servers and AI provider, audio is deleted after 90 days and text stays until you delete it. ReplyLingo needs no account, keeps no server copy of audio, transcripts or translations, and uses OpenAI and Google Cloud for processing.",
  ],
  pickBullets: [
    "Chatting with family, a partner or customers in another language: ReplyLingo.",
    "Meetings, interviews, lectures and subtitles: Voiser.",
    "A spoken reply in their language: ReplyLingo.",
    "Files up to hours long: Voiser's PRO plan lists recordings up to 5 hours; ReplyLingo translates the first 3 minutes of a message.",
  ],
  rows: [ROW.replylingo, ROW.voiser],
  sources: [SOURCE_LINKS.voiser],
  faqs: [
    {
      q: "Is ReplyLingo or Voiser better for voice messages?",
      a: "ReplyLingo for understanding and answering a chat voice message. Voiser for long recordings you want as documents.",
    },
    {
      q: "Does Voiser translate?",
      a: "Yes, its listing says it translates transcripts into 120+ languages.",
    },
    {
      q: "Are they free?",
      a: "ReplyLingo gives 3 free translations a week. Voiser's listing gives new users free minutes, then PRO plans.",
    },
    {
      q: "Do they need an account?",
      a: "Neither requires sign-up to start, according to their pages.",
    },
  ],
  howToLink: { to: "/translate-voice-messages-any-app", label: "Translate a voice message from any app" },
  related: [{ to: "/replylingo-vs-notta", label: "ReplyLingo vs Notta" }],
});
export const voiserVs: GuideConfig = { ...voiserBase, eyebrow: "Comparison", breadcrumb: "ReplyLingo vs Voiser" };
