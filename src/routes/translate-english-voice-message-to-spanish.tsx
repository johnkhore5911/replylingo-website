import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { TARGET_LANGS, targetGuide } from "../content/pairs";

const base = targetGuide(TARGET_LANGS.find((l) => l.slug === "spanish")!);

// Tuned for the searches "translate english to spanish voice" / "translation english to spanish
// voice": title, description, H1 and the first two sentences answer them directly. The rest comes
// from the shared target-language guide, with extra sections and FAQs specific to this page.
const config: GuideConfig = {
  ...base,
  title: "Translate English to Spanish Voice Messages | ReplyLingo",
  description:
    "Translate English to Spanish voice: share any English voice message into ReplyLingo, read and hear it in Spanish, and reply by voice. Free to try.",
  heading: "English to Spanish voice translation for voice messages",
  subtitle:
    "ReplyLingo translates English voice messages into Spanish. Share the audio into the app, read and hear it in Spanish, then record your reply and send it back as a voice note.",
  shortAnswer:
    "ReplyLingo translates English voice messages into Spanish. Share the voice note from WhatsApp, Telegram or any app into ReplyLingo, an app for iPhone and Android that is free to try, and it detects the English, writes it out, translates it into Spanish and reads the Spanish aloud in seconds. To answer, record your reply and ReplyLingo turns it into a voice note in the other language that you send back in the same chat.",
  lastUpdated: "Last updated: November 2026",
  modified: "2026-11-11",
  howTo: {
    name: "How to translate an English voice message to Spanish",
    steps: [
      "Share the English voice message from WhatsApp, Telegram or any app into ReplyLingo.",
      "Read the Spanish translation and listen to it read aloud.",
      "Record your reply and send the translated voice note back in the same chat.",
    ],
  },
  sections: [
    {
      title: "English to Spanish voice translation in 3 steps",
      numbered: true,
      steps: [
        {
          heading: "From an English voice message to Spanish",
          items: [
            "Share the voice message: in WhatsApp, Telegram or any app, press and hold the English voice message, tap Share, and choose ReplyLingo. Set Spanish as your Preferred Translation Language in ReplyLingo's Settings first.",
            "Read and listen: ReplyLingo detects the English, shows the transcript and the Spanish translation, and reads the Spanish aloud.",
            "Reply by voice: record your answer, check the translated preview, and share the voice note back in the same chat.",
          ],
        },
      ],
    },
    {
      title: "Want to translate a WhatsApp or voice message from English to Spanish?",
      paragraphs: [
        "That is exactly what ReplyLingo is built for. It works on voice messages and audio files that someone has already sent you, or that you record, which is what most people searching for English to Spanish voice translation actually need: a WhatsApp voice note in English that you want to understand in Spanish, or a reply you want to send in Spanish.",
        "Two honest limits. ReplyLingo translates recorded voice messages, not live phone calls or face-to-face conversation. And when you reply, the Spanish audio is spoken by a synthetic AI voice, not your own voice, so the other person hears a clear Spanish voice note rather than a recording of you.",
        "If you only have typed English text, a text translator is the simpler tool. ReplyLingo is for when the message is audio.",
      ],
      links: [
        {
          to: "/translate-whatsapp-voice-message",
          label: "How to translate a WhatsApp voice message step by step",
        },
        {
          to: "/best-apps-to-translate-whatsapp-voice-notes",
          label: "Best apps to translate WhatsApp voice notes, compared",
        },
        {
          to: "/translate-spanish-voice-message-to-english",
          label: "Going the other way: translate a Spanish voice message to English",
        },
      ],
    },
    ...base.sections,
  ],
  faqs: [
    {
      q: "How do I translate English to Spanish voice?",
      a: "Share the English voice message from WhatsApp, Telegram or any app into ReplyLingo. It transcribes the English, translates it into Spanish, shows you the text and reads the Spanish aloud. Then you can record a reply and send it back as a voice note in the other language.",
    },
    {
      q: "Can ReplyLingo translate live speech or phone calls from English to Spanish?",
      a: "No. ReplyLingo translates voice messages and audio files, not live calls or real-time conversation. Share or record the message, and the translation comes back in a few seconds.",
    },
    {
      q: "Will my Spanish reply be in my own voice?",
      a: "No. You record your reply in your language, and ReplyLingo translates it and speaks it with a synthetic AI voice. You can preview it before you send it.",
    },
    base.faqs[1]!,
    base.faqs[base.faqs.length - 1]!,
  ],
  related: [
    {
      to: "/translate-whatsapp-voice-message",
      label: "How to translate a WhatsApp voice message",
    },
    {
      to: "/best-apps-to-translate-whatsapp-voice-notes",
      label: "Best apps to translate WhatsApp voice notes",
    },
    {
      to: "/translate-spanish-voice-message-to-english",
      label: "Translate a Spanish voice message to English",
    },
    ...base.related.filter((r) => r.to !== "/translate-whatsapp-voice-message"),
  ],
};

export const Route = createFileRoute("/translate-english-voice-message-to-spanish")({
  head: () => {
    const head = guideHead(config);
    return {
      ...head,
      links: [
        ...head.links,
        ...hreflangSet(absoluteUrl, "/translate-english-voice-message-to-spanish"),
      ],
    };
  },
  component: () => <GuideTemplate config={config} />,
});
