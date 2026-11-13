import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/how-to-translate-a-voice-message",
  title: "How to Translate a Voice Message (Any App, Any Language)",
  description:
    "How to translate a voice message from WhatsApp, Telegram, iMessage or any app that shares audio: share it to ReplyLingo and read it in your language.",
  breadcrumb: "How to Translate a Voice Message",
  eyebrow: "Guide",
  heading: "How to Translate a Voice Message from Any App",
  subtitle:
    "Whichever app the voice message came from, the method is the same. Here it is step by step, with the exact taps for the most common apps.",
  lastUpdated: "Last updated: October 2026",
  published: "2026-10-22",
  modified: "2026-10-22",
  shortAnswer:
    "To translate a voice message, share the audio from the chat app to ReplyLingo. Long-press the voice message, tap Share, choose ReplyLingo, and within seconds you can read and hear it in your language. It works with any app that lets you share an audio file, on iPhone and Android.",
  howTo: {
    name: "How to translate a voice message from any app",
    steps: [
      "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
      "In the chat app, long-press the voice message and tap Share (or Forward, then Share).",
      "Choose ReplyLingo from the share sheet.",
      "ReplyLingo detects the spoken language, transcribes the voice message and translates it.",
      "Read the transcript, listen to the translation in your language, and optionally record a reply.",
    ],
  },
  sections: [
    {
      title: "The method in five steps",
      numbered: true,
      steps: [
        {
          heading: "Works the same in every app",
          items: [
            "Install ReplyLingo from the App Store or Google Play and continue as a guest. No sign-up is needed.",
            "In the chat app, long-press the voice message and tap Share (in some apps, Forward, then Share).",
            "Choose ReplyLingo from the share sheet.",
            "ReplyLingo detects the spoken language, transcribes the voice message and translates it. This usually takes a few seconds.",
            "Read the transcript, listen to the translation in your language, and optionally record a reply.",
          ],
        },
      ],
      screenshot: [
        {
          src: "/screenshots/share-directly-from-whatsapp.webp",
          width: 900,
          height: 1957,
          alt: "Sharing a voice message to ReplyLingo from the phone's share sheet",
          caption: "Share the voice note from the chat.",
        },
        {
          ...APP_SCREEN.translate,
          alt: "ReplyLingo showing the translation of a voice message with a Play Translation button",
          caption: "Read it and hear it in your language.",
        },
      ],
    },
    {
      title: "The exact taps in each app",
      table: {
        headers: ["App", "What to do"],
        minWidth: "30rem",
        rows: [
          ["WhatsApp", "Long-press the voice message, tap Share, choose ReplyLingo."],
          ["Telegram", "Press and hold the voice message, choose Forward or Share, pick ReplyLingo."],
          [
            "iMessage (iPhone)",
            "Tap Keep on the audio message so it doesn't expire, then press and hold it, share it and choose ReplyLingo.",
          ],
          [
            "Signal",
            "Save the voice message from the chat's media list, then share the saved file to ReplyLingo.",
          ],
          [
            "Instagram, Messenger, Viber",
            "These apps document no Save or Share for a received voice message. Ask for a resend through another app, or use the per-app guides below.",
          ],
        ],
      },
      links: [
        { to: "/translate-whatsapp-voice-message", label: "Guide: WhatsApp voice messages" },
        { to: "/translate-telegram-voice-message", label: "Guide: Telegram voice messages" },
        { to: "/translate-imessage-audio-message", label: "Guide: iMessage audio messages" },
      ],
    },
    {
      title: "Guides for each app",
      paragraphs: [
        "Each app stores and shares voice messages differently. These guides say what each one does and how to get the audio into ReplyLingo.",
      ],
      links: [
        { to: "/translate-instagram-voice-message", label: "Instagram voice messages" },
        { to: "/translate-messenger-voice-message", label: "Facebook Messenger voice messages" },
        { to: "/translate-viber-voice-message", label: "Viber voice messages" },
        { to: "/translate-signal-voice-message", label: "Signal voice messages" },
        {
          to: "/translate-audio-file-or-voice-memo",
          label: "A voice memo or audio file",
        },
      ],
    },
    {
      title: "What if the app has no Share option?",
      paragraphs: [
        "ReplyLingo can translate any voice message that reaches it as an audio file. Some apps keep voice messages inside the app and offer no Share, Forward or Save option. In that case no translation app can get to the audio.",
        "Ask the sender to send it again through an app that does let you share audio, such as WhatsApp or Telegram, or to send the recording as a file.",
      ],
    },
    {
      title: "Reply in the same language",
      paragraphs: [
        "After the translation you can record your answer in your own language. ReplyLingo translates it and speaks it in the language of the sender, then hands the audio back to your share sheet so you can send it in the same chat.",
      ],
      links: [
        {
          to: "/reply-to-voice-message-in-another-language",
          label: "Full guide: reply to a voice message in another language",
        },
      ],
    },
    {
      title: "The manual way, and why it's slower",
      paragraphs: [
        "Without an app, you can play the voice message, type what you hear and paste it into a text translator. That is free, but it only works if you already understand most of the language, and it takes a lot longer than a share. It also gives you no way to answer by voice.",
      ],
    },
    {
      title: "Tips for better results",
      bullets: [
        "Voice messages of up to about three minutes work best. For a longer one, ReplyLingo translates the first three minutes and tells you so.",
        "Background noise lowers accuracy for any speech-to-text tool. A clear recording gives a clearer translation.",
        "For anything important, such as money, health or legal matters, double-check the key details with the sender.",
      ],
    },
  ],
  images: [],
  faqs: [
    {
      q: "How do I translate a voice message?",
      a: "Share the voice message from your chat app to ReplyLingo. Long-press the voice message, tap Share, choose ReplyLingo, and you can read and hear the translation in your language within seconds.",
    },
    {
      q: "Which apps does it work with?",
      a: "Any app that lets you share an audio file, including WhatsApp, Telegram and iMessage. Whether it works for a given app depends on whether that app offers a Share, Forward or Save option on voice messages.",
    },
    {
      q: "Do I need to know the language of the voice message?",
      a: "No. ReplyLingo detects the spoken language automatically and supports 100+ languages. Voice replies are available in 55 of them; in the others you get the translated text.",
    },
    {
      q: "Is it free?",
      a: "ReplyLingo is free to start, with 3 free translations, reset every week, and no payment details needed. A Pro subscription removes the limit. The current price is shown in the app.",
    },
    {
      q: "Does it work on both iPhone and Android?",
      a: "Yes. ReplyLingo is on the App Store and Google Play and works through the normal share menu of each.",
    },
    {
      q: "Can I translate my own voice message before I send it?",
      a: "Yes. Record what you want to say in your own language, and ReplyLingo translates it and speaks it in the other language, ready to send as a voice message.",
    },
  ],
  related: [
    {
      to: "/translate-voice-messages-any-app",
      label: "Translate voice messages from any app: the app-by-app guide",
    },
    {
      to: "/translate-whatsapp-voice-message",
      label: "How to translate a WhatsApp voice message",
    },
    {
      to: "/understand-voice-message-in-another-language",
      label: "Understand a voice message in another language",
    },
    {
      to: "/voice-message-translator-app-iphone-android",
      label: "Voice message translator for iPhone and Android",
    },
  ],
  ctaTitle: "Translate your next voice message",
};

export const Route = createFileRoute("/how-to-translate-a-voice-message")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
