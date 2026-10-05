import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";

const config: GuideConfig = {
  path: "/voice-message-translator-app-iphone-android",
  title: "Voice Message Translator for iPhone & Android — ReplyLingo",
  description:
    "Translate voice messages on iPhone or Android with ReplyLingo. Share a voice note from WhatsApp or any app, hear it in your language, and reply by voice. Free to start.",
  breadcrumb: "Voice Message Translator for iPhone and Android",
  eyebrow: "Guide",
  heading: "Voice message translator for iPhone and Android",
  subtitle:
    "One app, both platforms. How to translate a voice message on your phone, step by step.",
  shortAnswer:
    "ReplyLingo translates voice messages on both iPhone and Android. It's available on the App Store and Google Play, and it works through your phone's normal Share menu, so it handles voice notes from WhatsApp, Telegram, Instagram, Messenger and more. Share the voice message, and ReplyLingo transcribes it, translates it into your language and reads it back. It's free to start and supports 100+ languages.",
  sections: [
    {
      title: "How to translate a voice message on your phone",
      steps: [
        {
          heading: "On iPhone",
          items: [
            "Download ReplyLingo from the App Store.",
            "Open the voice message in WhatsApp or any other messaging app and tap Share or Forward.",
            "Choose ReplyLingo from the iOS share sheet.",
            "Read the transcript and listen to the translation in your language.",
          ],
        },
        {
          heading: "On Android",
          items: [
            "Download ReplyLingo from Google Play.",
            "Open the voice message and tap Share or Forward.",
            "Choose ReplyLingo from the Android share menu.",
            "Read the transcript and listen to the translation in your language.",
          ],
        },
      ],
    },
    {
      title: "Why the share menu matters",
      paragraphs: [
        "Many voice translators are browser extensions or tools that only work inside WhatsApp Web, so they can't help on a phone. ReplyLingo is a real phone app built on the share menu that iOS and Android both use to send files between apps. If an app can share an audio file, ReplyLingo can translate it — you don't need a different tool for each messaging app.",
      ],
    },
    {
      title: "Replying in the other person's language",
      paragraphs: [
        "Understanding the message is half the job. After the translation, record your answer in your own language. ReplyLingo translates it and speaks it in the sender's language, and then hands the audio straight back to your share sheet so you can send it through WhatsApp or whichever app the conversation is in.",
      ],
    },
    {
      title: "What it costs",
      paragraphs: [
        "ReplyLingo is free to start on both platforms, with a daily allowance of translations. A Pro subscription removes the daily limit if you translate voice messages every day.",
      ],
    },
  ],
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
      a: "No. It's the same app and the same flow on both — the share menu is what connects it to your messaging apps.",
    },
    {
      q: "Does it work offline?",
      a: "No. The transcription, translation and voice are processed online, so you need an internet connection.",
    },
    {
      q: "Is it free?",
      a: "Free to start with a daily allowance of translations. Pro removes the daily limit.",
    },
  ],
  related: [
    { to: "/free-voice-message-translator-app", label: "A free voice message translator app" },
    { to: "/translate-voice-messages-any-app", label: "Translate a voice message from any app" },
    { to: "/translate-whatsapp-voice-message", label: "How to translate a WhatsApp voice message" },
  ],
  ctaTitle: "Translate voice messages on your phone",
};

export const Route = createFileRoute("/voice-message-translator-app-iphone-android")({
  head: () => guideHead(config),
  component: () => <GuideTemplate config={config} />,
});
