import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";
import { hreflangSet } from "../content/i18n";
import { absoluteUrl } from "../lib/site";

const config: GuideConfig = {
  path: "/translate-ukrainian-voice-message",
  title: "Translate a Ukrainian Voice Message — ReplyLingo",
  description:
    "Translate a Ukrainian or Russian voice message into English, Polish, German or 100+ languages. Share it into ReplyLingo and reply by voice.",
  breadcrumb: "Translate a Ukrainian Voice Message",
  eyebrow: "Guide",
  heading: "Translate a Ukrainian voice message",
  subtitle:
    "For employers, landlords, teachers, hosts, colleagues and friends who get voice notes in Ukrainian or Russian and need to understand and answer them.",
  shortAnswer:
    "To translate a Ukrainian voice message, share the voice note from WhatsApp, Telegram, Viber or any app into ReplyLingo, an app for iPhone and Android that is free to start. ReplyLingo detects whether it is Ukrainian or Russian, transcribes it, translates it into your language (English, Polish, German or 100+ others, with voice replies in 55 of them) and reads the translation aloud. You can then record a reply in your own language and ReplyLingo speaks it in Ukrainian.",
  sections: [
    {
      title: "Why Ukrainian voice notes are hard to deal with",
      paragraphs: [
        "Many people now work, study or live alongside Ukrainian speakers, and a lot of everyday coordination happens through voice notes on Telegram, Viber and WhatsApp. If you don't read Cyrillic, even a transcript doesn't help, and typing out what you hear isn't possible.",
        "What you need is the audio turned straight into your own language, written and spoken, plus an easy way to answer so the other person hears you in Ukrainian.",
      ],
    },
    {
      title: "How to translate a Ukrainian voice message",
      numbered: true,
      steps: [
        {
          heading: "Understand it",
          items: [
            "Download ReplyLingo from the App Store or Google Play. No sign-up needed: continue as a guest.",
            "Press and hold the voice message in Telegram, Viber, WhatsApp or any app, then tap Share or Forward.",
            "Choose ReplyLingo from your phone's share sheet.",
            "ReplyLingo detects Ukrainian or Russian automatically, so you don't have to know which it is.",
            "Read the transcript and listen to the translation in your language.",
          ],
        },
        {
          heading: "Reply in Ukrainian",
          items: [
            "Record your reply in your own language.",
            "ReplyLingo translates it and speaks it in Ukrainian.",
            "Send the audio back through the same chat from your share sheet.",
          ],
        },
      ],
      screenshot: [
        {
          ...APP_SCREEN.translate,
          alt: "ReplyLingo translating a Ukrainian voice message with the language detected automatically",
          caption: "Ukrainian or Russian is detected for you.",
        },
        {
          ...APP_SCREEN.record,
          alt: "Recording a reply in ReplyLingo that is spoken back in Ukrainian",
          caption: "Answer in your language, they hear Ukrainian.",
        },
      ],
    },
    {
      title: "Who this helps",
      bullets: [
        "Employers and managers with Ukrainian staff who send updates by voice.",
        "Landlords, host families and neighbours.",
        "Teachers and schools talking to Ukrainian parents.",
        "Friends, partners and colleagues who would rather talk than type.",
      ],
    },
    {
      title: "Accuracy and privacy",
      paragraphs: [
        "ReplyLingo uses modern AI speech recognition and translation and handles natural, conversational speech well. Background noise or a mix of Ukrainian and Russian in one message can lower accuracy, so confirm important details such as dates, addresses or amounts.",
        "Your conversation history stays on your device. ReplyLingo doesn't keep a server-side copy of your audio, transcripts or translations; voice data goes to OpenAI and Google Cloud only while a translation is being processed.",
      ],
    },
  ],
  table: {
    title: "Ways to understand a Ukrainian voice message",
    headers: ["Option", "Translates the audio?", "Spoken translation?", "Reply in Ukrainian?"],
    rows: [
      ["ReplyLingo", "Yes, into 100+ languages", "Yes", "Yes, by voice"],
      ["Messaging app transcription", "No, Ukrainian text only", "No", "No"],
      ["Google Translate", "Only if you type it out", "For typed text", "Typed text only"],
    ],
  },
  images: [
    {
      src: "/screenshots/understand-every-voice-message.webp",
      alt: "ReplyLingo showing a transcript and translation of a Ukrainian voice message",
    },
    {
      src: "/screenshots/reply-in-your-own-language.webp",
      alt: "Recording a reply in ReplyLingo that is translated into Ukrainian",
    },
  ],
  faqs: [
    {
      q: "Is there an app to translate Ukrainian voice messages?",
      a: "Yes. ReplyLingo for iPhone and Android translates Ukrainian voice messages from Telegram, Viber, WhatsApp and any app that can share audio, into English, Polish, German and 100+ other languages, and lets you reply by voice in Ukrainian.",
    },
    {
      q: "Does it also work for Russian voice messages?",
      a: "Yes. ReplyLingo detects the spoken language automatically, so Ukrainian and Russian voice messages both work.",
    },
    {
      q: "Can I reply in Ukrainian without speaking it?",
      a: "Yes. Record your reply in your own language and ReplyLingo translates it and speaks it in Ukrainian.",
    },
    {
      q: "Is it free?",
      a: "ReplyLingo is free to start with 3 free translations, reset every week. A Pro subscription removes the limit.",
    },
  ],
  related: [
    { to: "/translate-voice-messages-any-app", label: "Translate a voice message from any app" },
    { to: "/translate-telegram-voice-message", label: "Translate Telegram voice messages" },
    {
      to: "/translate-russian-voice-message-to-english",
      label: "Translate a Russian voice message to English",
    },
    {
      to: "/translate-polish-voice-message-to-english",
      label: "Translate a Polish voice message to English",
    },
    {
      to: "/voice-message-translator-for-business",
      label: "Voice message translator for work",
    },
  ],
  ctaTitle: "Understand every Ukrainian voice note",
};

export const Route = createFileRoute("/translate-ukrainian-voice-message")({
  head: () => {
    const head = guideHead(config);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, "/translate-ukrainian-voice-message")],
    };
  },
  component: () => <GuideTemplate config={config} />,
});
