import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/translate-voice-message-on-iphone",
  title: "Translate a Voice Message on iPhone (WhatsApp, Telegram)",
  description:
    "iPhone can't translate voice messages by itself. Share a WhatsApp or Telegram voice note to ReplyLingo, read it in your language, and reply by voice.",
  breadcrumb: "Translate a Voice Message on iPhone",
  eyebrow: "Guide",
  heading: "How to Translate a Voice Message on iPhone (WhatsApp, Telegram, iMessage)",
  subtitle:
    "Got a voice note in a language you don't speak? Here is what your iPhone can do on its own, and the quickest way to understand it and answer back.",
  lastUpdated: "Last updated: October 2026",
  published: "2026-10-21",
  modified: "2026-10-21",
  shortAnswer:
    "iPhone has no built-in way to translate the audio of a voice message from WhatsApp or Telegram into your language and reply to it. The quickest way is to share the voice note to ReplyLingo, read it in your language in seconds, and reply with a voice message in their language.",
  sections: [
    {
      title: "What iPhone can and can't do on its own",
      paragraphs: [
        "Your iPhone and the messaging apps on it already do a few related things, but none of them turns a voice message into your language and lets you answer by voice.",
      ],
      bullets: [
        "WhatsApp voice message transcripts turn speech into text, but in the same language that was spoken. A Spanish voice note becomes Spanish text, and WhatsApp supports only a limited set of languages for this.",
        "WhatsApp's message translation works on typed text messages, not on voice notes.",
        "Apple's Translate app handles typed text and live speech. It is not built to take a voice note you received in WhatsApp or Telegram and translate it.",
        "Copying a transcript into a text translator works only if you can already read the original language, and it gives you no way to reply by voice.",
      ],
    },
    {
      title: "How to translate a WhatsApp voice message on iPhone",
      numbered: true,
      steps: [
        {
          heading: "Six steps with ReplyLingo",
          items: [
            "Install ReplyLingo from the App Store. No sign-up is needed: continue as a guest.",
            "In WhatsApp, press and hold the voice message, tap Share or Forward, then choose ReplyLingo from the share sheet.",
            "ReplyLingo detects the spoken language for you, so you don't need to know what it is.",
            "Read the transcript and listen to the translation in your language. It usually takes a few seconds.",
            "Record your reply in your own language.",
            "ReplyLingo translates it and speaks it in their language. Send the voice message back to the chat.",
          ],
        },
      ],
      screenshot: [
        {
          src: "/screenshots/share-directly-from-whatsapp.webp",
          width: 900,
          height: 1957,
          alt: "Sharing a WhatsApp voice message to ReplyLingo on iPhone",
          caption: "Share the voice note from WhatsApp.",
        },
        {
          ...APP_SCREEN.translate,
          alt: "ReplyLingo on iPhone showing a translated WhatsApp voice message with a Play Translation button",
          caption: "Read it and hear it in your language.",
        },
        {
          ...APP_SCREEN.record,
          alt: "Recording a voice reply in ReplyLingo on iPhone to send back in the other person's language",
          caption: "Record your reply in your language.",
        },
      ],
    },
    {
      title: "Translate a Telegram voice message on iPhone",
      paragraphs: [
        "The steps are the same. In Telegram, press and hold the voice message, choose Forward or Share, and pick ReplyLingo. You get the transcript and the spoken translation, and you can send your translated reply back through Telegram.",
        "ReplyLingo works with any app that lets you share an audio file, so this also covers voice messages from group chats and channels.",
      ],
      links: [
        {
          to: "/translate-telegram-voice-message",
          label: "Full guide: translate Telegram voice messages",
        },
      ],
    },
    {
      title: "Translate an iMessage audio message on iPhone",
      paragraphs: [
        "In Messages, tap Keep on the audio message first, so it doesn't expire. Then press and hold it, share it, and choose ReplyLingo. The translation appears in your language, and you can reply by voice in the sender's language.",
      ],
      links: [
        {
          to: "/translate-imessage-audio-message",
          label: "Full guide: translate an iMessage audio message",
        },
      ],
    },
    {
      title: "Reply with a voice message in their language",
      paragraphs: [
        "Understanding the message is only half of it. Most tools stop at the translation and leave you to type an answer and translate it yourself.",
        "With ReplyLingo you record your reply in your own language. It translates it and speaks it in the other person's language, so what you send back is a real voice message, not a block of text. The other person hears an answer in their language.",
      ],
    },
    {
      title: "Tips for clearer translations on iPhone",
      bullets: [
        "Short, single-topic voice messages translate more cleanly than long ones, so ask people to split a long thought into two clips if you can.",
        "Background noise lowers accuracy, as it does for any speech-to-text system. A clip recorded somewhere quiet gives better results.",
        "For anything important, such as money, health or legal matters, double-check the key details with the sender.",
        "When you record your reply, speak naturally at a normal pace. There is no need to talk slowly or use simple words.",
      ],
    },
  ],
  table: {
    title: "Built-in iPhone options vs ReplyLingo",
    minWidth: "30rem",
    headers: ["Feature", "Built-in iPhone options", "ReplyLingo"],
    rows: [
      ["Translate a received voice note", "No", "Yes"],
      [
        "Languages",
        "Transcripts: a limited set, same language only",
        "100+, detected automatically",
      ],
      ["Spoken translation", "No", "Yes"],
      ["Voice reply in their language", "No", "Yes"],
      [
        "Works with WhatsApp and Telegram",
        "Transcripts in WhatsApp only",
        "Yes, via the share sheet",
      ],
    ],
  },
  images: [],
  faqs: [
    {
      q: "Can iPhone translate WhatsApp voice messages?",
      a: "Not on its own. WhatsApp can transcribe some voice messages into text in the same language, and it can translate typed messages, but neither translates the audio. Sharing the voice note to ReplyLingo gives you a translation you can read and hear.",
    },
    {
      q: "Is it free?",
      a: "ReplyLingo is free to start, with 3 free translations, reset every week, and no payment details needed. A Pro subscription removes the limit. The current price is shown in the app.",
    },
    {
      q: "Does it work offline?",
      a: "Not for translating or recording, because the processing happens online. You can open the History screen offline and play back past translations, since the audio is cached on your device.",
    },
    {
      q: "Which languages does it support?",
      a: "ReplyLingo supports 100+ languages and detects the spoken language automatically. Voice replies are available in 55 of them; in the others you get the translated text.",
    },
    {
      q: "Is it private?",
      a: "Your conversation history stays on your device, and ReplyLingo doesn't keep a server-side copy of your audio, transcripts or translations. The audio is sent to AI providers (OpenAI and Google Cloud) only while your translation is processed. See the privacy policy for details.",
    },
    {
      q: "Does it work on Android too?",
      a: "Yes. ReplyLingo is also on Google Play and works the same way through the Android share menu.",
    },
  ],
  related: [
    {
      to: "/translate-whatsapp-voice-message",
      label: "How to translate a WhatsApp voice message",
    },
    {
      to: "/best-apps-to-translate-whatsapp-voice-notes",
      label: "Best apps to translate WhatsApp voice notes",
    },
    {
      to: "/can-whatsapp-translate-voice-messages",
      label: "Can WhatsApp translate voice messages?",
    },
    {
      to: "/voice-message-translator-app-iphone-android",
      label: "Voice message translator for iPhone and Android",
    },
    {
      to: "/translate-whatsapp-voice-message-android",
      label: "Translate a WhatsApp voice message on Android",
    },
    {
      to: "/translate-audio-file-or-voice-memo",
      label: "Translate a Voice Memos recording or audio file",
    },
    {
      to: "/translate-imessage-audio-message",
      label: "Translate an iMessage audio message",
    },
  ],
  ctaTitle: "Translate your next voice message on iPhone",
};

export const Route = createFileRoute("/translate-voice-message-on-iphone")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
