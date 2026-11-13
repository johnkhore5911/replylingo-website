import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/google-translate-vs-replylingo-voice-messages",
  title: "Google Translate vs ReplyLingo for Voice Messages",
  description:
    "Google Translate or ReplyLingo for a voice message you received? An honest comparison of what each does well, where each falls short, and which to use.",
  breadcrumb: "Google Translate vs ReplyLingo",
  eyebrow: "Comparison",
  heading: "Google Translate vs ReplyLingo for voice messages",
  subtitle:
    "Google Translate is a great general translator. A voice note someone already sent you is a different job. Here is where each tool fits.",
  lastUpdated: "Last updated: November 2026",
  note: "We describe Google Translate from public information and our own testing. Its features change, so check the app for what it offers today.",
  published: "2026-11-01",
  modified: "2026-11-01",
  shortAnswer:
    "Use Google Translate for typed text, signs and live back-and-forth conversation. Use ReplyLingo when someone has already sent you a voice message in a language you do not speak: you share the audio to ReplyLingo, read and hear the translation, and reply by voice in the sender's language. We found no way to hand Google Translate an audio file you already received, so with it you would have to type out the words yourself first.",
  sections: [
    {
      title: "What Google Translate does well",
      bullets: [
        "Translating typed or pasted text between a very large number of languages, for free.",
        "Translating text in photos and signs with the camera.",
        "Live conversation between two people on one phone.",
        "Quick lookups of words and phrases.",
      ],
      paragraphs: [
        "If you can type or paste the words you want translated, Google Translate is usually the simplest tool, and it costs nothing.",
      ],
    },
    {
      title: "Where a voice message is different",
      paragraphs: [
        "A voice message from WhatsApp or Telegram is a finished audio file sitting inside another app. To use a text translator on it, you first need the words written down, and if you do not understand the language, you cannot write them down.",
        "Google Translate's speech features are built around live speech into the phone's microphone. We could not find an official Google page describing a way to import an audio file you received, so check its current features before relying on it for this.",
      ],
    },
    {
      title: "What ReplyLingo adds",
      bullets: [
        "It receives the voice message directly from your share sheet, so there is nothing to type or copy.",
        "It detects the spoken language, so you do not have to know what it is.",
        "It writes out the original, translates it into your language and reads the translation aloud.",
        "It lets you record a reply in your own language and speaks it in the sender's language, ready to send back as a voice message.",
      ],
      screenshot: [
        {
          ...APP_SCREEN.translate,
          alt: "ReplyLingo showing a translated voice message with a Play Translation button",
          caption: "Share the voice note, read and hear it.",
        },
        {
          ...APP_SCREEN.record,
          alt: "Recording a voice reply in ReplyLingo that is spoken in the sender's language",
          caption: "Reply by voice in your language.",
        },
      ],
    },
    {
      title: "Side by side",
      table: {
        minWidth: "34rem",
        headers: ["", "Google Translate", "ReplyLingo"],
        rows: [
          ["Best for", "Typed text, camera, live conversation", "Voice messages you received"],
          ["Takes a received voice message from WhatsApp or Telegram", "No way found to import one", "Yes, through the share sheet"],
          ["Detects the language of the audio", "Not for a received file", "Yes, automatically"],
          ["Spoken translation", "For text and live speech", "Yes, for the voice message"],
          ["Voice reply in the sender's language", "No", "Yes, as a voice message to send back"],
          ["Live conversation between two people", "Yes", "No, built for recorded messages"],
          ["Price", "Free", "3 free translations, reset every week; Pro removes the limit"],
        ],
      },
    },
    {
      title: "Which should you use?",
      bullets: [
        "Typed message, a sign, a menu or a face-to-face conversation: Google Translate.",
        "A WhatsApp, Telegram or iMessage voice note in a language you do not speak: ReplyLingo.",
        "Both: many people keep Google Translate for text and use ReplyLingo for voice notes.",
      ],
      paragraphs: [
        "ReplyLingo's free plan is limited: you get 3 free translations, reset every week, and a Pro subscription removes the limit. If you only get a voice note once in a while and can follow some of the language, the manual route of writing out what you hear and pasting it into Google Translate costs nothing.",
      ],
      links: [
        { to: "/free-voice-message-translator-app", label: "Free ways to translate a voice message" },
        { to: "/best-apps-to-translate-whatsapp-voice-notes", label: "Best apps to translate WhatsApp voice notes" },
      ],
    },
  ],
  images: [],
  faqs: [
    {
      q: "Can Google Translate translate a WhatsApp voice message?",
      a: "Not directly, as far as we could find. It handles typed text and live speech, but we found no official way to import a voice message you already received. You would need to write out the words first, which only works if you understand the language.",
    },
    {
      q: "Is ReplyLingo better than Google Translate?",
      a: "For voice messages you have received, it is built for the job. For typed text, signs and live conversation, Google Translate is the better tool. They solve different problems.",
    },
    {
      q: "Is ReplyLingo free like Google Translate?",
      a: "Not entirely. ReplyLingo gives you 3 free translations, reset every week, and a Pro subscription removes the limit. Google Translate is free.",
    },
    {
      q: "Can I reply by voice with Google Translate?",
      a: "Not as a voice message to send back to a chat. With ReplyLingo you record your reply in your language and it speaks the translation in the sender's language, ready to send.",
    },
    {
      q: "Does ReplyLingo work for live conversations?",
      a: "No. It is built for recorded voice messages you share into the app, not for interpreting a conversation as it happens.",
    },
  ],
  related: [
    { to: "/how-to-translate-a-voice-message", label: "How to translate a voice message" },
    { to: "/best-whatsapp-voice-message-translator", label: "Best WhatsApp voice message translator: what to look for" },
    { to: "/what-is-replylingo", label: "What is ReplyLingo?" },
    { to: "/can-whatsapp-translate-voice-messages", label: "Can WhatsApp translate voice messages?" },
  ],
  ctaTitle: "Try ReplyLingo on the next voice note you get",
};

export const Route = createFileRoute("/google-translate-vs-replylingo-voice-messages")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
