import type { GuideConfig } from "../../../components/site/GuideTemplate";
import { SHOTS } from "../batch17/en";

// SEO batch 24 (English), 7 Dec 2026: three pages built from Google's "People also ask" questions around
// "voice note translator", "best app to translate voice messages" and "whatsapp voice message translator"
// (AlsoAsked, US, 7 Dec 2026). New URLs only, kept out of GUIDE_LINKS so no existing page changes.
//
// Owner's wording: "free to start", no credit count, no audio length. Processing (ReplyLingo_Backend, 7 Dec 2026):
// speech-to-text Groq with OpenAI as backup, translation OpenAI, voice Google Cloud (ElevenLabs is off).
// Facts about other products: the same sources as batch14/batch17 (read 18-27 Nov 2026); WhatsApp's export and
// forward behaviour from WhatsApp's help pages (faq.whatsapp.com, read 7 Dec 2026).
const DATE = "2026-12-07";
const UPDATED = "Last updated: 7 December 2026";
const NOTE =
  "We make ReplyLingo. Facts about other products come from their own store listings, sites or help pages, read between 18 November and 7 December 2026. Products change, so check them before you rely on one.";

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

function page24(p: Question): GuideConfig {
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
          "Noise, slang and fast speech lower accuracy. Confirm names, numbers, dates and addresses with the sender.",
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

export const saveWaQ = page24({
  path: "/save-whatsapp-voice-message",
  title: "How to Save a WhatsApp Voice Message (or Skip Saving)",
  description:
    "How to keep a WhatsApp voice message as a file, what WhatsApp's help pages offer, and the faster way to understand it: share it straight into a translator app.",
  heading: "How to save a WhatsApp voice message",
  subtitle: "You want the audio as a file, or you just want to understand it. Here are both routes.",
  shortAnswer:
    "WhatsApp's help pages describe two ways to get a voice message out of the app: forward it by email, or export the chat with media. They do not describe a Save to Files button for a single voice message, and WhatsApp voice notes are often .opus files that not every player opens. If your goal is to understand the voice message, you don't need to save anything: press and hold it, tap Share and choose ReplyLingo (iPhone and Android), which shows the transcript, translates it and reads it aloud.",
  howTitle: "How to understand a WhatsApp voice message without saving it",
  steps: [
    "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
    "In WhatsApp, press and hold the voice message and tap Share.",
    "Choose ReplyLingo in the share sheet.",
    "Read the transcript and play the translation in your language.",
    "Record a reply in your own language, preview it and share it back to the chat.",
  ],
  body: [
    {
      title: "Ways to keep the audio as a file",
      bullets: [
        "Forward the voice message to your own email address: open the message, tap Forward and choose email.",
        "Export the whole chat with media: on iPhone tap the contact or group name, then Export chat; on Android use More options, then More, then Export chat. Choose to include media and send the export to Files, email or another app.",
        "Play the file in an app that supports .opus audio, because WhatsApp voice notes are often saved in that format.",
        "Messages sent as view once can't be forwarded, saved or shared.",
      ],
    },
    {
      title: "Which route should you use?",
      bullets: [
        "You need the sound itself for an archive or to send on: forward it by email or export the chat.",
        "You need to know what was said in another language: share it to ReplyLingo.",
        "You need a transcript in the same language: WhatsApp can write one under the voice note if you turn voice message transcripts on in Settings, then Chats.",
      ],
    },
  ],
  sources: [
    { href: "https://faq.whatsapp.com/453914586839706/?locale=en_US&cms_platform=iphone", label: "WhatsApp Help: How to send media, contacts, or location" },
    { href: "https://faq.whatsapp.com/1180414079177245/?cms_platform=android", label: "WhatsApp Help: How to export your chat history" },
  ],
  faqs: [
    { q: "Can I save a WhatsApp voice message to my phone?", a: "WhatsApp's help pages describe forwarding it by email or exporting the chat with media. They do not describe a Save to Files option for one voice message." },
    { q: "Can I extract the audio from a WhatsApp voice message?", a: "Export the chat with media or forward the voice message by email, then open the file in a player that supports .opus audio." },
    { q: "Do I need to save the voice message to translate it?", a: "No. Press and hold it, tap Share and choose ReplyLingo. It transcribes, translates and reads the message aloud, and lets you reply by voice." },
    { q: "Why can't I forward or save some voice messages?", a: "Messages sent as view once can't be forwarded, saved or shared." },
  ],
  related: [
    { to: "/translate-whatsapp-voice-message", label: "Translate a WhatsApp voice message" },
    { to: "/whatsapp-voice-message-to-text", label: "WhatsApp voice message to text" },
    { to: "/save-voice-message-messenger-instagram-telegram", label: "Save a voice message from Messenger, Instagram, Telegram" },
  ],
});

export const realTimeQ = page24({
  path: "/real-time-voice-translator-vs-voice-message-translator",
  title: "Real-Time Voice Translator or Voice Message Translator?",
  description:
    "Is there a free real-time voice translator? Yes, for live conversation. For a voice message someone already sent you, you need a different tool. Which to use.",
  heading: "Real-time voice translator or voice message translator: which do you need?",
  subtitle: "They sound alike but solve different problems. Pick by whether the other person is speaking to you right now.",
  eyebrow: "Comparison",
  shortAnswer:
    "Use a real-time voice translator, such as Google Translate, Microsoft Translator or Apple's Translate app, when someone is speaking to you right now and you want a live conversation. Use a voice message translator such as ReplyLingo (iPhone and Android) when someone has already sent you a voice message in WhatsApp, Telegram or another chat app: you share it to the app, read and hear it in your language, and reply with a voice message in theirs. ReplyLingo is not a live interpreter.",
  howTitle: "How to translate a voice message someone already sent",
  steps: [
    "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
    "In your chat app, press and hold the voice message and tap Share.",
    "Choose ReplyLingo.",
    "Read the transcript and play the translation in your language.",
    "Record a reply in your own language, preview it and share it back to the chat.",
  ],
  body: [
    {
      title: "Which one should you use?",
      bullets: [
        "A person is in front of you or on a call and you want to talk back and forth: a real-time translator.",
        "A voice note arrived while you were away and you want to understand it and answer later: a voice message translator.",
        "You want a spoken reply sent into the chat as audio in the other language: ReplyLingo.",
        "You want to translate typed text or a sign: Google Translate or Microsoft Translator.",
      ],
    },
    {
      title: "Is there a free real-time voice translator?",
      paragraphs: [
        "Google Translate and Microsoft Translator are free and offer live conversation on the pages we read, and Apple's Translate app is built into the iPhone. They are made for talking face to face, not for a voice message sitting in a chat. ReplyLingo is free to start, but it works on a voice message after it has been sent, not live.",
      ],
    },
  ],
  table: {
    title: "Live translators and a voice message translator",
    headers: ["Tool", "Made for", "A voice message from your chat", "Spoken reply into the chat", "Cost"],
    rows: [
      ["Google Translate", "Live conversation, typed text and more", "Not stated: you play it aloud or type it", "No", "Free"],
      ["Microsoft Translator", "Conversations, text, speech and images, 100+ languages", "Not stated", "No, built for conversations", "Free"],
      ["Apple Translate", "Live conversation and typed text, with downloadable offline languages", "Not stated", "No", "Included with iPhone"],
      ["ReplyLingo (ours)", "A voice message someone already sent you", "Yes, from the share sheet", "Yes, synthetic voice", "Free to start"],
    ],
  },
  faqs: [
    { q: "Is there a free real-time voice translator?", a: "Yes. Google Translate and Microsoft Translator are free and offer live conversation, and Apple's Translate app comes with the iPhone." },
    { q: "Is ReplyLingo a real-time translator?", a: "No. It translates a voice message after you share it to the app, then lets you reply by voice." },
    { q: "Can Google Translate translate a WhatsApp voice message?", a: "Its pages describe live conversation and typed text. For a voice message in a chat you would need to play it aloud or write it out first." },
    { q: "Which is better for voice notes in a chat?", a: "A voice message translator such as ReplyLingo, because it takes the voice message from the share sheet and can send back a voice reply." },
  ],
  related: [
    { to: "/google-translate-vs-replylingo-voice-messages", label: "Google Translate vs ReplyLingo" },
    { to: "/replylingo-vs-microsoft-translator", label: "ReplyLingo vs Microsoft Translator" },
    { to: "/translate-voice-message-on-iphone", label: "Translate a voice message on iPhone" },
  ],
});

export const transcribeWaQ = page24({
  path: "/best-app-to-transcribe-whatsapp-voice-messages",
  title: "Best App to Transcribe WhatsApp Voice Messages (2026)",
  description:
    "Which app turns WhatsApp voice messages into text? WhatsApp's own transcripts, ReplyLingo, Hearless, Notta and ChatGPT compared, with and without translation.",
  heading: "Best app to transcribe WhatsApp voice messages",
  subtitle: "Turn a voice note into text. Here is what each option does, and which one also translates.",
  eyebrow: "App comparison",
  shortAnswer:
    "If you only need a voice note written out in the language it was spoken in, WhatsApp's built-in voice message transcripts are free and need no extra app. If the voice note is in a language you can't read, use ReplyLingo (iPhone and Android): share the voice message to it and you get the transcript, a translation in your language and a spoken version. Hearless is an Android voice-note-to-text app, and Notta suits long recordings and meetings. ReplyLingo is our app.",
  howTitle: "How to transcribe and translate a WhatsApp voice message",
  steps: [
    "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
    "In WhatsApp, press and hold the voice message and tap Share.",
    "Choose ReplyLingo in the share sheet.",
    "Tap Show original to read the transcript in the spoken language, and read or play the translation.",
    "Record a reply in your own language, preview it and share it back to the chat.",
  ],
  body: [
    {
      title: "Which one should you pick?",
      bullets: [
        "Same-language text under the voice note: WhatsApp's built-in transcripts.",
        "A transcript plus a translation and a spoken version: ReplyLingo.",
        "Voice notes to text on Android, without translation: Hearless.",
        "Long recordings, meetings and edited transcripts: Notta.",
        "You are already in ChatGPT and have the audio as a file: ChatGPT, depending on your plan and app version.",
      ],
    },
    {
      title: "What WhatsApp's own transcripts do",
      paragraphs: [
        "WhatsApp can write out a voice note you receive, in the language you choose in Settings, then Chats. The transcript stays in the spoken language and is not a translation, and which languages are offered depends on your phone and WhatsApp version.",
      ],
    },
  ],
  table: {
    title: "Transcription options compared",
    headers: ["Option", "How the voice message gets in", "Transcript", "Translation", "Free use"],
    rows: [
      ["WhatsApp voice message transcripts", "Built into the chat", "Yes, in the language you choose", "No", "Free"],
      ["ReplyLingo (ours)", "Share sheet, or a saved audio file", "Yes, shown with Show original", "Yes, 100+ languages, text and spoken", "Free to start"],
      ["Hearless", "Voice note to text", "Yes", "Not described on its listing", "First 2 minutes, then minute packs"],
      ["Notta", "Upload or link; sharing from WhatsApp is not described", "Yes", "Bilingual transcription and translation listed on its pricing page", "See its pricing page"],
      ["ChatGPT", "Attach the audio file, depending on plan and version", "Yes, as text in the chat", "Yes, as text", "Depends on your plan"],
    ],
  },
  faqs: [
    { q: "What is the best app to transcribe WhatsApp voice messages?", a: "For the same language, WhatsApp's built-in transcripts. For a voice message in another language, ReplyLingo gives the transcript, a translation and a spoken version." },
    { q: "Does WhatsApp transcribe voice messages?", a: "Yes, if you turn voice message transcripts on in Settings, then Chats. The text stays in the language that was spoken." },
    { q: "Can I get a transcript and a translation together?", a: "Yes. Share the voice message to ReplyLingo and tap Show original to see the transcript next to the translation." },
    { q: "Is there a free option?", a: "WhatsApp's transcripts are free, and ReplyLingo is free to start with no account." },
  ],
  related: [
    { to: "/whatsapp-voice-message-transcripts", label: "WhatsApp voice message transcripts" },
    { to: "/whatsapp-voice-message-to-text", label: "WhatsApp voice message to text" },
    { to: "/replylingo-vs-notta", label: "ReplyLingo vs Notta" },
    { to: "/replylingo-vs-hearless", label: "ReplyLingo vs Hearless" },
  ],
});
