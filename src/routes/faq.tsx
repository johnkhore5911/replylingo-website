import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { LANGUAGE_COUNT, VOICE_COUNT } from "../content/i18n/batch6/languages-data";

const config: GuideConfig = {
  path: "/faq",
  title: "ReplyLingo FAQ: Free, Privacy, Apps, Accuracy, Refunds",
  description:
    "20 answers about ReplyLingo: is it free, privacy, which apps work, accuracy, offline use, refunds, cancelling a trial and sharing a voice note on iPhone or Android.",
  breadcrumb: "FAQ",
  eyebrow: "FAQ",
  heading: "ReplyLingo FAQ: 20 questions, answered",
  subtitle: "Cost, privacy, supported apps, accuracy and how to share a voice note.",
  lastUpdated: "Last updated: November 2026",
  published: "2026-11-02",
  modified: "2026-11-02",
  shortAnswer:
    "ReplyLingo is a voice message translator for iPhone and Android. You share a voice note into it, from WhatsApp, Telegram or another app, and it transcribes, translates and reads it aloud in your language, then translates your recorded reply into the sender's language. It is free to start with 3 credits and needs no payment details.",
  sections: [
    {
      title: "How to share a voice note into ReplyLingo",
      numbered: true,
      steps: [
        {
          heading: "The same idea on iPhone and Android",
          items: [
            "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
            "In WhatsApp or Telegram, press and hold the voice message.",
            "Tap Share (on iPhone you may see Forward first, then the share icon).",
            "Choose ReplyLingo in the share sheet. On Android, ReplyLingo appears in the share menu for audio.",
            "Wait a few seconds, then read and listen to the translation. Tap Show original to see the text in the spoken language.",
          ],
        },
      ],
    },
    {
      title: "Where to go next",
      paragraphs: [
        "Details on cost are on the pricing page, the full language list is on the languages page, and the step-by-step guide has screenshots.",
      ],
      links: [
        { to: "/pricing", label: "Pricing, free trial and plans" },
        { to: "/languages", label: "Supported languages" },
        { to: "/translate-whatsapp-voice-message", label: "Step-by-step: translate a WhatsApp voice message" },
      ],
    },
  ],
  images: [],
  faqs: [
    {
      q: "What is ReplyLingo?",
      a: "ReplyLingo is a voice message translator app for iPhone and Android. It transcribes a voice note, translates it into your language, reads the translation aloud, and lets you reply by voice in the sender's language.",
    },
    {
      q: "Is ReplyLingo free?",
      a: "It is free to start. You get 3 free credits with no payment details. A voice note you share costs half a credit and a reply you record costs one. Pro removes the limit.",
    },
    {
      q: "Is there a free trial?",
      a: "Yes. New Pro subscribers who are eligible get a 3-day free trial. The app shows when the trial ends and the price afterwards.",
    },
    {
      q: "How much does Pro cost?",
      a: "Prices vary by country and are shown in the app, for the monthly and the yearly plan, before you subscribe.",
    },
    {
      q: "How do I cancel the free trial or my subscription?",
      a: "In your store settings: Settings > your name > Subscriptions on iPhone, or Google Play > Payments & subscriptions > Subscriptions on Android. Cancel before the trial ends to avoid being charged.",
    },
    {
      q: "Can I get a refund?",
      a: "Payments go through Apple or Google, so refund requests are made to the store you bought from. ReplyLingo cannot refund a store purchase directly.",
    },
    {
      q: "Which apps does ReplyLingo work with?",
      a: "Any app that lets you share an audio file: WhatsApp, Telegram, Signal, Messenger, Instagram, iMessage, Viber and more. It is designed mainly for WhatsApp voice notes.",
    },
    {
      q: "How do I share a voice note on iPhone?",
      a: "Press and hold the voice message in WhatsApp or Telegram, tap Share or Forward, and choose ReplyLingo in the share sheet. For an iMessage audio message, tap Keep first so it does not expire.",
    },
    {
      q: "How do I share a voice note on Android?",
      a: "Press and hold the voice message, tap Share, and choose ReplyLingo from the Android share menu. ReplyLingo accepts audio files shared from other apps.",
    },
    {
      q: "Which languages are supported?",
      a: `You can translate into ${LANGUAGE_COUNT} languages, including Spanish, Arabic, Hindi, Punjabi, Russian, Ukrainian, Chinese and Swahili, with voice replies in ${VOICE_COUNT} of them. In the others you get the translated text. See the languages page for the full list.`,
    },
    {
      q: "Do I need to know the language of the voice message?",
      a: "No. ReplyLingo detects the spoken language automatically.",
    },
    {
      q: "How accurate is the translation?",
      a: "It is good for clear speech in widely spoken languages. Noise, music, several people talking at once and strong dialects lower accuracy, and names, numbers and addresses are the most common mistakes. Double-check anything important, such as money, health or legal matters.",
    },
    {
      q: "Does ReplyLingo work offline?",
      a: "No. Translating and recording need an internet connection because the processing happens online. You can still open History offline and replay past translations that are saved on your device.",
    },
    {
      q: "Is my data private?",
      a: "Audio and text are sent over a secure connection to AI providers (OpenAI, and Google Cloud for speech) only to perform the translation you asked for. ReplyLingo does not keep a server-side copy of your conversation history: it is stored on your device. See the privacy policy for details.",
    },
    {
      q: "Do I need an account?",
      a: "No. You can continue as a guest, or sign in with Google or Apple. You can delete your account from within the app, or follow the delete-account page.",
    },
    {
      q: "How long can a voice message be?",
      a: "Up to about 3 minutes work best. For longer messages the first 3 minutes are translated and the app tells you.",
    },
    {
      q: "Can I reply by voice in the other person's language?",
      a: "Yes. Record your reply in your own language, listen to the preview, and ReplyLingo sends it back as a voice message in the sender's language. The spoken voice is a synthetic voice, not your own. If the sender's language is one of the text-only languages, you get the translated text and a button to share it instead.",
    },
    {
      q: "Can I read the text of a voice message?",
      a: "Yes. You get a written translation, Show original reveals the transcript in the spoken language, and History lets you copy the transcript.",
    },
    {
      q: "Does it translate live phone calls?",
      a: "No. ReplyLingo is built for recorded voice messages and audio files that you share or record, one message at a time, not for live calls.",
    },
    {
      q: "Can WhatsApp translate voice messages by itself?",
      a: "No. WhatsApp translates typed text, and can transcribe some voice messages into text in the same language, but it does not translate the audio. Sharing the voice note to ReplyLingo fills that gap.",
    },
  ],
  related: [
    { to: "/pricing", label: "Pricing and free trial" },
    { to: "/languages", label: "Supported languages" },
    { to: "/what-is-replylingo", label: "What is ReplyLingo?" },
    { to: "/privacy", label: "Privacy policy" },
  ],
  ctaTitle: "Try it on your next voice message",
};

export const Route = createFileRoute("/faq")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
