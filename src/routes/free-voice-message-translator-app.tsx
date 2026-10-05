import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";

const config: GuideConfig = {
  path: "/free-voice-message-translator-app",
  title: "Free Voice Message Translator App — ReplyLingo",
  description:
    "Looking for a free app to translate voice messages? ReplyLingo is free to start on iPhone and Android: a daily allowance of translations, 100+ languages, and spoken replies.",
  breadcrumb: "Free Voice Message Translator App",
  eyebrow: "Guide",
  heading: "A free voice message translator app",
  subtitle:
    "What you can translate for free, what costs money, and the honest trade-offs between the free options.",
  shortAnswer:
    "ReplyLingo is a voice message translator app for iPhone and Android that is free to start. You get a daily allowance of translations at no cost, with 100+ languages, a transcript, spoken playback of the translation, and the ability to reply by voice. A Pro subscription removes the daily limit for people who use it often. No account is required to start.",
  sections: [
    {
      title: "What you get for free",
      bullets: [
        "A daily allowance of voice message translations, with no payment details needed to start.",
        "Automatic detection of the spoken language, across 100+ languages.",
        "A written transcript plus a natural voice reading the translation aloud.",
        "The ability to record a reply in your own language and have it translated and spoken in theirs.",
        "Works with WhatsApp, Telegram, Instagram, Messenger, iMessage and any app that can share an audio file.",
      ],
    },
    {
      title: "When Pro makes sense",
      paragraphs: [
        "The free allowance covers occasional voice notes — a message from a relative now and then. If you talk to someone in another language every day, the daily limit is the thing you'll hit, and Pro removes it. You can keep using the app for free and upgrade only if you find you need to.",
      ],
    },
    {
      title: "Other free ways to translate a voice message",
      paragraphs: [
        "There is a fully free manual method: play the voice message, type out what you hear, and paste the text into a text translator. It costs nothing but it's slow, and it only works if you can already pick out enough of the language to transcribe it.",
        "WhatsApp's own Voice Message Transcripts feature is also free, but it converts speech to text in the same language it was spoken, so a Spanish voice note becomes Spanish text. It's transcription, not translation, and its language coverage is limited.",
        "ReplyLingo sits between these: it automates the transcribing and translating so it takes seconds, and it is free for everyday, light use.",
      ],
    },
    {
      title: "How to start",
      steps: [
        {
          heading: "Three steps",
          items: [
            "Download ReplyLingo from the App Store or Google Play.",
            "Open a voice message in any messaging app and tap Share, then choose ReplyLingo.",
            "Listen to or read the translation, then record a reply if you want to answer back.",
          ],
        },
      ],
    },
  ],
  images: [
    {
      src: "/screenshots/translate-voice-messages.webp",
      alt: "ReplyLingo translating a voice message in the free version of the app",
    },
    {
      src: "/screenshots/100plus-languages.webp",
      alt: "ReplyLingo supporting more than 100 languages",
    },
  ],
  faqs: [
    {
      q: "Is there a free app to translate voice messages?",
      a: "Yes. ReplyLingo is free to start on iPhone and Android, with a daily allowance of voice message translations and no payment details needed. A Pro subscription removes the daily limit.",
    },
    {
      q: "Do I need to create an account?",
      a: "No account is required to start translating.",
    },
    {
      q: "What happens when I use up the free allowance?",
      a: "You can wait for the daily allowance to reset or upgrade to Pro, which removes the limit. Nothing is charged unless you choose to subscribe.",
    },
    {
      q: "Is a free voice translator accurate?",
      a: "ReplyLingo uses modern AI speech recognition and translation, and it handles natural conversational speech well. Heavy background noise can reduce accuracy, as with any speech-to-text system, so for anything important it's worth double-checking key details.",
    },
    {
      q: "Is it free on both iPhone and Android?",
      a: "Yes. The same free allowance applies on the App Store and Google Play versions.",
    },
  ],
  related: [
    {
      to: "/voice-message-translator-app-iphone-android",
      label: "Voice message translator for iPhone and Android",
    },
    { to: "/translate-whatsapp-voice-message", label: "How to translate a WhatsApp voice message" },
    {
      to: "/best-whatsapp-voice-message-translator",
      label: "How to choose the best voice message translator",
    },
  ],
  ctaTitle: "Try it free today",
};

export const Route = createFileRoute("/free-voice-message-translator-app")({
  head: () => guideHead(config),
  component: () => <GuideTemplate config={config} />,
});
