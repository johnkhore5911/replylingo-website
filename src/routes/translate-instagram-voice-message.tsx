import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/translate-instagram-voice-message",
  title: "Translate Instagram Voice Messages (DMs) — ReplyLingo",
  description:
    "Instagram can show a transcript of a DM voice message but can't translate it. What works today, and how to translate one with ReplyLingo.",
  breadcrumb: "Translate Instagram Voice Messages",
  eyebrow: "Guide",
  heading: "How to translate an Instagram voice message",
  subtitle:
    "Instagram turns a voice message in your DMs into text, but only in the language it was spoken. Here is what the app really offers and the practical ways to get a translation.",
  lastUpdated: "Last updated: October 2026",
  note: "Based on Instagram's Help Center as read in October 2026.",
  published: "2026-10-23",
  modified: "2026-10-23",
  shortAnswer:
    "Yes, with a workaround. Instagram does not translate voice messages itself, and its Help Center describes no Share or Save button for a voice message you received, so ReplyLingo needs the audio to reach it as a file: ask the sender to resend it through WhatsApp or Telegram, or record the message with your phone's voice recorder as it plays and share that recording to ReplyLingo.",
  howTo: {
    name: "How to translate an Instagram voice message with ReplyLingo",
    steps: [
      "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
      "Open the Instagram chat and tap play on the voice message, with the phone's volume turned up.",
      "Record it with Voice Memos on iPhone, or Google Recorder or Samsung Voice Recorder on Android, in a quiet room.",
      "Open the recording, tap Share and choose ReplyLingo.",
      "Read the transcript and listen to the translation in your language, then record a reply if you want to answer by voice.",
    ],
  },
  sections: [
    {
      title: "What Instagram does with voice messages",
      bullets: [
        "Transcription: below a voice message there is a View transcription button. It writes out what was said in the same language as the recording.",
        "Translation: Instagram's Translate option (touch and hold a message, then tap Translate) is described by Instagram for text messages, on iPhone and Android. Nothing in the Help Center says it works on voice messages or their transcripts.",
        "Saving or forwarding: Instagram's Help Center has no article that lets you save a received voice message to your phone or share it to another app. Methods you find online that rely on browser tools or extensions are not Instagram features, so we do not recommend them.",
      ],
    },
    {
      title: "Get an Instagram voice message into ReplyLingo",
      numbered: true,
      steps: [
        {
          heading: "Easiest: ask for it again",
          items: [
            "Ask the sender to send the same message through WhatsApp or Telegram, or as an audio file.",
            "Long-press it there, tap Share and choose ReplyLingo.",
            "ReplyLingo detects the language, transcribes it and plays the translation.",
          ],
        },
        {
          heading: "On iPhone: record it as it plays",
          items: [
            "Open the Instagram chat and start the voice message with the volume up.",
            "Record it with the Voice Memos app, in a quiet place with the phone close to the speaker.",
            "In Voice Memos tap the recording, then the More button and Share, and choose ReplyLingo.",
          ],
        },
        {
          heading: "On Android: record it as it plays",
          items: [
            "Play the voice message in Instagram with the volume up.",
            "Record it in a quiet room with your phone's recorder app, such as Google Recorder or Samsung Voice Recorder, or with a second phone.",
            "In the recorder, touch and hold the recording, tap Share and choose ReplyLingo (in Google Recorder pick Share File, then Audio).",
          ],
        },
      ],
      screenshot: [
        {
          ...APP_SCREEN.translate,
          alt: "ReplyLingo showing the translation of a shared voice message with a Play Translation button",
          caption: "Once the audio is shared in, you read and hear it in your language.",
        },
      ],
    },
    {
      title: "What does not work well",
      bullets: [
        "A recording made from the speaker also picks up room noise, so accuracy drops. Names, numbers and addresses are the first things to go wrong; double-check them with the sender.",
        "ReplyLingo handles voice messages of about three minutes. A longer clip is translated up to the first three minutes, or declined for some recording formats, so keep recordings short.",
        "Instagram's own transcript only reads what was said. If you do not read that language, it does not help on its own.",
        "Only record conversations you are part of, and keep other people's voice messages private.",
      ],
    },
    {
      title: "Reply in their language",
      paragraphs: [
        "Once you understand the message, record your answer in your own language inside ReplyLingo. It translates your reply and speaks it in the sender's language, and hands the audio to the share sheet so you can send it back in the chat.",
      ],
      links: [
        {
          to: "/reply-to-voice-message-in-another-language",
          label: "Full guide: reply to a voice message in another language",
        },
      ],
    },
  ],
  images: [],
  faqs: [
    {
      q: "Can Instagram translate a voice message?",
      a: "Not that we can find. Instagram's Translate option is documented for text messages. For voice messages it offers a transcript through View transcription, in the language that was spoken.",
    },
    {
      q: "Does Instagram have a View transcription button for DM voice messages?",
      a: "Yes. Instagram's Help Center says a transcript appears when you tap View transcription below the voice message. It is the same language as the audio and the Help Center does not list the supported languages.",
    },
    {
      q: "Can I download or save an Instagram voice message?",
      a: "Instagram's Help Center does not describe a way to save or share a received voice message. If the sender can resend it through WhatsApp or Telegram, you can share that copy to ReplyLingo.",
    },
    {
      q: "Does the recording method work on iPhone and Android?",
      a: "Yes, as long as your phone can record the sound of the room. It works best in a quiet place, and the translation is only as clear as the recording.",
    },
    {
      q: "Is it private?",
      a: "Your conversation history stays on your device and ReplyLingo keeps no server-side copy of your audio, transcripts or translations. The audio goes to OpenAI and Google Cloud only while your translation is processed.",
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
    {
      to: "/translate-messenger-voice-message",
      label: "Translate a Facebook Messenger voice message",
    },
    {
      to: "/translate-audio-file-or-voice-memo",
      label: "Translate an audio file or a voice memo",
    },
  ],
  ctaTitle: "Understand your next Instagram voice message",
};

export const Route = createFileRoute("/translate-instagram-voice-message")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
