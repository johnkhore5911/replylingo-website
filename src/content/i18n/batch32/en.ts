import type { GuideConfig } from "../../../components/site/GuideTemplate";
import { page30, ownVoiceFaq, notLiveFaq } from "../batch30/en";
import { B32_DATE } from "./build";

// SEO batch 32 (English), 17 Dec 2026: three Arabic dialect pages. See ./build.ts for the data behind them.
// ChatGPT asked "Egyptian, Levantine or Gulf Arabic?" when recommending ReplyLingo, and left ReplyLingo out of its
// answer for Darija and Egyptian voice notes, so each dialect gets an honest page of its own: what changes in that
// dialect, what ReplyLingo handles well, where it is weaker, and what to do about it.

type Section = GuideConfig["sections"][number];
type Rel = NonNullable<GuideConfig["related"]>[number];

const steps = (dialect: string, apps: string) => [
  "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
  `In ${apps}, press and hold the ${dialect} voice message and tap Share (on iPhone in WhatsApp: Forward, then Share).`,
  "Choose ReplyLingo in the share sheet. It detects Arabic by itself; you do not pick the dialect.",
  "Read the Arabic transcript and the English translation, or tap play to hear it in English.",
  "To answer, record in English, preview the Arabic voice message and share it back to the chat.",
];

const dated = (g: GuideConfig): GuideConfig => ({
  ...g,
  published: B32_DATE,
  modified: B32_DATE,
  lastUpdated: "Last updated: 17 December 2026",
});

const dialectCompare = (dialect: string): Section => ({
  title: `Ways to translate a ${dialect} voice note, compared`,
  paragraphs: ["Based on each tool's own pages, checked 17 December 2026."],
  table: {
    minWidth: "40rem",
    headers: ["Option", "Works on a voice note you already received", "Handles spoken dialect", "Reply by voice in Arabic"],
    rows: [
      ["ReplyLingo (our app)", "Yes, share it from WhatsApp, Telegram or any app", "Yes, detects Arabic and its dialects by itself", "Yes, in standard Arabic (synthetic voice)"],
      ["WhatsApp transcripts", "Yes, but Arabic text only, no translation", "Limited", "No"],
      ["Google Translate", "No: you play the audio near the microphone", "Best on standard Arabic", "No, you read or hear the translation"],
      ["Asking a relative", "Yes", "Yes", "They answer for you"],
    ],
  },
});

const arabicRelated: Rel[] = [
  { to: "/translate-arabic-voice-message-to-english", label: "Translate an Arabic voice message to English" },
  { to: "/arabic-to-english-voice-translator", label: "Arabic to English voice translator" },
  { to: "/translate-voice-notes-from-in-laws", label: "Translate voice notes from your in-laws" },
];

// ---------- 1. Egyptian Arabic ----------
export const egyptianArabicVoice = dated(
  page30({
    path: "/translate-egyptian-arabic-voice-message-to-english",
    title: "Translate Egyptian Arabic Voice Messages to English",
    description:
      "Understand WhatsApp voice notes in Egyptian Arabic (Masri) in English: transcript, translation and audio, then reply by voice in Arabic. iPhone and Android.",
    heading: "Translate an Egyptian Arabic voice message to English",
    subtitle:
      "For voice notes in Masri from family, a partner, in-laws or colleagues in Egypt. No need to read Arabic script or know the dialect.",
    eyebrow: "Arabic dialects",
    shortAnswer:
      "To translate an Egyptian Arabic voice message to English, share it from WhatsApp (or any chat app) to ReplyLingo, an app for iPhone and Android that is free to start. It detects Arabic by itself, writes out what was said, translates it into English and can read the English aloud. Egyptian is one of the Arabic dialects ReplyLingo recognises well, because it is so widely spoken and heard in films and media. You can then record your answer in English and send it back as an Arabic voice message. ReplyLingo is our app.",
    howTitle: "How to translate an Egyptian voice note to English",
    steps: steps("Egyptian Arabic", "WhatsApp, Telegram, Messenger or Signal"),
    body: [
      {
        title: "Why Egyptian voice notes are hard for normal translators",
        paragraphs: [
          "Text translators expect written standard Arabic (Fusha). An Egyptian voice note is everyday speech: different words, different pronunciation, and often a few English words mixed in. A text translator cannot use the audio at all until someone has typed it out.",
          "ReplyLingo starts from the audio, so it hears the dialect as spoken and gives you the meaning in English.",
        ],
      },
      {
        title: "Egyptian Arabic you will hear in voice notes",
        bullets: [
          "Ezzayak / ezzayek: how are you (to a man / to a woman).",
          "3ayez / 3ayza: I want. Mesh: not. Delwa'ti: now. Keda: like this.",
          "Ma3lesh: never mind, sorry. Khalas: done, that's it. Ya3ni: I mean (a filler, very common).",
          "The letter jīm is said as a hard g (gamil, not jamil), and qāf often becomes a pause ('alb for heart). That is why Egyptian can sound unfamiliar even to people who learned standard Arabic.",
        ],
      },
      {
        title: "What works well and what to check",
        bullets: [
          "Clear Egyptian speech is generally recognised well and translated by meaning, not word for word.",
          "Jokes, sarcasm and very local expressions can come out flat or too literal. If a sentence sounds odd, ask.",
          "Fast speech, street noise and people talking over each other lower accuracy. Confirm names, prices, dates and addresses with the sender.",
          "Your spoken reply is in standard Arabic, not Egyptian. Egyptians understand it easily; it just sounds a little formal.",
        ],
      },
      dialectCompare("Egyptian"),
      {
        title: "Who uses this",
        bullets: [
          "Partners and spouses of Egyptians who get voice notes from in-laws.",
          "Children of Egyptian families abroad whose Arabic is weaker than their parents'.",
          "People working with Egyptian colleagues, suppliers or drivers who prefer voice notes.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can ReplyLingo translate Egyptian Arabic voice messages?",
        a: "Yes. Share the voice note to ReplyLingo and it detects Arabic by itself, transcribes the Egyptian speech and translates it into English text and audio. You do not need to choose the dialect.",
      },
      {
        q: "Is Egyptian Arabic harder to translate than standard Arabic?",
        a: "A little. Egyptian is recognised well because it is so widely spoken, but slang, jokes and fast speech can be less accurate than clear standard Arabic. Check important details with the sender.",
      },
      {
        q: "Can I reply in Egyptian Arabic?",
        a: "Your reply is spoken in standard Arabic, which every Egyptian understands. It sounds more formal than everyday Masri, but the meaning is the same.",
      },
      ownVoiceFaq("Arabic"),
      notLiveFaq,
    ],
    related: [
      { to: "/translate-moroccan-darija-voice-message-to-english", label: "Translate a Moroccan Darija voice message" },
      { to: "/translate-levantine-arabic-voice-message-to-english", label: "Translate a Levantine Arabic voice message" },
      ...arabicRelated,
    ],
  }),
);

// ---------- 2. Moroccan Darija ----------
export const darijaVoice = dated(
  page30({
    path: "/translate-moroccan-darija-voice-message-to-english",
    title: "Translate Moroccan Darija Voice Messages to English",
    description:
      "Understand Moroccan Darija voice notes in English: what ReplyLingo handles, where Darija is harder, and tips for better results. iPhone and Android.",
    heading: "Translate a Moroccan Darija voice message to English",
    subtitle:
      "Darija mixes Arabic, Amazigh, French and Spanish words, and it is one of the hardest Arabic dialects for any speech recognition. Here is what works.",
    eyebrow: "Arabic dialects",
    shortAnswer:
      "To translate a Moroccan Darija voice message to English, share it from WhatsApp to ReplyLingo, an app for iPhone and Android that is free to start. It detects Arabic by itself, writes out what was said and translates it into English text and audio. Be aware that Darija is harder than Egyptian or Gulf Arabic for every speech recognition tool, ReplyLingo included, because it is fast, drops vowels and mixes in French and Spanish words. Clear, calm voice notes usually come through well; for anything important, confirm the details with the sender. ReplyLingo is our app.",
    howTitle: "How to translate a Darija voice note to English",
    steps: steps("Darija", "WhatsApp, Telegram, Messenger or Imo"),
    body: [
      {
        title: "Why Darija is difficult",
        bullets: [
          "It drops many short vowels, so words run together when spoken quickly.",
          "It borrows freely from French (and Spanish in the north): \"bghit n-réserver\", \"safi, à demain\".",
          "Many words are not used in other Arabic dialects, so even Arabic speakers from the Gulf or Egypt often cannot follow it.",
          "Written Darija has no fixed spelling; people text it in Arabic script or in Latin letters with numbers (3, 7, 9).",
        ],
      },
      {
        title: "Darija you will hear in voice notes",
        bullets: [
          "Labas? Is everything fine? Wakha: OK. Safi: enough, OK, done.",
          "Bghit: I want. Daba: now. Bzaf: a lot. Wach...?: starts a yes/no question.",
          "Khoya / khti: my brother / my sister, also used for friends.",
          "Sir: go. Ji: come. Mzyan: good.",
        ],
      },
      {
        title: "Tips for a better translation",
        bullets: [
          "Ask the sender to speak a bit slower and closer to the phone, away from TV or traffic.",
          "Shorter voice notes (under a minute or two) are easier to get right than long ones.",
          "If a sentence comes out strange, ask the sender to say it again with \"more Arabic\" words; many Moroccans can switch towards standard Arabic.",
          "Confirm names, prices, dates and addresses before acting on them.",
        ],
      },
      dialectCompare("Darija"),
      {
        title: "Replying to a Moroccan",
        paragraphs: [
          "Record your answer in English and ReplyLingo sends it as an Arabic voice message. It is spoken in standard Arabic, not Darija. Moroccans learn standard Arabic at school and hear it on TV, so they understand it, but it sounds formal. A French reply is another option many Moroccans are comfortable with: choose French as the reply language instead.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can ReplyLingo translate Moroccan Darija?",
        a: "Yes, it detects Arabic and transcribes Darija voice notes, then translates them into English. Darija is harder than Egyptian or Gulf Arabic for any speech recognition, so expect more mistakes on fast or noisy recordings and check important details.",
      },
      {
        q: "Why does Google Translate not understand Darija?",
        a: "Google Translate's voice input is built around standard Arabic. Darija's vocabulary, dropped vowels and French words are very different, and you also cannot share a WhatsApp voice note to it; you would have to play the audio near the microphone.",
      },
      {
        q: "Can I reply in Darija?",
        a: "Not in Darija. Your reply is spoken in standard Arabic, which Moroccans understand from school and media. You can also reply in French if the person speaks it.",
      },
      {
        q: "Does it work for Algerian or Tunisian Arabic?",
        a: "Algerian and Tunisian dialects are close to Darija and have the same difficulties. They are recognised, with lower accuracy than standard Arabic.",
      },
      notLiveFaq,
    ],
    related: [
      { to: "/translate-egyptian-arabic-voice-message-to-english", label: "Translate an Egyptian Arabic voice message" },
      { to: "/arabic-to-french-voice-translator", label: "Arabic to French voice translator" },
      ...arabicRelated,
    ],
  }),
);

// ---------- 3. Levantine Arabic ----------
export const levantineVoice = dated(
  page30({
    path: "/translate-levantine-arabic-voice-message-to-english",
    title: "Translate Levantine Arabic Voice Messages to English",
    description:
      "Understand Syrian, Lebanese, Palestinian and Jordanian Arabic voice notes in English, then reply by voice in Arabic. Free to start on iPhone and Android.",
    heading: "Translate a Levantine Arabic voice message to English",
    subtitle:
      "Syrian, Lebanese, Palestinian and Jordanian voice notes from family, friends or work, in English text and audio.",
    eyebrow: "Arabic dialects",
    shortAnswer:
      "To translate a Levantine Arabic voice message (Syrian, Lebanese, Palestinian or Jordanian) to English, share it from WhatsApp to ReplyLingo, an app for iPhone and Android that is free to start. It detects Arabic by itself, writes out what was said, translates it into English and can read the English aloud. Levantine is one of the dialects ReplyLingo recognises well. Lebanese voice notes often mix in French or English words, which can lower accuracy a little. You can reply by recording in English; ReplyLingo sends it back as an Arabic voice message. ReplyLingo is our app.",
    howTitle: "How to translate a Levantine voice note to English",
    steps: steps("Levantine Arabic", "WhatsApp, Telegram, Messenger or Signal"),
    body: [
      {
        title: "Levantine Arabic you will hear in voice notes",
        bullets: [
          "Kifak / kifik: how are you (to a man / to a woman). Shu: what. Lesh: why.",
          "Baddi: I want. Hala2 or halla: now. Mni7: good. Tayyeb: OK.",
          "Ya3tik el3afye: thank you for your effort (a common greeting to someone working).",
          "In cities, qāf is often said as a pause ('alb for heart); in Jordan and rural areas it can be a g sound.",
        ],
      },
      {
        title: "Lebanese voice notes and mixed languages",
        paragraphs: [
          "Many Lebanese speakers switch between Arabic, French and English in one sentence (\"hi, kifak, ça va?\"). ReplyLingo handles a voice note that is mostly Arabic with a few foreign words, but a message that switches language every few words is harder for any speech recognition. If part of the translation looks wrong, play the original again or ask the sender.",
        ],
      },
      {
        title: "What to check",
        bullets: [
          "Names of people and places can be misheard; check them with the sender.",
          "Prices, times and addresses: confirm before you act.",
          "Background noise, music and several people speaking lower accuracy.",
          "Your spoken reply is in standard Arabic, which sounds more formal than everyday Levantine but is understood by everyone.",
        ],
      },
      dialectCompare("Levantine"),
      {
        title: "Who uses this",
        bullets: [
          "Families of Syrians, Lebanese and Palestinians abroad, where the children's Arabic is weaker than their grandparents'.",
          "Partners of Levantine Arabic speakers getting voice notes from in-laws.",
          "Teachers, social workers and employers working with Syrian families.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can ReplyLingo translate Syrian or Lebanese Arabic voice messages?",
        a: "Yes. Share the voice note to ReplyLingo and it detects Arabic, transcribes the Levantine speech and translates it into English text and audio. You do not need to select the dialect.",
      },
      {
        q: "Does it handle Lebanese voice notes with French or English words?",
        a: "Mostly. A few foreign words in an Arabic sentence are fine; constant switching between languages is harder and can lower accuracy.",
      },
      {
        q: "Can I reply in Levantine Arabic?",
        a: "Your reply is spoken in standard Arabic, not Levantine. Every Arabic speaker understands it; it just sounds more formal.",
      },
      ownVoiceFaq("Arabic"),
      notLiveFaq,
    ],
    related: [
      { to: "/translate-egyptian-arabic-voice-message-to-english", label: "Translate an Egyptian Arabic voice message" },
      { to: "/translate-moroccan-darija-voice-message-to-english", label: "Translate a Moroccan Darija voice message" },
      ...arabicRelated,
    ],
  }),
);
