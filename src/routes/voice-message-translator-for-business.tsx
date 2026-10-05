import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";

const config: GuideConfig = {
  path: "/voice-message-translator-for-business",
  title: "Voice Message Translator for Work & Business — ReplyLingo",
  description:
    "Translate voice messages from clients, suppliers and coworkers. ReplyLingo turns WhatsApp and other voice notes into your language and lets you reply by voice. Free to start.",
  breadcrumb: "Voice Message Translator for Work and Business",
  eyebrow: "Guide",
  heading: "Voice message translator for work and business",
  subtitle:
    "When clients, suppliers or teammates send voice notes in a language you don't speak, here's how to keep up without a translator.",
  shortAnswer:
    "ReplyLingo is a voice message translator app for iPhone and Android that works for business conversations on WhatsApp and other messaging apps. Share a voice note from a client, supplier or colleague, and ReplyLingo transcribes it, translates it into your language and reads it back. You can record your reply in your own language and have it translated and spoken in theirs. It supports 100+ languages and is free to start.",
  sections: [
    {
      title: "Where voice notes show up at work",
      bullets: [
        "Suppliers and manufacturers who run orders over WhatsApp voice notes.",
        "International clients who prefer to talk rather than type.",
        "Freelancers and remote teams working across countries and time zones.",
        "Customers messaging a small business in their own language.",
        "Colleagues in another office who are more comfortable speaking than writing in a second language.",
      ],
    },
    {
      title: "How to handle a voice note from a client or supplier",
      steps: [
        {
          heading: "Understand it",
          items: [
            "Open the voice message in WhatsApp, Telegram or any messaging app and tap Share.",
            "Choose ReplyLingo.",
            "Read the transcript and listen to the translation in your language.",
          ],
        },
        {
          heading: "Reply",
          items: [
            "Record your answer in your own language.",
            "ReplyLingo translates it and speaks it in their language.",
            "Send it back through the same chat from your share sheet.",
          ],
        },
      ],
    },
    {
      title: "Keep the written record",
      paragraphs: [
        "Because ReplyLingo gives you a transcript as well as audio, you can copy key details — quantities, dates, prices — into your own notes or follow-up message. For anything with real consequences, such as a contract term or a payment amount, confirm it in writing with the other person rather than relying on any machine translation alone.",
      ],
    },
    {
      title: "Privacy for business conversations",
      paragraphs: [
        "ReplyLingo doesn't keep a server-side copy of your audio, transcripts or translations. Audio is sent to AI providers (OpenAI and ElevenLabs) only for the moment it takes to process the translation you asked for. Read the privacy policy before using it with sensitive material.",
      ],
    },
  ],
  images: [
    {
      src: "/screenshots/translate-voice-messages.webp",
      alt: "ReplyLingo translating a voice message received from a business contact",
    },
    {
      src: "/screenshots/reply-in-your-own-language.webp",
      alt: "Recording a reply in your own language that ReplyLingo translates for the other person",
    },
  ],
  faqs: [
    {
      q: "Can I use ReplyLingo to translate voice messages from clients?",
      a: "Yes. Share the voice message from WhatsApp or any messaging app into ReplyLingo to get a transcript and a spoken translation in your language, then reply by voice in your own language.",
    },
    {
      q: "Does it work with WhatsApp Business?",
      a: "ReplyLingo works through your phone's share menu, so if you can share the voice message's audio from the chat, you can translate it. That includes voice notes received in WhatsApp Business.",
    },
    {
      q: "Is it accurate enough for work?",
      a: "It handles natural conversational speech well, but heavy background noise and strong accents can reduce accuracy. For contracts, prices and other critical details, confirm in writing.",
    },
    {
      q: "How many languages does it support?",
      a: "100+ languages, with the spoken language detected automatically.",
    },
    {
      q: "Is it free for business use?",
      a: "ReplyLingo is free to start with a daily allowance of translations. If you handle voice messages all day, a Pro subscription removes the daily limit.",
    },
  ],
  related: [
    { to: "/translate-voice-messages-any-app", label: "Translate a voice message from any app" },
    { to: "/free-voice-message-translator-app", label: "A free voice message translator app" },
    {
      to: "/best-whatsapp-voice-message-translator",
      label: "How to choose the best voice message translator",
    },
  ],
  ctaTitle: "Keep business moving across languages",
};

export const Route = createFileRoute("/voice-message-translator-for-business")({
  head: () => guideHead(config),
  component: () => <GuideTemplate config={config} />,
});
