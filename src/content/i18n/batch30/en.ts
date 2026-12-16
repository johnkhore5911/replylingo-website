import type { GuideConfig } from "../../../components/site/GuideTemplate";
import { SHOTS } from "../batch17/en";

// SEO batch 30 (English), 13 Dec 2026. Ten new URLs only; no existing page changes (owner's rule).
// Search Console, last 3 months (to 11 Dec 2026): "traduction anglais francais voice" 2,686 impressions (pos 7.1),
// "traductor inglés español voz" 1,476 (5.8), "traducteur anglais français vocal" 891 (8.4), "traduire anglais
// français vocal" 736 (6.2), "traduttore vocale" 37 (45.1), "traduttore inglese italiano vocale" 23 (20.7),
// "traductor portugues español audio" 26 (56.2), "ترجمة من الفرنسية إلى العربية بالصوت" 25 (30.4),
// "urdu to english translator voice" 22 (5.5), "message répondeur en espagnol" 41 (47.2),
// "hear how my english message sounds before sending" 21 (2.9). Bing: "голосовой переводчик с немецкого на русский"
// (4.75), "convert voice msg from brazilian portuguese to american english" (4.0).
// The native fr/es/it/pt pages for these queries already exist and are not touched; these English pages link to them.
// ChatGPT temporary-chat test, 13 Dec 2026 ("French boyfriend sends WhatsApp voice notes in French, app to translate
// and reply in French by voice?"): ReplyLingo first, then ChatTune and Voxenti; it then asked whether the reply could
// sound like the user's own voice, so every page answers that plainly.
//
// Facts: iPhone and Android, share from any app, 100+ languages (55 with a spoken voice), free to start, no account
// needed, voice notes up to 15 minutes, reply voice is synthetic (not a clone), not a live call interpreter, history on
// the device. Processing: speech-to-text Groq (OpenAI backup), translation OpenAI, voice Google Cloud.
const DATE = "2026-12-13";
const UPDATED = "Last updated: 13 December 2026";
const NOTE =
  "We make ReplyLingo. Accuracy depends on the recording, so check names, numbers, dates and addresses with the sender.";

type Rel = NonNullable<GuideConfig["related"]>[number];
type Section = GuideConfig["sections"][number];
type Faq = { q: string; a: string };

type Page = {
  path: string;
  title: string;
  description: string;
  heading: string;
  subtitle: string;
  eyebrow?: string;
  shortAnswer: string;
  howTitle: string;
  steps: string[];
  body: Section[];
  faqs: Faq[];
  related: Rel[];
};

const COMPARE_NOTE = "Based on each tool's own pages, checked 13 December 2026.";

export function page30(p: Page): GuideConfig {
  return {
    path: p.path,
    title: p.title,
    description: p.description,
    breadcrumb: p.heading,
    eyebrow: p.eyebrow ?? "Quick answer",
    heading: p.heading,
    subtitle: p.subtitle,
    lastUpdated: UPDATED,
    note: NOTE,
    published: DATE,
    modified: DATE,
    shortAnswer: p.shortAnswer,
    howTo: { name: p.howTitle, steps: p.steps },
    sections: [
      { title: p.howTitle, numbered: true, steps: [{ heading: "With ReplyLingo", items: p.steps }], screenshot: SHOTS },
      ...p.body,
      {
        title: "Good to know",
        bullets: [
          "ReplyLingo is free to start on iPhone and Android, with no account needed.",
          "Voice notes up to 15 minutes. The other person does not need the app: they get a normal voice message.",
          "Audio is processed by AI services: speech-to-text by Groq (OpenAI as backup), translation by OpenAI and the spoken voice by Google Cloud. ReplyLingo keeps no server copy of your audio, transcripts or translations.",
          "Translating and recording need an internet connection. Noise, accents and fast speech lower accuracy, so confirm names, numbers, dates and addresses with the sender.",
        ],
      },
    ],
    images: [],
    faqs: p.faqs,
    related: [
      ...p.related,
      { to: "/real-time-voice-translator-vs-voice-message-translator", label: "Real-time voice translator vs voice message translator" },
      { to: "/free-voice-message-translator-app", label: "Free voice message translator app" },
      { to: "/pricing", label: "ReplyLingo pricing and free plan" },
    ],
    ctaTitle: "Try ReplyLingo on your next voice message",
  };
}

export const shareSteps = (from: string, to: string, apps: string) => [
  "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
  `In ${apps}, press and hold the ${from} voice message and tap Share (on iPhone in WhatsApp: Forward, then Share).`,
  "Choose ReplyLingo in the share sheet. It detects the language by itself.",
  `Read the ${from} transcript and the ${to} translation, or tap play to hear it in ${to}.`,
  `Record your answer in ${to}, preview it, and share the translated ${from} voice message back to the chat.`,
];

export const sendSteps = (from: string, to: string) => [
  "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
  `Open a translation and record what you want to say in ${from}.`,
  `Choose ${to} as the language to reply in.`,
  `Preview the ${to} text and audio; record again if you want to change something.`,
  `Share the ${to} voice message to WhatsApp, Telegram, Messenger or any chat.`,
];

export const compareTable = (from: string, to: string): Section => ({
  title: `${from} to ${to} voice translators compared`,
  paragraphs: [COMPARE_NOTE],
  table: {
    minWidth: "40rem",
    headers: ["Tool", "Voice notes you already received", `Reply as a ${to === "English" ? from : to} voice message`, "Best for"],
    rows: [
      ["ReplyLingo (our app)", "Yes, from the Share menu of any app", "Yes, synthetic voice", "WhatsApp, Telegram, Instagram and other voice messages"],
      ["Google Translate", "No: you play the audio near the microphone", "No, you read the translation", "Live face-to-face talk and text"],
      ["Microsoft Translator", "No", "No", "Live multi-person conversations"],
      ["WhatsApp transcripts", "Text in the original language only, no translation", "No", "Reading a voice note in your own language"],
    ],
  },
});

export const ownVoiceFaq = (lang: string): Faq => ({
  q: `Will the ${lang} voice message sound like my own voice?`,
  a: `No. ReplyLingo speaks your message in ${lang} with a natural synthetic voice, not a clone of your voice. You hear the preview before you send it.`,
});

export const notLiveFaq: Faq = {
  q: "Does it work for live phone calls?",
  a: "No. ReplyLingo translates voice messages and recordings, not live calls. For a live face-to-face conversation, use a conversation mode such as Google Translate's.",
};

// ---------- 1. English to French voice translator ----------
export const englishToFrenchVoice = page30({
  path: "/english-to-french-voice-translator",
  title: "English to French Voice Translator for Voice Messages",
  description:
    "Translate English to French by voice: record in English and send a French voice message, or hear French voice notes in English. Free on iPhone and Android.",
  heading: "English to French voice translator",
  subtitle:
    "Speak English, send French. Understand French voice notes in English. For WhatsApp, Telegram, Instagram, Messenger and any app that shares audio.",
  shortAnswer:
    "For voice messages, the easiest English to French voice translator is ReplyLingo, an app for iPhone and Android that is free to start. Record what you want to say in English and ReplyLingo turns it into a spoken French voice message you can send on WhatsApp or any chat. When a French voice note arrives, share it to ReplyLingo to read and hear it in English. For a face-to-face conversation, a live mode such as Google Translate's conversation mode fits better. ReplyLingo is our app.",
  howTitle: "How to send a French voice message when you speak English",
  steps: sendSteps("English", "French"),
  body: [
    {
      title: "Which English to French voice translator do you need?",
      bullets: [
        "Someone sends you French voice notes and you want to understand and answer them by voice: ReplyLingo.",
        "You are talking with someone in person, in a shop, hotel or taxi in France: a live conversation mode such as Google Translate or Microsoft Translator.",
        "One sentence, once: typing it into any text translator is fine.",
      ],
    },
    compareTable("English", "French"),
    {
      title: "Translate a French voice note to English",
      paragraphs: [
        "It works the other way too. Press and hold the French voice message, tap Share and choose ReplyLingo. You get the French transcript, the English translation and an English audio you can play. France, Belgian, Swiss, Canadian (Québec) and African French are all recognised; very fast or noisy recordings are less accurate.",
      ],
    },
    {
      title: "French that trips up voice translators",
      bullets: [
        "Tu or vous: say who you are talking to (\"my partner\", \"my landlord\") in your English message and keep it simple, so the French uses the right level of politeness.",
        "Spoken French drops words: \"chais pas\" for \"je ne sais pas\", \"t'es où ?\" for \"tu es où ?\". Good speech-to-text handles most of it, but slang and verlan can be missed.",
        "Numbers, times and addresses are the details to double-check before you act on them.",
      ],
    },
    {
      title: "Who uses this",
      bullets: [
        "Couples where one partner speaks French and the other English.",
        "People with French-speaking in-laws, landlords, clients or colleagues on WhatsApp.",
        "Expats and students in France, Belgium, Switzerland or Québec.",
      ],
      links: [
        { href: "/fr/traducteur-vocal-anglais-francais", label: "Traducteur vocal anglais français (in French)" },
      ],
    },
  ],
  faqs: [
    {
      q: "What is the best English to French voice translator app?",
      a: "For voice messages, ReplyLingo: record in English and it sends a French voice message, and it translates French voice notes you receive into English text and audio. For live in-person conversations, Google Translate's conversation mode is the common choice.",
    },
    {
      q: "Can I send a voice message in French if I don't speak French?",
      a: "Yes. Record in English and ReplyLingo speaks your message in French with a natural synthetic voice. Listen to the preview, then share it to the chat.",
    },
    ownVoiceFaq("French"),
    { q: "Does it understand Canadian (Québec) French?", a: "Yes. Québec French is recognised, though strong accents and slang lower accuracy, as with any speech recognition." },
    notLiveFaq,
  ],
  related: [
    { to: "/french-to-english-voice-translator", label: "French to English voice translator" },
    { to: "/translate-french-voice-message-to-english", label: "Translate a French voice message to English" },
    { to: "/translate-english-voice-message-to-french", label: "Translate an English voice message to French" },
  ],
});

// ---------- 2 + 3 + 8. X to English voice translator ----------
type ToEnglish = {
  slug: string;
  name: string;
  apps: string;
  extraSubtitle: string;
  intro: string;
  speech: string[];
  who: string[];
  native?: { href: string; label: string };
  faqs: Faq[];
  related: Rel[];
};

export function voiceToEnglish(l: ToEnglish): GuideConfig {
  return page30({
    path: `/${l.slug}-to-english-voice-translator`,
    title: `${l.name} to English Voice Translator for Voice Messages`,
    description: `Translate ${l.name} speech to English: hear ${l.name} voice notes in English and reply by voice in ${l.name}. iPhone and Android, free to start.`,
    heading: `${l.name} to English voice translator`,
    subtitle: `Understand ${l.name} voice messages in English and answer by voice in ${l.name}. ${l.extraSubtitle}`,
    shortAnswer: `For ${l.name} voice messages, the simplest ${l.name} to English voice translator is ReplyLingo, an app for iPhone and Android that is free to start. Share a ${l.name} voice note from ${l.apps} to it: ReplyLingo writes out the ${l.name}, translates it into English and reads the English aloud. Then record your answer in English and it speaks it in ${l.name}, ready to send back. For a live face-to-face conversation, use a live mode such as Google Translate's conversation mode. ReplyLingo is our app.`,
    howTitle: `How to translate ${l.name} speech to English`,
    steps: shareSteps(l.name, "English", l.apps),
    body: [
      { title: "Voice messages or live conversation?", paragraphs: [l.intro] },
      compareTable(l.name, "English"),
      { title: `${l.name} speech that trips up translators`, bullets: l.speech },
      { title: "Who uses this", bullets: l.who, ...(l.native ? { links: [l.native] } : {}) },
    ],
    faqs: [
      {
        q: `What is the best ${l.name} to English voice translator?`,
        a: `For voice messages, ReplyLingo: share the ${l.name} recording, read and hear it in English, and reply by voice in ${l.name}. For live in-person talk, Google Translate and Microsoft Translator have conversation modes.`,
      },
      {
        q: `Can I reply in ${l.name} without speaking it?`,
        a: `Yes. Record your answer in English and ReplyLingo speaks it in ${l.name} with a synthetic voice. Preview it before sending.`,
      },
      ownVoiceFaq(l.name),
      ...l.faqs,
      notLiveFaq,
    ],
    related: l.related,
  });
}

export const frenchToEnglishVoice = voiceToEnglish({
  slug: "french",
  name: "French",
  apps: "WhatsApp, Messenger, Instagram or Telegram",
  extraSubtitle: "Made for couples, families and expats.",
  intro:
    "Most people searching for a French to English voice translator have one of two needs. If someone keeps sending you French voice notes, you need a tool that opens the recording you already have and lets you answer by voice: that is what ReplyLingo does. If you are standing in front of someone in Paris, you need live speech-to-speech, which is what Google Translate's conversation mode is for.",
  speech: [
    "Liaisons and elision run words together (\"les amis\", \"j'ai\"), which is why playing audio into a microphone often fails; sharing the original file gives cleaner results.",
    "Informal spoken French drops the \"ne\" and shortens words: \"j'sais pas\", \"y'a\", \"t'inquiète\". These are handled in most cases.",
    "Québec, Belgian and West African French use different words for the same thing (\"char\" for car in Québec, \"septante\" for 70 in Belgium). Check numbers carefully.",
  ],
  who: [
    "Partners of French speakers who get voice notes every day.",
    "Parents talking with a French-speaking school, nanny or host family.",
    "Businesses answering French-speaking customers on WhatsApp.",
  ],
  native: { href: "/fr/traduire-message-vocal-anglais-en-francais", label: "Traduire un message vocal anglais en français (in French)" },
  faqs: [
    {
      q: "My French boyfriend or girlfriend sends voice notes. Can I reply in French?",
      a: "Yes. Share their voice note to ReplyLingo to read and hear it in English, then record your answer in English. ReplyLingo speaks it in French and you send it back in the same chat.",
    },
  ],
  related: [
    { to: "/english-to-french-voice-translator", label: "English to French voice translator" },
    { to: "/translate-french-voice-message-to-english", label: "Translate a French voice message to English" },
    { to: "/voice-message-translator-for-couples", label: "Voice message translator for couples" },
  ],
});

export const spanishToEnglishVoice = voiceToEnglish({
  slug: "spanish",
  name: "Spanish",
  apps: "WhatsApp, Instagram, Messenger or Telegram",
  extraSubtitle: "Mexican, Caribbean, Argentine and Spain accents.",
  intro:
    "If you get Spanish voice notes (audios) from a partner, in-laws, a nanny, a contractor or customers, you need a translator that opens the voice message you already received. ReplyLingo does that and also turns your English answer into a Spanish voice message. For live, face-to-face talk, use a conversation mode such as Google Translate's.",
  speech: [
    "Fast Caribbean and Andalusian Spanish drops final s sounds (\"ehtá\" for \"está\"), which lowers accuracy on noisy recordings.",
    "Regional words differ: \"carro\", \"coche\" and \"auto\" all mean car; \"ahorita\" can mean now or later in Mexico. The translation keeps the meaning, but ask if timing matters.",
    "Voseo in Argentina and Uruguay (\"vos tenés\") is recognised.",
  ],
  who: [
    "English-Spanish couples and families.",
    "People working with Spanish-speaking caregivers, nannies, contractors or landlords.",
    "Small businesses answering Spanish-speaking customers on WhatsApp.",
  ],
  native: { href: "/es/traductor-de-voz-ingles-espanol", label: "Traductor de voz inglés español (in Spanish)" },
  faqs: [
    {
      q: "Can it translate WhatsApp audios from Spanish to English?",
      a: "Yes. Press and hold the audio in WhatsApp, tap Share (on iPhone: Forward, then Share) and choose ReplyLingo. It shows the Spanish transcript and the English translation and reads it aloud.",
    },
  ],
  related: [
    { to: "/english-to-spanish-voice-translator", label: "English to Spanish voice translator" },
    { to: "/translate-spanish-voice-message-to-english", label: "Translate a Spanish voice message to English" },
    { to: "/translate-voice-notes-from-in-laws", label: "Translate voice notes from your in-laws" },
  ],
});

export const urduToEnglishVoice = voiceToEnglish({
  slug: "urdu",
  name: "Urdu",
  apps: "WhatsApp, Imo, Messenger or Telegram",
  extraSubtitle: "For family voice notes from Pakistan and India.",
  intro:
    "Urdu voice notes are common in family WhatsApp groups, and many relatives prefer speaking to typing. A text translator can't open a voice note, and playing it near a microphone loses words. ReplyLingo opens the recording you received, shows it in English and lets you answer by voice in Urdu.",
  speech: [
    "Everyday Urdu mixes in English words (\"office\", \"ticket\", \"phone\"); these are kept and translated in context.",
    "Urdu and Hindi sound very similar when spoken. ReplyLingo detects the language itself, so mixed Hindi-Urdu speech still translates.",
    "Punjabi or Pashto phrases inside an Urdu voice note may be less accurate. Check names and amounts.",
  ],
  who: [
    "Children and grandchildren abroad who don't read or speak Urdu well.",
    "Partners of Urdu speakers.",
    "Businesses with customers in Pakistan.",
  ],
  faqs: [
    {
      q: "Can it read Urdu voice notes out loud in English?",
      a: "Yes. After you share the voice note, ReplyLingo shows the Urdu transcript and English translation and can play the English aloud.",
    },
  ],
  related: [
    { to: "/translate-urdu-voice-message-to-english", label: "Translate an Urdu voice message to English" },
    { to: "/translate-english-voice-message-to-urdu", label: "Translate an English voice message to Urdu" },
    { to: "/translate-hindi-voice-message-to-english", label: "Translate a Hindi voice message to English" },
  ],
});

// ---------- 4. English to Italian voice translator ----------
export const englishToItalianVoice = page30({
  path: "/english-to-italian-voice-translator",
  title: "English to Italian Voice Translator for Voice Messages",
  description:
    "Translate English to Italian by voice: record in English and send an Italian voice message, or hear Italian vocali in English. Free on iPhone and Android.",
  heading: "English to Italian voice translator",
  subtitle:
    "Speak English, send Italian. Understand Italian voice notes (vocali) in English, from WhatsApp, Telegram, Instagram or any app.",
  shortAnswer:
    "For voice messages, the easiest English to Italian voice translator is ReplyLingo, an app for iPhone and Android that is free to start. Record your message in English and ReplyLingo speaks it in Italian, ready to send on WhatsApp or any chat. When an Italian vocale arrives, share it to ReplyLingo to read and hear it in English. For live face-to-face talk, use a conversation mode such as Google Translate's. ReplyLingo is our app.",
  howTitle: "How to send an Italian voice message when you speak English",
  steps: sendSteps("English", "Italian"),
  body: [
    compareTable("English", "Italian"),
    {
      title: "Translate an Italian vocale to English",
      paragraphs: [
        "Italians send a lot of voice notes (vocali), often long ones. Press and hold the vocale, tap Share and choose ReplyLingo: you get the Italian transcript, the English translation and English audio. Voice notes up to 15 minutes are supported.",
      ],
    },
    {
      title: "Italian that trips up voice translators",
      bullets: [
        "Tu or Lei: mention in English who you are talking to so the formality comes out right.",
        "Regional accents (Neapolitan, Sicilian, Roman) are recognised as Italian, but true dialect speech is less accurate.",
        "Italians often say numbers fast; check prices, times and addresses.",
      ],
    },
    {
      title: "Who uses this",
      bullets: [
        "Partners and in-laws in English-Italian families.",
        "People with Italian-speaking landlords, hosts or colleagues.",
        "Travellers and students staying in Italy.",
      ],
      links: [{ href: "/it/traduttore-vocale-inglese-italiano", label: "Traduttore vocale inglese italiano (in Italian)" }],
    },
  ],
  faqs: [
    {
      q: "What is the best English to Italian voice translator app?",
      a: "For voice messages, ReplyLingo: record in English and it sends an Italian voice message, and it translates Italian vocali into English text and audio. For live conversations, Google Translate's conversation mode.",
    },
    ownVoiceFaq("Italian"),
    { q: "Can it handle long Italian voice notes?", a: "Yes, up to 15 minutes per voice note." },
    notLiveFaq,
  ],
  related: [
    { to: "/translate-italian-voice-message-to-english", label: "Translate an Italian voice message to English" },
    { to: "/translate-english-voice-message-to-italian", label: "Translate an English voice message to Italian" },
    { to: "/send-voice-message-in-another-language", label: "Send a voice message in another language" },
  ],
});

// ---------- 5 + 6 + 7. Language pairs without English ----------
type Pair = {
  from: string;
  to: string;
  description: string;
  subtitle: string;
  apps: string;
  intro: string;
  tips: string[];
  who: string[];
  faqs: Faq[];
  related: Rel[];
};

export function pairPage(p: Pair): GuideConfig {
  const slug = `${p.from.toLowerCase()}-to-${p.to.toLowerCase()}-voice-translator`;
  return page30({
    path: `/${slug}`,
    title: `${p.from} to ${p.to} Voice Translator for Voice Messages`,
    description: p.description,
    heading: `${p.from} to ${p.to} voice translator`,
    subtitle: p.subtitle,
    shortAnswer: `For voice messages, the simplest ${p.from} to ${p.to} voice translator is ReplyLingo, an app for iPhone and Android that is free to start. Share a ${p.from} voice note from ${p.apps} to it and you read and hear it in ${p.to}; record your answer in ${p.to} and ReplyLingo sends it as a ${p.from} voice message. It translates directly between the two languages, so you don't need English in between. ReplyLingo is our app.`,
    howTitle: `How to translate ${p.from} voice messages to ${p.to}`,
    steps: shareSteps(p.from, p.to, p.apps),
    body: [
      {
        title: `Choose ${p.to} as your language`,
        paragraphs: [p.intro],
      },
      compareTable(p.from, p.to),
      { title: "Tips for better results", bullets: p.tips },
      { title: "Who uses this", bullets: p.who },
    ],
    faqs: [
      {
        q: `What is the best ${p.from} to ${p.to} voice translator?`,
        a: `For voice messages, ReplyLingo: share the ${p.from} recording, read and hear it in ${p.to}, and reply by voice in ${p.from}. For live in-person talk, Google Translate's conversation mode.`,
      },
      {
        q: `Can I set the app in ${p.to}?`,
        a: `Yes. Pick ${p.to} as the language you read and hear in. The app interface is available in 20 languages.`,
      },
      ownVoiceFaq(p.from),
      ...p.faqs,
      notLiveFaq,
    ],
    related: p.related,
  });
}

export const portugueseToSpanishVoice = pairPage({
  from: "Portuguese",
  to: "Spanish",
  description:
    "Translate Portuguese voice messages to Spanish and reply by voice in Portuguese. Brazilian and European Portuguese, WhatsApp audios, iPhone and Android.",
  subtitle: "Brazilian or European Portuguese audios heard in Spanish, with a voice reply in Portuguese. For WhatsApp and any chat app.",
  apps: "WhatsApp, Instagram or Telegram",
  intro:
    "Portuguese and Spanish look close on paper, but spoken Brazilian Portuguese is hard to follow for Spanish speakers, especially in fast WhatsApp audios. Set Spanish as the language to read and hear, share the Portuguese audio to ReplyLingo and answer in Spanish: the person receives your reply as a Portuguese voice message.",
  tips: [
    "False friends are common (\"embaraçada\" is confused, not pregnant; \"exquisito\" in Portuguese means strange). Trust the translation over what the word sounds like.",
    "Brazilian and European Portuguese are both recognised.",
    "Check prices in reais and euros, and dates, before acting on them.",
  ],
  who: [
    "Spanish speakers with Brazilian partners, family or friends.",
    "Businesses in Latin America selling to customers in Brazil.",
    "Workers and students moving between Brazil, Portugal and Spanish-speaking countries.",
  ],
  faqs: [
    {
      q: "Does it work for Spanish to Portuguese too?",
      a: "Yes. Choose Portuguese as your language and share Spanish audios; it works in both directions.",
    },
  ],
  related: [
    { to: "/translate-portuguese-voice-message-to-english", label: "Translate a Portuguese voice message to English" },
    { to: "/translate-voice-messages-any-app", label: "Translate voice messages from any app" },
    { to: "/reply-to-voice-message-in-another-language", label: "Reply to a voice message in another language" },
  ],
});

export const frenchToArabicVoice = pairPage({
  from: "French",
  to: "Arabic",
  description:
    "Translate French voice messages to Arabic and reply by voice in French. For WhatsApp voice notes between French and Arabic speakers, on iPhone and Android.",
  subtitle: "French voice notes read and heard in Arabic, with a spoken reply in French. Useful for families in France, Belgium and the Maghreb.",
  apps: "WhatsApp, Messenger or Instagram",
  intro:
    "Many families between France, Belgium, Morocco, Algeria, Tunisia and the Middle East send voice notes in French that a parent or grandparent understands better in Arabic. Choose Arabic as your language in ReplyLingo, share the French voice note, and read or hear it in Arabic. Record your answer in Arabic and it goes back as a French voice message.",
  tips: [
    "Arabic is translated into standard written Arabic; spoken dialect (Darija, Egyptian, Levantine) in your own replies is recognised, but results vary.",
    "French voice notes that mix in Darija or Arabic words are handled, though less accurately.",
    "Check names, amounts and appointment times with the sender.",
  ],
  who: [
    "Arabic-speaking parents and grandparents with French-speaking children or grandchildren.",
    "Arabic speakers dealing with French schools, doctors or landlords by WhatsApp.",
    "Businesses in the Maghreb working with French clients.",
  ],
  faqs: [
    {
      q: "Does it work from Arabic to French as well?",
      a: "Yes. Choose French as your language and share Arabic voice notes; you can then reply in French and send it as an Arabic voice message.",
    },
  ],
  related: [
    { to: "/translate-arabic-voice-message-to-english", label: "Translate an Arabic voice message to English" },
    { to: "/voice-message-translator-for-family", label: "Voice message translator for family" },
    { to: "/translate-voice-messages-any-app", label: "Translate voice messages from any app" },
  ],
});

export const germanToRussianVoice = pairPage({
  from: "German",
  to: "Russian",
  description:
    "Translate German voice messages to Russian and reply by voice in German. For WhatsApp and Telegram Sprachnachrichten, on iPhone and Android.",
  subtitle: "German Sprachnachrichten read and heard in Russian, with a spoken reply in German. For Telegram, WhatsApp and any chat app.",
  apps: "Telegram, WhatsApp or Viber",
  intro:
    "Russian speakers living in Germany, Austria or Switzerland often get German voice messages from landlords, employers, schools and Behörden-related contacts. Choose Russian as your language in ReplyLingo, share the German voice message and read or hear it in Russian. Record your answer in Russian and it is sent as a German voice message.",
  tips: [
    "Du or Sie: mention in your Russian reply who you are writing to so the German uses the right form.",
    "Long German compound words (Nebenkostenabrechnung) are translated as a whole; check amounts and deadlines.",
    "Swiss German dialect is much harder to recognise than standard German.",
  ],
  who: [
    "Russian and Ukrainian speakers living in Germany, Austria and Switzerland.",
    "Families with German-speaking children or partners.",
    "Workers talking with German-speaking employers or clients.",
  ],
  faqs: [
    {
      q: "Does it work from Russian to German as well?",
      a: "Yes. Choose German as your language and share Russian voice messages, for example from Telegram.",
    },
  ],
  related: [
    { to: "/german-to-english-voice-translator", label: "German to English voice translator" },
    { to: "/russian-to-english-voice-translator", label: "Russian to English voice translator" },
    { to: "/translate-telegram-voice-message", label: "Translate a Telegram voice message" },
  ],
});

// ---------- 9. Spanish voicemail greeting ----------
export const spanishVoicemailGreeting = page30({
  path: "/spanish-voicemail-greeting",
  eyebrow: "How to",
  title: "Spanish Voicemail Greeting: Examples and How to Record One",
  description:
    "Spanish voicemail greeting examples for personal and business phones, plus how to get a natural Spanish recording even if you don't speak Spanish.",
  heading: "Spanish voicemail greeting",
  subtitle:
    "Ready-to-use Spanish voicemail messages, a bilingual English-Spanish version, and how to turn your English greeting into Spanish audio.",
  shortAnswer:
    "A simple Spanish voicemail greeting is: \"Hola, has llamado a [nombre]. En este momento no puedo contestar. Por favor, deja tu nombre, tu número y un mensaje, y te llamaré lo antes posible. Gracias.\" If you don't speak Spanish, record your greeting in English in ReplyLingo, choose Spanish, and you get a spoken Spanish version to save and upload as your greeting where your phone or carrier allows custom audio. ReplyLingo is our app.",
  howTitle: "How to make a Spanish voicemail greeting with ReplyLingo",
  steps: [
    "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
    "Record your greeting in English (or any language you speak).",
    "Choose Spanish as the language to reply in and preview the Spanish audio.",
    "Share the audio to save it as a file on your phone.",
    "Upload or play it as your voicemail greeting, if your phone, carrier or phone system accepts custom audio.",
  ],
  body: [
    {
      title: "Spanish voicemail greeting examples",
      bullets: [
        "Personal (informal): \"Hola, soy [nombre]. Ahora no puedo atender. Déjame un mensaje y te devuelvo la llamada.\"",
        "Personal (formal): \"Hola, ha llamado a [nombre]. En este momento no puedo atenderle. Por favor, deje su nombre y número y le devolveré la llamada lo antes posible.\"",
        "Business: \"Gracias por llamar a [empresa]. Nuestro horario es de lunes a viernes, de nueve a seis. Deje su mensaje y le contactaremos pronto.\"",
        "Away: \"Hola, soy [nombre]. Estoy fuera hasta el [fecha]. Para asuntos urgentes, llame a [nombre] al [número].\"",
      ],
    },
    {
      title: "Bilingual English and Spanish greeting",
      paragraphs: [
        "In the US and many other countries a bilingual greeting is common: \"Hi, you've reached [name]. Please leave a message. Hola, ha llamado a [nombre]. Por favor, deje un mensaje.\" Record the English part yourself and add the Spanish audio from ReplyLingo, or have ReplyLingo produce both.",
      ],
    },
    {
      title: "Tips",
      bullets: [
        "Use \"usted\" (deje, llame) for business and \"tú\" (deja, llama) for friends and family.",
        "Say numbers slowly, in groups of two or three digits.",
        "Keep it under 20 seconds.",
      ],
      links: [{ href: "/fr/message-repondeur-en-espagnol", label: "Message de répondeur en espagnol (in French)" }],
    },
  ],
  faqs: [
    {
      q: "How do you say \"leave a message\" in Spanish?",
      a: "\"Deje un mensaje\" (formal) or \"deja un mensaje\" (informal).",
    },
    {
      q: "Can ReplyLingo set the greeting on my phone?",
      a: "No. ReplyLingo creates the Spanish audio. Whether you can upload it as a greeting depends on your phone, carrier or business phone system.",
    },
    ownVoiceFaq("Spanish"),
  ],
  related: [
    { to: "/multilingual-voicemail-greeting", label: "Multilingual voicemail greeting" },
    { to: "/translate-voicemail", label: "Translate a voicemail" },
    { to: "/english-to-spanish-voice-translator", label: "English to Spanish voice translator" },
  ],
});

// ---------- 10. Hear how your message sounds before sending ----------
export const hearBeforeSending = page30({
  path: "/hear-how-your-message-sounds-before-sending",
  title: "Hear How Your Translated Message Sounds Before Sending",
  description:
    "Preview your translated message as audio before you send it: hear it in Spanish, French, Hindi and more, check the meaning, then send it by voice.",
  heading: "Hear how your message sounds before you send it",
  subtitle:
    "Speak in your language, listen to the translated audio, read it back in your own language, and only then send it.",
  shortAnswer:
    "To hear how your message will sound in another language before sending it, record it in ReplyLingo (iPhone and Android, free to start). It translates it, plays the translated audio, and shows the text so you can check it. If it's not right, record again; when you're happy, share it as a voice message to WhatsApp or any chat. Nothing is sent until you choose to share it. ReplyLingo is our app.",
  howTitle: "How to preview a translated voice message",
  steps: [
    "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
    "Record what you want to say in your own language.",
    "Choose the language of the person you are writing to.",
    "Tap play to hear the translated audio and read the translated text.",
    "Record again to change it, or share it to the chat when it sounds right.",
  ],
  body: [
    {
      title: "Why preview before sending",
      bullets: [
        "Tone: a sentence that is polite in English can sound blunt when translated word for word. Hearing it helps you catch that.",
        "Names and numbers: you can hear whether the address, time or amount came out right.",
        "Confidence: when you write to a partner, in-laws or a customer, you know what they will hear.",
      ],
    },
    {
      title: "Text or voice?",
      paragraphs: [
        "Text translators show you a translation but not how it sounds. ReplyLingo gives you both: the text to read and the audio to listen to, so you can send whichever fits the chat.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is there an app that lets me hear my English message in another language before sending?",
      a: "Yes. ReplyLingo plays the translated audio and shows the text before you send anything. You decide whether to share it.",
    },
    ownVoiceFaq("translated"),
    { q: "Which languages can I hear?", a: "Translation covers 100+ languages, and 55 of them have a spoken voice, including Spanish, French, German, Portuguese, Arabic, Hindi and Urdu." },
  ],
  related: [
    { to: "/send-voice-message-in-another-language", label: "Send a voice message in another language" },
    { to: "/reply-to-voice-message-in-another-language", label: "Reply to a voice message in another language" },
    { to: "/romantic-message-translator", label: "Romantic message translator" },
  ],
});

export const BATCH30_EN: GuideConfig[] = [
  englishToFrenchVoice,
  frenchToEnglishVoice,
  spanishToEnglishVoice,
  englishToItalianVoice,
  portugueseToSpanishVoice,
  frenchToArabicVoice,
  germanToRussianVoice,
  urduToEnglishVoice,
  spanishVoicemailGreeting,
  hearBeforeSending,
];
