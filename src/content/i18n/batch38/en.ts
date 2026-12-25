import type { GuideConfig } from "../../../components/site/GuideTemplate";
import { page30, ownVoiceFaq, notLiveFaq } from "../batch30/en";
import { B38_DATE } from "./build";

// SEO batch 38 (English), 25 Dec 2026: Hungarian voice messages. ChatGPT left ReplyLingo out of its answer (see ./build.ts).

const dated = (g: GuideConfig): GuideConfig => ({
  ...g,
  published: B38_DATE,
  modified: B38_DATE,
  lastUpdated: "Last updated: 25 December 2026",
});

export const hungarianVoice = dated(
  page30({
    path: "/translate-hungarian-voice-message-to-english",
    title: "Translate Hungarian Voice Messages to English",
    description:
      "Turn a Hungarian voice note into English text and audio, reply in spoken Hungarian, and avoid the \"fél nyolc\" time trap. iPhone and Android.",
    heading: "Translate a Hungarian voice message to English",
    subtitle:
      "For voice notes from a partner's parents, a Budapest landlord, a dentist's office or relatives who switch to Hungarian the moment they press record.",
    eyebrow: "Hungarian",
    shortAnswer:
      "To translate a Hungarian voice message to English, share it from WhatsApp or Telegram to ReplyLingo, an app for iPhone and Android that is free to start. It recognises Hungarian, writes out what was said and gives you the English as text and audio. To answer, speak English and it makes a voice message in Hungarian that you preview and share back to the chat. The Hungarian voice is synthetic, not a copy of yours. ReplyLingo is our app.",
    howTitle: "How to translate a Hungarian voice note and reply",
    steps: [
      "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
      "Press and hold the voice message and tap Share (on iPhone in WhatsApp: Forward, then Share).",
      "Choose ReplyLingo. The language is detected for you.",
      "Read the English translation or play it aloud. Open the original transcript to check names and numbers.",
      "Record your answer in English, choose Hungarian, listen to the preview and share it to the chat.",
    ],
    body: [
      {
        title: "Hungarian clock times: check these first",
        paragraphs: [
          "Hungarian counts towards the next hour, so a literal reading can make you an hour late. If a message sets a meeting time, open the transcript and compare it with this table.",
        ],
        table: {
          minWidth: "32rem",
          headers: ["You hear", "Word for word", "It means"],
          rows: [
            ["negyed nyolc", "quarter eight", "7:15"],
            ["fél nyolc", "half eight", "7:30"],
            ["háromnegyed nyolc", "three-quarters eight", "7:45"],
            ["nyolc óra", "eight o'clock", "8:00"],
          ],
        },
      },
      {
        title: "Four things a translation can get wrong",
        bullets: [
          "He or she: Hungarian has one pronoun, \"ő\", for both. The English may say \"he\" about someone's sister, so go by the name.",
          "Seven or week: \"hét\" means both. \"Két hét múlva\" is in two weeks, not something about seven.",
          "Name order: the family name comes first. In \"Nagy Anna\", Anna is the first name. \"Nagy\" is also the word for big, so it can end up translated.",
          "Hello or goodbye: \"szia\" is used for both. At the end of a voice note it means bye.",
        ],
      },
      {
        title: "Words that turn up in everyday voice notes",
        bullets: [
          "Holnap: tomorrow. Holnapután: the day after tomorrow.",
          "Majd: later, at some point. \"Majd hívlak\" is \"I'll call you\", with no time promised.",
          "Persze: of course. Jó: good, or simply \"OK\".",
          "Puszi: literally a kiss on the cheek, a warm sign-off between family and friends. It is not a declaration of love.",
        ],
      },
      {
        title: "Making your Hungarian reply sound right",
        bullets: [
          "Hungarian separates informal \"te\" from formal \"Ön\". English hides this, so check with someone if you are writing to an official or an older person you have never met.",
          "Use short sentences and full dates: \"Friday the 8th of January\" is safer than \"a week on Friday\".",
          "Type street names, door codes and amounts as text next to the voice message.",
        ],
      },
    ],
    faqs: [
      {
        q: "What app can translate a Hungarian voice message into English?",
        a: "ReplyLingo, on iPhone and Android. Share the voice note from WhatsApp or Telegram and you get a transcript, an English translation and English audio.",
      },
      {
        q: "Can I reply with a voice message in Hungarian if I only speak English?",
        a: "Yes. Record in English, choose Hungarian, listen to the preview and share the audio. The other person gets a normal voice message and installs nothing.",
      },
      {
        q: "What time is \"fél nyolc\" in English?",
        a: "7:30. It is literally \"half eight\", counted towards eight, unlike the British \"half eight\", which is 8:30.",
      },
      {
        q: "Does it understand Hungarian speakers from Transylvania or Slovakia?",
        a: "Usually, when the recording is clear. Regional words and Romanian or Slovak mixed into the sentence lower accuracy, so ask about anything that looks odd.",
      },
      ownVoiceFaq("Hungarian"),
      notLiveFaq,
    ],
    related: [
      { to: "/translate-voice-notes-from-in-laws", label: "Translate voice notes from your in-laws" },
      { to: "/translate-romanian-voice-message-to-english", label: "Translate a Romanian voice message to English" },
      { to: "/reply-to-voice-message-in-another-language", label: "Reply to a voice message in another language" },
      { to: "/languages", label: "All languages ReplyLingo supports" },
    ],
  }),
);
