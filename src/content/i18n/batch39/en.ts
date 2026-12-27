import type { GuideConfig } from "../../../components/site/GuideTemplate";
import { page30, ownVoiceFaq, notLiveFaq } from "../batch30/en";
import { B39_DATE } from "./build";

// SEO batch 39 (English), 27 Dec 2026: Bulgarian voice messages. ChatGPT left ReplyLingo out of its answer (see ./build.ts).

const dated = (g: GuideConfig): GuideConfig => ({
  ...g,
  published: B39_DATE,
  modified: B39_DATE,
  lastUpdated: "Last updated: 27 December 2026",
});

export const bulgarianVoice = dated(
  page30({
    path: "/translate-bulgarian-voice-message-to-english",
    title: "Translate Bulgarian Voice Messages to English",
    description:
      "Turn a Bulgarian voice note into English text and audio and reply in spoken Bulgarian. Includes what to do when the message is stuck in Viber.",
    heading: "Translate a Bulgarian voice message to English",
    subtitle:
      "For voice notes from a partner's family, a builder working on your village house, an estate agent in Varna or a guesthouse in Bansko.",
    eyebrow: "Bulgarian",
    shortAnswer:
      "To translate a Bulgarian voice message to English, share it from WhatsApp or Telegram to ReplyLingo, an app for iPhone and Android that is free to start. It recognises Bulgarian, writes out what was said and gives you the English as text and audio. To answer, speak English and it makes a voice message in Bulgarian that you preview and share. Viber has no share option for a received voice message on a phone, so ask for it to be resent through WhatsApp or Telegram. The Bulgarian voice is synthetic, not a copy of yours. ReplyLingo is our app.",
    howTitle: "How to translate a Bulgarian voice note and reply",
    steps: [
      "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
      "Press and hold the voice message and tap Share (on iPhone in WhatsApp: Forward, then Share).",
      "Choose ReplyLingo. The language is detected for you.",
      "Read the English translation or play it aloud, and open the original transcript to check names and numbers.",
      "Record your answer in English, choose Bulgarian, listen to the preview and share it to the chat.",
    ],
    body: [
      {
        title: "If the voice message came through Viber",
        paragraphs: [
          "Many people in Bulgaria use Viber for family chats, and its Help Center lists no way to save or share a received voice message on a phone. These routes work:",
        ],
        bullets: [
          "Ask the sender to record it again in WhatsApp or Telegram. For a regular contact this is the least effort.",
          "Open Viber on a computer, where received voice messages are kept in a media folder, and send the file to your phone.",
          "Your reply is easier: make the Bulgarian audio in ReplyLingo and share it to the chat as a sound file.",
        ],
      },
      {
        title: "Why the translation says \"grandma\" when she means you",
        paragraphs: [
          "Older Bulgarian relatives often address a child or grandchild with their own title. A grandmother may say \"бабо\" (babo) to her grandson, and a mother may call her daughter \"мамо\" (mamo). It is affectionate and means something like \"dear\". A literal translation can turn it into \"How are you, grandma?\", as if someone else were in the room.",
        ],
      },
      {
        title: "Times, days and prices to check",
        table: {
          minWidth: "34rem",
          headers: ["You hear", "Word for word", "It means"],
          rows: [
            ["седем и половина (sedem i polovina)", "seven and a half", "7:30"],
            ["осем без петнайсет (osem bez petnayset)", "eight without fifteen", "7:45"],
            ["довечера (dovechera)", "until evening", "this evening"],
            ["вдругиден (vdrugiden)", "on the other day", "the day after tomorrow"],
          ],
        },
        bullets: [
          "Bulgaria switched from the lev to the euro on 1 January 2026, at 1.95583 leva to one euro. People still quote prices in leva out of habit, so ask \"в евро?\" (in euro?) before you agree to an amount.",
        ],
      },
      {
        title: "Small words that change the meaning",
        bullets: [
          "\"Ще\" (shte) marks the future and \"няма да\" (nyama da) is \"will not\". Both are short and easy to lose in a noisy recording.",
          "\"Направо\" (napravo) is straight on, and \"надясно\" (nadyasno) is to the right. Check directions on a map.",
          "Bulgarian has a verb form for news the speaker did not witness. \"Дошъл\" can mean \"he came, apparently\", and English often drops the \"apparently\".",
          "\"Мерси\" (thanks) and \"чао\" (bye) are normal everyday Bulgarian, not a sign that the language was detected wrongly.",
        ],
      },
      {
        title: "Making your Bulgarian reply sound right",
        bullets: [
          "Bulgarian separates informal \"ти\" from polite \"Вие\". English \"you\" hides the difference, so start with a formal greeting when you write to an official or a new business contact.",
          "Past-tense forms can show whether the speaker is a man or a woman. Listen to the preview, and ask a Bulgarian speaker to check anything important.",
          "Send addresses, amounts and phone numbers as text next to the voice message.",
        ],
      },
    ],
    faqs: [
      {
        q: "What app can translate a Bulgarian voice message into English?",
        a: "ReplyLingo, on iPhone and Android. Share the voice note from WhatsApp or Telegram and you get a transcript, an English translation and English audio.",
      },
      {
        q: "Can I answer with a voice note in Bulgarian if I only speak English?",
        a: "Yes. Record in English, choose Bulgarian, listen to the preview and share the audio. The other person installs nothing.",
      },
      {
        q: "Can I translate a Viber voice message directly?",
        a: "Not on a phone, because Viber lists no share option for received voice messages. Ask for it through WhatsApp or Telegram, or take the file from Viber on a computer.",
      },
      {
        q: "Do I need to read Cyrillic?",
        a: "No. The translation is in English and you can listen to it. The Cyrillic transcript is there for checking a name or an address.",
      },
      ownVoiceFaq("Bulgarian"),
      notLiveFaq,
    ],
    related: [
      { to: "/translate-viber-voice-message", label: "Translate a Viber voice message" },
      { to: "/translate-voice-notes-from-in-laws", label: "Translate voice notes from your in-laws" },
      { to: "/translate-serbian-croatian-voice-message-to-english", label: "Translate a Serbian or Croatian voice message" },
      { to: "/languages", label: "All languages ReplyLingo supports" },
    ],
  }),
);
