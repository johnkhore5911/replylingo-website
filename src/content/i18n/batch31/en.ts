import type { GuideConfig } from "../../../components/site/GuideTemplate";
import {
  page30,
  voiceToEnglish,
  pairPage,
  sendSteps,
  compareTable,
  ownVoiceFaq,
  notLiveFaq,
} from "../batch30/en";

// SEO batch 31 (English), 16 Dec 2026. Ten new URLs only; no existing page content changes (owner's rule).
// Gaps left after batch 30 (all "<pair> voice translator" slugs that did not exist yet).
// Search Console, last 3 months (to 14 Dec 2026): language-pair voice queries are still the largest impression
// source ("traduction anglais francais voice" 2,691, "traductor inglés español voz" 1,491, "russian to english voice
// translator" 62, "german to english voice translator" 35, "sprachnachricht übersetzen" 31).
// Bing, last 3 months: "arabic to english translation of phone message" (pos 8.0), "голосовой переводчик с немецкого на
// русский" (4.75), "como traduzir um audio do whats" (6.6), "sesli mesajı yazıya dökme" (3.0).
// ChatGPT temporary-chat tests, 16 Dec 2026: "best app to translate a voice message from English to French",
// the same in French, and "I get WhatsApp voice notes in Arabic and I speak French" all put ReplyLingo first.
// Arabic to French had no page of its own, so it gets one here.
//
// Facts reused from batch 30: iPhone and Android, share from any app, 100+ languages (55 with a spoken voice), free to
// start, no account needed, voice notes up to 15 minutes, synthetic reply voice (not a clone), not a live call
// interpreter.

// ---------- English to X (send a voice message in X) ----------
type FromEnglish = {
  to: string;
  slug: string;
  localWord: string; // what speakers of the target language call a voice note
  description: string;
  subtitle: string;
  reverseText: string;
  tricky: string[];
  who: string[];
  faqs: { q: string; a: string }[];
  related: NonNullable<GuideConfig["related"]>[number][];
};

function fromEnglish(p: FromEnglish): GuideConfig {
  return page30({
    path: `/english-to-${p.slug}-voice-translator`,
    title: `English to ${p.to} Voice Translator for Voice Messages`,
    description: p.description,
    heading: `English to ${p.to} voice translator`,
    subtitle: p.subtitle,
    shortAnswer: `For voice messages, the easiest English to ${p.to} voice translator is ReplyLingo, an app for iPhone and Android that is free to start. Record what you want to say in English and ReplyLingo turns it into a spoken ${p.to} voice message you can send on WhatsApp, Telegram or any chat. When a ${p.to} voice note (${p.localWord}) arrives, share it to ReplyLingo to read and hear it in English. For a face-to-face conversation, a live mode such as Google Translate's conversation mode fits better. ReplyLingo is our app.`,
    howTitle: `How to send a ${p.to} voice message when you speak English`,
    steps: sendSteps("English", p.to),
    body: [
      {
        title: `Which English to ${p.to} voice translator do you need?`,
        bullets: [
          `Someone sends you ${p.to} voice notes and you want to understand them and answer by voice: ReplyLingo.`,
          `You are talking with someone in person: a live conversation mode such as Google Translate or Microsoft Translator.`,
          "One sentence, once: typing it into any text translator is fine.",
        ],
      },
      compareTable("English", p.to),
      { title: `Translate a ${p.to} voice note to English`, paragraphs: [p.reverseText] },
      { title: `${p.to} that trips up voice translators`, bullets: p.tricky },
      { title: "Who uses this", bullets: p.who },
    ],
    faqs: [
      {
        q: `What is the best English to ${p.to} voice translator app?`,
        a: `For voice messages, ReplyLingo: record in English and it sends a ${p.to} voice message, and it translates ${p.to} voice notes you receive into English text and audio. For live in-person conversations, Google Translate's conversation mode is the common choice.`,
      },
      {
        q: `Can I send a voice message in ${p.to} if I don't speak ${p.to}?`,
        a: `Yes. Record in English and ReplyLingo speaks your message in ${p.to} with a natural synthetic voice. Listen to the preview, then share it to the chat.`,
      },
      ownVoiceFaq(p.to),
      ...p.faqs,
      notLiveFaq,
    ],
    related: p.related,
  });
}

// ---------- 1. English to German ----------
export const englishToGermanVoice = fromEnglish({
  to: "German",
  slug: "german",
  localWord: "Sprachnachricht",
  description:
    "Translate English to German by voice: record in English and send a German voice message, or hear German Sprachnachrichten in English. Free on iPhone and Android.",
  subtitle:
    "Speak English, send German. Understand German Sprachnachrichten in English. For WhatsApp, Telegram, Signal and any app that shares audio.",
  reverseText:
    "It works the other way too. Press and hold the German voice message, tap Share and choose ReplyLingo. You get the German transcript, the English translation and an English audio you can play. Standard German from Germany, Austria and Switzerland is recognised; strong Swiss German dialect is much harder.",
  tricky: [
    "Du or Sie: say who you are talking to (\"my landlord\", \"my partner\") in your English message so the German uses the right level of formality.",
    "Long compound words (Nebenkostenabrechnung, Kündigungsfrist) are translated as a whole. Check amounts, dates and deadlines.",
    "Swiss German (Schweizerdeutsch) voice notes are less accurate than standard German.",
  ],
  who: [
    "Expats, students and workers in Germany, Austria and Switzerland.",
    "Couples and families where one side speaks German.",
    "People answering German-speaking landlords, schools, employers or customers on WhatsApp.",
  ],
  faqs: [
    {
      q: "Can it translate WhatsApp Sprachnachrichten from German to English?",
      a: "Yes. Press and hold the voice message in WhatsApp, tap Share (on iPhone: Forward, then Share) and choose ReplyLingo. It shows the German transcript and the English translation and reads it aloud.",
    },
  ],
  related: [
    { to: "/german-to-english-voice-translator", label: "German to English voice translator" },
    { to: "/translate-english-voice-message-to-german", label: "Translate an English voice message to German" },
    { to: "/translate-german-voice-message-to-english", label: "Translate a German voice message to English" },
  ],
});

// ---------- 2. English to Portuguese ----------
export const englishToPortugueseVoice = fromEnglish({
  to: "Portuguese",
  slug: "portuguese",
  localWord: "áudio",
  description:
    "Translate English to Portuguese by voice: record in English and send a Portuguese voice message, or hear Brazilian WhatsApp áudios in English. Free on iPhone and Android.",
  subtitle:
    "Speak English, send Portuguese. Understand Brazilian and European Portuguese áudios in English. For WhatsApp, Instagram, Telegram and any chat app.",
  reverseText:
    "It works the other way too. Press and hold the Portuguese áudio, tap Share and choose ReplyLingo. You get the Portuguese transcript, the English translation and an English audio you can play. Brazilian and European Portuguese are both recognised.",
  tricky: [
    "Brazilians send long, fast áudios full of slang (\"tipo\", \"né\", \"beleza\"). Most of it is handled; check anything important.",
    "Você, tu and o senhor/a senhora change the tone. Say who you are talking to in your English message.",
    "Prices in reais or euros, dates and addresses are the details to confirm with the sender.",
  ],
  who: [
    "Couples where one partner is Brazilian or Portuguese.",
    "People with Brazilian in-laws, friends or colleagues on WhatsApp.",
    "Businesses answering customers in Brazil, where voice notes are the normal way to talk.",
  ],
  faqs: [
    {
      q: "Does it speak Brazilian Portuguese?",
      a: "Yes. ReplyLingo translates into Portuguese and speaks it with a natural synthetic voice. Brazilian and European Portuguese voice notes are both understood when you receive them.",
    },
  ],
  related: [
    { to: "/portuguese-to-english-voice-translator", label: "Portuguese to English voice translator" },
    { to: "/translate-english-voice-message-to-portuguese", label: "Translate an English voice message to Portuguese" },
    { to: "/portuguese-to-spanish-voice-translator", label: "Portuguese to Spanish voice translator" },
  ],
});

// ---------- 3. English to Arabic ----------
export const englishToArabicVoice = fromEnglish({
  to: "Arabic",
  slug: "arabic",
  localWord: "رسالة صوتية",
  description:
    "Translate English to Arabic by voice: record in English and send an Arabic voice message, or hear Arabic voice notes in English. Free on iPhone and Android.",
  subtitle:
    "Speak English, send Arabic. Understand Arabic voice notes from family, friends and customers in English. For WhatsApp, Telegram and any app that shares audio.",
  reverseText:
    "It works the other way too. Press and hold the Arabic voice message, tap Share and choose ReplyLingo. You get the Arabic transcript, the English translation and an English audio you can play. Gulf, Egyptian, Levantine and Maghrebi dialects are recognised, with lower accuracy than standard Arabic.",
  tricky: [
    "Your English message is spoken in standard Arabic, which every Arabic speaker understands, not in a local dialect.",
    "Dialect voice notes (Darija, Egyptian, Gulf) are recognised, but accuracy varies more than for standard Arabic.",
    "Names, amounts and times are the details to double-check before you act on them.",
  ],
  who: [
    "Families where children or grandchildren abroad speak more English than Arabic.",
    "Partners of Arabic speakers.",
    "Workers and businesses talking with clients, drivers or suppliers in the Gulf and the Middle East.",
  ],
  faqs: [
    {
      q: "Which Arabic does the voice message use?",
      a: "Standard Arabic (Modern Standard Arabic), so it is understood across countries. You can preview it before sending.",
    },
  ],
  related: [
    { to: "/arabic-to-english-voice-translator", label: "Arabic to English voice translator" },
    { to: "/translate-arabic-voice-message-to-english", label: "Translate an Arabic voice message to English" },
    { to: "/arabic-to-french-voice-translator", label: "Arabic to French voice translator" },
  ],
});

// ---------- 4. English to Russian ----------
export const englishToRussianVoice = fromEnglish({
  to: "Russian",
  slug: "russian",
  localWord: "голосовое сообщение",
  description:
    "Translate English to Russian by voice: record in English and send a Russian voice message on Telegram or WhatsApp, or hear Russian voice notes in English.",
  subtitle:
    "Speak English, send Russian. Understand Russian voice messages from Telegram, WhatsApp and Viber in English.",
  reverseText:
    "It works the other way too. Press and hold the Russian voice message in Telegram or WhatsApp, tap Share (in Telegram: Forward or the share icon, then Share) and choose ReplyLingo. You get the Russian transcript, the English translation and an English audio you can play.",
  tricky: [
    "Ты or вы: say who you are talking to (\"my girlfriend\", \"my boss\") in your English message so the Russian uses the right form.",
    "Russian is gendered (я пришёл / я пришла). Mention your gender in the English message if it matters.",
    "Fast speech and mixed Russian-Ukrainian (surzhyk) lower accuracy. Check names and numbers.",
  ],
  who: [
    "Couples where one partner speaks Russian.",
    "People with Russian-speaking family, friends or colleagues on Telegram.",
    "Freelancers and businesses working with Russian-speaking clients.",
  ],
  faqs: [
    {
      q: "Does it work with Telegram voice messages?",
      a: "Yes. Share the Telegram voice message to ReplyLingo to hear it in English, then send your Russian voice reply back to the same Telegram chat.",
    },
  ],
  related: [
    { to: "/russian-to-english-voice-translator", label: "Russian to English voice translator" },
    { to: "/translate-russian-voice-message-to-english", label: "Translate a Russian voice message to English" },
    { to: "/translate-telegram-voice-message", label: "Translate a Telegram voice message" },
  ],
});

// ---------- 5. Arabic to English ----------
export const arabicToEnglishVoice = voiceToEnglish({
  slug: "arabic",
  name: "Arabic",
  apps: "WhatsApp, Telegram, Messenger or Instagram",
  extraSubtitle: "Gulf, Egyptian, Levantine and Maghrebi Arabic.",
  intro:
    "If relatives, a partner, clients or a landlord send you Arabic voice notes, you need a translator that opens the recording you already received. A text translator can't, and holding the phone near a microphone loses words. ReplyLingo opens the voice note, shows it in English and lets you answer by voice in Arabic. For live, face-to-face talk, use a conversation mode such as Google Translate's.",
  speech: [
    "Spoken dialects differ a lot from written Arabic. Egyptian, Gulf and Levantine are recognised well; Moroccan and Algerian Darija are harder.",
    "Arabic voice notes often mix in French or English words; these are kept and translated in context.",
    "Religious phrases (inshallah, mashallah) are translated by meaning, not word for word.",
  ],
  who: [
    "Children and grandchildren abroad who understand Arabic better than they read it.",
    "Partners and in-laws of Arabic speakers.",
    "Workers and businesses with Arabic-speaking clients, drivers or suppliers.",
  ],
  faqs: [
    {
      q: "Can it translate a phone message or voicemail in Arabic?",
      a: "Yes, if you can save or share the recording as an audio file. Share it to ReplyLingo and it shows the Arabic transcript and the English translation and reads it aloud.",
    },
  ],
  related: [
    { to: "/translate-arabic-voice-message-to-english", label: "Translate an Arabic voice message to English" },
    { to: "/english-to-arabic-voice-translator", label: "English to Arabic voice translator" },
    { to: "/voice-message-translator-for-family", label: "Voice message translator for family" },
  ],
});

// ---------- 6. Hindi to English ----------
export const hindiToEnglishVoice = voiceToEnglish({
  slug: "hindi",
  name: "Hindi",
  apps: "WhatsApp, Instagram or Telegram",
  extraSubtitle: "Including Hinglish voice notes from family in India.",
  intro:
    "Hindi voice notes are everywhere in family WhatsApp groups, and parents and grandparents often prefer speaking to typing. A text translator can't open them. ReplyLingo opens the voice note you received, shows it in English, reads it aloud and lets you answer by voice in Hindi.",
  speech: [
    "Hinglish (Hindi mixed with English words like \"office\", \"meeting\", \"ticket\") is normal and handled in context.",
    "Hindi and Urdu sound almost the same when spoken; ReplyLingo detects the language by itself.",
    "Punjabi, Bhojpuri or Haryanvi words inside a Hindi voice note may be less accurate. Check names and amounts.",
  ],
  who: [
    "Children and grandchildren abroad who don't read Devanagari.",
    "Partners and in-laws of Hindi speakers.",
    "Businesses answering customers in India on WhatsApp.",
  ],
  faqs: [
    {
      q: "Can I reply in Hindi if I only speak English?",
      a: "Yes. Record your answer in English and ReplyLingo speaks it in Hindi with a synthetic voice, so grandparents can just listen.",
    },
  ],
  related: [
    { to: "/translate-hindi-voice-message-to-english", label: "Translate a Hindi voice message to English" },
    { to: "/translate-english-voice-message-to-hindi", label: "Translate an English voice message to Hindi" },
    { to: "/translate-hindi-punjabi-voice-message-to-english", label: "Translate Hindi and Punjabi voice messages to English" },
  ],
});

// ---------- 7. Portuguese to English ----------
export const portugueseToEnglishVoice = voiceToEnglish({
  slug: "portuguese",
  name: "Portuguese",
  apps: "WhatsApp, Instagram or Telegram",
  extraSubtitle: "Brazilian and European Portuguese áudios.",
  intro:
    "In Brazil almost everyone sends áudios instead of typing, so anyone with Brazilian friends, a partner or customers gets long Portuguese voice notes every day. ReplyLingo opens the áudio you received, translates it into English text and speech, and turns your English answer into a Portuguese voice message.",
  speech: [
    "Brazilian Portuguese voice notes are fast and full of fillers (\"tipo\", \"né\", \"então\"); most are handled.",
    "European Portuguese swallows vowels and is harder for speech recognition than Brazilian Portuguese.",
    "Check prices, dates and addresses before acting on them.",
  ],
  who: [
    "Partners and friends of Brazilians.",
    "Businesses with customers in Brazil, where WhatsApp áudios are the norm.",
    "Expats and students in Brazil or Portugal.",
  ],
  faqs: [
    {
      q: "Can it translate Brazilian Portuguese to American English?",
      a: "Yes. Share the Brazilian Portuguese voice note to ReplyLingo and read or hear it in English. Your reply can go back as a Portuguese voice message.",
    },
  ],
  related: [
    { to: "/translate-portuguese-voice-message-to-english", label: "Translate a Portuguese voice message to English" },
    { to: "/english-to-portuguese-voice-translator", label: "English to Portuguese voice translator" },
    { to: "/portuguese-to-spanish-voice-translator", label: "Portuguese to Spanish voice translator" },
  ],
});

// ---------- 8. Turkish to English ----------
export const turkishToEnglishVoice = voiceToEnglish({
  slug: "turkish",
  name: "Turkish",
  apps: "WhatsApp, Telegram or Instagram",
  extraSubtitle: "Sesli mesaj in English text and audio.",
  intro:
    "If a Turkish partner, family member, colleague or customer sends you sesli mesaj, you need a translator that opens the recording itself. ReplyLingo writes out the Turkish, translates it into English, reads it aloud and turns your English answer into a Turkish voice message.",
  speech: [
    "Turkish builds long words from suffixes (\"gelemeyeceğim\" = I won't be able to come); the meaning is translated as a whole.",
    "Fast, informal speech and regional accents lower accuracy. Check names and times.",
    "Sen or siz: say who you are talking to in your English reply so the Turkish uses the right form.",
  ],
  who: [
    "Couples and families with one Turkish-speaking side.",
    "Expats and students in Turkey.",
    "Businesses working with Turkish suppliers or customers on WhatsApp.",
  ],
  faqs: [
    {
      q: "Can it turn a Turkish voice message into text?",
      a: "Yes. ReplyLingo shows the Turkish transcript (sesli mesajı yazıya döker) next to the English translation, so you can read both.",
    },
  ],
  related: [
    { to: "/translate-turkish-voice-message-to-english", label: "Translate a Turkish voice message to English" },
    { to: "/translate-english-voice-message-to-turkish", label: "Translate an English voice message to Turkish" },
    { to: "/translate-voice-messages-any-app", label: "Translate voice messages from any app" },
  ],
});

// ---------- 9. Chinese to English ----------
export const chineseToEnglishVoice = voiceToEnglish({
  slug: "chinese",
  name: "Chinese",
  apps: "WeChat, WhatsApp or Telegram",
  extraSubtitle: "Mandarin voice messages, including WeChat voice notes you save first.",
  intro:
    "Chinese speakers send a lot of voice messages, often on WeChat. ReplyLingo opens a Mandarin recording you can share as audio, writes it out in Chinese characters, translates it into English and reads it aloud. Record your answer in English and it speaks it in Mandarin.",
  speech: [
    "Mandarin is recognised best. Cantonese and strong regional accents are less accurate.",
    "WeChat does not always let you share a voice message as an audio file; if it doesn't, record it with another phone or save it first.",
    "Numbers and names in Chinese can sound alike; confirm them with the sender.",
  ],
  who: [
    "Partners and in-laws of Chinese speakers.",
    "Students and workers in China or with Chinese-speaking classmates.",
    "Businesses talking with suppliers and factories in China.",
  ],
  faqs: [
    {
      q: "Does it work with WeChat voice messages?",
      a: "It works when you can share or save the WeChat voice message as an audio file. Then share it to ReplyLingo to read and hear it in English.",
    },
  ],
  related: [
    { to: "/translate-chinese-voice-message-to-english", label: "Translate a Chinese voice message to English" },
    { to: "/translate-wechat-voice-message", label: "Translate a WeChat voice message" },
    { to: "/translate-voice-messages-any-app", label: "Translate voice messages from any app" },
  ],
});

// ---------- 10. Arabic to French ----------
export const arabicToFrenchVoice = pairPage({
  from: "Arabic",
  to: "French",
  description:
    "Translate Arabic voice messages to French and reply by voice in Arabic. For WhatsApp voice notes between Arabic and French speakers, on iPhone and Android.",
  subtitle:
    "Arabic voice notes read and heard in French, with a spoken reply in Arabic. For families and workers between the Maghreb, the Middle East, France and Belgium.",
  apps: "WhatsApp, Messenger or Instagram",
  intro:
    "Many people in France, Belgium, Switzerland and Québec get voice notes in Arabic from parents, in-laws, colleagues or clients but are more at ease in French. Choose French as your language in ReplyLingo, share the Arabic voice note and read or hear it in French. Record your answer in French and it goes back as an Arabic voice message.",
  tips: [
    "Darija, Egyptian, Levantine and Gulf voice notes are recognised, with more variation than standard Arabic.",
    "Your reply is spoken in standard Arabic, which is understood everywhere.",
    "Arabic voice notes that mix in French words are common and handled; check names, amounts and appointment times.",
  ],
  who: [
    "French-speaking children and grandchildren of Arabic-speaking families.",
    "French speakers with Arabic-speaking partners or in-laws.",
    "Businesses in France and Belgium working with clients or suppliers in the Maghreb and the Middle East.",
  ],
  faqs: [
    {
      q: "Does it work from French to Arabic too?",
      a: "Yes. Choose Arabic as your language and share French voice notes. See the French to Arabic voice translator page.",
    },
  ],
  related: [
    { to: "/french-to-arabic-voice-translator", label: "French to Arabic voice translator" },
    { to: "/arabic-to-english-voice-translator", label: "Arabic to English voice translator" },
    { to: "/voice-message-translator-for-family", label: "Voice message translator for family" },
  ],
});

export const BATCH31_EN: GuideConfig[] = [
  arabicToFrenchVoice,
  arabicToEnglishVoice,
  hindiToEnglishVoice,
  portugueseToEnglishVoice,
  turkishToEnglishVoice,
  chineseToEnglishVoice,
  englishToGermanVoice,
  englishToPortugueseVoice,
  englishToArabicVoice,
  englishToRussianVoice,
];
