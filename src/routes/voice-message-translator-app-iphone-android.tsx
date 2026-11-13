import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/voice-message-translator-app-iphone-android",
  title: "Voice Message Translator for iPhone & Android — ReplyLingo",
  description:
    "Voice message translator for iPhone and Android. Share a WhatsApp or other voice note into ReplyLingo, hear it in your language, reply by voice.",
  breadcrumb: "Voice Message Translator for iPhone and Android",
  eyebrow: "Guide",
  heading: "Voice message translator for iPhone and Android",
  subtitle:
    "One app, both platforms. How to translate a voice message on your phone, step by step.",
  shortAnswer:
    "ReplyLingo is a voice message translator for iPhone and Android, available on the App Store and Google Play. It works through your phone's normal Share menu, so it handles voice notes from WhatsApp, Telegram, Instagram, Messenger and more. Share the voice message and ReplyLingo transcribes it, translates it into your language and reads it back. It is free to start and supports 100+ languages.",
  sections: [
    {
      title: "How to use a voice message translator on iPhone",
      numbered: true,
      steps: [
        {
          heading: "On iPhone",
          items: [
            "Download ReplyLingo from the App Store.",
            "Open the voice message in WhatsApp or any other messaging app and tap Share or Forward.",
            "Choose ReplyLingo from the iOS share sheet.",
            "Wait a few seconds while ReplyLingo detects the language, transcribes and translates.",
            "Read the transcript and listen to the translation in your language.",
          ],
        },
      ],
      screenshot: {
        ...APP_SCREEN.translate,
        alt: "Voice message translator for iPhone and Android: ReplyLingo showing the detected language, Translation Complete and a Play Translation button",
        caption: "The same screen on iPhone and Android.",
      },
    },
    {
      title: "How to use a voice message translator on Android",
      numbered: true,
      steps: [
        {
          heading: "On Android",
          items: [
            "Download ReplyLingo from Google Play.",
            "Open the voice message in WhatsApp or any messaging app and tap Share or Forward.",
            "Choose ReplyLingo from the Android share menu.",
            "Wait a few seconds while ReplyLingo detects the language, transcribes and translates.",
            "Read the transcript and listen to the translation in your language.",
          ],
        },
      ],
    },
    {
      title: "Why the share menu matters",
      paragraphs: [
        "Many voice translators are browser extensions or tools that only work inside WhatsApp Web, so they can't help on a phone. ReplyLingo is a real phone app built on the share menu that iOS and Android both use to send files between apps.",
        "If an app can share an audio file, ReplyLingo can translate it. You don't need a different tool for each messaging app, and you don't have to copy and paste anything between apps.",
      ],
    },
    {
      title: "Replying in the other person's language",
      screenshot: {
        ...APP_SCREEN.record,
        alt: "Reply by voice with ReplyLingo on iPhone or Android: choose the target language, record, preview the translated voice and send it on WhatsApp",
        caption: "Record in your language and send it translated.",
      },
      paragraphs: [
        "Understanding the message is half the job. After the translation, record your answer in your own language. ReplyLingo translates it and speaks it in the sender's language, then hands the audio straight back to your share sheet so you can send it through WhatsApp or whichever app the conversation is in.",
        "That means the whole exchange, listening and answering, happens by voice. Nobody has to type, and each person stays in the language they are comfortable with.",
      ],
    },
    {
      title: "What it costs and what it uses",
      paragraphs: [
        "ReplyLingo is free to start on both platforms, with 3 free translations, reset every week. A Pro subscription removes the limit if you translate voice messages every day. The current price is shown in the app.",
        "Your conversation history stays on your device, and ReplyLingo doesn't keep a server-side copy of your audio, transcripts or translations. Voice data goes to OpenAI and Google Cloud only while a translation is being processed, which is also why you need an internet connection.",
      ],
    },
  ],
  table: {
    title: "iPhone vs Android at a glance",
    intro: "The experience is the same on both platforms. The differences are small.",
    headers: ["Feature", "iPhone", "Android"],
    rows: [
      ["Where to download", "App Store", "Google Play"],
      [
        "How to start a translation",
        "Share or Forward, then pick ReplyLingo",
        "Share or Forward, then pick ReplyLingo",
      ],
      [
        "What you get",
        "Transcript, spoken translation, voice reply",
        "Transcript, spoken translation, voice reply",
      ],
      ["Languages", "100+", "100+"],
      [
        "Cost",
        "Free to start, Pro removes the limit",
        "Free to start, Pro removes the limit",
      ],
    ],
  },
  images: [
    {
      src: "/screenshots/share-directly-from-whatsapp.webp",
      alt: "Sharing a voice message into ReplyLingo from the phone's share sheet",
    },
    {
      src: "/screenshots/understand-every-voice-message.webp",
      alt: "ReplyLingo showing a transcript and translation of a voice message",
    },
  ],
  faqs: [
    {
      q: "What is the best app to translate voice messages on iPhone?",
      a: "ReplyLingo is built for exactly this on iPhone: share a voice message from WhatsApp or any messaging app and it transcribes, translates and reads it back to you in your language, and can translate your spoken reply back too.",
    },
    {
      q: "Is there an Android app that translates voice messages?",
      a: "Yes. ReplyLingo is available on Google Play and works through the Android share menu with WhatsApp, Telegram and other messaging apps.",
    },
    {
      q: "Do I need a different app for iPhone and Android?",
      a: "No. It's the same app and the same flow on both. The share menu is what connects it to your messaging apps.",
    },
    {
      q: "Does it work offline?",
      a: "Not for translating. Translating and recording need an internet connection, because the processing happens online. You can open the History screen offline and listen to past translations, because the audio is cached on your device.",
    },
    {
      q: "Which languages are supported?",
      a: "ReplyLingo supports 100+ languages on both iPhone and Android and detects the spoken language automatically.",
    },
    {
      q: "Is my voice data private?",
      a: "Your conversation history stays on your device. Voice data is sent to OpenAI and Google Cloud only while a translation is processing, and ReplyLingo keeps no server-side copy of it.",
    },
  ],
  related: [
    { to: "/free-voice-message-translator-app", label: "A free voice message translator app" },
    { to: "/translate-voice-messages-any-app", label: "Translate a voice message from any app" },
    { to: "/translate-whatsapp-voice-message", label: "How to translate a WhatsApp voice message" },
    {
      to: "/translate-voice-message-on-iphone",
      label: "How to translate a voice message on iPhone",
    },
    {
      to: "/translate-whatsapp-voice-message-android",
      label: "How to translate a WhatsApp voice message on Android",
    },
  ],
  ctaTitle: "Translate voice messages on your phone",
};

export const Route = createFileRoute("/voice-message-translator-app-iphone-android")({
  head: () => {
    const head = guideHead(config);
    return {
      ...head,
      links: [
        ...head.links,
        ...hreflangSet(absoluteUrl, "/voice-message-translator-app-iphone-android"),
      ],
    };
  },
  component: () => <GuideTemplate config={config} />,
});
