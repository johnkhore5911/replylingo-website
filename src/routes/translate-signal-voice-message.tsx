import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/translate-signal-voice-message",
  title: "Translate Signal Voice Messages — ReplyLingo",
  description:
    "Signal lets you save a voice message to your phone but doesn't translate it. Save it, then share it to ReplyLingo to read and hear it in your language.",
  breadcrumb: "Translate Signal Voice Messages",
  eyebrow: "Guide",
  heading: "How to translate a Signal voice message",
  subtitle:
    "Signal has no translate button for voice messages, but it does let you save the audio. Here are the exact steps for iPhone and Android, and a note on privacy.",
  lastUpdated: "Last updated: October 2026",
  note: "Based on Signal's Support Center as read in October 2026.",
  published: "2026-10-23",
  modified: "2026-10-23",
  shortAnswer:
    "Yes. Signal does not translate voice messages itself, but it lets you save the audio from the chat's media list; you can then share the saved file to ReplyLingo and read and hear it in your language. On iPhone use the share icon and Save Audio, on Android the three-dot menu and Save.",
  howTo: {
    name: "How to translate a Signal voice message with ReplyLingo",
    steps: [
      "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
      "In Signal, open the chat, tap the contact name and open the chat's media list on the Audio tab.",
      "Select the voice message and save it: on iPhone the share icon and Save Audio, on Android the three-dot button and Save.",
      "Open the saved file in your Files or Downloads app, tap Share and choose ReplyLingo.",
      "Read the transcript and listen to the translation in your language, then record a reply if you want to answer by voice.",
    ],
  },
  sections: [
    {
      title: "What Signal offers for voice messages",
      paragraphs: [
        "Signal's Support Center explains how to view and save media and files, including voice messages. It lists no built-in transcription or translation for voice messages, so the job is to get the audio out of Signal first.",
      ],
    },
    {
      title: "Save a Signal voice message and translate it",
      numbered: true,
      steps: [
        {
          heading: "On iPhone",
          items: [
            "Open the chat and tap the contact name to open the chat settings.",
            "Choose All Media, then the Audio tab.",
            "Select the voice message and tap the share icon, then Save Audio. A quicker way is to press and hold the message in the chat, tap the share icon and choose Save Items.",
            "Open the saved audio in the Files app, tap Share and choose ReplyLingo.",
          ],
        },
        {
          heading: "On Android",
          items: [
            "Open the chat, tap the contact name, then tap Shared media.",
            "Select Audio and open the voice message.",
            "Tap the three-dot button, then Save.",
            "Open the saved file in your Files app, tap Share and choose ReplyLingo.",
          ],
        },
      ],
      screenshot: [
        {
          ...APP_SCREEN.translate,
          alt: "ReplyLingo showing the translation of a shared voice message",
          caption: "Share the saved audio and read it in your language.",
        },
      ],
    },
    {
      title: "A word about privacy",
      paragraphs: [
        "Signal chats are end-to-end encrypted. A voice message you save is a normal file on your phone, outside Signal, and when you share it to ReplyLingo it is sent to OpenAI and Google Cloud while it is being transcribed and translated. ReplyLingo keeps no server-side copy afterwards and your history stays on your device, but if the content is highly sensitive, think before you share it.",
      ],
    },
    {
      title: "What does not work",
      bullets: [
        "The saved audio is a file, so ReplyLingo can only translate it as a recording. Signal does not state which audio format it saves; if a file does not open in ReplyLingo, tell the sender to resend it as a WhatsApp or Telegram voice message.",
        "ReplyLingo works with clips of about three minutes. A longer file is cut to the first three minutes or declined, depending on the format.",
        "On iPhone ReplyLingo takes one file at a time, so translate several messages one after the other.",
      ],
    },
  ],
  images: [],
  faqs: [
    {
      q: "Can Signal translate voice messages?",
      a: "No. Signal's Support Center describes no translation or transcription for voice messages. Save the audio and translate it with ReplyLingo.",
    },
    {
      q: "How do I save a voice message in Signal?",
      a: "On iPhone: chat settings, All Media, Audio, select it, then the share icon and Save Audio. On Android: contact name, Shared media, Audio, open it, three-dot button, Save.",
    },
    {
      q: "Is it safe to translate private Signal chats?",
      a: "A saved voice message is outside Signal's encryption, and ReplyLingo sends the audio to OpenAI and Google Cloud while it processes the translation. ReplyLingo keeps no server-side copy afterwards. Do not share anything you would not want processed this way.",
    },
    {
      q: "Does it work on both iPhone and Android?",
      a: "Yes. Signal's save steps differ slightly on each, and ReplyLingo is on the App Store and Google Play.",
    },
    {
      q: "Can I reply to a Signal voice message in the other person's language?",
      a: "Yes. Record your answer in ReplyLingo, preview the translated voice, then share the audio into the Signal chat.",
    },
  ],
  related: [
    {
      to: "/how-to-translate-a-voice-message",
      label: "How to translate a voice message from any app",
    },
    { to: "/translate-whatsapp-voice-message", label: "How to translate a WhatsApp voice message" },
    {
      to: "/reply-to-voice-message-in-another-language",
      label: "Reply to a voice message in another language",
    },
    { to: "/translate-telegram-voice-message", label: "Translate Telegram voice messages" },
    { to: "/translate-audio-file-or-voice-memo", label: "Translate an audio file or a voice memo" },
  ],
  ctaTitle: "Understand your next Signal voice message",
};

export const Route = createFileRoute("/translate-signal-voice-message")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
