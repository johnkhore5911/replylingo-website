import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/translator-for-long-distance-relationship",
  title: "Translator for a Long-Distance Relationship (Voice Notes)",
  description:
    "Dating someone who speaks another language? Understand their voice notes and answer by voice in their language with ReplyLingo, a voice message translator.",
  breadcrumb: "Translator for a Long-Distance Relationship",
  eyebrow: "Guide",
  heading: "A Translator for a Long-Distance Relationship with a Language Gap",
  subtitle:
    "Voice notes are how most long-distance couples stay close. Here is how to keep sending them when you and your partner don't share a first language.",
  lastUpdated: "Last updated: October 2026",
  published: "2026-10-22",
  modified: "2026-10-22",
  shortAnswer:
    "If your long-distance partner speaks another language, the easiest way to keep exchanging voice notes is to share each one to ReplyLingo. It transcribes it, translates it into your language and reads it aloud, and you answer by voice in your own language while the app speaks it in theirs.",
  howTo: {
    name: "How to exchange voice notes with a long-distance partner who speaks another language",
    steps: [
      "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
      "When your partner sends a voice note, long-press it in WhatsApp (or your chat app) and share it to ReplyLingo.",
      "Read the translation and listen to it in your language.",
      "Record your reply in your own language. ReplyLingo translates it and speaks it in your partner's language.",
      "Send the translated voice message back to your partner in the same chat.",
    ],
  },
  sections: [
    {
      title: "Why voice notes matter in a long-distance relationship",
      paragraphs: [
        "Texts are quick, but a voice note carries tone, laughter and the little pauses that make someone sound like themselves. When you live in different time zones, voice notes also let each of you reply when it suits you, instead of trying to find a time for a call.",
        "The problem starts when you don't share a first language. A voice note you can't fully understand is frustrating, and typing a reply and running it through a translator feels cold compared with just talking.",
      ],
    },
    {
      title: "How ReplyLingo works for long-distance couples",
      numbered: true,
      steps: [
        {
          heading: "A normal day of voice notes",
          items: [
            "Your partner sends you a voice note in their language.",
            "You share it to ReplyLingo from the chat. It detects the language, so you never have to ask what they spoke.",
            "You read the translation, listen to it in your language, and tap Show original if you want to see their exact words.",
            "You record your answer in your own language, out loud, the way you would normally talk to them.",
            "ReplyLingo translates it and speaks it in your partner's language. You send that voice message back in the chat.",
          ],
        },
      ],
      screenshot: [
        {
          ...APP_SCREEN.translate,
          alt: "ReplyLingo showing a translated voice note from a partner with a Play Translation button",
          caption: "Understand their voice note in seconds.",
        },
        {
          ...APP_SCREEN.record,
          alt: "Recording a voice reply in ReplyLingo to send to a partner in their language",
          caption: "Answer in your own language.",
        },
      ],
    },
    {
      title: "What it is, and what it isn't",
      bullets: [
        "It is a translator for the voice notes you already send on WhatsApp, Telegram and similar apps. Your chat stays where it is.",
        "The spoken reply uses a computer-generated voice. Your partner hears an answer in their language, not a recording of your own voice.",
        "It is not a language course, and it won't replace calls. Many couples use it for the everyday messages and learn each other's language alongside it.",
        "Translations are very good for everyday conversation but not perfect. Pet names, jokes and slang may not carry over exactly, so ask if something sounds odd.",
      ],
    },
    {
      title: "Ideas for using it as a couple",
      bullets: [
        "Send a good-morning and a good-night voice note every day, each in your own language, and read the translation together later.",
        "Tap Show original on a phrase you like and try to say it back to them in their language.",
        "Send a voice note to their parents or friends in their language when you want to be understood without your partner translating for you.",
        "Use the History tab to listen again to a voice note you liked.",
      ],
    },
    {
      title: "Other ways to talk across a language gap, compared",
      table: {
        headers: ["Option", "Best for", "Limit"],
        minWidth: "32rem",
        rows: [
          [
            "Typing and a text translator",
            "Short text messages",
            "No voice, and you have to copy and paste between apps",
          ],
          [
            "WhatsApp message translation",
            "Typed WhatsApp messages",
            "Doesn't translate voice notes",
          ],
          [
            "Live translation on one phone",
            "Face-to-face conversations",
            "Not made for voice notes you received earlier",
          ],
          [
            "ReplyLingo",
            "Voice notes, in both directions",
            "Needs an internet connection and a share step for each voice note",
          ],
        ],
      },
    },
  ],
  images: [],
  faqs: [
    {
      q: "Is there a translator for a long-distance relationship?",
      a: "Yes. ReplyLingo translates the voice notes you exchange with a partner who speaks another language. You share their voice note to the app, read and hear it in your language, and reply by voice in your language, which the app speaks in theirs.",
    },
    {
      q: "Will my partner hear my own voice?",
      a: "No. The translated reply is spoken by a computer-generated voice in your partner's language. It is a real voice message they can play in the chat, but it is not a recording of you.",
    },
    {
      q: "Does my partner need to install the app?",
      a: "No. Your partner keeps sending voice notes the way they always do, and receives your replies as normal voice messages in their language. Only you need ReplyLingo.",
    },
    {
      q: "Which languages does it support?",
      a: "ReplyLingo supports 100+ languages and detects the spoken language automatically. Voice replies are available in 55 of them; in the others you get the translated text.",
    },
    {
      q: "Is it free?",
      a: "ReplyLingo is free to start, with 3 free translations, reset every week, and no payment details needed. A Pro subscription removes the limit. The current price is shown in the app.",
    },
    {
      q: "Is it private enough for personal messages?",
      a: "Your conversation history stays on your device, and ReplyLingo doesn't keep a server-side copy of your audio, transcripts or translations. The audio is sent to AI providers (OpenAI and Google Cloud) only while your translation is processed. See the privacy policy for details.",
    },
  ],
  related: [
    {
      to: "/voice-message-translator-for-couples",
      label: "Voice message translator for couples",
    },
    {
      to: "/reply-to-voice-message-in-another-language",
      label: "Reply to a voice message in another language",
    },
    {
      to: "/voice-message-translator-for-family",
      label: "Voice message translator for family",
    },
    {
      to: "/understand-voice-message-in-another-language",
      label: "Understand a voice message in another language",
    },
  ],
  ctaTitle: "Keep the voice notes going, in two languages",
};

export const Route = createFileRoute("/translator-for-long-distance-relationship")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
