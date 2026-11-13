import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/translate-hindi-punjabi-voice-message-to-english",
  title: "Translate Punjabi & Hindi Voice to English | ReplyLingo",
  description:
    "Translate Punjabi or Hindi voice to English: share the voice message into ReplyLingo, read and hear it in English, then reply by voice. Free to try.",
  breadcrumb: "Translate Hindi and Punjabi Voice Messages to English",
  eyebrow: "Guide",
  heading: "Translate Hindi and Punjabi voice messages to English",
  subtitle:
    "For when a relative, friend or partner sends a voice note in Hindi or Punjabi and you need to know what it says.",
  lastUpdated: "Last updated: November 2026",
  howTo: {
    name: "How to translate a Hindi or Punjabi voice message to English",
    steps: [
      "Share the Hindi or Punjabi voice message from WhatsApp or any app into ReplyLingo.",
      "Read the English transcript and listen to the English translation.",
      "Record your reply in English and send the Hindi or Punjabi voice note back in the same chat.",
    ],
  },
  shortAnswer:
    "ReplyLingo translates Hindi and Punjabi voice messages into English. Share the voice note from WhatsApp or any app into ReplyLingo on iPhone or Android, and it detects the language, gives you an English transcript and reads the translation aloud. You can then record a reply in English and have it translated and spoken back in Hindi or Punjabi. It is free to try.",
  sections: [
    {
      title: "Translate a Punjabi or Hindi voice message to English in 3 steps",
      numbered: true,
      steps: [
        {
          heading: "From a Punjabi or Hindi voice note to English",
          items: [
            "Share the voice message: press and hold it in WhatsApp (or any app), tap Share, and choose ReplyLingo.",
            "Read and listen: ReplyLingo detects whether it is Punjabi or Hindi, shows the English transcript and reads the English aloud.",
            "Reply by voice: record your answer in English and share the Hindi or Punjabi voice note back in the same chat.",
          ],
        },
      ],
    },
    {
      title: "Why Hindi and Punjabi voice notes are tricky",
      paragraphs: [
        "A lot of family communication in Hindi and Punjabi happens through WhatsApp voice notes, often mixing in English words or regional phrasing. If you are a second-generation speaker, a partner learning the language, or simply someone who can follow some but not all of it, a voice note can be hard to pin down.",
        "WhatsApp's built-in Voice Message Transcripts feature doesn't solve it. It only turns speech into text in the same language, so a Hindi note becomes Hindi text, and its language coverage is limited. Even where it works, it isn't translation, and a transcript in a script you can't read doesn't help much.",
        "What helps is going straight from the audio to English, with both a written transcript and a spoken version, so you can read it or listen to it, whichever suits the moment.",
      ],
    },
    {
      title: "How to translate a Hindi or Punjabi voice message to English",
      numbered: true,
      steps: [
        {
          heading: "Understand the voice note",
          items: [
            "Download ReplyLingo from the App Store or Google Play.",
            "Open the voice message in WhatsApp (or any app) and tap Share, then choose ReplyLingo.",
            "ReplyLingo detects whether it is Hindi, Punjabi or another language, so you don't have to pick.",
            "Read the English transcript.",
            "Listen to the spoken English translation.",
          ],
        },
        {
          heading: "Reply back",
          items: [
            "Record your reply in English.",
            "ReplyLingo translates it and speaks it in Hindi or Punjabi.",
            "Send the audio back through WhatsApp from your share sheet.",
          ],
        },
      ],
      screenshot: {
        ...APP_SCREEN.translate,
        alt: "Translate a voice message to English with ReplyLingo: the app detects the spoken language and shows Translation Complete with a Play Translation button",
        caption: "The spoken language is detected automatically.",
      },
    },
    {
      title: "What to expect from the translation",
      paragraphs: [
        "ReplyLingo is built on modern AI speech and translation models, and it handles natural conversational speech well. Everyday family chat, greetings, plans and questions are the sweet spot.",
        "Heavy background noise, strong regional dialects and code-switching between languages can all reduce accuracy, as they do for any speech-to-text system. For anything important, such as money, health or legal matters, confirm the details with the person.",
      ],
      bullets: [
        "Mixed Hindi and English (or Punjabi and English) in one sentence is common, and is something to double-check when a detail matters.",
        "Names of people and places can be spelled differently in the transcript than you expect.",
        "Shorter voice notes usually come out cleaner than very long ones.",
      ],
    },
    {
      title: "Replying in Hindi or Punjabi when you only speak English",
      screenshot: {
        ...APP_SCREEN.record,
        alt: "Reply in your own language with ReplyLingo: pick the target language, record, preview the translated voice and send it on WhatsApp",
        caption: "Pick the language, record, and send.",
      },
      paragraphs: [
        "If you can understand a little but don't feel confident replying in Hindi or Punjabi, you don't have to. Record your answer in English and ReplyLingo speaks it in the other person's language. They hear a reply in the language they are comfortable with, and you never have to type in a script you don't know.",
      ],
    },
    {
      title: "Hindi to Punjabi, or Punjabi to Hindi",
      paragraphs: [
        "If you want a Hindi voice message in Punjabi (or the reverse) without English in between, set Punjabi or Hindi as your Preferred Translation Language in ReplyLingo's Settings and share the voice note as usual. Our Hindi and Punjabi guide covers it step by step.",
      ],
      links: [
        {
          to: "/translate-hindi-voice-message-to-punjabi",
          label: "Translate a Hindi voice message to Punjabi (and back)",
        },
        {
          to: "/translate-whatsapp-voice-message",
          label: "How to translate a WhatsApp voice message",
        },
        {
          to: "/best-apps-to-translate-whatsapp-voice-notes",
          label: "Best apps to translate WhatsApp voice notes",
        },
      ],
    },
    {
      title: "Other languages",
      paragraphs: [
        "ReplyLingo supports 100+ languages and detects the spoken language automatically. The same steps work for Spanish, Arabic, French, Portuguese and many others. Your conversation history stays on your device, and voice data goes to OpenAI and Google Cloud only while a translation is being processed.",
      ],
    },
  ],
  table: {
    title: "Ways to understand a Hindi or Punjabi voice message in English",
    intro: "Here is how the usual options compare when the voice note is in Hindi or Punjabi.",
    headers: ["Option", "Gives you English?", "Spoken version?", "Reply in Hindi or Punjabi?"],
    rows: [
      [
        "ReplyLingo",
        "Yes, transcript and translation",
        "Yes, read aloud",
        "Yes, record in English and share it back",
      ],
      ["WhatsApp Voice Message Transcripts", "No, same-language text only", "No", "No"],
      [
        "Typing it out, then a text translator",
        "Only if you can type what you hear",
        "No",
        "Typed text only",
      ],
      [
        "Asking a family member",
        "Yes, if they are around",
        "Only by calling them",
        "If they help you",
      ],
    ],
  },
  images: [
    {
      src: "/screenshots/understand-every-voice-message.webp",
      alt: "ReplyLingo showing an English transcript and translation of a voice message",
    },
    {
      src: "/screenshots/100plus-languages.webp",
      alt: "ReplyLingo supporting more than 100 languages including Hindi and Punjabi",
    },
  ],
  faqs: [
    {
      q: "Can I translate a Punjabi voice message to English?",
      a: "Yes. Share the voice message into ReplyLingo and it detects the language, then provides an English transcript and a spoken English translation.",
    },
    {
      q: "Is there an app to translate Hindi voice messages to English?",
      a: "Yes. ReplyLingo translates Hindi voice messages from WhatsApp and other apps into English text and speech on both iPhone and Android.",
    },
    {
      q: "Can I translate a Hindi voice message to Punjabi, or Punjabi to Hindi?",
      a: "Yes. Set Punjabi (or Hindi) as your Preferred Translation Language in ReplyLingo's Settings, then share the voice message. ReplyLingo detects the spoken language and gives you the translation as text and audio, with no English in between.",
    },
    {
      q: "Can I reply in English and have it sent in Hindi or Punjabi?",
      a: "Yes. Record your reply in English and ReplyLingo translates it and speaks it in the other person's language, ready to send through WhatsApp.",
    },
    {
      q: "Is it free, and does it work offline?",
      a: "It is free to start with 3 free translations, reset every week, and a Pro subscription removes the limit. Translating and recording need an internet connection, but you can open the History screen offline and listen to past translations, because the audio is cached on your device.",
    },
    {
      q: "Is my voice data private?",
      a: "Your conversation history stays on your device. Voice data is sent to OpenAI and Google Cloud only while a translation is processing, and ReplyLingo keeps no server-side copy of your audio, transcripts or translations.",
    },
  ],
  related: [
    { to: "/translate-punjabi-voice-message-to-english", label: "Translate a Punjabi voice message to English" },
    { to: "/translate-hindi-voice-message-to-english", label: "Translate a Hindi voice message to English" },
    { to: "/translate-hindi-voice-message-to-punjabi", label: "Translate Hindi voice messages to Punjabi" },
    {
      to: "/translate-whatsapp-voice-message-to-english",
      label: "Translate a WhatsApp voice message to English",
    },
    {
      to: "/voice-message-translator-for-family",
      label: "Voice message translator for family across languages",
    },
    {
      to: "/translate-urdu-voice-message-to-english",
      label: "Translate an Urdu voice message to English",
    },
    {
      to: "/understand-voice-message-in-another-language",
      label: "Understand a voice message in another language",
    },
  ],
  ctaTitle: "Understand every Hindi and Punjabi voice note",
};

export const Route = createFileRoute("/translate-hindi-punjabi-voice-message-to-english")({
  head: () => guideHead(config),
  component: () => <GuideTemplate config={config} />,
});
