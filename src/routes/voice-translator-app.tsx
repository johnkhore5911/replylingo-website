import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/voice-translator-app",
  title: "Voice Translator App: Translate Voice in 100+ Languages",
  description:
    "A voice translator app that turns a voice message into your language and lets you reply by voice in theirs. 100+ languages, iPhone and Android, free.",
  breadcrumb: "Voice Translator App",
  eyebrow: "Guide",
  heading: "Voice Translator App: Understand and Answer in Any Language",
  subtitle:
    "A voice translator that works on the audio you already receive: it listens, translates, reads the result aloud and speaks your answer in the other person's language.",
  lastUpdated: "Last updated: November 2026",
  published: "2026-11-06",
  modified: "2026-11-06",
  shortAnswer:
    "ReplyLingo is a voice translator app for iPhone and Android: share a voice message into it and it transcribes the speech, translates it into your language and reads it aloud, usually in a few seconds. Then you record your answer in your own language and it speaks the translation in theirs. It translates into 100+ languages, with voice replies in 55, and it is free to try.",
  howTo: {
    name: "How to translate a voice message with a voice translator app",
    steps: [
      "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
      "In your chat app, long-press the voice message and tap Share, then choose ReplyLingo.",
      "Read the transcript and listen to the translation in your language.",
      "Record your reply in your own language and play the preview of the translated voice.",
      "Send the translated voice message back from your share sheet.",
    ],
  },
  sections: [
    {
      title: "What this voice translator does",
      paragraphs: [
        "Most translators start from typed text. A voice translator starts from sound: the speech has to be recognised, translated and, ideally, spoken back. ReplyLingo does the three steps in one pass, so you do not type anything and you do not paste text between apps.",
        "It is built around recorded voice messages, the kind people send on WhatsApp, Telegram and similar apps, rather than live interpreting. That focus is why it can reply for you as well: the answer you record is translated and returned as a voice message.",
      ],
    },
    {
      title: "How to use it, step by step",
      numbered: true,
      steps: [
        {
          heading: "Understand a voice message",
          items: [
            "Install ReplyLingo from the App Store or Google Play. You can continue as a guest.",
            "In the chat, long-press the voice message and tap Share, then pick ReplyLingo.",
            "The spoken language is detected for you. Read the transcript and listen to the translation.",
            "Tap Show original if you want to see the words in the language that was spoken.",
          ],
        },
        {
          heading: "Answer by voice",
          items: [
            "Record your reply in your own language, at a normal pace.",
            "ReplyLingo translates it and speaks it in the sender's language. Play the preview first.",
            "Send the voice message back in the same chat from your share sheet.",
          ],
        },
        {
          heading: "Start a conversation yourself",
          items: [
            "Open the Record tab and choose the language the other person speaks.",
            "Record what you want to say in your language.",
            "Send the translated voice message to any chat.",
          ],
        },
      ],
      screenshot: [
        {
          ...APP_SCREEN.translate,
          alt: "ReplyLingo voice translator showing a translated voice message with a Play Translation button",
          caption: "Share a voice message in and hear it in your language.",
        },
        {
          ...APP_SCREEN.record,
          alt: "Recording a voice reply in ReplyLingo to be translated and spoken in another language",
          caption: "Record your reply in your language.",
        },
      ],
    },
    {
      title: "What it does and does not cover",
      table: {
        minWidth: "34rem",
        headers: ["You want to", "ReplyLingo", "Typical alternative"],
        rows: [
          [
            "Understand a voice note you received",
            "Yes, share it in",
            "Type it out, then use a text translator",
          ],
          [
            "Answer with a voice message",
            "Yes, in the sender's language (55 voice languages)",
            "Type the reply and send text",
          ],
          [
            "Interpret a live face-to-face conversation",
            "Not its purpose",
            "A conversation mode in a general translator",
          ],
          ["Translate a phone call as it happens", "No", "Not supported by ReplyLingo"],
        ],
      },
    },
    {
      title: "Limits worth knowing",
      bullets: [
        "The spoken translation is a computer-generated voice, not a recording of your own voice.",
        "It works best on voice messages of up to about three minutes. Longer ones are cut to the first three minutes.",
        "Background noise lowers accuracy, as with any speech recognition. Check names, numbers and addresses.",
        "It needs an internet connection to translate and record. Past translations in History can be replayed offline.",
      ],
    },
    {
      title: "Free to try, and what happens next",
      paragraphs: [
        "ReplyLingo starts free with 3 free translations, reset every week, and no payment details are needed to start. A Pro subscription removes the limit, and new subscribers get a 3-day free trial. The current price is shown in the app before you subscribe.",
      ],
      links: [
        { to: "/pricing", label: "Pricing and the free trial" },
        { to: "/languages", label: "Languages ReplyLingo supports" },
      ],
    },
  ],
  images: [],
  faqs: [
    {
      q: "What is the best voice translator app for voice messages?",
      a: "It depends on the job. For understanding a voice note you received and answering it by voice in the sender's language, ReplyLingo is built for exactly that. For live face-to-face interpreting, use a general translator with a conversation mode.",
    },
    {
      q: "How many languages does the voice translator support?",
      a: "ReplyLingo translates into 100+ languages and detects the spoken language automatically. Voice replies are available in 55 of them; in the others you get the translated text.",
    },
    {
      q: "Can it translate my voice as I speak?",
      a: "It translates a recorded message. You speak, stop, and get the translated voice message to preview and send. It is not a live interpreter for a conversation that is happening right now.",
    },
    {
      q: "Does the other person need the app?",
      a: "No. They receive an ordinary voice message in their language in the chat app they already use. Only you need ReplyLingo.",
    },
    {
      q: "Is the voice translator free?",
      a: "You can start free with 3 free translations, reset every week. A Pro subscription removes the limit, and new subscribers get a 3-day free trial.",
    },
    {
      q: "Is my voice kept?",
      a: "Your conversation history stays on your device and ReplyLingo keeps no server-side copy of your audio, transcripts or translations. The audio goes to OpenAI and Google Cloud only while the translation is processed.",
    },
  ],
  related: [
    {
      to: "/voice-message-translator-app-iphone-android",
      label: "Voice message translator for iPhone and Android",
    },
    {
      to: "/how-to-translate-a-voice-message",
      label: "How to translate a voice message from any app",
    },
    {
      to: "/reply-to-voice-message-in-another-language",
      label: "Reply to a voice message in another language",
    },
    { to: "/free-voice-message-translator-app", label: "Free voice message translator app" },
  ],
  ctaTitle: "Try the voice translator on your next voice message",
};

export const Route = createFileRoute("/voice-translator-app")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
