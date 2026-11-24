import type { GuideConfig } from "../../../components/site/GuideTemplate";
import { APP_SCREEN } from "../../appScreens";

// SEO batch 14 (English), 24 Nov 2026: honest comparison pages for the apps ChatGPT lists next to ReplyLingo
// when people ask "app to translate voice messages".
//   /replylingo-vs-hearless, /replylingo-vs-microsoft-translator, /replylingo-vs-notta, /replylingo-vs-spiik
//
// Competitor facts were read on 24 November 2026 from each app's OWN pages:
//   Hearless: Google Play listing (com.hearless.app). Microsoft Translator: App Store listing (id1018949559).
//   Spiik: App Store listing (id6451387537). Notta: notta.ai/en/pricing (its WhatsApp blog page returned HTTP 410).
// Rules: state only what those pages state; write "Not shown" where they do not; no negative claims beyond them;
// re-check the listings before changing a competitor row. ReplyLingo facts: public/llms.txt, /privacy, the app.
// ReplyLingo prices are never listed. Never mention the checkout bonus. Every page discloses that ReplyLingo is
// our own app and says where the other app is the better pick.
const DATE = "2026-11-24";
const UPDATED = "Last updated: 24 November 2026";

const SHOTS = [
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

const COMMON_RELATED = [
  { to: "/best-apps-to-translate-whatsapp-voice-notes", label: "Best apps to translate WhatsApp voice notes" },
  { to: "/replylingo-vs-vocalingo", label: "ReplyLingo vs VocaLingo" },
  { to: "/replylingo-vs-sayvo", label: "ReplyLingo vs Sayvo" },
  { to: "/google-translate-vs-replylingo-voice-messages", label: "Google Translate vs ReplyLingo" },
  { to: "/pricing", label: "ReplyLingo pricing and free plan" },
] as const;

export const hearlessGuide: GuideConfig = {
  path: "/replylingo-vs-hearless",
  title: "ReplyLingo vs Hearless: Translate or Transcribe Voice Notes?",
  description:
    "ReplyLingo vs Hearless compared fairly: translation, voice replies, free plan, pricing and privacy. Which WhatsApp voice note app fits you?",
  breadcrumb: "ReplyLingo vs Hearless",
  eyebrow: "Comparison",
  heading: "ReplyLingo vs Hearless: which voice note app should you use?",
  subtitle:
    "Both start from the WhatsApp share sheet, but they do different jobs. Hearless writes a voice note out as text; ReplyLingo translates it and lets you answer in the other language.",
  lastUpdated: UPDATED,
  note: "We make ReplyLingo. Hearless facts come from its Google Play listing, read on 24 November 2026. Apps change, so check its listing before you decide.",
  published: DATE,
  modified: DATE,
  shortAnswer:
    "Choose ReplyLingo if you need to understand a voice note in a language you do not speak and answer it: it detects the language, shows the transcript and the translation, reads the translation aloud and lets you reply by voice in the sender's language. Choose Hearless if you only need the voice note written out as text in the language it was spoken, or you want voice typing: its listing describes speech to text in 65 languages, with pay-per-minute packs instead of a subscription, and does not describe translation.",
  itemList: [
    {
      name: "ReplyLingo",
      description:
        "Translates a voice message you share from WhatsApp, Telegram or any app that shares audio, reads it aloud and lets you reply by voice in the sender's language. Free to start, no account.",
    },
    {
      name: "Hearless",
      description:
        "Android app that turns shared voice notes into text in 65 languages and adds voice typing, with free starter minutes and pay-per-minute packs.",
    },
  ],
  sections: [
    {
      title: "Our verdict: choose ReplyLingo if…",
      bullets: [
        "You need a translation, not just a transcript. ReplyLingo detects the spoken language and translates it into yours (100+ languages), shows the original transcript under Show original, and reads the translation aloud.",
        "You want to answer back in their language. Record your reply in your own language, check the preview, and share the translated audio into the chat (spoken replies in 55 languages).",
        "You use an iPhone. ReplyLingo is on iPhone and Android; the Hearless listing we read is on Google Play.",
        "You want to try it with no setup: free to start with 3 free translations a week, and you continue as a guest.",
      ],
    },
    {
      title: "Choose Hearless if…",
      bullets: [
        "You only want to read what was said, in the same language. Its listing says it turns voice notes into punctuated text in 65 languages, and it does not describe translation.",
        "You want voice typing in WhatsApp or any app. Hearless adds a microphone next to the text box so you can dictate, which ReplyLingo does not do.",
        "You read Urdu, Hindi, Punjabi, Arabic or Persian in Roman letters. Hearless lists a Roman script option (for example Roman Urdu) with Show Original for the native script.",
        "You prefer paying for minutes instead of a subscription. Its listing says new accounts get 2 free minutes, minutes packs never expire and there is no subscription.",
      ],
    },
    {
      title: "How the two compare in practice",
      paragraphs: [
        "The first steps are the same: long-press a voice message, tap Share, and choose the app. After that they split. Hearless gives you a transcript you can read in seconds. ReplyLingo gives you the translation, a spoken version of it, and a way to reply in the other person's language.",
        "If your problem is \"I cannot listen right now\", a transcript is enough. If your problem is \"I do not understand this language\", you need a translation, and for a conversation you also need to answer, which is what ReplyLingo is built for.",
      ],
      screenshot: SHOTS,
      links: [
        { to: "/whatsapp-voice-message-to-text", label: "WhatsApp voice message to text" },
        { to: "/translate-whatsapp-voice-message", label: "Translate a WhatsApp voice message step by step" },
        { to: "/can-chatgpt-translate-voice-messages", label: "Can ChatGPT translate voice messages?" },
      ],
    },
    {
      title: "Sources",
      paragraphs: [
        "Hearless facts come from its Google Play listing, read on 24 November 2026 (developer listed as Talha Dev, listing updated 15 November 2026). We did not find a Hearless App Store listing. ReplyLingo facts come from the ReplyLingo app and this site.",
      ],
      links: [
        { href: "https://play.google.com/store/apps/details?id=com.hearless.app", label: "Hearless on Google Play" },
      ],
    },
  ],
  table: {
    title: "ReplyLingo vs Hearless at a glance",
    intro: "Hearless's column is based on its Google Play listing, read on 24 November 2026. \"Not shown\" means the listing does not say.",
    minWidth: "40rem",
    headers: ["Feature", "ReplyLingo", "Hearless"],
    rows: [
      ["Take a voice note from the share sheet", "Yes (WhatsApp, Telegram, any app that shares audio)", "Yes (WhatsApp, WhatsApp Business, Telegram, Instagram, Signal, any app that shares audio)"],
      ["Translate into another language", "Yes, 100+ languages", "Not described (speech to text)"],
      ["Transcript in the spoken language", "Yes, under Show original", "Yes, in 65 languages"],
      ["Reads the translation aloud", "Yes, synthetic voice", "Not shown"],
      ["Reply by voice in their language", "Yes (55 languages)", "Not shown"],
      ["Voice typing in other apps", "No", "Yes"],
      ["Platforms", "iPhone and Android", "Google Play listing (Android)"],
      ["Account needed", "No, continue as a guest", "Free Google sign-in keeps minutes and transcripts"],
      ["Free start", "3 free translations a week", "2 free minutes for new accounts"],
      ["Paying", "Pro subscription (price shown in the app)", "Minutes packs that never expire, no subscription"],
      ["Internet needed", "Yes", "Yes (speech is processed on its servers; recordings deleted after processing)"],
      ["Voice message length", "Up to about 3 minutes", "Not shown"],
    ],
  },
  images: [],
  faqs: [
    {
      q: "Is ReplyLingo or Hearless better for WhatsApp voice notes?",
      a: "It depends on the job. ReplyLingo is better if you need to understand a voice note in another language and answer it. Hearless is better if you only want the voice note as text in the same language, or want voice typing.",
    },
    {
      q: "Does Hearless translate voice messages?",
      a: "Its Google Play listing describes speech to text in 65 languages and voice typing. It does not describe translation into another language. ReplyLingo translates into 100+ languages.",
    },
    {
      q: "Is Hearless free?",
      a: "Its listing says it is free to download and new accounts get 2 free minutes, then you buy a minutes pack with no subscription. ReplyLingo is free to start with 3 free translations a week.",
    },
    {
      q: "Is Hearless available on iPhone?",
      a: "The listing we read is on Google Play and we did not find an App Store listing. ReplyLingo is on iPhone and Android.",
    },
    {
      q: "Can I use both?",
      a: "Yes. Use Hearless for a quick same-language transcript or voice typing, and ReplyLingo when you need a translation and a reply in the other language.",
    },
  ],
  related: [...COMMON_RELATED, { to: "/whatsapp-voice-message-to-text", label: "WhatsApp voice message to text" }],
  ctaTitle: "Try ReplyLingo on your next voice message",
};

export const microsoftTranslatorGuide: GuideConfig = {
  path: "/replylingo-vs-microsoft-translator",
  title: "ReplyLingo vs Microsoft Translator for Voice Messages",
  description:
    "ReplyLingo vs Microsoft Translator for translating WhatsApp voice messages: what each does, languages, price and who should pick which.",
  breadcrumb: "ReplyLingo vs Microsoft Translator",
  eyebrow: "Comparison",
  heading: "ReplyLingo vs Microsoft Translator: which is better for voice messages?",
  subtitle:
    "Microsoft Translator is a free all-round translator. ReplyLingo is built for one job: understanding a voice message you receive and answering it. Here is how they differ.",
  lastUpdated: UPDATED,
  note: "We make ReplyLingo. Microsoft Translator facts come from its App Store listing, read on 24 November 2026. Apps change, so check its listing before you decide.",
  published: DATE,
  modified: DATE,
  shortAnswer:
    "Choose ReplyLingo if you want to take a WhatsApp or Telegram voice message from the share sheet, read and hear it in your language and reply by voice in the sender's language. Choose Microsoft Translator if you want a free general translator for text, speech and pictures: its App Store listing says it translates text, speech and images in over 100 languages for free, and it does not describe taking in a shared voice message.",
  itemList: [
    {
      name: "ReplyLingo",
      description:
        "Translates a voice message you share from WhatsApp, Telegram or any app that shares audio, reads it aloud and lets you reply by voice in the sender's language.",
    },
    {
      name: "Microsoft Translator",
      description:
        "Free translator from Microsoft for text, speech and images in over 100 languages, according to its App Store listing.",
    },
  ],
  sections: [
    {
      title: "Our verdict: choose ReplyLingo if…",
      bullets: [
        "Your problem is a voice message you cannot understand. Long-press it in WhatsApp, tap Share, choose ReplyLingo, and you get the transcript, the translation and a spoken version, with the language detected for you.",
        "You want to answer back by voice in their language, in 55 languages, with a preview before you send.",
        "You want a history of translated voice messages and a Show original button for the transcript in the spoken language.",
      ],
    },
    {
      title: "Choose Microsoft Translator if…",
      bullets: [
        "You want a free all-purpose translator. Its App Store listing says \"Translate text, speech, and images in over 100 languages — for free.\"",
        "You need to translate text in pictures, such as signs and menus, which ReplyLingo does not do.",
        "You want real-time speech translation. Its listing names it as a feature. Note that the listing also says its multi-device conversation feature has been retired.",
      ],
    },
    {
      title: "How the two compare in practice",
      paragraphs: [
        "Microsoft Translator is a general tool: you type, speak or point your camera. Its listing does not describe taking a voice message shared from WhatsApp, so for a recorded voice note you would usually need a workaround such as playing it aloud near the phone.",
        "ReplyLingo starts from the voice message itself. That is why it is faster for this specific job and why it cannot translate pictures. If you do both, use Microsoft Translator for signs and live conversation, and ReplyLingo for voice notes.",
      ],
      screenshot: SHOTS,
      links: [
        { to: "/google-translate-vs-replylingo-voice-messages", label: "Google Translate vs ReplyLingo for voice messages" },
        { to: "/translate-whatsapp-voice-message", label: "Translate a WhatsApp voice message step by step" },
      ],
    },
    {
      title: "Sources",
      paragraphs: [
        "Microsoft Translator facts come from its Apple App Store listing, read on 24 November 2026 (iPhone and iPad listing, seller Microsoft Corporation, rated 4.8 from 158K ratings, version 26.7.1). We did not verify other platforms. ReplyLingo facts come from the ReplyLingo app and this site.",
      ],
      links: [
        { href: "https://apps.apple.com/us/app/microsoft-translator/id1018949559", label: "Microsoft Translator on the App Store" },
      ],
    },
  ],
  table: {
    title: "ReplyLingo vs Microsoft Translator at a glance",
    intro: "Microsoft Translator's column is based on its App Store listing, read on 24 November 2026. \"Not shown\" means the listing does not say.",
    minWidth: "40rem",
    headers: ["Feature", "ReplyLingo", "Microsoft Translator"],
    rows: [
      ["Take a voice message from the share sheet", "Yes (WhatsApp, Telegram, any app that shares audio)", "Not shown"],
      ["Translates", "Voice messages, audio and text", "Text, speech and images"],
      ["Languages", "100+ to translate into, 55 with spoken replies", "100+ for text; speech language count not shown"],
      ["Reply by voice in their language", "Yes", "Not shown"],
      ["Translate text in pictures", "No", "Yes"],
      ["Live speech translation", "No, not a live interpreter", "Yes, per its listing"],
      ["Platforms", "iPhone and Android", "iPhone and iPad listing"],
      ["Price", "Free to start (3 free translations a week), Pro subscription", "Free, per its listing"],
      ["Account needed", "No, continue as a guest", "Not shown"],
    ],
  },
  images: [],
  faqs: [
    {
      q: "Can Microsoft Translator translate a WhatsApp voice message?",
      a: "Its App Store listing describes translating text, speech and images, and does not describe taking in a voice message shared from WhatsApp. ReplyLingo is built for exactly that: share the voice message into it.",
    },
    {
      q: "Is Microsoft Translator free?",
      a: "Its App Store listing says it is free. ReplyLingo is free to start with 3 free translations a week, then you can choose the Pro subscription.",
    },
    {
      q: "Which is better for talking face to face?",
      a: "Microsoft Translator, because it offers real-time speech translation. ReplyLingo is not a live interpreter and is for voice messages you receive and answer.",
    },
    {
      q: "Which is better for a voice message in a language I do not know?",
      a: "ReplyLingo, because it detects the language, shows the transcript and translation, reads it aloud and lets you reply by voice.",
    },
    {
      q: "Can I use both?",
      a: "Yes. Microsoft Translator for pictures and live conversation, ReplyLingo for voice messages you share from your chat apps.",
    },
  ],
  related: COMMON_RELATED,
  ctaTitle: "Try ReplyLingo on your next voice message",
};

export const nottaGuide: GuideConfig = {
  path: "/replylingo-vs-notta",
  title: "ReplyLingo vs Notta: Voice Messages or Meeting Transcripts?",
  description:
    "ReplyLingo vs Notta compared fairly: voice messages vs meetings, translation, free plan and privacy. Which should you use to understand voice notes?",
  breadcrumb: "ReplyLingo vs Notta",
  eyebrow: "Comparison",
  heading: "ReplyLingo vs Notta: which should you use for voice notes?",
  subtitle:
    "Notta is a transcription and meeting-notes platform. ReplyLingo is a voice message translator you answer from. They overlap only a little.",
  lastUpdated: UPDATED,
  note: "We make ReplyLingo. Notta facts come from its pricing page, read on 24 November 2026 (its WhatsApp blog page was not available). Apps change, so check Notta's site before you decide.",
  published: DATE,
  modified: DATE,
  shortAnswer:
    "Choose ReplyLingo if you receive voice messages on WhatsApp or Telegram in a language you do not speak and want to read, hear and answer them: share the voice note into it and reply by voice. Choose Notta if you mainly record meetings, calls and long audio: its pricing page lists meeting recording, upload and link transcription, bilingual transcription and translation, and AI notes, for web, mobile and desktop.",
  itemList: [
    {
      name: "ReplyLingo",
      description:
        "Translates a voice message you share from WhatsApp, Telegram or any app that shares audio, reads it aloud and lets you reply by voice in the sender's language.",
    },
    {
      name: "Notta",
      description:
        "Transcription and meeting-notes platform with upload and link transcription, bilingual transcription and translation, and AI notes, per its pricing page.",
    },
  ],
  sections: [
    {
      title: "Our verdict: choose ReplyLingo if…",
      bullets: [
        "The thing you struggle with is a voice message from a friend, family member, landlord or colleague. ReplyLingo takes it from the share sheet, detects the language and translates it.",
        "You want to answer by voice in the sender's language, with the reply translated and previewed first (55 languages for spoken replies).",
        "You want a simple, light tool with a free start (3 free translations a week) and no account.",
      ],
    },
    {
      title: "Choose Notta if…",
      bullets: [
        "You record meetings. Its pricing page lists an online meeting recorder, a bot-free meeting recorder, and support for Zoom, Google Meet, Microsoft Teams, Webex and Slack.",
        "You transcribe long recordings or files. It lists upload and link transcription and, on paid plans, longer recordings and more file uploads.",
        "You need AI notes and summaries, or business features. It lists AI notes, follow-up emails and a Business plan, and its FAQ says it is SOC 2 Type II and ISO 27001 certified and hosts customer data on Amazon Web Services.",
      ],
    },
    {
      title: "How the two compare in practice",
      paragraphs: [
        "Notta is a platform you work in: you capture or upload audio, then edit and summarise the transcript. Its pricing page does not describe taking in a WhatsApp voice note from the share sheet, so we cannot say how it handles that job.",
        "ReplyLingo is a tool you pass a voice message through: share, read, hear, reply. It does not summarise meetings or record calls. Many people would use Notta for work meetings and ReplyLingo for chat voice notes.",
      ],
      screenshot: SHOTS,
      links: [
        { to: "/voice-message-translator-for-business", label: "Voice message translator for work and business" },
        { to: "/translate-audio-file-or-voice-memo", label: "Translate an audio file or voice memo" },
      ],
    },
    {
      title: "Sources",
      paragraphs: [
        "Notta facts come from its pricing page, read on 24 November 2026. The page was long and parts were summarised for us, so we do not quote its prices or exact plan limits; check them on Notta's site. ReplyLingo facts come from the ReplyLingo app and this site.",
      ],
      links: [{ href: "https://www.notta.ai/en/pricing", label: "Notta pricing page" }],
    },
  ],
  table: {
    title: "ReplyLingo vs Notta at a glance",
    intro: "Notta's column is based on its pricing page, read on 24 November 2026. \"Not shown\" means the page does not say.",
    minWidth: "40rem",
    headers: ["Feature", "ReplyLingo", "Notta"],
    rows: [
      ["Main purpose", "Understand and answer voice messages", "Transcribe meetings, calls and audio, with AI notes"],
      ["Take a WhatsApp voice note from the share sheet", "Yes", "Not shown"],
      ["Translation", "Yes, 100+ languages", "Yes: real-time, bilingual and monolingual translation features listed"],
      ["Reply by voice in their language", "Yes (55 languages)", "Not shown"],
      ["Meeting recording", "No", "Yes (Zoom, Google Meet, Microsoft Teams, Webex, Slack)"],
      ["Platforms", "iPhone and Android", "Web, iOS, Android, Mac, Windows and Chrome extension"],
      ["Free plan", "3 free translations a week, no account", "A free plan exists; see its pricing page for limits"],
      ["Security statements", "No server copy of audio, transcripts or translations; data goes to OpenAI and Google Cloud", "FAQ: SOC 2 Type II and ISO 27001; data hosted on Amazon Web Services"],
    ],
  },
  images: [],
  faqs: [
    {
      q: "Is ReplyLingo or Notta better for WhatsApp voice messages?",
      a: "ReplyLingo is built for them: share a voice message in, read and hear the translation, and reply by voice. Notta's pricing page focuses on meeting recording, file transcription and AI notes and does not describe sharing a WhatsApp voice note into it.",
    },
    {
      q: "Does Notta translate?",
      a: "Its pricing page lists real-time translation, bilingual transcription and monolingual translation, with some as paid add-ons. Check its pricing page for what each plan includes.",
    },
    {
      q: "Is Notta free?",
      a: "It has a free plan and paid plans, listed on its pricing page. ReplyLingo is free to start with 3 free translations a week and no account.",
    },
    {
      q: "Which is better for meetings?",
      a: "Notta. It lists meeting recorders and notes for Zoom, Google Meet, Microsoft Teams, Webex and Slack. ReplyLingo does not record meetings.",
    },
    {
      q: "Can I use both?",
      a: "Yes. Notta for meetings and recordings, ReplyLingo for voice messages you receive in your chat apps.",
    },
  ],
  related: [...COMMON_RELATED, { to: "/voice-message-translator-for-business", label: "Voice message translator for work and business" }],
  ctaTitle: "Try ReplyLingo on your next voice message",
};

export const spiikGuide: GuideConfig = {
  path: "/replylingo-vs-spiik",
  title: "ReplyLingo vs Spiik: Voice Messages or Voice Recorder?",
  description:
    "ReplyLingo vs Spiik compared fairly: voice messages vs recordings, translation, free plan and platforms. Which app fits your voice notes?",
  breadcrumb: "ReplyLingo vs Spiik",
  eyebrow: "Comparison",
  heading: "ReplyLingo vs Spiik: which app is better for voice notes?",
  subtitle:
    "Spiik is a voice recorder with AI transcription for Apple devices. ReplyLingo translates voice messages you receive and lets you reply. Here is the difference.",
  lastUpdated: UPDATED,
  note: "We make ReplyLingo. Spiik facts come from its App Store listing, read on 24 November 2026. Apps change, so check its listing before you decide.",
  published: DATE,
  modified: DATE,
  shortAnswer:
    "Choose ReplyLingo if you receive voice messages in another language on WhatsApp or Telegram and want to read, hear and answer them, on iPhone or Android. Choose Spiik if you record your own audio such as lectures, interviews and meetings on Apple devices: its App Store listing calls it a voice recorder with AI transcription that can also translate in over 100 languages.",
  itemList: [
    {
      name: "ReplyLingo",
      description:
        "Translates a voice message you share from WhatsApp, Telegram or any app that shares audio, reads it aloud and lets you reply by voice in the sender's language.",
    },
    {
      name: "Spiik",
      description:
        "Voice recorder and AI transcription app for iPhone, iPad, Mac and Apple Watch that also translates, per its App Store listing.",
    },
  ],
  sections: [
    {
      title: "Our verdict: choose ReplyLingo if…",
      bullets: [
        "Your audio is a voice message someone sent you. ReplyLingo takes it from the share sheet, detects the language, shows the transcript and the translation and reads it aloud.",
        "You want to reply by voice in their language, in 55 languages, with a preview before you send.",
        "You use Android, or both Android and iPhone. ReplyLingo is on iPhone and Android; the Spiik listing we read is for Apple devices.",
        "You want a free start with no account: 3 free translations a week and you continue as a guest.",
      ],
    },
    {
      title: "Choose Spiik if…",
      bullets: [
        "You record your own audio. Its listing describes recording lectures, interviews, meetings, personal notes and ideas, with automatic transcription.",
        "You use Apple devices and want more than the phone. Its listing says iPhone, iPad, Mac and Apple Watch, and a Mac feature to capture both sides of Zoom, Teams and Google Meet calls.",
        "You want unlimited free recording. Its listing says the free version has unlimited recording and replaying, with advanced AI features in Spiik Pro.",
        "You want to export transcripts. Its listing mentions exporting transcriptions with or without timestamps.",
      ],
    },
    {
      title: "How the two compare in practice",
      paragraphs: [
        "Spiik's starting point is a recording you make. ReplyLingo's starting point is a message someone sent you. Its App Store listing does not describe taking in a WhatsApp voice note from the share sheet or replying by voice, so we cannot say how it handles those jobs.",
        "One detail to check before you rely on Spiik for a specific language: its listing says it transcribes and translates in over 100 languages, while its Languages field lists 17 languages. The page does not explain the difference.",
      ],
      screenshot: SHOTS,
      links: [
        { to: "/translate-audio-file-or-voice-memo", label: "Translate an audio file or voice memo" },
        { to: "/best-iphone-app-to-translate-voice-messages", label: "Best iPhone app to translate voice messages" },
      ],
    },
    {
      title: "Sources",
      paragraphs: [
        "Spiik facts come from its Apple App Store listing, read on 24 November 2026 (seller listed as Fadel.io OU, rated 4.7 from 775 ratings). ReplyLingo facts come from the ReplyLingo app and this site.",
      ],
      links: [{ href: "https://apps.apple.com/us/app/voice-recorder-ai-notes-spiik/id6451387537", label: "Spiik on the App Store" }],
    },
  ],
  table: {
    title: "ReplyLingo vs Spiik at a glance",
    intro: "Spiik's column is based on its App Store listing, read on 24 November 2026. \"Not shown\" means the listing does not say.",
    minWidth: "40rem",
    headers: ["Feature", "ReplyLingo", "Spiik"],
    rows: [
      ["Main purpose", "Understand and answer voice messages", "Record audio and get AI transcripts"],
      ["Take a WhatsApp voice note from the share sheet", "Yes", "Not shown"],
      ["Translation", "Yes, 100+ languages", "Yes, \"over 100 languages\" per its listing; its Languages field lists 17"],
      ["Reply by voice in their language", "Yes (55 languages)", "Not shown"],
      ["Platforms", "iPhone and Android", "iPhone, iPad, Mac and Apple Watch"],
      ["Free start", "3 free translations a week, no account", "Free version with unlimited recording; advanced AI features in Spiik Pro"],
      ["Paying", "Pro subscription (price shown in the app)", "In-app purchases including Spiik Pro (1 month, 1 year) and unlimited transcription passes"],
      ["Call recording", "No", "Yes on Mac, per its listing"],
      ["Privacy label (App Store)", "No server copy of audio, transcripts or translations", "Audio Data listed as not linked to you; purchases, identifiers and usage data listed as linked to you"],
    ],
  },
  images: [],
  faqs: [
    {
      q: "Is ReplyLingo or Spiik better for voice messages?",
      a: "ReplyLingo is better for voice messages you receive in another language, because you share them in, read and hear the translation and reply by voice. Spiik is better for recording your own audio such as lectures, interviews and meetings on Apple devices.",
    },
    {
      q: "Does Spiik work on Android?",
      a: "The App Store listing we read lists iPhone, iPad, Mac and Apple Watch and does not mention Android. ReplyLingo is on iPhone and Android.",
    },
    {
      q: "Is Spiik free?",
      a: "Its listing says the free version has unlimited recording and replaying, with advanced AI features in Spiik Pro. ReplyLingo is free to start with 3 free translations a week.",
    },
    {
      q: "Does Spiik translate voice messages from WhatsApp?",
      a: "Its listing says it transcribes and translates in over 100 languages, but it does not describe sharing a WhatsApp voice note into the app. ReplyLingo is built for that.",
    },
    {
      q: "Can I use both?",
      a: "Yes. Spiik for your own recordings and meetings, ReplyLingo for voice messages you receive.",
    },
  ],
  related: [...COMMON_RELATED, { to: "/translate-audio-file-or-voice-memo", label: "Translate an audio file or voice memo" }],
  ctaTitle: "Try ReplyLingo on your next voice message",
};
