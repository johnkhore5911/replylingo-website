import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/whatsapp-voice-message-to-text",
  title: "WhatsApp Voice Message to Text (and Translate It)",
  description:
    "Turn a WhatsApp voice message into text with WhatsApp's own transcripts, or share it to ReplyLingo to read it in your language, not just transcribe it.",
  breadcrumb: "WhatsApp Voice Message to Text",
  eyebrow: "Guide",
  heading: "How to Turn a WhatsApp Voice Message into Text (and Translate It)",
  subtitle:
    "Don't want to play the audio, or can't understand the language? Here are the two ways to read a voice note as text, and when to use each.",
  lastUpdated: "Last updated: October 2026",
  published: "2026-10-22",
  modified: "2026-10-22",
  shortAnswer:
    "To turn a WhatsApp voice message into text, turn on WhatsApp's Voice Message Transcripts, or share the voice note to ReplyLingo. WhatsApp's transcript stays in the language that was spoken, while ReplyLingo gives you the original wording and a translation into your language.",
  howTo: {
    name: "How to turn a WhatsApp voice message into text and translate it",
    steps: [
      "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
      "In WhatsApp, long-press the voice message and tap Share.",
      "Choose ReplyLingo from the share sheet.",
      "Wait a few seconds while ReplyLingo detects the language and transcribes the voice message.",
      "Read the translation in your language, or tap Show original to read the transcript in the language that was spoken.",
    ],
  },
  sections: [
    {
      title: "Option 1: WhatsApp's built-in Voice Message Transcripts",
      paragraphs: [
        "WhatsApp can add a text transcript under a voice message, so you can read it instead of playing it. It is free and built in, and it is the right choice when you simply want to read voice notes in a language you already understand.",
      ],
      numbered: true,
      steps: [
        {
          heading: "How to turn it on",
          items: [
            "Open WhatsApp Settings and tap Chats.",
            "Tap Voice Message Transcripts and turn it on.",
            "Choose your transcript language from the list.",
            "New voice messages now show a transcript under the audio.",
          ],
        },
      ],
      links: [
        {
          to: "/whatsapp-voice-message-transcripts",
          label: "Full guide: WhatsApp Voice Message Transcripts, explained",
        },
      ],
    },
    {
      title: "What the built-in transcript can't do",
      bullets: [
        "It writes the text in the same language that was spoken. A Portuguese voice note gets a Portuguese transcript, so it doesn't help if you can't read Portuguese.",
        "It covers only a limited set of languages, so a voice note in an unsupported language may get no transcript at all.",
        "It applies to new voice messages after you turn it on, not to older ones.",
        "It gives you no way to answer by voice in the other person's language.",
      ],
    },
    {
      title: "Option 2: Share the voice message to ReplyLingo",
      paragraphs: [
        "ReplyLingo is built for the case where reading the transcript isn't enough because you don't speak the language. It works from the share menu, on both iPhone and Android, so it also works for voice notes you received before you installed it.",
      ],
      numbered: true,
      steps: [
        {
          heading: "Five steps",
          items: [
            "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
            "In WhatsApp, long-press the voice message and tap Share.",
            "Choose ReplyLingo from the share sheet.",
            "Wait a few seconds while ReplyLingo detects the language and transcribes the voice message.",
            "Read the translation in your language, or tap Show original to read the transcript in the language that was spoken.",
          ],
        },
      ],
      screenshot: [
        {
          ...APP_SCREEN.translate,
          alt: "ReplyLingo showing the text of a WhatsApp voice message with a Show original link and a Play Translation button",
          caption: "The text of the voice note, with the original one tap away.",
        },
        {
          ...APP_SCREEN.history,
          alt: "ReplyLingo History screen listing past voice message translations",
          caption: "Past voice notes stay in History on your device.",
        },
      ],
    },
    {
      title: "Original text or translation: which one do you get?",
      paragraphs: [
        "ReplyLingo shows the translation in your language first. Tap Show original to switch to the transcript in the language the sender spoke. That is useful when you want to paste the original wording into a translator you trust, or show it to someone who speaks that language.",
        "Past voice notes stay in the History tab on your device, so you can come back to the text later. The History screen also has a Copy Transcript option.",
      ],
    },
    {
      title: "Tips for an accurate transcript",
      bullets: [
        "Voice notes of up to about three minutes work best. If a voice note is longer, ReplyLingo translates the first three minutes and tells you so.",
        "Background noise, music and several people talking at once lower accuracy for every speech-to-text tool, including WhatsApp's own.",
        "Names, places and slang are the most likely things to come out wrong. Double-check anything important, such as an address, a date or an amount of money.",
        "If you only need text in a language you already read, WhatsApp's built-in transcripts may be all you need.",
      ],
    },
  ],
  table: {
    title: "WhatsApp transcripts vs ReplyLingo",
    minWidth: "30rem",
    headers: ["", "WhatsApp Voice Message Transcripts", "ReplyLingo"],
    rows: [
      ["Text of the voice note", "Yes, for supported languages", "Yes, original and translated"],
      ["Translates into your language", "No", "Yes"],
      ["Languages", "A limited set", "100+, detected automatically"],
      ["Works on older voice notes", "No, only new ones after you turn it on", "Yes, share any voice note"],
      ["Voice reply in their language", "No", "Yes"],
      ["Price", "Free, built into WhatsApp", "Free to start, Pro for more"],
    ],
  },
  images: [],
  faqs: [
    {
      q: "Can WhatsApp turn a voice message into text?",
      a: "Yes. WhatsApp has a feature called Voice Message Transcripts that shows a text version under a voice note. It works for a limited set of languages and writes the text in the same language that was spoken.",
    },
    {
      q: "How do I transcribe a WhatsApp voice message I received in another language?",
      a: "Long-press the voice message, tap Share and choose ReplyLingo. It detects the language, transcribes the audio and translates it into your language. Tap Show original to read the transcript in the original language.",
    },
    {
      q: "Can I get a transcript of an old voice message?",
      a: "WhatsApp's transcripts only apply to voice messages received after you turn the feature on. With ReplyLingo you can share any voice note you still have in the chat, old or new.",
    },
    {
      q: "Is there a limit on how long the voice message can be?",
      a: "ReplyLingo works best with voice messages of up to about three minutes. For a longer one it translates the first three minutes and tells you that it did.",
    },
    {
      q: "Does it work on Android and iPhone?",
      a: "Yes. ReplyLingo is on the App Store and Google Play and works through the normal Share menu of WhatsApp on both.",
    },
    {
      q: "Is it private?",
      a: "Your conversation history stays on your device, and ReplyLingo doesn't keep a server-side copy of your audio, transcripts or translations. The audio is sent to AI providers (OpenAI and Google Cloud) only while your translation is processed. See the privacy policy for details.",
    },
  ],
  related: [
    {
      to: "/whatsapp-voice-message-transcripts",
      label: "WhatsApp Voice Message Transcripts, explained",
    },
    {
      to: "/can-whatsapp-translate-voice-messages",
      label: "Can WhatsApp translate voice messages?",
    },
    {
      to: "/translate-whatsapp-voice-message",
      label: "How to translate a WhatsApp voice message",
    },
    {
      to: "/how-to-translate-a-voice-message",
      label: "How to translate a voice message from any app",
    },
  ],
  ctaTitle: "Read your next voice message instead of playing it",
};

export const Route = createFileRoute("/whatsapp-voice-message-to-text")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
