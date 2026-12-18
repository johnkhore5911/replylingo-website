import type { GuideConfig } from "../../../components/site/GuideTemplate";
import { page30, ownVoiceFaq, notLiveFaq } from "../batch30/en";
import { B33_DATE } from "./build";

// SEO batch 33 (English), 18 Dec 2026: seven "translate a [language] voice message to English" pages for languages
// the site had no page for. ChatGPT left ReplyLingo out of its answer for Persian and Swahili voice notes (see
// ./build.ts). Each page says plainly what works, where accuracy drops and whether the reply can be spoken.

type Section = GuideConfig["sections"][number];
type Rel = NonNullable<GuideConfig["related"]>[number];
type Faq = { q: string; a: string };

const dated = (g: GuideConfig): GuideConfig => ({
  ...g,
  published: B33_DATE,
  modified: B33_DATE,
  lastUpdated: "Last updated: 18 December 2026",
});

const steps = (lang: string, apps: string, voice: boolean) => [
  "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
  `In ${apps}, press and hold the ${lang} voice message and tap Share (on iPhone in WhatsApp: Forward, then Share).`,
  `Choose ReplyLingo in the share sheet. It detects ${lang} by itself; you do not pick the language.`,
  `Read the ${lang} transcript and the English translation, or tap play to hear it in English.`,
  voice
    ? `To answer, record in English, preview the ${lang} voice message and share it back to the chat.`
    : `To answer, record in English and share the ${lang} text translation back to the chat (${lang} replies are text, not audio).`,
];

const compare = (lang: string, voice: boolean): Section => ({
  title: `Ways to translate a ${lang} voice note, compared`,
  paragraphs: ["Based on each tool's own pages, checked 18 December 2026."],
  table: {
    minWidth: "40rem",
    headers: ["Option", "Works on a voice note you already received", "English translation", `Reply in ${lang}`],
    rows: [
      ["ReplyLingo (our app)", "Yes, share it from WhatsApp, Telegram or any app", "Text and audio", voice ? "Yes, as a voice message (synthetic voice)" : "Yes, as text"],
      ["WhatsApp transcripts", "Yes, but only in a limited set of languages and with no translation", "No", "No"],
      ["Google Translate", "No: you play the audio near the microphone", "Text and audio", "You type or speak it live"],
      ["Uploading the file to a chatbot", "Yes, after saving the audio file", "Text", "No voice message"],
    ],
  },
});

const check = (extra: string[]): Section => ({
  title: "What to check before you rely on it",
  bullets: [
    ...extra,
    "Background noise, several people talking and very fast speech lower accuracy for any speech recognition.",
    "Confirm names, prices, dates, times and addresses with the sender before you act on them.",
  ],
});

const textOnlyFaq = (lang: string): Faq => ({
  q: `Can I reply with a ${lang} voice message?`,
  a: `Not as audio yet. ${lang} is one of the languages where ReplyLingo gives you the translated text only, with a button to share it. You can still record your answer in English and send the ${lang} text.`,
});

const common: Rel[] = [
  { to: "/translate-voice-message-to-english", label: "Translate any voice message to English" },
  { to: "/languages", label: "All languages ReplyLingo supports" },
];

// ---------- 1. Persian (Farsi) ----------
export const persianVoice = dated(
  page30({
    path: "/translate-persian-voice-message-to-english",
    title: "Translate Persian (Farsi) Voice Messages to English",
    description:
      "Understand WhatsApp and Telegram voice notes in Persian (Farsi) in English: transcript, translation and audio. Free to start on iPhone and Android.",
    heading: "Translate a Persian (Farsi) voice message to English",
    subtitle:
      "For voice notes in Farsi from family in Iran, a partner's parents, friends or colleagues. Dari voice notes work too, with lower accuracy.",
    eyebrow: "Persian",
    shortAnswer:
      "To translate a Persian (Farsi) voice message to English, share it from WhatsApp, Telegram or any chat app to ReplyLingo, an app for iPhone and Android that is free to start. It detects Persian by itself, writes out what was said in Persian script, translates it into English and can read the English aloud. You do not need to read Persian or upload files anywhere. To answer, record in English: ReplyLingo gives you the Persian text to send back (Persian replies are text, not audio, for now). ReplyLingo is our app.",
    howTitle: "How to translate a Farsi voice note to English",
    steps: steps("Persian", "WhatsApp, Telegram, Instagram or Signal", false),
    body: [
      {
        title: "Why Farsi voice notes are hard for text translators",
        paragraphs: [
          "Spoken Persian (mohāvere) is quite different from written Persian. People shorten words when they talk: \"miram\" instead of \"miravam\" (I am going), \"khune\" instead of \"khāne\" (house), \"chetori?\" for how are you. A text translator never sees any of this, because nobody has typed the voice note out.",
          "ReplyLingo starts from the audio, transcribes the everyday speech and translates the meaning, so you get natural English rather than a word-for-word result.",
        ],
      },
      {
        title: "Persian you will hear in family voice notes",
        bullets: [
          "Salām, chetori? Hello, how are you? Khubam, merci: I'm fine, thanks (many Iranians say merci).",
          "Ghorbunet beram: literally \"may I be sacrificed for you\", meaning \"you're so kind, thank you\". It is affectionate, not dramatic.",
          "Dastet dard nakone: \"may your hand not hurt\", said to thank someone for cooking or doing something.",
          "Jān / azizam: dear, my dear. Added to names: Maryam-jān.",
          "Ta'ārof: polite back-and-forth refusals (\"no, please, you first\"). A translation can make it sound like a real refusal, so read the tone.",
        ],
      },
      check([
        "Dari (Afghanistan) voice notes are recognised as Persian, with lower accuracy than Iranian Farsi.",
        "Voice notes that switch between Persian and English or Azerbaijani Turkish mid-sentence are harder to transcribe.",
      ]),
      compare("Persian", false),
    ],
    faqs: [
      {
        q: "Can ReplyLingo translate Farsi voice messages from WhatsApp?",
        a: "Yes. Press and hold the voice note in WhatsApp, tap Share (on iPhone: Forward, then Share) and choose ReplyLingo. It detects Persian, shows the Farsi transcript and the English translation, and can read the English aloud.",
      },
      textOnlyFaq("Persian"),
      {
        q: "Does it understand Dari or Afghan Persian?",
        a: "It recognises Dari as Persian. Pronunciation and some words differ from Iranian Farsi, so accuracy is lower; check important details with the sender.",
      },
      {
        q: "Is it better than uploading the file to ChatGPT?",
        a: "It is quicker for everyday voice notes: you share straight from the chat instead of saving and uploading a file, and the history stays on your phone. A chatbot is useful when you want to ask follow-up questions about a long recording.",
      },
      notLiveFaq,
    ],
    related: [
      { to: "/translate-voice-notes-from-in-laws", label: "Translate voice notes from your in-laws" },
      { to: "/translate-telegram-voice-message", label: "Translate a Telegram voice message" },
      ...common,
    ],
  }),
);

// ---------- 2. Swahili ----------
export const swahiliVoice = dated(
  page30({
    path: "/translate-swahili-voice-message-to-english",
    title: "Translate Swahili Voice Messages to English",
    description:
      "Understand Swahili WhatsApp voice notes from Kenya, Tanzania or Uganda in English, then reply with a Swahili voice message. iPhone and Android.",
    heading: "Translate a Swahili voice message to English",
    subtitle:
      "For voice notes from colleagues, staff, suppliers, friends or family in East Africa. Read and hear them in English, and answer in Swahili by voice.",
    eyebrow: "Swahili",
    shortAnswer:
      "To translate a Swahili voice message to English, share it from WhatsApp (or any chat app) to ReplyLingo, an app for iPhone and Android that is free to start. It detects Swahili by itself, writes out what was said, translates it into English and can read the English aloud. To answer, record in English and ReplyLingo turns it into a Swahili voice message you can send back. Clear, standard Swahili comes through best; heavy Sheng slang is harder for any speech recognition. ReplyLingo is our app.",
    howTitle: "How to translate a Swahili voice note to English",
    steps: steps("Swahili", "WhatsApp, Telegram, Messenger or Signal", true),
    body: [
      {
        title: "Who gets Swahili voice notes",
        bullets: [
          "Managers and clients working with teams in Nairobi, Dar es Salaam, Mombasa or Kampala, where WhatsApp voice notes are the normal way to report.",
          "Families and partners of Kenyans and Tanzanians abroad.",
          "Volunteers, NGOs and church groups working in East Africa.",
          "Travellers dealing with drivers, guides and landlords who prefer to talk.",
        ],
      },
      {
        title: "Swahili you will hear in voice notes",
        bullets: [
          "Habari? / Habari yako? How are you? Answer: nzuri (good) or salama (fine).",
          "Mambo? / Vipi? Informal \"what's up\". Answer: poa (cool, fine).",
          "Sawa: OK. Asante (sana): thank you (very much). Pole: sorry, said in sympathy.",
          "Kesho: tomorrow. Leo: today. Sasa hivi: right now (often \"soon\"). Polepole: slowly, take it easy.",
          "Sheng (Nairobi slang) mixes Swahili, English and other languages; voice notes full of it translate less accurately.",
        ],
      },
      check([
        "Voice notes that switch between Swahili and English every few words are common in Kenya; mostly-Swahili messages work best.",
        "Coastal and Tanzanian Swahili is usually closest to the standard language and recognised well.",
      ]),
      compare("Swahili", true),
    ],
    faqs: [
      {
        q: "Is there an app that translates Swahili WhatsApp voice notes into English?",
        a: "Yes. ReplyLingo works from WhatsApp's Share menu: share the Swahili voice note, and you get the Swahili transcript, the English translation and English audio. It is on iPhone and Android and free to start.",
      },
      {
        q: "Can I reply in Swahili by voice?",
        a: "Yes. Record your answer in English and ReplyLingo speaks it in Swahili with a natural synthetic voice. Listen to the preview, then share it to the chat as a normal voice message.",
      },
      {
        q: "Does it understand Sheng?",
        a: "Partly. Sheng changes fast and mixes several languages, so expect more mistakes than with standard Swahili. Ask the sender to repeat key details if the translation looks odd.",
      },
      ownVoiceFaq("Swahili"),
      notLiveFaq,
    ],
    related: [
      { to: "/voice-message-translator-for-business", label: "Voice message translator for business" },
      { to: "/translate-whatsapp-voice-message-to-english", label: "Translate a WhatsApp voice message to English" },
      ...common,
    ],
  }),
);

// ---------- 3. Greek ----------
export const greekVoice = dated(
  page30({
    path: "/translate-greek-voice-message-to-english",
    title: "Translate Greek Voice Messages to English",
    description:
      "Understand Greek WhatsApp and Viber voice notes in English, then reply with a Greek voice message. For family, partners and work. iPhone and Android.",
    heading: "Translate a Greek voice message to English",
    subtitle:
      "For voice notes from a yiayia in Greece or Cyprus, a partner's family, a landlord or a colleague. Read and hear them in English, and answer in Greek by voice.",
    eyebrow: "Greek",
    shortAnswer:
      "To translate a Greek voice message to English, share it from Viber, WhatsApp or any chat app to ReplyLingo, an app for iPhone and Android that is free to start. It detects Greek by itself, writes out what was said in Greek letters, translates it into English and can read the English aloud. To answer, record in English and ReplyLingo sends it back as a Greek voice message with a natural synthetic voice. ReplyLingo is our app.",
    howTitle: "How to translate a Greek voice note to English",
    steps: steps("Greek", "Viber, WhatsApp, Messenger or Signal", true),
    body: [
      {
        title: "Viber or WhatsApp?",
        paragraphs: [
          "Many Greeks and Cypriots use Viber as much as WhatsApp. WhatsApp and Signal let you share a received voice message straight to ReplyLingo. Viber does not document a share option for received voice messages on phones, so ask the sender to resend it through WhatsApp, or see our Viber guide for workarounds.",
        ],
        links: [{ to: "/translate-viber-voice-message", label: "How to translate a Viber voice message" }],
      },
      {
        title: "Greek you will hear in family voice notes",
        bullets: [
          "Ti kaneis? How are you? Kalá: fine. Éla: come on / hi (very common at the start of a call or voice note).",
          "Agápi mou / koukla mou: my love / my doll, said to children and grown-ups alike.",
          "Né means yes and óchi means no, which confuses English speakers at first.",
          "Siga siga: slowly, no rush. Endáxei: OK. Kaló taxídi: have a good trip.",
          "Cypriot Greek has its own words and pronunciation; it is recognised, with somewhat lower accuracy than mainland Greek.",
        ],
      },
      check([
        "Older relatives often record from a distance or with the TV on; ask them to hold the phone closer.",
        "Names of villages, churches and people can be misheard; check them with the sender.",
      ]),
      compare("Greek", true),
    ],
    faqs: [
      {
        q: "Can ReplyLingo translate Greek voice messages to English?",
        a: "Yes. Share the voice note to ReplyLingo and it detects Greek, shows the Greek transcript and the English translation, and can read the English aloud.",
      },
      {
        q: "Can I send a voice message back in Greek?",
        a: "Yes. Record in English, choose Greek as the reply language if it is not already selected, preview the Greek voice message and share it to the chat.",
      },
      {
        q: "Does it work with Cypriot Greek?",
        a: "Yes, Cypriot voice notes are recognised as Greek. Dialect words and fast speech can lower accuracy, so confirm important details.",
      },
      ownVoiceFaq("Greek"),
      notLiveFaq,
    ],
    related: [
      { to: "/translate-viber-voice-message", label: "Translate a Viber voice message" },
      { to: "/voice-message-translator-for-family", label: "Voice message translator for family" },
      ...common,
    ],
  }),
);

// ---------- 4. Hebrew ----------
export const hebrewVoice = dated(
  page30({
    path: "/translate-hebrew-voice-message-to-english",
    title: "Translate Hebrew Voice Messages to English",
    description:
      "Understand Hebrew WhatsApp voice notes in English: transcript, translation and audio, then reply with a Hebrew voice message. iPhone and Android.",
    heading: "Translate a Hebrew voice message to English",
    subtitle:
      "For voice notes from relatives, friends, a landlord or colleagues in Israel. No need to read Hebrew script or follow fast Israeli slang.",
    eyebrow: "Hebrew",
    shortAnswer:
      "To translate a Hebrew voice message to English, share it from WhatsApp (or any chat app) to ReplyLingo, an app for iPhone and Android that is free to start. It detects Hebrew by itself, writes out what was said in Hebrew script, translates it into English and can read the English aloud. To answer, record in English and ReplyLingo sends it back as a Hebrew voice message with a natural synthetic voice. ReplyLingo is our app.",
    howTitle: "How to translate a Hebrew voice note to English",
    steps: steps("Hebrew", "WhatsApp, Telegram, Messenger or Signal", true),
    body: [
      {
        title: "Why spoken Hebrew is tricky",
        paragraphs: [
          "Written Hebrew usually leaves out vowels, and spoken Hebrew is fast, with many short words and English or Arabic loanwords. Text translators need someone to type the message out first; ReplyLingo works directly from the audio.",
          "Hebrew verbs change with gender, so \"I want\" is ani rotze for a man and ani rotza for a woman. A good translation keeps who is speaking clear; the transcript lets a Hebrew speaker check it later.",
        ],
      },
      {
        title: "Hebrew you will hear in voice notes",
        bullets: [
          "Ma nishma? / Ma kore? What's up? Hakol beseder: everything's fine.",
          "Sababa: great, cool. Yalla: come on, let's go. Achla: excellent.",
          "Toda (raba): thank you (very much). Bevakasha: please, you're welcome.",
          "Nu? So? Well? Used to hurry someone along. Rega: one moment.",
          "Shabbat shalom on Friday, chag sameach on holidays.",
        ],
      },
      check([
        "Voice notes that mix Hebrew with English, Russian or Arabic mid-sentence are harder to transcribe.",
        "Names of streets, towns and people can be misheard; check them with the sender.",
      ]),
      compare("Hebrew", true),
    ],
    faqs: [
      {
        q: "Can ReplyLingo translate Hebrew WhatsApp voice messages?",
        a: "Yes. Press and hold the voice note, tap Share (on iPhone: Forward, then Share) and choose ReplyLingo. You get the Hebrew transcript, the English translation and English audio.",
      },
      {
        q: "Can I reply in Hebrew by voice?",
        a: "Yes. Record in English and ReplyLingo speaks it in Hebrew. Listen to the preview, then share it to the chat as a normal voice message.",
      },
      {
        q: "Does it handle Israeli slang?",
        a: "Common slang such as sababa, yalla or achla is usually translated well. Very fast speech, new slang and in-jokes are less reliable, so ask if something sounds off.",
      },
      ownVoiceFaq("Hebrew"),
      notLiveFaq,
    ],
    related: [
      { to: "/translate-arabic-voice-message-to-english", label: "Translate an Arabic voice message to English" },
      { to: "/translate-russian-voice-message-to-english", label: "Translate a Russian voice message to English" },
      ...common,
    ],
  }),
);

// ---------- 5. Gujarati ----------
export const gujaratiVoice = dated(
  page30({
    path: "/translate-gujarati-voice-message-to-english",
    title: "Translate Gujarati Voice Messages to English",
    description:
      "Understand Gujarati WhatsApp voice notes from family or business contacts in English, then reply with a Gujarati voice message. iPhone and Android.",
    heading: "Translate a Gujarati voice message to English",
    subtitle:
      "For voice notes from grandparents in Gujarat, relatives in the UK, US or East Africa, and suppliers who prefer to talk rather than type.",
    eyebrow: "Indian languages",
    shortAnswer:
      "To translate a Gujarati voice message to English, share it from WhatsApp to ReplyLingo, an app for iPhone and Android that is free to start. It detects Gujarati by itself, writes out what was said, translates it into English and can read the English aloud. To answer, record in English and ReplyLingo sends it back as a Gujarati voice message. Clear voice notes come through best; Gujarati mixed with a lot of Hindi or English, or a strong Kathiawadi or Surti accent, lowers accuracy. ReplyLingo is our app.",
    howTitle: "How to translate a Gujarati voice note to English",
    steps: steps("Gujarati", "WhatsApp, Telegram or Messenger", true),
    body: [
      {
        title: "Who uses this",
        bullets: [
          "Second-generation Gujaratis in the UK, US, Canada and East Africa whose grandparents send voice notes they only half understand.",
          "Partners and in-laws of Gujarati families.",
          "Businesses dealing with traders, factories and suppliers in Ahmedabad, Surat or Rajkot, where WhatsApp voice notes are normal for orders and prices.",
        ],
      },
      {
        title: "Gujarati you will hear in voice notes",
        bullets: [
          "Kem cho? How are you? Majama: I'm fine, all good.",
          "Jai Shri Krishna: a very common greeting and goodbye in Gujarati families.",
          "Haa / na: yes / no. Saru: good, OK. Chalo: OK then, let's go.",
          "Ba and bapuji: grandmother and grandfather (or mother and father in some families). Bhai and ben are added to names: Rameshbhai, Nitaben.",
          "Kaale can mean both yesterday and tomorrow; the translation follows the verb, but check dates that matter.",
        ],
      },
      check([
        "Many voice notes mix Gujarati with Hindi or English words; mostly-Gujarati messages work best.",
        "For orders and payments, confirm quantities, prices and dates in writing.",
      ]),
      compare("Gujarati", true),
    ],
    faqs: [
      {
        q: "Can ReplyLingo translate Gujarati voice messages to English?",
        a: "Yes. Share the voice note from WhatsApp to ReplyLingo. It detects Gujarati, shows the transcript and the English translation, and can read the English aloud.",
      },
      {
        q: "Can I reply to my grandparents in Gujarati?",
        a: "Yes. Record in English and ReplyLingo speaks your message in Gujarati with a natural synthetic voice. They receive a normal WhatsApp voice message and do not need the app.",
      },
      {
        q: "What about Kutchi?",
        a: "Kutchi is a separate language and is not one of ReplyLingo's languages. A Kutchi voice note may be partly recognised as Gujarati or Sindhi, with low accuracy.",
      },
      ownVoiceFaq("Gujarati"),
      notLiveFaq,
    ],
    related: [
      { to: "/translate-hindi-voice-message-to-english", label: "Translate a Hindi voice message to English" },
      { to: "/translate-marathi-voice-message-to-english", label: "Translate a Marathi voice message to English" },
      ...common,
    ],
  }),
);

// ---------- 6. Marathi ----------
export const marathiVoice = dated(
  page30({
    path: "/translate-marathi-voice-message-to-english",
    title: "Translate Marathi Voice Messages to English",
    description:
      "Understand Marathi WhatsApp voice notes in English: transcript, translation and audio, then reply with a Marathi voice message. iPhone and Android.",
    heading: "Translate a Marathi voice message to English",
    subtitle:
      "For voice notes from aai-baba, aaji-ajoba, in-laws in Maharashtra, house help, drivers or colleagues in Mumbai and Pune.",
    eyebrow: "Indian languages",
    shortAnswer:
      "To translate a Marathi voice message to English, share it from WhatsApp to ReplyLingo, an app for iPhone and Android that is free to start. It detects Marathi by itself, writes out what was said in Devanagari, translates it into English and can read the English aloud. To answer, record in English and ReplyLingo sends it back as a Marathi voice message. Marathi mixed with a lot of Hindi or English is harder for any speech recognition, so check important details. ReplyLingo is our app.",
    howTitle: "How to translate a Marathi voice note to English",
    steps: steps("Marathi", "WhatsApp, Telegram or Messenger", true),
    body: [
      {
        title: "Who uses this",
        bullets: [
          "People who moved to Mumbai or Pune for work and get voice notes from a landlord, cook, driver or society office in Marathi.",
          "Partners from other states marrying into Marathi families.",
          "Marathi families abroad whose children understand Hindi or English better than Marathi.",
        ],
      },
      {
        title: "Marathi you will hear in voice notes",
        bullets: [
          "Kasa aahes? / Kashi aahes? How are you (to a man / to a woman)? Mi bara aahe: I'm fine.",
          "Ho / nahi: yes / no. Chala: OK, let's go. Bara: OK, fine.",
          "Kay zala? What happened? Kuthe aahes? Where are you?",
          "Udya: tomorrow. Aaj: today. Kaal: yesterday.",
          "Aai, baba, aaji, ajoba: mother, father, grandmother, grandfather.",
        ],
      },
      check([
        "Mumbai voice notes often switch between Marathi, Hindi and English; mostly-Marathi messages work best.",
        "Rural accents and fast speech lower accuracy; ask the sender to speak closer to the phone.",
      ]),
      compare("Marathi", true),
    ],
    faqs: [
      {
        q: "Can ReplyLingo translate Marathi voice notes from WhatsApp?",
        a: "Yes. Press and hold the voice note, tap Share (on iPhone: Forward, then Share) and choose ReplyLingo. You get the Marathi transcript, the English translation and English audio.",
      },
      {
        q: "Can I reply in Marathi by voice?",
        a: "Yes. Record in English (or Hindi) and choose Marathi as the reply language. ReplyLingo speaks it with a natural synthetic voice that you preview before sending.",
      },
      {
        q: "Can it translate Marathi to Hindi instead of English?",
        a: "Yes. ReplyLingo translates into the language you choose in the app, so you can read Marathi voice notes in Hindi if you prefer.",
      },
      ownVoiceFaq("Marathi"),
      notLiveFaq,
    ],
    related: [
      { to: "/translate-hindi-voice-message-to-english", label: "Translate a Hindi voice message to English" },
      { to: "/translate-gujarati-voice-message-to-english", label: "Translate a Gujarati voice message to English" },
      ...common,
    ],
  }),
);

// ---------- 7. Dutch ----------
export const dutchVoice = dated(
  page30({
    path: "/translate-dutch-voice-message-to-english",
    title: "Translate Dutch Voice Messages to English",
    description:
      "Understand Dutch and Flemish WhatsApp voice notes (spraakberichten) in English, then reply with a Dutch voice message. Free to start on iPhone and Android.",
    heading: "Translate a Dutch voice message to English",
    subtitle:
      "For voice notes from a Dutch partner's family, a landlord, your child's school group or colleagues in the Netherlands or Belgium.",
    eyebrow: "Dutch",
    shortAnswer:
      "To translate a Dutch voice message to English, share it from WhatsApp (or any chat app) to ReplyLingo, an app for iPhone and Android that is free to start. It detects Dutch by itself, writes out what was said, translates it into English and can read the English aloud. It handles Flemish voice notes too. To answer, record in English and ReplyLingo sends it back as a Dutch voice message. ReplyLingo is our app.",
    howTitle: "How to translate a Dutch voice note to English",
    steps: steps("Dutch", "WhatsApp, Telegram, Messenger or Signal", true),
    body: [
      {
        title: "Why internationals get so many Dutch voice notes",
        paragraphs: [
          "In the Netherlands and Flanders, WhatsApp groups run everything: the class parents' group, the street, the sports club, the landlord and the in-laws. Many Dutch people speak excellent English but still send quick spraakberichten in Dutch. WhatsApp can transcribe some voice notes, but only into Dutch text, not English.",
        ],
      },
      {
        title: "Dutch you will hear in voice notes",
        bullets: [
          "Hoi / hallo, hoe gaat het? Hi, how are you? Goed, hoor: fine, really.",
          "Gezellig: cosy, fun, nice to be together (there is no single English word).",
          "Lekker: tasty, but also nice or great (lekker weertje: nice weather).",
          "Even: just, quickly (ik bel je even: I'll give you a quick call). Hè? Huh? Right?",
          "Flemish voice notes use words like ge/gij (you) and allez; they are recognised, sometimes with lower accuracy.",
        ],
      },
      check([
        "Dialects such as Limburgish or West Flemish are harder for any speech recognition than standard Dutch.",
        "School and club messages often contain dates, times and amounts; check them before you plan around them.",
      ]),
      compare("Dutch", true),
    ],
    faqs: [
      {
        q: "Can ReplyLingo translate Dutch WhatsApp voice messages to English?",
        a: "Yes. Share the voice note from WhatsApp to ReplyLingo. It detects Dutch, shows the Dutch transcript and the English translation, and can read the English aloud.",
      },
      {
        q: "Does it work with Flemish (Belgian Dutch)?",
        a: "Yes. Flemish is recognised as Dutch. Strong regional dialects lower accuracy, so check important details.",
      },
      {
        q: "Can I reply in Dutch by voice?",
        a: "Yes. Record in English and ReplyLingo speaks it in Dutch with a natural synthetic voice. Preview it, then share it to the chat.",
      },
      ownVoiceFaq("Dutch"),
      notLiveFaq,
    ],
    related: [
      { to: "/translate-english-voice-message-to-dutch", label: "Translate an English voice message to Dutch" },
      { to: "/translate-german-voice-message-to-english", label: "Translate a German voice message to English" },
      ...common,
    ],
  }),
);

export const BATCH33_EN: GuideConfig[] = [persianVoice, swahiliVoice, greekVoice, hebrewVoice, gujaratiVoice, marathiVoice, dutchVoice];
