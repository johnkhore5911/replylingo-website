import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/translate-telegram-voice-message",
  title: "Telegram Voice Message Translator: Translate Voice Notes",
  description:
    "Translate Telegram voice messages on iPhone or Android. Share them into ReplyLingo to hear and read them in your language, then reply by voice.",
  breadcrumb: "Translate Telegram Voice Messages",
  eyebrow: "Guide",
  heading: "Translate Telegram voice messages",
  subtitle:
    "Someone sent you a Telegram voice message in a language you don't speak. Here's the quickest way to understand it and answer back.",
  lastUpdated: "Last updated: October 2026",
  published: "2026-10-23",
  modified: "2026-10-23",
  howTo: {
    name: "How to translate a Telegram voice message",
    steps: [
      "Install ReplyLingo from the App Store or Google Play.",
      "Open the Telegram chat that contains the voice message.",
      "Tap and hold the voice message, then choose Forward or Share.",
      "Select ReplyLingo from your phone's share sheet.",
      "Read the transcript and listen to the translation in your language.",
      "Record a reply in your own language and send the translated audio back through Telegram.",
    ],
  },
  shortAnswer:
    "To translate Telegram voice messages, share the voice message from Telegram into ReplyLingo, an app for iPhone and Android that is free to start. ReplyLingo transcribes the audio, translates it into your language and reads the translation aloud, usually in a few seconds. You can then record a reply in your own language and send it back, translated, through your phone's share sheet.",
  sections: [
    {
      title: "Why Telegram voice messages are hard to translate",
      paragraphs: [
        "Telegram can translate typed messages, but a voice message is just an audio file. There is no text to translate until the speech has been transcribed, and then the transcript still has to be translated. Done by hand, that means playing the clip, typing out what you hear and pasting it into a text translator, which only works if you can already make out most of the words.",
        "Transcription is also not the same thing as translation. Converting speech to text in the original language still leaves you with a message you can't read. What you actually need is the speech transcribed, translated and spoken back in one step, in a language you understand.",
        "That is the gap ReplyLingo fills. It is built around voice messages rather than typed text, so the whole path from audio to understanding happens in one place.",
      ],
    },
    {
      title: "How to translate Telegram voice messages, step by step",
      numbered: true,
      steps: [
        {
          heading: "Understand the message",
          items: [
            "Install ReplyLingo from the App Store or Google Play.",
            "Open the Telegram chat that contains the voice message.",
            "Tap and hold the voice message, then choose Forward or Share.",
            "Select ReplyLingo from your phone's share sheet.",
            "ReplyLingo detects the spoken language automatically, so you don't have to know what it is.",
            "Read the transcript and listen to the translation read aloud in your language.",
          ],
        },
        {
          heading: "Reply in your own language",
          items: [
            "Record your answer in ReplyLingo, speaking your own language naturally.",
            "ReplyLingo translates your reply and speaks it in the other person's language.",
            "Send the translated audio back through Telegram from your phone's share sheet.",
          ],
        },
      ],
      screenshot: [
        {
          ...APP_SCREEN.translate,
          alt: "Translate Telegram voice messages in ReplyLingo: the app detects the language and shows Translation Complete with a Play Translation button",
          caption: "Share the voice message in and the language is detected for you.",
        },
        {
          ...APP_SCREEN.record,
          alt: "Reply to a Telegram voice message in ReplyLingo: record in your language, preview the translated voice and send it back",
          caption: "Record your reply, then send it back.",
        },
      ],
    },
    {
      title: "What you get after sharing",
      paragraphs: [
        "Within a few seconds you see a written transcript of what was said and hear the translation spoken in a natural voice. Having both is useful: you can listen while your hands are busy, and you can read back over a detail such as a time, a name or an address.",
        "Your conversation history stays on your device. ReplyLingo doesn't keep a server-side copy of your audio, transcripts or translations.",
      ],
    },
    {
      title: "Does it work for group chats and channels?",
      paragraphs: [
        "Yes. ReplyLingo only needs the audio file, so a voice message from a private chat, a group or a channel works the same way. If Telegram lets you forward or share the voice message, you can translate it.",
        "In a busy group where several people send voice messages, translate only the ones you need. Each shared message is translated on its own, and uses part of your 3 free translations, reset every week, on the free plan.",
      ],
    },
    {
      title: "Tips for clearer translations",
      bullets: [
        "Short, single-topic voice messages translate more cleanly than long ramblers, so ask people to split long thoughts into two clips if you can.",
        "Heavy background noise can reduce accuracy, as it does for any speech-to-text system. A clip recorded somewhere quiet gives better results.",
        "For anything important, such as money, health or legal matters, double-check the key details with the sender.",
        "When you record your reply, speak naturally and at a normal pace. There is no need to talk slowly or use simple words.",
      ],
    },
    {
      title: "Is it private?",
      paragraphs: [
        "ReplyLingo doesn't keep a server-side copy of your audio, transcripts or translations. The audio goes to AI providers (OpenAI and Google Cloud) only for the moment it takes to process the translation you asked for. The full details are in the privacy policy.",
      ],
    },
  ],
  table: {
    title: "ReplyLingo vs other ways to translate Telegram voice messages",
    intro: "Here is how the common options compare for a voice message you received on Telegram.",
    headers: ["Option", "Works on voice messages?", "Translates it?", "Spoken reply?"],
    rows: [
      [
        "ReplyLingo",
        "Yes, share the audio in",
        "Yes, 100+ languages",
        "Yes, record and share back",
      ],
      [
        "Typing it out, then a text translator",
        "Only by transcribing it yourself",
        "Yes, once it is typed",
        "No",
      ],
      ["Telegram's built-in text translation", "No, typed text only", "Text only", "No"],
      ["Google Translate", "Needs a transcript first", "Yes, for text", "No"],
    ],
  },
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
      a: "Telegram's translation tools are built around typed text. A voice message has to be transcribed first and the transcript translated second. ReplyLingo does the transcription, translation and spoken playback in a single step.",
    },
    {
      q: "Which languages does it support?",
      a: "ReplyLingo supports 100+ languages and detects the spoken language automatically, so you don't need to know what language the voice message is in.",
    },
    {
      q: "Is translating Telegram voice messages free?",
      a: "ReplyLingo is free to start with 3 free translations, reset every week. A Pro subscription removes the limit for people who translate voice messages often.",
    },
    {
      q: "Does it work offline?",
      a: "Not for translating. Translating and recording need an internet connection, because the processing happens online. You can open the History screen offline and listen to past translations, because the audio is cached on your device.",
    },
    {
      q: "Is my voice data private?",
      a: "Your conversation history stays on your device and ReplyLingo keeps no server-side copy of your audio, transcripts or translations. Voice data is sent to OpenAI and Google Cloud only while a translation is being processed.",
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
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
