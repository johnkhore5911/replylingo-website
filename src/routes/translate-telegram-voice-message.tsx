import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";

const config: GuideConfig = {
  path: "/translate-telegram-voice-message",
  title: "Translate Telegram Voice Messages — ReplyLingo",
  description:
    "Need to translate a Telegram voice message? Share it into ReplyLingo on iPhone or Android to hear and read it in your language, then reply by voice. Free to start.",
  breadcrumb: "Translate Telegram Voice Messages",
  eyebrow: "Guide",
  heading: "Translate Telegram voice messages",
  subtitle:
    "Someone sent you a Telegram voice message in a language you don't speak. Here's the quickest way to understand it and answer back.",
  shortAnswer:
    "ReplyLingo is an app for iPhone and Android that translates Telegram voice messages. Hold the voice message in Telegram, choose Forward or Share, and pick ReplyLingo. It transcribes the audio, translates it into your language, and reads it back to you in seconds. You can then record a reply in your own language and ReplyLingo translates it back for the other person. It supports 100+ languages and is free to start.",
  sections: [
    {
      title: "Why Telegram voice messages are hard to translate",
      paragraphs: [
        "Telegram can translate typed messages, but a voice message is just an audio file. There is no text to translate until the speech has been transcribed, and the transcript still has to be translated. Done by hand that means playing the clip, typing out what you hear, and pasting it into a text translator — which only works if you can already make out most of the words.",
        "Transcription is also not the same thing as translation. Converting speech to text in the original language still leaves you with a message you can't read. What you actually need is the speech transcribed, translated and spoken back, in one step.",
      ],
    },
    {
      title: "How to translate a Telegram voice message with ReplyLingo",
      steps: [
        {
          heading: "Understand the message",
          items: [
            "Install ReplyLingo from the App Store or Google Play.",
            "In Telegram, tap and hold the voice message.",
            "Choose Forward or Share, then select ReplyLingo from the share sheet.",
            "ReplyLingo detects the spoken language, then shows you a transcript and reads the translation aloud in your language.",
          ],
        },
        {
          heading: "Reply in your own language",
          items: [
            "Record your answer in ReplyLingo, speaking your own language naturally.",
            "ReplyLingo translates it and speaks it in the other person's language.",
            "Send the translated audio back through Telegram from your phone's share sheet.",
          ],
        },
      ],
    },
    {
      title: "Does it work for group chats and channels?",
      paragraphs: [
        "Yes. ReplyLingo only needs the audio file, so a voice message from a private chat, a group, or a channel works the same way. If Telegram lets you forward or share the voice message, you can translate it.",
      ],
    },
    {
      title: "Is it private?",
      paragraphs: [
        "ReplyLingo doesn't keep a server-side copy of your audio, transcripts or translations. The audio is sent to AI providers (OpenAI and ElevenLabs) only for the moment it takes to process the translation you asked for. Details are in the privacy policy.",
      ],
    },
  ],
  images: [
    {
      src: "/screenshots/share-directly-from-whatsapp.webp",
      alt: "Sharing a voice message into ReplyLingo from a messaging app's share sheet",
    },
    {
      src: "/screenshots/reply-in-your-own-language.webp",
      alt: "Recording a reply in ReplyLingo that is translated back automatically",
    },
  ],
  faqs: [
    {
      q: "Is there an app to translate Telegram voice messages?",
      a: "Yes. ReplyLingo is an iPhone and Android app that translates voice messages from Telegram and any other app that can share an audio file. Share the voice message into ReplyLingo and it transcribes, translates and reads it back to you.",
    },
    {
      q: "Can Telegram translate a voice message by itself?",
      a: "Telegram's translation tools are built around typed text. A voice message has to be transcribed first, and the transcript translated second. ReplyLingo does the transcription, translation and spoken playback in a single step.",
    },
    {
      q: "Can I reply to a Telegram voice message in my own language?",
      a: "Yes. Record your reply in your own language and ReplyLingo translates it and speaks it in the other person's language, ready to send back through Telegram.",
    },
    {
      q: "Which languages does it support?",
      a: "ReplyLingo supports 100+ languages and detects the spoken language automatically, so you don't need to know what language the voice message is in.",
    },
    {
      q: "Is translating Telegram voice messages free?",
      a: "ReplyLingo is free to start with a daily allowance of translations. A Pro subscription removes the daily limit for people who translate voice messages often.",
    },
  ],
  related: [
    { to: "/translate-voice-messages-any-app", label: "Translate a voice message from any app" },
    {
      to: "/translate-whatsapp-voice-message",
      label: "How to translate a WhatsApp voice message",
    },
    {
      to: "/best-whatsapp-voice-message-translator",
      label: "How to choose the best voice message translator",
    },
  ],
  ctaTitle: "Understand every Telegram voice message",
};

export const Route = createFileRoute("/translate-telegram-voice-message")({
  head: () => guideHead(config),
  component: () => <GuideTemplate config={config} />,
});
