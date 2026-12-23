import type { GuideConfig } from "../../../components/site/GuideTemplate";
import { page30, ownVoiceFaq, notLiveFaq } from "../batch30/en";
import { B36_DATE } from "./build";

// SEO batch 36 (English), 23 Dec 2026: Serbian, Croatian and Bosnian voice messages, with the Viber route. ChatGPT left
// ReplyLingo out of its answer (see ./build.ts). Viber facts match /translate-viber-voice-message.

const dated = (g: GuideConfig): GuideConfig => ({
  ...g,
  published: B36_DATE,
  modified: B36_DATE,
  lastUpdated: "Last updated: 23 December 2026",
});

export const serbianCroatianVoice = dated(
  page30({
    path: "/translate-serbian-croatian-voice-message-to-english",
    title: "Translate Serbian or Croatian Voice Messages to English",
    description:
      "Understand Serbian, Croatian or Bosnian voice notes from Viber or WhatsApp in English, and why \"pola osam\" means 7:30. iPhone and Android.",
    heading: "Translate a Serbian or Croatian voice message to English",
    subtitle:
      "For voice notes from a partner's family, a holiday host, builders or relatives in Serbia, Croatia, Bosnia or Montenegro, including ones that arrive on Viber.",
    eyebrow: "Serbian and Croatian",
    shortAnswer:
      "To translate a Serbian or Croatian voice message to English, share it to ReplyLingo, an app for iPhone and Android that is free to start. It detects the language, writes out what was said and gives you the English as text and audio. From WhatsApp or Telegram you share the voice note directly. Viber lists no Share option for voice messages on a phone, so ask for it again on WhatsApp or take the file from Viber on a computer first. You can answer with a voice message in Serbian or Croatian; Bosnian replies are text only for now. ReplyLingo is our app.",
    howTitle: "How to translate a Serbian or Croatian voice note",
    steps: [
      "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
      "In WhatsApp or Telegram, press and hold the voice message and tap Share (on iPhone in WhatsApp: Forward, then Share). For Viber, get the audio out first; see below.",
      "Choose ReplyLingo in the share sheet. The language is detected for you.",
      "Read the English translation or tap play to hear it. The original transcript is there to check names.",
      "To answer, record in English, choose Serbian or Croatian, listen to the preview and share it to the chat.",
    ],
    body: [
      {
        title: "If the voice message is on Viber",
        paragraphs: [
          "Viber is widely used in the region, and it can translate text messages. Its Help Center describes no translation for voice messages and no Save or Share option for them on a phone.",
        ],
        bullets: [
          "Easiest: ask the sender to send the voice note again on WhatsApp or Telegram.",
          "On a computer: received voice messages are kept in Viber's folder. Send that file to your phone, open it and share it to ReplyLingo.",
          "Last resort: play it out loud and record it with a second phone in a quiet room. Expect more mistakes.",
        ],
      },
      {
        title: "Times and dates that catch English speakers out",
        bullets: [
          "\"Pola osam\" is literally \"half eight\", but it means 7:30, not 8:30. Check any time that contains \"pola\".",
          "In Serbian, \"nedelja\" means both Sunday and week. In Croatian, Sunday is \"nedjelja\" and a week is \"tjedan\".",
          "Croatian has its own month names: siječanj is January, srpanj is July, listopad is October. Serbian says januar, jul, oktobar.",
          "Danas is today, sutra is tomorrow, prekosutra is the day after tomorrow.",
        ],
      },
      {
        title: "Same language or not?",
        paragraphs: [
          "Speakers of Serbian, Croatian, Bosnian and Montenegrin understand each other, and a short voice note can be labelled as a neighbouring language. The English is usually still usable. It matters more when you reply, so choose the one the person actually speaks.",
        ],
        table: {
          minWidth: "32rem",
          headers: ["English", "Serbian", "Croatian"],
          rows: [
            ["bread", "hleb", "kruh"],
            ["train", "voz", "vlak"],
            ["thousand", "hiljada", "tisuća"],
            ["week", "nedelja", "tjedan"],
          ],
        },
      },
      {
        title: "Phrases you will hear",
        bullets: [
          "Može: \"OK\" or \"works for me\", although it literally means \"it can\".",
          "Ajde: come on, let's go, or just \"right then\" at the end of a message.",
          "Čujemo se: talk soon. It closes many voice notes.",
          "Nema na čemu: you're welcome. Nema problema: no problem.",
        ],
      },
    ],
    faqs: [
      {
        q: "What app can translate a Serbian or Croatian voice message into English?",
        a: "ReplyLingo, on iPhone and Android. Share the voice note from WhatsApp or Telegram and you get a transcript, an English translation and English audio.",
      },
      {
        q: "Can Viber translate voice messages?",
        a: "Viber translates text messages. Its Help Center describes no translation for voice messages, so the audio has to go to another app.",
      },
      {
        q: "Does it work for Bosnian and Montenegrin?",
        a: "Bosnian is on our language list, with text replies only. Montenegrin is not listed separately; it is close enough that it is normally handled as Serbian, Bosnian or Croatian.",
      },
      {
        q: "Will the Serbian transcript be in Cyrillic or Latin letters?",
        a: "It can be either. You do not need to read it to use the English translation.",
      },
      ownVoiceFaq("Serbian or Croatian"),
      notLiveFaq,
    ],
    related: [
      { to: "/translate-viber-voice-message", label: "Translate a Viber voice message" },
      { to: "/best-app-to-translate-viber-voice-messages", label: "Best app to translate Viber voice messages" },
      { to: "/translate-voice-notes-from-in-laws", label: "Translate voice notes from your in-laws" },
      { to: "/languages", label: "All languages ReplyLingo supports" },
    ],
  }),
);
