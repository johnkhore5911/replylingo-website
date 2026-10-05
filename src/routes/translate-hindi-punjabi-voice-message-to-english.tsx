import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";

const config: GuideConfig = {
  path: "/translate-hindi-punjabi-voice-message-to-english",
  title: "Translate Hindi & Punjabi Voice Messages to English — ReplyLingo",
  description:
    "Got a Hindi or Punjabi voice message you can't understand? Share it into ReplyLingo for an English transcript and spoken translation, then reply back by voice. Free to start.",
  breadcrumb: "Translate Hindi and Punjabi Voice Messages to English",
  eyebrow: "Guide",
  heading: "Translate Hindi and Punjabi voice messages to English",
  subtitle:
    "For when a relative, friend or partner sends a voice note in Hindi or Punjabi and you need to know what it says.",
  shortAnswer:
    "ReplyLingo translates Hindi and Punjabi voice messages into English on iPhone and Android. Share the voice note from WhatsApp or any app, and ReplyLingo detects the language, gives you an English transcript and reads the translation aloud. You can then record a reply in English and have it translated and spoken back in Hindi or Punjabi. It's free to start.",
  sections: [
    {
      title: "Why Hindi and Punjabi voice notes are tricky",
      paragraphs: [
        "A lot of family communication in Hindi and Punjabi happens through WhatsApp voice notes, often mixing in English words or regional phrasing. If you're a second-generation speaker, a partner learning the language, or simply someone who can follow some but not all of it, a voice note can be hard to pin down.",
        "WhatsApp's built-in Voice Message Transcripts feature doesn't solve it. It only turns speech into text in the same language, so a Hindi note becomes Hindi text, and its language coverage is limited — Punjabi is a notable gap. And even where it works, it isn't translation.",
      ],
    },
    {
      title: "How to translate a Hindi or Punjabi voice message to English",
      steps: [
        {
          heading: "Step by step",
          items: [
            "Download ReplyLingo from the App Store or Google Play.",
            "Open the voice message in WhatsApp (or any app) and tap Share, then choose ReplyLingo.",
            "ReplyLingo detects whether it's Hindi, Punjabi or another language — you don't have to pick.",
            "Read the English transcript and listen to the spoken English translation.",
          ],
        },
        {
          heading: "Reply back",
          items: [
            "Record your reply in English.",
            "ReplyLingo translates it and speaks it in Hindi or Punjabi.",
            "Send the audio back through WhatsApp from your share sheet.",
          ],
        },
      ],
    },
    {
      title: "A note on accuracy",
      paragraphs: [
        "ReplyLingo is built on modern AI speech and translation models, and it handles natural conversational speech well. Heavy background noise, strong regional dialects and code-switching between languages can all reduce accuracy, as they do for any speech-to-text system. For anything important — money, health, legal matters — confirm the details with the person.",
      ],
    },
    {
      title: "Other languages",
      paragraphs: [
        "ReplyLingo supports 100+ languages and detects the spoken language automatically. The same steps work for Spanish, Arabic, French, Portuguese and many others.",
      ],
    },
  ],
  images: [
    {
      src: "/screenshots/understand-every-voice-message.webp",
      alt: "ReplyLingo showing an English transcript and translation of a voice message",
    },
    {
      src: "/screenshots/100plus-languages.webp",
      alt: "ReplyLingo supporting more than 100 languages including Hindi and Punjabi",
    },
  ],
  faqs: [
    {
      q: "Can I translate a Punjabi voice message to English?",
      a: "Yes. Share the voice message into ReplyLingo and it detects the language, then provides an English transcript and a spoken English translation. WhatsApp's own transcript feature does not cover Punjabi, so this is a common reason people use ReplyLingo.",
    },
    {
      q: "Is there an app to translate Hindi voice messages to English?",
      a: "Yes. ReplyLingo translates Hindi voice messages from WhatsApp and other apps into English text and speech on both iPhone and Android.",
    },
    {
      q: "Do I have to tell the app which language it is?",
      a: "No. ReplyLingo detects the spoken language automatically.",
    },
    {
      q: "Can I reply in English and have it sent in Hindi or Punjabi?",
      a: "Yes. Record your reply in English and ReplyLingo translates it and speaks it in the other person's language, ready to send through WhatsApp.",
    },
    {
      q: "Is it free?",
      a: "Free to start with a daily allowance of translations. A Pro subscription removes the limit.",
    },
  ],
  related: [
    {
      to: "/translate-whatsapp-voice-message-to-english",
      label: "Translate a WhatsApp voice message to English",
    },
    {
      to: "/voice-message-translator-for-family",
      label: "Voice message translator for family across languages",
    },
    {
      to: "/understand-voice-message-in-another-language",
      label: "Understand a voice message in another language",
    },
  ],
  ctaTitle: "Understand every Hindi and Punjabi voice note",
};

export const Route = createFileRoute("/translate-hindi-punjabi-voice-message-to-english")({
  head: () => guideHead(config),
  component: () => <GuideTemplate config={config} />,
});
