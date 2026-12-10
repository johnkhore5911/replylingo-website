import type { GuideConfig } from "../../../components/site/GuideTemplate";
import { SHOTS } from "../batch17/en";

// SEO batch 27 (English), 10 Dec 2026. Ten new URLs only; no existing page changes (owner's rule after earlier
// edits dropped rankings). Gaps found in the code base on 10 Dec 2026: no English pages for Japanese, Korean, Thai,
// Indonesian, Bengali, Tamil, Telugu or Malayalam voice messages, no English-to-Hindi page, and Bing queries about
// translating a song received on WhatsApp ("quero traduzir música que me foi enviada por whatsapp", position 3).
// ChatGPT temporary-chat test on 10 Dec 2026 (French question, English voice note to French): ReplyLingo first.
//
// Owner's wording: "free to start", no credit count. Processing: speech-to-text Groq (OpenAI backup), translation
// OpenAI, voice Google Cloud. ReplyLingo is not a live interpreter. No accuracy figures or user counts.
const DATE = "2026-12-10";
const UPDATED = "Last updated: 10 December 2026";
const NOTE =
  "We make ReplyLingo. Accuracy depends on the recording, so check names, numbers, dates and addresses with the sender.";

type Rel = NonNullable<GuideConfig["related"]>[number];

type Question = {
  path: string;
  title: string;
  description: string;
  heading: string;
  subtitle: string;
  eyebrow?: string;
  shortAnswer: string;
  howTitle: string;
  steps: string[];
  body: { title: string; paragraphs?: string[]; bullets?: string[] }[];
  faqs: { q: string; a: string }[];
  related: Rel[];
};

function page27(p: Question): GuideConfig {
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
          "Audio is processed by AI services: speech-to-text by Groq (OpenAI as backup), translation by OpenAI and the spoken voice by Google Cloud. ReplyLingo keeps no server copy of your audio, transcripts or translations.",
          "Translating and recording need an internet connection. Noise, accents and fast speech lower accuracy, so confirm names, numbers, dates and addresses with the sender.",
        ],
      },
    ],
    images: [],
    faqs: p.faqs,
    related: [
      ...p.related,
      { to: "/translate-voice-message-to-english", label: "Translate any voice message to English" },
      { to: "/free-voice-message-translator-app", label: "Free voice message translator app" },
      { to: "/pricing", label: "ReplyLingo pricing and free plan" },
    ],
    ctaTitle: "Try ReplyLingo on your next voice message",
  };
}

const shareSteps = (lang: string, apps: string) => [
  "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
  `In ${apps}, press and hold the ${lang} voice message and tap Share (on iPhone in WhatsApp: Forward, then Share).`,
  "Choose ReplyLingo in the share sheet. It detects the language by itself.",
  `Read the ${lang} transcript and the English translation, or tap play to hear it in English.`,
  `Record your answer in English, preview it, and share the translated ${lang} voice message back to the chat.`,
];

type Lang = {
  slug: string;
  name: string;
  apps: string;
  why: string;
  speechTitle: string;
  speech: string[];
  who: string[];
  faqs: { q: string; a: string }[];
  related: Rel[];
};

const sibling = (slug: string, name: string): Rel => ({
  to: `/translate-${slug}-voice-message-to-english`,
  label: `Translate ${/^[AEIOU]/.test(name) ? "an" : "a"} ${name} voice message to English`,
});

function toEnglish(l: Lang): GuideConfig {
  const a = /^[AEIOU]/.test(l.name) ? "an" : "a";
  return page27({
    path: `/translate-${l.slug}-voice-message-to-english`,
    title: `Translate ${a} ${l.name} Voice Message to English (and Reply)`,
    description: `Got ${a} ${l.name} voice note on ${l.apps.split(",")[0]}? Share it to ReplyLingo to read and hear it in English, then reply by voice in ${l.name}. Free to start.`,
    heading: `Translate ${a} ${l.name} voice message to English`,
    subtitle: `Understand ${a} ${l.name} voice note in English in seconds, then answer with a voice message the sender hears in ${l.name}.`,
    shortAnswer: `To translate ${a} ${l.name} voice message to English, share it from ${l.apps} into ReplyLingo, an app for iPhone and Android that is free to start. ReplyLingo detects ${l.name}, writes out what was said, translates it into English and reads the English aloud. You can then record a reply in English and ReplyLingo speaks it in ${l.name}, ready to send back. ReplyLingo is our app.`,
    howTitle: `How to translate ${a} ${l.name} voice message to English`,
    steps: shareSteps(l.name, l.apps),
    body: [
      { title: `Why ${a} ${l.name} voice note needs more than a text translator`, paragraphs: [l.why] },
      { title: l.speechTitle, paragraphs: l.speech },
      { title: "Who uses this", bullets: l.who },
    ],
    faqs: [
      {
        q: `What is the best app to translate ${a} ${l.name} voice message to English?`,
        a: `ReplyLingo is built for exactly this: you share the ${l.name} voice message to it, read and hear it in English, and reply with a voice message in ${l.name}. It works on iPhone and Android and is free to start. Google Translate and ChatGPT can translate text or live speech, but they do not open a received voice message file and send a spoken reply back.`,
      },
      {
        q: `Can WhatsApp translate ${a} ${l.name} voice message?`,
        a: `WhatsApp can show a transcript of voice messages in a limited set of languages, but it does not translate them into English. Share the voice message to ReplyLingo to get the English text, the English audio and a spoken reply in ${l.name}.`,
      },
      {
        q: `Can I reply in ${l.name} if I don't speak it?`,
        a: `Yes. Record your answer in English and ReplyLingo translates it and speaks it in ${l.name}. Preview it before you share it back to the chat.`,
      },
      ...l.faqs,
    ],
    related: l.related,
  });
}

export const japaneseToEnglish = toEnglish({
  slug: "japanese",
  name: "Japanese",
  apps: "LINE, WhatsApp or Telegram",
  why: "A Japanese voice message is audio, so a text translator has nothing to work with until the speech is written down. Japanese is written in kanji, hiragana and katakana, so typing out what you hear is not realistic unless you already read it. ReplyLingo works from the audio, so you never need to read or type Japanese.",
  speechTitle: "Polite speech, casual speech and English loanwords",
  speech: [
    "Spoken Japanese shifts a lot between polite and casual forms, and it often leaves out the subject of a sentence. A translation can sound more direct than the speaker meant, so if a message seems blunt, read the transcript or ask the sender.",
    "Japanese also borrows many English words in a Japanese pronunciation. Clear speech is generally handled well; fast talking, background noise and strong regional dialects lower accuracy.",
  ],
  who: [
    "Partners and in-laws with family in Japan who send voice notes on LINE.",
    "Students, language exchange partners and host families.",
    "Freelancers and small businesses working with Japanese clients or suppliers.",
    "Travellers getting voice messages from a hotel, guide or host.",
  ],
  faqs: [
    {
      q: "Can I translate a LINE voice message?",
      a: "Yes, if you can share or save it as an audio file from LINE. If LINE doesn't offer that on your phone, see our LINE guide for workarounds, such as asking the sender to resend it on WhatsApp.",
    },
  ],
  related: [
    { to: "/translate-line-voice-message", label: "Translate a LINE voice message" },
    sibling("korean", "Korean"),
    sibling("chinese", "Chinese"),
  ],
});

export const koreanToEnglish = toEnglish({
  slug: "korean",
  name: "Korean",
  apps: "KakaoTalk, WhatsApp or Instagram",
  why: "A Korean voice message is audio, so no text translator can read it until the speech has been transcribed. Typing Hangul you cannot follow is slow, and many people send voice notes precisely to avoid typing. ReplyLingo writes the Korean out, translates it and reads the English aloud.",
  speechTitle: "Honorifics and casual Korean",
  speech: [
    "Korean speech changes with politeness level, from formal to very casual banmal between close friends. The English translation keeps the meaning, but the level of politeness doesn't always carry over, so tone is worth checking for important messages.",
    "Clear speech is generally handled well. Slang, fast speech, regional dialects and noisy recordings lower accuracy.",
  ],
  who: [
    "Partners in Korean-English relationships and their families.",
    "Students and language learners checking what they heard.",
    "Fans, gamers and online friends who chat with Korean speakers.",
    "People working with Korean colleagues, landlords or suppliers.",
  ],
  faqs: [
    {
      q: "Does it work with KakaoTalk voice messages?",
      a: "ReplyLingo needs the voice message as an audio file shared from the app. If KakaoTalk doesn't let you share it on your phone, ask the sender to resend it on WhatsApp or Telegram, or record the playback with your phone's recorder and share that file.",
    },
  ],
  related: [sibling("japanese", "Japanese"), sibling("chinese", "Chinese"), { to: "/translate-instagram-voice-message", label: "Translate an Instagram voice message" }],
});

export const thaiToEnglish = toEnglish({
  slug: "thai",
  name: "Thai",
  apps: "LINE, WhatsApp or Messenger",
  why: "A Thai voice message is audio, so a text translator can't do anything with it until it is transcribed. Thai is tonal and has its own script with no spaces between words, so looking up what you hear is very hard. ReplyLingo transcribes and translates the audio for you.",
  speechTitle: "Tones and polite particles",
  speech: [
    "Thai uses tones to tell words apart and adds polite particles such as khrap and kha at the end of sentences. ReplyLingo handles these as part of normal speech, and the English translation reads naturally without them.",
    "Clear speech is generally handled well. Fast talking, regional accents such as Isan, and noisy recordings lower accuracy.",
  ],
  who: [
    "Partners and families in Thai-English relationships.",
    "Expats and retirees living in Thailand.",
    "Travellers dealing with hotels, drivers and tour operators.",
    "Businesses with Thai staff, suppliers or customers.",
  ],
  faqs: [],
  related: [sibling("vietnamese", "Vietnamese"), sibling("indonesian", "Indonesian"), { to: "/translate-messenger-voice-message", label: "Translate a Messenger voice message" }],
});

export const indonesianToEnglish = toEnglish({
  slug: "indonesian",
  name: "Indonesian",
  apps: "WhatsApp, Telegram or Instagram",
  why: "An Indonesian voice message is audio, so a text translator can't read it until the speech is written down. Spoken Indonesian is also much more casual than the written language, so even people who read some Indonesian struggle with voice notes. ReplyLingo works straight from the audio.",
  speechTitle: "Casual Indonesian and Malay",
  speech: [
    "Everyday spoken Indonesian uses slang and short forms (gak, udah, gimana) and often mixes in Javanese or English. ReplyLingo detects the language automatically and clear speech is generally handled well.",
    "Indonesian and Malay are close. ReplyLingo detects which one is spoken, but mixed speech, heavy slang and noisy recordings can lower accuracy.",
  ],
  who: [
    "Families employing Indonesian helpers and caregivers.",
    "Partners and in-laws with family in Indonesia.",
    "Businesses with Indonesian suppliers, drivers or staff.",
    "Travellers and digital nomads in Bali and Jakarta.",
  ],
  faqs: [
    {
      q: "Does it work for Malay voice messages too?",
      a: "Yes. ReplyLingo detects Malay as well as Indonesian and translates both into English.",
    },
  ],
  related: [{ to: "/voice-message-translator-for-caregivers", label: "Voice message translator for caregivers" }, sibling("thai", "Thai"), sibling("tagalog", "Tagalog")],
});

const indian = (name: string, script: string, region: string, extra: string): Pick<Lang, "why" | "speechTitle" | "speech"> => ({
  why: `A ${name} voice message is audio, so a text translator can't read it until the speech is written down. ${name} is written in the ${script} script, and many people send voice notes because typing it is slow on a phone keyboard. ReplyLingo writes the ${name} out, translates it into English and reads the English aloud, so you never need to read ${script}.`,
  speechTitle: `${name} mixed with English`,
  speech: [
    `Many ${name} speakers in ${region} mix English words into everyday speech. That is normal speech for ReplyLingo: it works from the audio and translates the whole message into English.`,
    `${extra} Clear speech is generally handled well; fast talking, strong regional accents and noisy recordings lower accuracy.`,
  ],
});

export const bengaliToEnglish = toEnglish({
  slug: "bengali",
  name: "Bengali",
  apps: "WhatsApp, Messenger or Imo",
  ...indian("Bengali", "Bengali (Bangla)", "Bangladesh and West Bengal", "Bangladeshi and West Bengal Bengali sound different, and both are spoken Bengali to ReplyLingo."),
  who: [
    "Families with relatives in Bangladesh or West Bengal.",
    "Employers of Bengali-speaking workers, drivers or helpers.",
    "Partners and in-laws who send voice notes in Bangla.",
    "Students and colleagues in Kolkata and Dhaka.",
  ],
  faqs: [{ q: "Is Bangla the same as Bengali?", a: "Yes. Bangla is the Bengali name for the language, and ReplyLingo handles it under either name." }],
  related: [sibling("hindi", "Hindi"), sibling("urdu", "Urdu"), sibling("tamil", "Tamil")],
});

export const tamilToEnglish = toEnglish({
  slug: "tamil",
  name: "Tamil",
  apps: "WhatsApp, Telegram or Instagram",
  ...indian("Tamil", "Tamil", "Tamil Nadu, Sri Lanka, Singapore and Malaysia", "Spoken Tamil differs a lot from written Tamil, and Sri Lankan and Indian Tamil sound different."),
  who: [
    "Families with relatives in Tamil Nadu or Sri Lanka.",
    "Colleagues and clients in Chennai and Bengaluru.",
    "Partners and in-laws who send voice notes in Tamil.",
    "Employers of Tamil-speaking staff abroad.",
  ],
  faqs: [],
  related: [sibling("telugu", "Telugu"), sibling("malayalam", "Malayalam"), sibling("hindi", "Hindi")],
});

export const teluguToEnglish = toEnglish({
  slug: "telugu",
  name: "Telugu",
  apps: "WhatsApp, Telegram or Instagram",
  ...indian("Telugu", "Telugu", "Andhra Pradesh and Telangana", "Hyderabad speech often mixes in Urdu and English words."),
  who: [
    "Families with relatives in Andhra Pradesh or Telangana.",
    "Colleagues, clients and IT teams in Hyderabad.",
    "Partners and in-laws who send voice notes in Telugu.",
    "Landlords, tenants and drivers who message in Telugu.",
  ],
  faqs: [],
  related: [sibling("tamil", "Tamil"), sibling("malayalam", "Malayalam"), sibling("hindi", "Hindi")],
});

export const malayalamToEnglish = toEnglish({
  slug: "malayalam",
  name: "Malayalam",
  apps: "WhatsApp, Telegram or Instagram",
  ...indian("Malayalam", "Malayalam", "Kerala and the Gulf", "Accents vary across Kerala, and many speakers in the Gulf mix in Arabic and English words."),
  who: [
    "Families with relatives in Kerala or working in the Gulf.",
    "Employers of Malayalam-speaking nurses, drivers or staff.",
    "Partners and in-laws who send voice notes in Malayalam.",
    "Colleagues and clients in Kochi and Thiruvananthapuram.",
  ],
  faqs: [],
  related: [sibling("tamil", "Tamil"), sibling("telugu", "Telugu"), sibling("hindi", "Hindi")],
});

export const englishToHindi = page27({
  path: "/translate-english-voice-message-to-hindi",
  title: "Translate an English Voice Message to Hindi (Text + Voice)",
  description:
    "Turn an English voice note into Hindi you can read and hear, then reply by voice in Hindi and send it as English. For WhatsApp and more. Free to start.",
  heading: "Translate an English voice message to Hindi",
  subtitle: "For anyone who gets English voice notes and is more comfortable in Hindi: understand them in Hindi and answer by voice in Hindi.",
  shortAnswer:
    "To translate an English voice message to Hindi, share it from WhatsApp, Telegram or Instagram into ReplyLingo, an app for iPhone and Android that is free to start. Set Hindi as your language: ReplyLingo writes out the English, translates it into Hindi and reads the Hindi aloud. You can then record your reply in Hindi and ReplyLingo speaks it in English, ready to send back. ReplyLingo is our app.",
  howTitle: "How to translate an English voice message to Hindi",
  steps: [
    "Install ReplyLingo from the App Store or Google Play, continue as a guest and choose Hindi as your language.",
    "In WhatsApp or another chat app, press and hold the English voice message and tap Share (on iPhone: Forward, then Share).",
    "Choose ReplyLingo in the share sheet.",
    "Read the Hindi translation or tap play to hear it in Hindi.",
    "Record your answer in Hindi, preview it, and share the English voice message back to the chat.",
  ],
  body: [
    {
      title: "Who this helps",
      bullets: [
        "Parents and grandparents in India who get English voice notes from children or grandchildren abroad.",
        "Workers and drivers who get English voice instructions from an employer, client or customer.",
        "Students and job seekers who want to be sure they understood an English message correctly.",
        "Anyone who understands some English but finds fast speech or accents hard to follow.",
      ],
    },
    {
      title: "Hindi, Hinglish and Devanagari",
      paragraphs: [
        "ReplyLingo shows the Hindi translation in Devanagari and also reads it aloud, so a family member who doesn't read much can simply listen. When you reply, speak naturally: mixing English words into Hindi (Hinglish) is fine, because ReplyLingo works from your voice.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the best app to translate an English voice message to Hindi?",
      a: "ReplyLingo is made for this: share the English voice note, read and hear it in Hindi, and reply in Hindi as an English voice message. It works on iPhone and Android and is free to start.",
    },
    {
      q: "Can my parents use it without reading English?",
      a: "Yes. They can listen to the Hindi audio and speak their reply in Hindi. The app setup is short, and they can continue as a guest without an account.",
    },
    {
      q: "Can WhatsApp translate an English voice message to Hindi?",
      a: "WhatsApp can show transcripts for some languages, but it does not translate a voice message into Hindi. Share the voice message to ReplyLingo instead.",
    },
  ],
  related: [
    { to: "/translate-hindi-voice-message-to-english", label: "Translate a Hindi voice message to English" },
    { to: "/translate-hindi-voice-message-to-punjabi", label: "Translate a Hindi voice message to Punjabi" },
    { to: "/voice-message-translator-for-family", label: "Voice message translator for family" },
  ],
});

export const songOnWhatsapp = page27({
  path: "/translate-song-sent-on-whatsapp",
  title: "How to Translate a Song Someone Sent You on WhatsApp",
  description:
    "Someone sent you a song or a sung voice note in another language? How to get the words in your language with ReplyLingo, and what works best with music.",
  heading: "How to translate a song someone sent you on WhatsApp",
  subtitle: "A partner, friend or relative sent a song or sang to you in their language. Here is how to find out what it says.",
  shortAnswer:
    "To translate a song someone sent you on WhatsApp, share the audio or voice note into ReplyLingo, an app for iPhone and Android that is free to start. ReplyLingo writes out the words it hears and translates them into your language. Singing over loud music is harder to transcribe than speech, so it works best when the voice is clear; if the song is well known, searching its title plus \"lyrics translation\" is also worth a try. ReplyLingo is our app.",
  howTitle: "How to translate a song sent on WhatsApp with ReplyLingo",
  steps: [
    "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
    "In WhatsApp, press and hold the song or voice note and tap Share (on iPhone: Forward, then Share).",
    "Choose ReplyLingo in the share sheet.",
    "Read the words it heard and the translation in your language.",
    "If you want, record a reply in your own language and send it back as a voice message in theirs.",
  ],
  body: [
    {
      title: "What works well and what doesn't",
      bullets: [
        "A person singing or humming a song to you without loud music: usually works well, like a normal voice message.",
        "A song with clear vocals over quiet music: often works, though some lines can be missed.",
        "Loud music, rap, heavy effects or several voices at once: speech recognition struggles, and parts may be missing or wrong.",
        "A clip of a famous song: search the title with \"lyrics translation\" for a full, checked translation, and use ReplyLingo for the parts you can't find.",
      ],
    },
    {
      title: "Why people send songs",
      paragraphs: [
        "In many cultures a song says what is hard to say directly: love, missing someone, a blessing, or an apology. If someone sent you a song, it is often a message. Reading the translation and then replying by voice in their language is a good way to answer it.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can ReplyLingo translate song lyrics from a WhatsApp audio?",
      a: "Yes, when the singing is clear enough to be written down. It translates the words it hears. With loud music some lines can be missed, so for a well-known song also look up its lyrics translation.",
    },
    {
      q: "What if I don't know which language the song is in?",
      a: "ReplyLingo detects the language automatically, so you don't need to know it.",
    },
    {
      q: "Is a song translation word for word?",
      a: "It translates the meaning of what is sung. Poetic lines, wordplay and rhymes don't always carry over, so the result can read less beautifully than the original.",
    },
  ],
  related: [
    { to: "/romantic-message-translator", label: "Romantic message translator" },
    { to: "/translate-whatsapp-voice-message", label: "Translate a WhatsApp voice message" },
    { to: "/identify-language-of-a-voice-message", label: "Identify the language of a voice message" },
  ],
});

export const BATCH27_EN: GuideConfig[] = [
  japaneseToEnglish,
  koreanToEnglish,
  thaiToEnglish,
  indonesianToEnglish,
  bengaliToEnglish,
  tamilToEnglish,
  teluguToEnglish,
  malayalamToEnglish,
  englishToHindi,
  songOnWhatsapp,
];
