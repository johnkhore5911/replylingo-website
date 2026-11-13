import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/can-whatsapp-translate-voice-messages",
  title: "Can WhatsApp Translate Voice Messages? (2026 Answer)",
  description:
    "WhatsApp can transcribe voice notes and translate text, but not translate a voice message or reply by voice. Here's what works in 2026.",
  breadcrumb: "Can WhatsApp Translate Voice Messages?",
  eyebrow: "Guide",
  heading: "Can WhatsApp Translate Voice Messages?",
  subtitle:
    "What WhatsApp does and doesn't do with voice notes in 2026, and the simplest way to understand one in another language and answer back.",
  lastUpdated: "Last updated: October 2026",
  published: "2026-10-18",
  modified: "2026-10-18",
  shortAnswer:
    "No, not fully. WhatsApp can transcribe voice messages into text in the same language and can translate text messages, but it cannot translate a voice message into another language or let you reply with a voice message in the other person's language. To do both, use an app like ReplyLingo.",
  sections: [
    {
      title: "What can WhatsApp do built-in?",
      paragraphs: [
        "WhatsApp has two features that come close, but neither translates a voice note.",
      ],
      steps: [
        {
          heading: "Message translation (text only)",
          items: [
            "Announced by WhatsApp on 23 September 2025. Long-press a message, then tap Translate.",
            "Works in one-to-one chats, groups and Channels.",
            "Android launched with 6 languages: English, Spanish, Hindi, Portuguese, Russian and Arabic. iPhone supports 19+ languages.",
            "Translation happens on your device.",
          ],
        },
        {
          heading: "Voice message transcripts (same language only)",
          items: [
            "Turns speech into text in the same language. It does not translate.",
            "On iPhone: Settings → Chats → Voice message transcripts, then choose Automatic, Manual or Off.",
            "Language support for transcripts is limited and differs by phone. On iPhone, transcripts use Apple's speech recognition (about 20 languages on iOS 17+). On Android, support started with just English, Portuguese, Spanish and Russian in late 2024 and has slowly expanded (Arabic, Hindi and more, with extra languages in beta as of September 2026). Many languages, such as Punjabi, Urdu or Bengali, may still not be available, and in every case the transcript stays in the same language as the voice note. It is not a translation.",
          ],
        },
      ],
      links: [
        {
          href: "https://blog.whatsapp.com/introducing-message-translations",
          label: "Source: WhatsApp, “Introducing message translations”",
        },
        {
          href: "https://www.bgr.com/tech/whatsapp-supports-voice-message-transcription-and-the-iphone-got-the-better-deal/",
          label: "Source: BGR, WhatsApp voice message transcription and the iPhone",
        },
        {
          href: "https://wabetainfo.com/whatsapp-is-rolling-out-new-languages-for-voice-transcriptions/",
          label: "Source: WABetaInfo, new languages for voice transcriptions",
        },
      ],
    },
    {
      title: "What can't WhatsApp do?",
      paragraphs: [
        "WhatsApp can't translate a voice note directly. A transcript of Spanish speech is still Spanish, so it doesn't help if you don't read Spanish.",
        "WhatsApp also can't turn your reply into a voice message in the other person's language. You would have to translate and record it yourself.",
      ],
      table: {
        intro: "Here is the difference at a glance.",
        minWidth: "28rem",
        headers: ["Feature", "WhatsApp built-in", "ReplyLingo"],
        rows: [
          ["Translate typed messages", "✅ Yes", "❌ Not its focus"],
          ["Transcribe a voice note (same language)", "✅ Yes", "✅ Yes"],
          ["Translate a voice note into your language", "❌ No", "✅ Yes"],
          ["Hear the translation read aloud", "❌ No", "✅ Yes"],
          ["Reply by voice in their language", "❌ No", "✅ Yes"],
        ],
      },
    },
    {
      title: "How do I translate a WhatsApp voice message and reply by voice?",
      numbered: true,
      steps: [
        {
          heading: "Four steps with ReplyLingo",
          items: [
            "Long-press the voice note in WhatsApp, tap Share or Forward, and choose ReplyLingo.",
            "Read the translation or listen to it in your language. The spoken language is detected for you.",
            "Record your reply in your own language.",
            "ReplyLingo translates it and sends it back as a voice message in their language.",
          ],
        },
      ],
      screenshot: [
        {
          ...APP_SCREEN.translate,
          alt: "ReplyLingo showing a translated WhatsApp voice message with a Play Translation button",
          caption: "Share the voice note in and hear it in your language.",
        },
        {
          ...APP_SCREEN.record,
          alt: "ReplyLingo recording screen for replying to a WhatsApp voice message in your own language",
          caption: "Record your reply in your language.",
        },
      ],
    },
    {
      title: "Who needs to translate WhatsApp voice notes?",
      paragraphs: [
        "Anyone who gets voice notes in a language they don't speak well. Typed translation doesn't help here, because there is no text to translate.",
      ],
      bullets: [
        "Family and in-laws who prefer talking to typing.",
        "Couples who live in different countries.",
        "Clients, suppliers and coworkers who send voice notes for work.",
        "Expats and travellers dealing with landlords, drivers or hosts.",
      ],
      links: [
        {
          to: "/voice-message-translator-for-family",
          label: "Voice message translator for family",
        },
        {
          to: "/voice-message-translator-for-couples",
          label: "Voice message translator for couples",
        },
        {
          to: "/voice-message-translator-for-business",
          label: "Voice message translator for business",
        },
      ],
    },
  ],
  images: [],
  faqs: [
    {
      q: "Does WhatsApp translate voice messages automatically?",
      a: "No. WhatsApp can translate text messages and can transcribe voice notes into text in the same language, but it does not translate a voice message into another language.",
    },
    {
      q: "Can I translate a WhatsApp voice message on iPhone?",
      a: "Not inside WhatsApp. On iPhone, share the voice note into ReplyLingo from WhatsApp's share menu and you get a translation you can read and hear.",
    },
    {
      q: "Is there a free way to translate WhatsApp voice notes?",
      a: "You can transcribe a voice note with WhatsApp for free, then paste the text into a translator, but only if you can already make out the words. ReplyLingo is free to start with 3 free translations, reset every week.",
    },
    {
      q: "Can I reply to a voice message in another language?",
      a: "WhatsApp can't do this itself. With ReplyLingo you record your reply in your own language and it is translated and spoken in the other person's language.",
    },
    {
      q: "Does it work with Telegram?",
      a: "Yes. ReplyLingo works with any app that can share an audio file, including Telegram. See the Telegram guide under Related guides below.",
    },
    {
      q: "Which languages can WhatsApp translate?",
      a: "For typed messages, Android launched with English, Spanish, Hindi, Portuguese, Russian and Arabic, and iPhone supports 19+ languages. WhatsApp announced this on 23 September 2025.",
    },
    {
      q: "Can I translate a Punjabi or Hindi WhatsApp voice message into English?",
      a: "WhatsApp can't translate voice notes, and may not even transcribe some languages. ReplyLingo detects the language, translates the voice note into English, and lets you reply with a voice message in Punjabi or Hindi.",
    },
    {
      q: "Why doesn't WhatsApp translate my voice notes?",
      a: "WhatsApp's Translate feature only works on text messages, and voice transcripts only convert speech to text in the same language. Translating audio needs a separate app.",
    },
  ],
  related: [
    {
      to: "/translate-whatsapp-voice-message",
      label: "How to translate a WhatsApp voice message",
    },
    { to: "/translate-telegram-voice-message", label: "Translate Telegram voice messages" },
    { to: "/translate-voice-message-on-iphone", label: "Translate a voice message on iPhone" },
    {
      to: "/best-whatsapp-voice-message-translator",
      label: "How to choose the best voice message translator",
    },
    {
      to: "/replylingo-vs-whatlingo-vs-transcriber-for-whatsapp",
      label: "ReplyLingo vs WhatLingo vs Transcriber for WhatsApp",
    },
  ],
  ctaTitle: "Translate and reply to WhatsApp voice notes",
};

export const Route = createFileRoute("/can-whatsapp-translate-voice-messages")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
