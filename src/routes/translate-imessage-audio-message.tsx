import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/translate-imessage-audio-message",
  title: "Translate an iMessage Audio Message on iPhone — ReplyLingo",
  description:
    "Translate an iMessage audio message on iPhone: share it into ReplyLingo to read and hear it in your language, then reply by voice in theirs.",
  breadcrumb: "Translate an iMessage Audio Message",
  eyebrow: "Guide",
  heading: "Translate an iMessage audio message on iPhone",
  subtitle:
    "Someone sent you an audio message in Messages, in a language you don't speak. Here's how to understand it and answer back, right on your iPhone.",
  lastUpdated: "Last updated: October 2026",
  published: "2026-10-23",
  modified: "2026-10-23",
  howTo: {
    name: "How to translate an iMessage audio message on iPhone",
    steps: [
      "Download ReplyLingo from the App Store and continue as a guest.",
      "In Messages, tap Keep on the audio message so it doesn't expire.",
      "Press and hold the audio message and share it.",
      "Choose ReplyLingo from the iOS share sheet.",
      "Read the transcript and listen to the translation in your language.",
      "Record a reply in your own language and share the translated audio back into the conversation.",
    ],
  },
  shortAnswer:
    "To translate an iMessage audio message on iPhone, share the audio message from the Messages app into ReplyLingo, a voice message translator for iPhone that is free to start. ReplyLingo transcribes the audio, translates it into your language and reads the translation aloud in a few seconds. It translates into 100+ languages, with voice replies in 55. You can then record a reply in your own language and ReplyLingo translates and speaks it in the other person's language, ready to send back in Messages.",
  sections: [
    {
      title: "Can iPhone translate audio messages by itself?",
      paragraphs: [
        "Not in one step. iPhone can show a transcript of an audio message in Messages, but the transcript is in the language that was spoken. If the message is in a language you don't understand, you'd still have to copy the text into a translator, and you'd have no easy way to answer back by voice in their language.",
        "ReplyLingo goes straight from the audio to your language, written and spoken, and handles the reply too.",
      ],
    },
    {
      title: "How to translate an iMessage audio message",
      numbered: true,
      steps: [
        {
          heading: "Understand the audio message",
          items: [
            "Download ReplyLingo from the App Store. No sign-up needed: continue as a guest.",
            "In Messages, if the audio message shows Keep, tap it so the message doesn't expire.",
            "Press and hold the audio message and share it.",
            "Choose ReplyLingo from the iOS share sheet.",
            "Read the transcript and listen to the translation in your language.",
          ],
        },
        {
          heading: "Reply in their language",
          items: [
            "Record your reply in your own language.",
            "ReplyLingo translates it and speaks it in the other person's language.",
            "Share the translated audio back into the Messages conversation.",
          ],
        },
      ],
      screenshot: [
        {
          ...APP_SCREEN.translate,
          alt: "ReplyLingo on iPhone translating an audio message, with the language detected and a Play Translation button",
          caption: "Hear it in your language.",
        },
        {
          ...APP_SCREEN.record,
          alt: "Recording a reply in ReplyLingo on iPhone that is translated into the sender's language",
          caption: "Reply by voice in theirs.",
        },
      ],
    },
    {
      title: "Tip: stop audio messages from disappearing",
      paragraphs: [
        "By default, iPhone can delete audio messages a couple of minutes after you play them unless you tap Keep. To keep them automatically, go to Settings, then Messages, and under Audio Messages set Expire to Never. That way you can translate an audio message later, not just right after it arrives.",
      ],
    },
    {
      title: "Works beyond iMessage too",
      paragraphs: [
        "The same steps work for voice notes from WhatsApp, Telegram, Signal and any app that can share an audio file. For Instagram and Messenger, which document no Save or Share for voice messages, see the dedicated guides. ReplyLingo detects the spoken language automatically across 100+ languages, and your conversation history stays on your device.",
      ],
    },
  ],
  table: {
    title: "Ways to understand an iMessage audio message in another language",
    headers: ["Option", "Translates it?", "Spoken translation?", "Voice reply in their language?"],
    rows: [
      ["ReplyLingo", "Yes, 100+ languages", "Yes", "Yes"],
      ["iPhone audio message transcript", "No, same-language text", "No", "No"],
      ["Copying the transcript into a translator", "Yes, as text", "No", "No"],
    ],
  },
  images: [
    {
      src: "/screenshots/understand-every-voice-message.webp",
      alt: "ReplyLingo showing a transcript and translation of an audio message",
    },
    {
      src: "/screenshots/100plus-languages.webp",
      alt: "ReplyLingo supporting more than 100 languages",
    },
  ],
  faqs: [
    {
      q: "Is there an app to translate iMessage audio messages?",
      a: "Yes. ReplyLingo for iPhone translates iMessage audio messages: share the audio message from Messages into ReplyLingo and it transcribes, translates and reads it aloud in your language, then lets you reply by voice in the sender's language.",
    },
    {
      q: "Why did my audio message disappear?",
      a: "iPhone can delete audio messages shortly after you play them unless you tap Keep. Set Settings, Messages, Audio Messages, Expire to Never to keep them.",
    },
    {
      q: "Which languages are supported?",
      a: "100+ languages, detected automatically, including Spanish, French, German, Portuguese, Arabic, Hindi, Ukrainian and many more.",
    },
    {
      q: "Is it free?",
      a: "ReplyLingo is free to start with 3 free translations, reset every week. A Pro subscription removes the limit.",
    },
  ],
  related: [
    { to: "/translate-voice-messages-any-app", label: "Translate a voice message from any app" },
    {
      to: "/translate-spanish-voice-message-to-english",
      label: "Translate a Spanish voice message to English",
    },
    {
      to: "/voice-message-translator-app-iphone-android",
      label: "Voice message translator for iPhone and Android",
    },
  ],
  ctaTitle: "Translate your next audio message",
};

export const Route = createFileRoute("/translate-imessage-audio-message")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
