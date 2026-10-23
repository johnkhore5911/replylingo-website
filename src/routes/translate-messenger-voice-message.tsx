import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/translate-messenger-voice-message",
  title: "Translate Facebook Messenger Voice Messages — ReplyLingo",
  description:
    "Messenger can transcribe a voice message but not translate it. What the app offers, and how to translate a Messenger voice message with ReplyLingo.",
  breadcrumb: "Translate Messenger Voice Messages",
  eyebrow: "Guide",
  heading: "How to translate a Facebook Messenger voice message",
  subtitle:
    "Messenger has a Transcribe option for voice messages, but it stays in the language spoken. Here is what it covers and how to get a translation.",
  lastUpdated: "Last updated: October 2026",
  note: "Based on Messenger's Help Center as read in October 2026.",
  published: "2026-10-23",
  modified: "2026-10-23",
  shortAnswer:
    "Yes, with a workaround. Messenger can transcribe a voice message you received (touch and hold it, then tap Transcribe) but it does not translate it, and its Help Center describes no Save or Share-to-other-apps option for voice messages. To translate one with ReplyLingo, get the audio as a file: ask for it again through WhatsApp or Telegram, or record it with your phone's voice recorder while it plays.",
  howTo: {
    name: "How to translate a Facebook Messenger voice message with ReplyLingo",
    steps: [
      "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
      "Ask the sender to send the voice message again through WhatsApp or Telegram, or as an audio file.",
      "If that is not possible, play the Messenger voice message with the volume up and record it with Voice Memos or your Android recorder app.",
      "Open the message or recording, tap Share and choose ReplyLingo.",
      "Read the transcript, listen to the translation, and record a reply in your own language if you want to answer by voice.",
    ],
  },
  sections: [
    {
      title: "What Messenger does with voice messages",
      bullets: [
        "Transcribe: touch and hold a voice message you received and tap Transcribe. The text appears below it and only you see it. The feature is rolled out gradually, so it may be missing on your phone.",
        "Languages: Messenger's Help Center lists a set of languages for transcripts, including English, Spanish, French, German, Italian, Portuguese, Polish, Turkish, Dutch and Russian. Ukrainian was not on the list when we checked.",
        "Privacy: Meta says a voice message you transcribe is shared with Meta to produce the text, including in end-to-end encrypted chats.",
        "Forward: touch and hold a message, tap More, then Forward. This sends it to another Messenger chat only. It does not give you an audio file.",
        "Saving: we found no Messenger Help Center article about saving a received voice message to your phone.",
      ],
    },
    {
      title: "Translate a Messenger voice message with ReplyLingo",
      numbered: true,
      steps: [
        {
          heading: "Option 1: the sender uses another app",
          items: [
            "Ask the sender to record it again in WhatsApp or Telegram, or to send it as an audio file.",
            "Touch and hold the message there, tap Share and choose ReplyLingo.",
            "ReplyLingo detects the language, transcribes it and plays the translation.",
          ],
        },
        {
          heading: "Option 2, iPhone: record the playback",
          items: [
            "Play the Messenger voice message with the volume up.",
            "Record it with the Voice Memos app in a quiet room.",
            "Open the recording in Voice Memos, tap More, then Share, and choose ReplyLingo.",
          ],
        },
        {
          heading: "Option 2, Android: record the playback",
          items: [
            "Play the voice message in Messenger with the volume up.",
            "Record it with Google Recorder, Samsung Voice Recorder or another recorder app.",
            "Touch and hold the recording, tap Share and choose ReplyLingo (in Google Recorder: Share File, then Audio).",
          ],
        },
      ],
      screenshot: [
        {
          ...APP_SCREEN.translate,
          alt: "ReplyLingo showing a translated voice message and a Play Translation button",
          caption: "Share the audio in and get it in your language.",
        },
      ],
    },
    {
      title: "Limits to know about",
      bullets: [
        "Recording from a speaker adds room noise, which lowers accuracy. Check names, numbers and places with the sender.",
        "ReplyLingo works with clips of up to about three minutes. Longer files are cut to the first three minutes, or not accepted for some recording formats.",
        "On iPhone ReplyLingo takes one audio file at a time.",
        "Messenger's audio messages are not available for every account, so the steps above depend on what your app shows.",
      ],
    },
    {
      title: "Transcript or translation: which do you need?",
      paragraphs: [
        "If you can read the language the person spoke, Messenger's Transcribe may be all you need. If you cannot, a transcript in the same language leaves you where you started. ReplyLingo writes out the speech, translates it into your language and reads it aloud, and it can also turn your answer into a voice message in theirs.",
      ],
      links: [
        { to: "/translate-voice-messages-any-app", label: "Translate voice messages from any app" },
      ],
    },
  ],
  images: [],
  faqs: [
    {
      q: "Can Messenger translate voice messages?",
      a: "Messenger transcribes voice messages in a set of languages but its Help Center does not describe translating them. The transcript is in the language spoken.",
    },
    {
      q: "Where is the Transcribe button on Messenger?",
      a: "Open the chat, touch and hold the voice message you received and tap Transcribe. Meta says the feature is being rolled out gradually and is not supported for every language, so it may not show on your phone yet.",
    },
    {
      q: "Can I save a Messenger voice message?",
      a: "We found no Help Center article for it. Forwarding keeps the message inside Messenger. The reliable options are to ask the sender for a copy through another app, or to record the playback.",
    },
    {
      q: "Does it work on iPhone and Android?",
      a: "Yes. ReplyLingo is on the App Store and Google Play and receives audio through the normal share menu. Messenger's Transcribe option is described for both iPhone and Android.",
    },
    {
      q: "Is it private?",
      a: "Your conversation history stays on your device and ReplyLingo keeps no server-side copy of your audio or translations. Audio goes to OpenAI and Google Cloud only while the translation is processed.",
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
    { to: "/translate-instagram-voice-message", label: "Translate an Instagram voice message" },
    { to: "/translate-telegram-voice-message", label: "Translate Telegram voice messages" },
  ],
  ctaTitle: "Understand your next Messenger voice message",
};

export const Route = createFileRoute("/translate-messenger-voice-message")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
