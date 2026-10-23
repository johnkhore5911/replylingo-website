import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/translate-audio-file-or-voice-memo",
  title: "Translate a Voice Memo or Audio File — ReplyLingo",
  description:
    "Translate a voice memo or short audio file on iPhone or Android: share it from Voice Memos, Files or a recorder app to ReplyLingo. Formats and limits.",
  breadcrumb: "Translate a Voice Memo or Audio File",
  eyebrow: "Guide",
  heading: "How to translate a voice memo or an audio file",
  subtitle:
    "A recording from Voice Memos, a recorder app, an email attachment or your files can go straight into ReplyLingo. Here is how, and what the limits are.",
  lastUpdated: "Last updated: October 2026",
  note: "Based on Apple, Google and Samsung help pages as read in October 2026.",
  published: "2026-10-23",
  modified: "2026-10-23",
  shortAnswer:
    "Yes. Open the recording in Voice Memos, Files or your recorder app, tap Share and choose ReplyLingo, and it transcribes the audio and translates it into your language in a few seconds. It is built for short clips of up to about three minutes, and a Voice Memos recording longer than three minutes has to be trimmed first.",
  howTo: {
    name: "How to translate a voice memo or audio file with ReplyLingo",
    steps: [
      "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
      "Find the recording: Voice Memos or Files on iPhone, or your recorder app or Files on Android.",
      "Tap Share on the recording and choose ReplyLingo. On iPhone share one file at a time.",
      "Wait a few seconds while ReplyLingo detects the language, transcribes the audio and translates it.",
      "Read the transcript, listen to the translation, and optionally record a reply.",
    ],
  },
  sections: [
    {
      title: "Step by step on iPhone",
      numbered: true,
      steps: [
        {
          heading: "From Voice Memos",
          items: [
            "Open Voice Memos and tap the recording you want to translate.",
            "Tap the More button, then Share.",
            "Tap Options and choose Rendered, which creates a single .m4a file.",
            "Choose ReplyLingo in the share sheet.",
          ],
        },
        {
          heading: "From the Files app or an email",
          items: [
            "Open the audio file in Files, or open the attachment in your email.",
            "Tap Share, or touch and hold the file and choose Share.",
            "Choose ReplyLingo. Only one file can be shared at a time.",
          ],
        },
      ],
      screenshot: [
        {
          ...APP_SCREEN.translate,
          alt: "ReplyLingo showing the translation of a shared audio recording",
          caption: "Share the recording, then read and hear the translation.",
        },
      ],
    },
    {
      title: "Step by step on Android",
      numbered: true,
      steps: [
        {
          heading: "From a recorder app",
          items: [
            "In Google Recorder, touch and hold the recording, tap Share File and pick Audio, then choose ReplyLingo.",
            "In Samsung Voice Recorder, touch and hold the recording, tap Share, choose Voice file, then pick ReplyLingo. Menu names vary by phone model.",
          ],
        },
        {
          heading: "From Files or an email",
          items: [
            "Open the audio file in your Files app, or the attachment in your email.",
            "Tap Share and choose ReplyLingo.",
          ],
        },
      ],
    },
    {
      title: "Formats and limits",
      bullets: [
        "ReplyLingo receives audio files shared from other apps: on Android any app that shares an audio file, on iPhone a single file at a time.",
        "Length: about three minutes. WAV, MP3 and Ogg recordings longer than that are translated up to the first three minutes. A longer .m4a, which is what Voice Memos creates, is declined with a message to keep it under three minutes, so trim it first.",
        "To trim on iPhone, open the recording in Voice Memos and use Edit.",
        "Size: a file larger than about 15 MB is not accepted.",
        "Not for meetings or lectures. ReplyLingo is made for voice messages and short recordings, not for hour-long transcripts.",
      ],
    },
    {
      title: "What your phone already does",
      paragraphs: [
        "Voice Memos on iPhone 12 or later can transcribe a recording in a limited list of languages and not in every country, and Google Recorder offers a transcript on supported Pixel phones. Both give you text in the language spoken. They do not translate, which is the part ReplyLingo adds.",
      ],
    },
  ],
  images: [],
  faqs: [
    {
      q: "Can I translate a voice memo from my iPhone?",
      a: "Yes. Open the recording in Voice Memos, tap More, then Share, and choose ReplyLingo. If it is longer than three minutes, trim it first.",
    },
    {
      q: "Which audio formats work?",
      a: "ReplyLingo accepts audio files shared from other apps, such as .m4a from Voice Memos, MP3, WAV and the Ogg files WhatsApp uses. A format that cannot be read may be declined.",
    },
    {
      q: "How long can the recording be?",
      a: "About three minutes. For WAV, MP3 and Ogg the first three minutes are translated. A longer m4a is not accepted until you trim it.",
    },
    {
      q: "Can I translate an audio file that came by email or sits in Files?",
      a: "Yes. Open the file, tap Share and choose ReplyLingo. On iPhone share one file at a time.",
    },
    {
      q: "Does Voice Memos translate recordings?",
      a: "No. Voice Memos can show a transcript on supported iPhones, in the language spoken. ReplyLingo adds the translation and a spoken version.",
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
    { to: "/translate-voice-message-on-iphone", label: "Translate a voice message on iPhone" },
    { to: "/translate-signal-voice-message", label: "Translate a Signal voice message" },
  ],
  ctaTitle: "Translate your next recording",
};

export const Route = createFileRoute("/translate-audio-file-or-voice-memo")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
