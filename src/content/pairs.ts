import type { GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "./appScreens";

// SEO batch 3 (October 2026): "translate a [language] voice message to English" pages.
// One data entry per language; every entry has its own text for why the audio is hard,
// accuracy notes, the apps that language group uses, who it helps and language-specific
// FAQs. Only the steps and the comparison table are shared. Research: docs/research/batch3-language-pairs.md.

type Link = GuideConfig["related"][number];
const link = (to: string, label: string): Link => ({ to: to as Link["to"], label });

export const PAIR_DATE = "2026-10-28";

// "a Polish" / "an Arabic"
const art = (word: string, cap = false) => {
  const a = /^[AEIOU]/.test(word) ? "an" : "a";
  return cap ? a.charAt(0).toUpperCase() + a.slice(1) : a;
};

export type SourceLang = {
  slug: string; // "polish" -> /translate-polish-voice-message-to-english
  name: string;
  appsShort: string; // used in the meta description
  apps: string; // used in the short answer
  why: string[];
  speechTitle: string;
  speech: string[];
  where: string[];
  whereLinks: Link[];
  who: string[];
  tip: string;
  faqs: { q: string; a: string }[];
  // Optional wording overrides for pages that target specific search phrases.
  seo?: {
    title?: string;
    description?: string;
    heading?: string;
    subtitle?: string;
    shortAnswer?: string;
    modified?: string;
  };
};

export const SOURCE_LANGS: SourceLang[] = [
  {
    slug: "polish",
    name: "Polish",
    appsShort: "WhatsApp or Messenger",
    apps: "WhatsApp, Messenger or Telegram",
    why: [
      "A Polish voice message is an audio file, so no text translator can read it until the speech has been written down. Typing out Polish you do not understand is not realistic, and Polish is hard to pick apart by ear: clusters such as sz, cz and rz run together and make it difficult for English speakers to find where one word ends and the next begins.",
      "Whether the message is one long note or a string of short ones, ReplyLingo takes the audio, writes it out in Polish, translates it into English and reads the English aloud, so you can follow the thread without typing anything.",
    ],
    speechTitle: "How well does it handle Polish?",
    speech: [
      "ReplyLingo detects Polish automatically, so you do not have to select it. Everyday spoken Polish, including informal speech, is generally handled well when the recording is clear. As with any speech recognition, fast talking, strong regional speech and background noise lower accuracy, and names of people and places are the words most worth double-checking.",
      "Polish uses grammatical case, so a translation can read slightly more literal in English than the original sounded. If a message includes a time, an address, an amount of money or a medical detail, confirm it with the sender in a quick reply.",
    ],
    where: [
      "WhatsApp: share the voice message straight from the chat to ReplyLingo.",
      "Telegram: forward or share the voice message the same way.",
      "Messenger: Messenger's help pages describe no Save or Share option for a received voice message on a phone, so ask the sender to resend it through WhatsApp or Telegram, or follow our Messenger guide for the playback-recording workaround.",
    ],
    whereLinks: [
      link("/translate-messenger-voice-message", "Translate a Messenger voice message"),
      link("/translate-telegram-voice-message", "Translate a Telegram voice message"),
    ],
    who: [
      "Partners and in-laws whose family writes and talks in Polish.",
      "Employers, landlords and site managers working with Polish-speaking staff or tradespeople.",
      "Neighbours and colleagues in the UK, Ireland, Germany and elsewhere who send quick voice notes in Polish.",
      "Anyone learning Polish who wants to check they understood a native speaker correctly.",
    ],
    tip: "If a Polish speaker sends one very long voice note, ask them to split it into clips of a minute or two. ReplyLingo is built for short messages of up to about three minutes.",
    faqs: [
      {
        q: "Can I translate a Polish voice message from Messenger?",
        a: "Messenger documents no Save or Share option for a received voice message on a phone, and ReplyLingo needs the audio as a file. Ask the sender to resend it through WhatsApp or Telegram, or use the playback-recording workaround in our Messenger guide.",
      },
      {
        q: "Does it understand Polish spoken quickly or with a regional accent?",
        a: "Usually, if the recording is clear. Fast speech, a strong accent or background noise can lower accuracy, as with any speech-to-text system, so confirm important details with the sender.",
      },
    ],
  },
  {
    slug: "arabic",
    name: "Arabic",
    seo: {
      title: "Translate Arabic Voice to English (Audio) | ReplyLingo",
      description:
        "Translate Arabic voice and audio to English: share an Arabic voice message into ReplyLingo, read and hear the English, and reply by voice in Arabic.",
      heading: "Translate Arabic voice to English: Arabic audio and voice messages",
      subtitle:
        "Got Arabic audio you cannot follow? ReplyLingo does Arabic to English voice translation for voice messages, WhatsApp notes and audio files, and lets you answer back in Arabic.",
      shortAnswer:
        "To translate Arabic voice to English, share the Arabic audio from WhatsApp, Telegram or any app into ReplyLingo, an iPhone and Android app that is free to start. For Arabic audio to English, ReplyLingo detects Arabic, transcribes it, translates it into English and reads the English aloud in a few seconds, and you can then record a reply in English that it speaks back in Arabic.",
      modified: "2026-11-16",
    },
    appsShort: "WhatsApp or Telegram",
    apps: "WhatsApp, Telegram or Instagram",
    why: [
      "An Arabic voice message is an audio file, so a text translator cannot do anything with it until the speech has been transcribed. Arabic also has no single spoken form: Egyptian, Gulf, Levantine and Maghrebi speech differ in vocabulary and pronunciation, and Arabic is written right to left in its own script, so even a transcript is hard to use if you cannot read it.",
      "ReplyLingo goes from the audio straight to English, written and spoken. You do not need to read Arabic script or know which dialect the speaker uses.",
    ],
    speechTitle: "Arabic dialects, and what to expect",
    speech: [
      "ReplyLingo detects Arabic automatically. Recognition is generally strongest on clear speech that is close to standard Arabic and can be weaker on strong regional dialects, on Arabic mixed with English or French in the same sentence, and on recordings with noise or music. We do not publish accuracy numbers for individual dialects because we have not measured them.",
      "For anything that matters, such as a price, a date, an address or a medical detail, treat the English as a very good first read and confirm it with the sender. If you reply by voice, the Arabic audio ReplyLingo speaks is in standard Arabic, which sounds more formal than everyday dialect.",
    ],
    where: [
      "WhatsApp: share the voice message from the chat to ReplyLingo.",
      "Telegram: forward or share the voice message the same way.",
      "Instagram: Instagram documents no Save or Share for a received voice message, so see our Instagram guide for the resend and playback-recording workarounds.",
    ],
    whereLinks: [
      link("/translate-telegram-voice-message", "Translate a Telegram voice message"),
      link("/translate-instagram-voice-message", "Translate an Instagram voice message"),
    ],
    who: [
      "Partners and spouses with Arabic-speaking families, especially relatives who prefer voice notes to typing.",
      "Teachers, tutors and landlords who communicate with Arabic-speaking parents and tenants.",
      "Freelancers, suppliers and customers working with clients across the Arab world.",
      "Colleagues and neighbours who send short Arabic voice notes and need a fast, reliable gist.",
    ],
    tip: "If the speaker mixes Arabic with English or French words, short clips give the cleanest result. Ask for a second clip if a name or number is unclear.",
    faqs: [
      {
        q: "How do I translate Arabic voice to English?",
        a: "Share the Arabic voice message or audio file into ReplyLingo from WhatsApp, Telegram or your phone's share sheet. It detects Arabic, shows the English transcript and reads the English translation aloud.",
      },
      {
        q: "Can I translate Arabic audio to English from a file?",
        a: "Yes. Any Arabic audio you can share to your phone's share sheet, or add with ReplyLingo's Upload an audio file option, is handled the same way as a voice message. Audio over about three minutes is trimmed to the first three minutes.",
      },
      {
        q: "Is there an Arabic to English voice translation app?",
        a: "Yes. ReplyLingo for iPhone and Android does Arabic to English voice translation for recorded voice messages. It is not a live interpreter and needs an internet connection.",
      },
      {
        q: "Does it understand Egyptian, Gulf, Levantine and Moroccan Arabic?",
        a: "ReplyLingo is built to handle spoken Arabic, but dialects differ a lot and accuracy can be lower on strong regional speech. We have not measured accuracy per dialect, so confirm key details with the sender.",
      },
      {
        q: "Will my spoken reply be in my relative's dialect?",
        a: "No. The Arabic audio ReplyLingo speaks is in standard Arabic, which sounds more formal than everyday dialect. The meaning is the same, and many people still prefer to get a clear reply over no reply.",
      },
    ],
  },
  {
    slug: "portuguese",
    name: "Portuguese",
    appsShort: "WhatsApp or Telegram",
    apps: "WhatsApp, Telegram or Instagram",
    why: [
      "A Portuguese voice message, an áudio in everyday Brazilian speech, is just an audio file until someone transcribes it. If you only know Spanish or Italian, Portuguese looks close on paper but sounds different: nasal vowels and reduced endings make it hard to follow, and a text translator cannot help until the speech has been written down.",
      "ReplyLingo transcribes the Portuguese, translates it into English and reads the English aloud in a few seconds, so you do not have to catch every word.",
    ],
    speechTitle: "Brazilian and European Portuguese",
    speech: [
      "ReplyLingo detects Portuguese automatically and does not ask you to choose between Brazilian and European Portuguese. Clear speech from either is generally handled well. Fast speech, heavy slang and noisy recordings lower accuracy, as with any speech recognition.",
      "If you reply by voice, the Portuguese audio ReplyLingo speaks currently uses a Brazilian Portuguese voice. The written translation is the same either way, and Portuguese speakers in Portugal will understand it.",
    ],
    where: [
      "WhatsApp: share the voice message from the chat to ReplyLingo. It is the main way Portuguese speakers send voice notes.",
      "Telegram: forward or share the voice message the same way.",
      "Instagram: Instagram documents no Save or Share for a received voice message, so see our Instagram guide for the workarounds.",
    ],
    whereLinks: [
      link("/translate-instagram-voice-message", "Translate an Instagram voice message"),
      link("/translate-telegram-voice-message", "Translate a Telegram voice message"),
    ],
    who: [
      "Partners and in-laws with family in Brazil or Portugal who send voice notes.",
      "Clients and freelancers working with Portuguese-speaking teams, designers or developers.",
      "Landlords, hosts and neighbours who write back by voice instead of text.",
      "Spanish and Italian speakers who understand written Portuguese but not fast spoken Portuguese.",
    ],
    tip: "Portuguese voice notes can be long and chatty. If yours runs past three minutes, ask for it in two parts so none of it is cut.",
    faqs: [
      {
        q: "Does it work for both Brazilian and European Portuguese?",
        a: "ReplyLingo detects Portuguese automatically and handles clear speech from either. Heavy regional slang or noise can lower accuracy. The Portuguese audio it speaks for your reply currently uses a Brazilian voice.",
      },
      {
        q: "Can I translate an áudio from the Portuguese I only half understand?",
        a: "Yes. That is a common case. Share the voice message to ReplyLingo and read the English transcript alongside the Portuguese, so you can learn the words you missed.",
      },
    ],
  },
  {
    slug: "italian",
    name: "Italian",
    appsShort: "WhatsApp or Telegram",
    apps: "WhatsApp, Telegram or iMessage",
    why: [
      "An Italian vocale on WhatsApp is just an audio file, so it cannot be pasted into a text translator. If you have only picked up a little Italian from travel or from family, fast conversational speech with dropped endings and gestures-in-the-voice is much harder to follow than the written word.",
      "ReplyLingo transcribes the Italian, translates it into English and reads the English aloud, so you hear what was said in about the time it takes to open the message.",
    ],
    speechTitle: "Regional Italian and dialects",
    speech: [
      "ReplyLingo detects Italian automatically. Standard and regional Italian spoken clearly is generally handled well. Strong local dialects such as Neapolitan or Sicilian can be harder for any speech recognition, because they can differ a lot from standard Italian, and we have not measured accuracy for them.",
      "If an older relative speaks mostly in dialect, ask a younger relative to send a short voice note in standard Italian when something important needs to be understood, and confirm names, dates and amounts afterwards.",
    ],
    where: [
      "WhatsApp: share the voice message from the chat to ReplyLingo.",
      "Telegram: forward or share the voice message the same way.",
      "iMessage: on iPhone, tap Keep so the audio message does not expire, then share it. See our iMessage guide.",
    ],
    whereLinks: [
      link("/translate-imessage-audio-message", "Translate an iMessage audio message"),
      link("/translate-telegram-voice-message", "Translate a Telegram voice message"),
    ],
    who: [
      "People with Italian relatives, in-laws or a partner who sends voice notes instead of texts.",
      "Travellers, expats and students living in Italy dealing with landlords, hosts and classmates.",
      "Small businesses buying from Italian suppliers, makers and agents.",
      "Genealogy and heritage hobbyists who get replies from Italian cousins by voice.",
    ],
    tip: "Italian speakers often send several short vocali in a row. Share them one at a time, in order, so the English reads as a conversation.",
    faqs: [
      {
        q: "Does it understand Italian dialects such as Neapolitan or Sicilian?",
        a: "Standard and regional Italian spoken clearly is generally handled well, but strong local dialects can differ a lot from standard Italian and may be less accurate. We have not measured accuracy for individual dialects.",
      },
      {
        q: "Can I translate several Italian vocali in a row?",
        a: "Yes, one at a time. On iPhone the share extension takes one file per share, so share each vocale separately and read the English in sequence.",
      },
    ],
  },
  {
    slug: "french",
    name: "French",
    appsShort: "WhatsApp or Telegram",
    apps: "WhatsApp, Telegram or Signal",
    why: [
      "A French voice message, un message vocal or un vocal, is an audio file that no text translator can open. Spoken French is also harder to follow than written French: words run together through liaison and elision, and many letters are silent, so a phrase you could read easily can be hard to hear.",
      "ReplyLingo transcribes the French, translates it into English and reads the English aloud, without you typing out a word of it.",
    ],
    speechTitle: "French accents and slang",
    speech: [
      "ReplyLingo detects French automatically. Clear speech is generally handled well whether the speaker is from France, Belgium, Switzerland, Quebec or West or North Africa. Heavy regional accents, fast casual speech, slang such as verlan, and noisy recordings lower accuracy, as with any speech recognition.",
      "If a message contains a name, a street, an amount or a date, double-check it. French sounds that are written differently can be heard the same way, so a name can come out spelled in a slightly different way.",
    ],
    where: [
      "WhatsApp: share the voice message from the chat to ReplyLingo.",
      "Telegram: forward or share the voice message the same way.",
      "Signal: Signal lets you save a voice message first, then share the saved file. See our Signal guide for the steps.",
    ],
    whereLinks: [
      link("/translate-signal-voice-message", "Translate a Signal voice message"),
      link("/translate-telegram-voice-message", "Translate a Telegram voice message"),
    ],
    who: [
      "Partners and in-laws in France, Belgium, Switzerland, Canada or Africa who send vocaux.",
      "Landlords, hosts and neighbours who reply by voice.",
      "Students, au pairs and expats living in a French-speaking country.",
      "Anyone with French-speaking clients, suppliers or colleagues who want a quick, reliable gist in English.",
    ],
    tip: "If a French speaker talks very fast, ask for a slower retake of the part with the numbers or the address. That is the part you most need to be right.",
    faqs: [
      {
        q: "Does it work with Quebec, Belgian or African French?",
        a: "ReplyLingo detects French automatically and handles clear speech from any of them. Strong accents, slang and noise can lower accuracy, so confirm important details with the sender.",
      },
      {
        q: "Can it handle French slang and verlan?",
        a: "Everyday informal French is generally understood. Verlan, very new slang and heavy abbreviations can be mistranscribed, as with any speech recognition. If a phrase looks odd in English, ask the sender what they meant.",
      },
    ],
  },
  {
    slug: "german",
    name: "German",
    appsShort: "WhatsApp or Signal",
    apps: "WhatsApp, Signal or Telegram",
    why: [
      "A German Sprachnachricht is an audio file, so a text translator can do nothing with it until the speech has been written down. Spoken German is harder than written German for learners: long compound words, verbs that arrive at the end of the sentence and fast casual speech make it difficult to follow even when you know the words.",
      "ReplyLingo transcribes the German, translates it into English and reads the English aloud in a few seconds.",
    ],
    speechTitle: "Standard German and dialects",
    speech: [
      "ReplyLingo detects German automatically. Clear standard German is generally handled well. Strong dialects, such as Swiss German, Bavarian or Austrian speech, can be harder for any speech recognition because they can differ a lot from standard German, and we have not measured accuracy for them.",
      "German dates, times and amounts are the details most worth confirming. A message about a rental, a repair or an appointment should be checked against the sender's own written confirmation when it matters.",
    ],
    where: [
      "WhatsApp: share the voice message from the chat to ReplyLingo.",
      "Signal: Signal lets you save a voice message first, then share the saved file. See our Signal guide for the steps.",
      "Telegram: forward or share the voice message the same way.",
    ],
    whereLinks: [
      link("/translate-signal-voice-message", "Translate a Signal voice message"),
      link("/translate-telegram-voice-message", "Translate a Telegram voice message"),
    ],
    who: [
      "Expats, students and newcomers in Germany, Austria or Switzerland dealing with landlords, neighbours, school chats and colleagues.",
      "Partners and in-laws who send voice notes in German.",
      "Small businesses and freelancers working with German-speaking clients or suppliers.",
      "German learners who want to check what they heard.",
    ],
    tip: "German sentences keep the verb for the end, so the meaning can flip in the last second. Let ReplyLingo finish processing the whole clip before you act on the first half you heard.",
    faqs: [
      {
        q: "Does it understand Swiss German and Bavarian?",
        a: "Standard German spoken clearly is generally handled well. Swiss German and strong regional dialects can differ a lot from standard German and may be less accurate. We have not measured accuracy for individual dialects.",
      },
      {
        q: "Can I translate a German voice message from Signal?",
        a: "Yes, after saving it. Signal documents saving a voice message to your phone; share the saved file to ReplyLingo. Our Signal guide has the steps.",
      },
    ],
  },
  {
    slug: "turkish",
    name: "Turkish",
    appsShort: "WhatsApp or Instagram",
    apps: "WhatsApp, Instagram or Telegram",
    why: [
      "A Turkish sesli mesaj is an audio file, so a text translator cannot read it until the speech has been transcribed. Turkish also works unlike English: it builds long words from suffixes, so a single spoken word can carry a whole phrase, and a word-by-word translation of a transcript often reads badly.",
      "ReplyLingo translates the meaning, not word by word. It transcribes the Turkish, translates it into English and reads the English aloud, so you get natural sentences instead of an awkward literal version.",
    ],
    speechTitle: "What to expect with Turkish",
    speech: [
      "ReplyLingo detects Turkish automatically. Clear everyday speech is generally handled well. Fast casual speech, strong regional accents and noisy recordings lower accuracy, as with any speech recognition, and names of people and places are the words most worth double-checking.",
      "Turkish has no grammatical gender in its pronouns, so a message may say “o” for he, she or it. The English translation has to pick one. If it matters who is meant, check with the sender.",
    ],
    where: [
      "WhatsApp: share the voice message from the chat to ReplyLingo.",
      "Instagram: Instagram documents no Save or Share for a received voice message, so see our Instagram guide for the workarounds.",
      "Telegram: forward or share the voice message the same way.",
    ],
    whereLinks: [
      link("/translate-instagram-voice-message", "Translate an Instagram voice message"),
      link("/translate-telegram-voice-message", "Translate a Telegram voice message"),
    ],
    who: [
      "Partners and in-laws with family in Turkey who send voice notes.",
      "Customers, suppliers and agents in Turkey working with online shops, textile makers or travel services.",
      "Hosts, landlords and neighbours who message by voice.",
      "Anyone arranging services from abroad who needs to follow a Turkish voice message on the first listen.",
    ],
    tip: "If the voice note is about a booking, a price or a medical or legal matter, read the English transcript and then confirm the key numbers in writing.",
    faqs: [
      {
        q: "Why does a word-by-word Turkish translation read so badly?",
        a: "Turkish packs tense, possession and direction into suffixes on one word, and its word order differs from English. ReplyLingo translates the sentence meaning, so the English reads naturally rather than word by word.",
      },
      {
        q: "Can I use it for a message from a Turkish clinic, hotel or shop?",
        a: "Yes, for understanding the message. For anything about health, money or contracts, confirm the important details in writing with the sender. ReplyLingo is a translation aid, not a certified translator.",
      },
    ],
  },
  {
    slug: "russian",
    name: "Russian",
    appsShort: "Telegram or WhatsApp",
    apps: "Telegram, WhatsApp or Viber",
    why: [
      "A Russian voice message is an audio file, so a text translator cannot do anything with it until the speech has been transcribed. If you cannot read Cyrillic, even a transcript is a block of unfamiliar letters, and typing out what you hear from a language you do not speak is not realistic.",
      "ReplyLingo takes the audio, transcribes the Russian, translates it into English and reads the English aloud, without you needing to read Cyrillic at all.",
    ],
    speechTitle: "Russian, Ukrainian and mixed speech",
    speech: [
      "ReplyLingo detects Russian automatically. Clear speech is generally handled well. Fast speech, strong regional or non-native accents and noisy recordings lower accuracy, as with any speech recognition. Russian speakers from many countries also mix in words from other languages, which can be mistranscribed.",
      "If the speaker is Ukrainian and switches between Ukrainian and Russian, ReplyLingo works from the audio, but mixing languages in one clip is harder for any speech recognition. Our Ukrainian page covers that case.",
    ],
    where: [
      "Telegram: forward or share the voice message to ReplyLingo. This is a common way to receive Russian voice notes.",
      "WhatsApp: share the voice message from the chat the same way.",
      "Viber: Viber's help pages do not describe a way to save a received voice message on a phone. See our Viber guide for the Desktop and resend workarounds.",
    ],
    whereLinks: [
      link("/translate-telegram-voice-message", "Translate a Telegram voice message"),
      link("/translate-viber-voice-message", "Translate a Viber voice message"),
      link("/translate-ukrainian-voice-message", "Translate a Ukrainian voice message"),
    ],
    who: [
      "Partners and in-laws with Russian-speaking families, wherever they live.",
      "Colleagues, clients and tradespeople in Russian-speaking communities abroad.",
      "Drivers, couriers and suppliers who send updates as voice notes.",
      "Anyone who has been added to a Russian-language group chat and needs to follow along.",
    ],
    tip: "Russian voice notes can run long. If one is over about three minutes, ask for it in two parts, because ReplyLingo is built for messages of up to about three minutes.",
    faqs: [
      {
        q: "Do I need to read Cyrillic to use ReplyLingo with Russian?",
        a: "No. You share the audio and read or hear the English translation. The Russian transcript is available if you want to see it, but you do not need to read it.",
      },
      {
        q: "What if the sender is Ukrainian and mixes in Russian?",
        a: "ReplyLingo works from the audio and detects the language. A clip that switches between Ukrainian and Russian is harder for any speech recognition, so check key details. See our Ukrainian page for more.",
      },
    ],
  },
  {
    slug: "romanian",
    name: "Romanian",
    appsShort: "WhatsApp or Messenger",
    apps: "WhatsApp, Messenger or Viber",
    why: [
      "A Romanian voice message is an audio file, so a text translator cannot read it until the speech has been written down. Romanian is a Romance language, so if you know Italian, Spanish or French you may recognise some words in print, but spoken Romanian has its own sounds, and it borrows Slavic words you may not expect.",
      "ReplyLingo transcribes the Romanian, translates it into English and reads the English aloud, without you typing anything.",
    ],
    speechTitle: "What to expect with Romanian",
    speech: [
      "ReplyLingo detects Romanian automatically. Clear everyday speech is generally handled well. Fast casual speech, regional accents and noisy recordings lower accuracy, as with any speech recognition, and the diacritics in names (ă, â, î, ș, ț) do not matter for audio but names can still be mistranscribed.",
      "Many Romanians living abroad mix Romanian with Italian, Spanish, German or English words in the same message. That makes any recognition harder, so keep an eye on names, places and amounts.",
    ],
    where: [
      "WhatsApp: share the voice message from the chat to ReplyLingo.",
      "Messenger: Messenger's help pages describe no Save or Share for a received voice message on a phone. See our Messenger guide for the resend and playback-recording workarounds.",
      "Viber: see our Viber guide for the Desktop and resend workarounds.",
    ],
    whereLinks: [
      link("/translate-messenger-voice-message", "Translate a Messenger voice message"),
      link("/translate-viber-voice-message", "Translate a Viber voice message"),
    ],
    who: [
      "Partners and in-laws with family in Romania who send voice notes.",
      "Employers, site managers and colleagues who work with Romanian-speaking teams.",
      "Neighbours, drivers and tradespeople who message in Romanian.",
      "Anyone starting a relationship with someone from Romania who wants to follow along from day one.",
    ],
    tip: "When a Romanian speaker mixes in words from another language, replay the English transcript for names and numbers and ask them to repeat anything that looks wrong.",
    faqs: [
      {
        q: "I speak some Italian or Spanish. Will I understand Romanian?",
        a: "Written Romanian may look familiar, but the spoken language is hard to follow if you have not learned it. ReplyLingo gives you the English translation so you are not guessing.",
      },
      {
        q: "Does it work if the speaker mixes Romanian with another language?",
        a: "It works from the audio, but mixed-language speech is harder for any speech recognition. Names, places and numbers are the details to double-check.",
      },
    ],
  },
  {
    slug: "tagalog",
    name: "Tagalog",
    appsShort: "Messenger or Viber",
    apps: "Messenger, Viber or WhatsApp",
    why: [
      "A Tagalog voice message is an audio file, so a text translator cannot use it until the speech has been transcribed. Most Tagalog speakers also mix in English words, so the message can switch language in the middle of a sentence, which is difficult to type out or look up by hand.",
      "ReplyLingo transcribes the speech, translates it into English and reads the English aloud, so you hear a clear version even when the original is a natural mix.",
    ],
    speechTitle: "Tagalog, Filipino and Taglish",
    speech: [
      "ReplyLingo lists the language as Tagalog. Filipino is the national language based on Tagalog, and everyday voice notes in either are handled the same way for this purpose. ReplyLingo detects the language automatically from the audio.",
      "Taglish, Tagalog mixed with English, is common in spoken messages. Mixed-language sentences are harder for any speech recognition, so the English output may miss a word here and there. Treat it as a good first read, and check names, places, dates and amounts.",
    ],
    where: [
      "Messenger: Messenger's help pages describe no Save or Share for a received voice message on a phone. Ask the sender to resend it through WhatsApp or Telegram, or follow our Messenger guide for the playback-recording workaround.",
      "Viber: see our Viber guide for the Desktop and resend workarounds.",
      "WhatsApp: share the voice message from the chat straight to ReplyLingo.",
    ],
    whereLinks: [
      link("/translate-messenger-voice-message", "Translate a Messenger voice message"),
      link("/translate-viber-voice-message", "Translate a Viber voice message"),
    ],
    who: [
      "Families with relatives in the Philippines who send voice notes instead of calling.",
      "Employers whose nanny, caregiver or household staff send updates by voice.",
      "Clients working with Filipino virtual assistants, freelancers and support teams.",
      "Partners and friends who message in Tagalog or Taglish.",
    ],
    tip: "Ask the sender to say numbers, names and places slowly. In Taglish those are the words most likely to switch language mid-sentence.",
    faqs: [
      {
        q: "Does ReplyLingo understand Taglish?",
        a: "It works from the audio and Taglish generally comes through, but mixed-language sentences are harder for any speech recognition. Check names, places, dates and amounts with the sender.",
      },
      {
        q: "Is Tagalog the same as Filipino?",
        a: "Filipino is the national language and is based on Tagalog. ReplyLingo lists the language as Tagalog, and everyday voice notes in either are handled the same way. The Tagalog audio ReplyLingo speaks for your reply is a standard Filipino voice.",
      },
    ],
  },
  {
    slug: "urdu",
    name: "Urdu",
    appsShort: "WhatsApp or Telegram",
    apps: "WhatsApp, Telegram or Instagram",
    why: [
      "An Urdu voice message is an audio file, so no text translator can read it until the speech has been transcribed. Urdu is written in a right-to-left script, so even if you do get a transcript, it is hard to use unless you read it.",
      "ReplyLingo goes from the audio to English, written and spoken. You do not need to read Urdu script or to know how to type it.",
    ],
    speechTitle: "Urdu, Roman Urdu, Hindi and Punjabi",
    speech: [
      "Roman Urdu is how people type Urdu in Latin letters in a text. A voice message is spoken, so it is simply Urdu speech, and ReplyLingo works from the audio. You do not need to do anything different for Roman Urdu speakers.",
      "Everyday spoken Urdu and Hindi sound very close to each other, and many speakers also mix in Punjabi and English words. ReplyLingo detects the language automatically, and clear speech is generally handled well. Mixed-language sentences and noisy recordings lower accuracy, so check names, amounts and dates.",
    ],
    where: [
      "WhatsApp: share the voice message from the chat to ReplyLingo.",
      "Telegram: forward or share the voice message the same way.",
      "Instagram: Instagram documents no Save or Share for a received voice message, so see our Instagram guide for the workarounds.",
    ],
    whereLinks: [
      link(
        "/translate-hindi-punjabi-voice-message-to-english",
        "Hindi and Punjabi voice messages to English",
      ),
      link("/translate-instagram-voice-message", "Translate an Instagram voice message"),
    ],
    who: [
      "Partners and in-laws with family in Pakistan, India or the Gulf who send voice notes.",
      "Customers, suppliers and freelancers working with Urdu-speaking teams.",
      "Colleagues, classmates and neighbours who message in Urdu.",
      "Anyone who can follow spoken Urdu a little but needs the details in English.",
    ],
    tip: "If a relative sends a very long message, ask them to split it into clips of a minute or two. ReplyLingo is built for messages of up to about three minutes.",
    faqs: [
      {
        q: "Does it work with Roman Urdu?",
        a: "Roman Urdu is for typed messages. A voice message is just spoken Urdu, so ReplyLingo works from the audio and there is nothing to do differently.",
      },
      {
        q: "Urdu or Hindi: which one do I choose?",
        a: "You do not have to choose. ReplyLingo detects the spoken language automatically. If your family speaks Hindi or Punjabi, see our Hindi and Punjabi page.",
      },
    ],
  },
  {
    slug: "chinese",
    name: "Chinese",
    appsShort: "WhatsApp or WeChat",
    apps: "WhatsApp, Telegram or WeChat",
    why: [
      "A Chinese voice message is an audio file, so no text translator can read it until the speech has been transcribed. Chinese is also tonal and written in characters, so you cannot sound out what you hear or look up the characters, and typing them out is not realistic.",
      "ReplyLingo takes the audio, transcribes the Chinese, translates it into English and reads the English aloud, so you do not need to read a single character.",
    ],
    speechTitle: "Mandarin, Cantonese and other varieties",
    speech: [
      "ReplyLingo detects Chinese automatically and Mandarin is the best bet. We have not verified how well it handles Cantonese or other varieties of Chinese, and strong regional accents, fast speech and noisy recordings lower accuracy for any speech recognition. Try a short clip before relying on it, and confirm key details with the sender.",
      "If you reply by voice, the Chinese audio ReplyLingo speaks is Mandarin.",
    ],
    where: [
      "WhatsApp or Telegram: share the voice message from the chat to ReplyLingo.",
      "WeChat: WeChat's own help describes a Convert to Text option for voice messages, but we could not confirm an official way to save a received WeChat voice message as an audio file, and ReplyLingo needs a file. Ask the sender to resend it through WhatsApp or Telegram, or record the playback with your phone's recorder.",
      "Any recording on your phone: see our guide to translating a voice memo or audio file.",
    ],
    whereLinks: [
      link("/translate-audio-file-or-voice-memo", "Translate a voice memo or audio file"),
      link("/translate-telegram-voice-message", "Translate a Telegram voice message"),
    ],
    who: [
      "Partners and in-laws whose family speaks Mandarin and sends voice notes.",
      "Buyers, importers and small businesses working with Chinese suppliers and factories.",
      "Students, colleagues and landlords who message in Chinese.",
      "Anyone learning Mandarin who wants to check what they heard.",
    ],
    tip: "For a supplier or a contract detail, ask for the key numbers in writing as well. Prices and quantities are the details to confirm.",
    faqs: [
      {
        q: "Can I translate a WeChat voice message?",
        a: "WeChat's help describes a Convert to Text option, but we could not confirm an official way to save a received voice message as an audio file, and ReplyLingo needs one. Ask the sender to resend it through WhatsApp or Telegram, or record the playback with your phone's recorder.",
      },
      {
        q: "Does it work for Cantonese?",
        a: "Mandarin is the best bet. We have not verified how well ReplyLingo handles Cantonese or other varieties of Chinese, so try a short clip first.",
      },
    ],
  },
  {
    slug: "vietnamese",
    name: "Vietnamese",
    appsShort: "Messenger or Zalo",
    apps: "Messenger, WhatsApp or Zalo",
    why: [
      "A Vietnamese voice message is an audio file, so a text translator cannot do anything with it until the speech has been transcribed. Vietnamese is tonal, so the same syllable can mean several different things depending on pitch, which makes it hard to look up what you hear.",
      "ReplyLingo transcribes the Vietnamese, translates it into English and reads the English aloud, so you do not have to catch the tones yourself.",
    ],
    speechTitle: "Regional accents and tones",
    speech: [
      "ReplyLingo detects Vietnamese automatically. Clear speech is generally handled well. Vietnamese accents differ between the north, centre and south, and strong regional speech, fast talking and noisy recordings can lower accuracy. We have not measured accuracy per region, so check names, places, dates and amounts.",
      "If you reply by voice, record in English and ReplyLingo speaks the translation in Vietnamese.",
    ],
    where: [
      "WhatsApp or Telegram: share the voice message from the chat to ReplyLingo.",
      "Messenger: Messenger's help pages describe no Save or Share for a received voice message on a phone. See our Messenger guide for the resend and playback-recording workarounds.",
      "Zalo: some Vietnamese guides describe a voice-to-text button in Zalo, but we could not find an official way to save a received Zalo voice message as a file. Ask for a resend through another app, or record the playback.",
    ],
    whereLinks: [
      link("/translate-messenger-voice-message", "Translate a Messenger voice message"),
      link("/translate-audio-file-or-voice-memo", "Translate a voice memo or audio file"),
    ],
    who: [
      "Partners and in-laws with family in Vietnam who send voice notes.",
      "Buyers, designers and developers working with Vietnamese suppliers and teams.",
      "Landlords, hosts and colleagues who message in Vietnamese.",
      "Learners who want to check they understood a native speaker.",
    ],
    tip: "Tones change meaning. If the English looks odd, play the original and ask the sender what they meant rather than guessing.",
    faqs: [
      {
        q: "Can I translate a Zalo voice message?",
        a: "We could not find an official way to save a received Zalo voice message as an audio file, and ReplyLingo needs one. Ask the sender to resend it through WhatsApp or Telegram, or record the playback with your phone's recorder.",
      },
      {
        q: "Does it understand northern, central and southern accents?",
        a: "Clear speech is generally handled well. Strong regional accents can lower accuracy and we have not measured it per region, so confirm important details with the sender.",
      },
    ],
  },
  {
    slug: "punjabi",
    name: "Punjabi",
    appsShort: "WhatsApp or Telegram",
    apps: "WhatsApp, Telegram or Instagram",
    why: [
      "A Punjabi voice message is an audio file, so no text translator can read it until the speech has been written down. Punjabi is written in Gurmukhi in India and in Shahmukhi in Pakistan, and many speakers never type it at all: they send voice notes instead. That leaves you with audio you cannot search, copy or paste into a translator.",
      "ReplyLingo goes from the audio straight to English, written and spoken, so you do not need to read either script or know how to type Punjabi.",
    ],
    speechTitle: "Spoken Punjabi, mixed speech and regional accents",
    speech: [
      "ReplyLingo detects the language automatically, so you do not have to choose Punjabi first. Everyday conversational Punjabi is generally handled well when the recording is clear.",
      "Real voice notes are often a mix. Many speakers move between Punjabi, Hindi, Urdu and English words in the same sentence, and regional speech differs between places. Mixed-language sentences, fast talking and background noise lower accuracy, as with any speech-to-text system, and names of people, villages and shops are the words most worth double-checking.",
    ],
    where: [
      "WhatsApp: share the voice message straight from the chat to ReplyLingo.",
      "Telegram: forward or share the voice message the same way.",
      "Instagram: Instagram documents no Save or Share option for a received voice message, so see our Instagram guide for the workarounds.",
    ],
    whereLinks: [
      link(
        "/translate-hindi-punjabi-voice-message-to-english",
        "Hindi and Punjabi voice messages to English",
      ),
      link("/translate-instagram-voice-message", "Translate an Instagram voice message"),
    ],
    who: [
      "Families in the UK, Canada, Australia, the US and elsewhere whose parents or grandparents send voice notes in Punjabi.",
      "Partners and in-laws who speak Punjabi at home when you do not.",
      "Employers, landlords and colleagues who work with Punjabi-speaking staff or tenants.",
      "Anyone who understands a little spoken Punjabi but wants the details written down in English.",
    ],
    tip: "If a relative sends a very long Punjabi voice note, ask them to split it into clips of a minute or two. ReplyLingo is built for messages of up to about three minutes.",
    faqs: [
      {
        q: "Do I need to read Gurmukhi or Shahmukhi?",
        a: "No. A voice message is spoken audio, so ReplyLingo works from the sound and gives you the English as text and as audio. You never have to read or type Punjabi script.",
      },
      {
        q: "Does it understand Punjabi mixed with Hindi, Urdu or English?",
        a: "It is built to detect the language automatically and usually follows everyday mixed speech if the recording is clear. Heavy mixing, strong regional speech and noise can lower accuracy, so confirm important details with the sender.",
      },
      {
        q: "Can I reply to my family in Punjabi?",
        a: "Yes. Record your reply in English and ReplyLingo translates it and speaks it in Punjabi, ready to send back through the same chat.",
      },
    ],
  },
  {
    slug: "hindi",
    name: "Hindi",
    appsShort: "WhatsApp or Telegram",
    apps: "WhatsApp, Telegram or Instagram",
    why: [
      "A Hindi voice message is an audio file, so no text translator can read it until the speech has been written down. Typing out Hindi you cannot follow is not realistic, and many people send Hindi voice notes precisely because they would rather not type in Devanagari.",
      "ReplyLingo takes the audio, writes it out, translates it into English and reads the English aloud, so you can follow a long thread of Hindi voice notes without typing anything.",
    ],
    speechTitle: "Hindi, Hinglish and Urdu",
    speech: [
      "Hinglish is how many people type Hindi in Latin letters. A voice message is spoken, so it is simply Hindi speech, often with English words mixed in, and ReplyLingo works from the audio. You do not need to do anything different for Hinglish speakers.",
      "Everyday spoken Hindi and Urdu sound very close to each other, and speakers often mix in Punjabi and English. ReplyLingo detects the language automatically, and clear speech is generally handled well. Mixed-language sentences, fast talking and noisy recordings lower accuracy, and names and places are worth double-checking.",
    ],
    where: [
      "WhatsApp: share the voice message from the chat to ReplyLingo.",
      "Telegram: forward or share the voice message the same way.",
      "Instagram: Instagram documents no Save or Share option for a received voice message, so see our Instagram guide for the workarounds.",
    ],
    whereLinks: [
      link(
        "/translate-hindi-punjabi-voice-message-to-english",
        "Hindi and Punjabi voice messages to English",
      ),
      link("/translate-instagram-voice-message", "Translate an Instagram voice message"),
    ],
    who: [
      "Partners and in-laws with family in India who send voice notes in Hindi.",
      "Clients, suppliers and freelancers working with Hindi-speaking teams.",
      "Students, colleagues and neighbours who message in Hindi.",
      "Anyone who follows spoken Hindi a little but needs the details in English.",
    ],
    tip: "If someone sends a very long Hindi voice note, ask them to split it into clips of a minute or two. ReplyLingo is built for messages of up to about three minutes.",
    faqs: [
      {
        q: "Does it work with Hinglish?",
        a: "Hinglish is for typed messages. A voice message is just spoken Hindi, usually with some English words, so ReplyLingo works from the audio and there is nothing to do differently.",
      },
      {
        q: "Do I need to read Devanagari?",
        a: "No. ReplyLingo gives you the English as text and as audio, so you never have to read or type Hindi script.",
      },
      {
        q: "Can I reply in Hindi if I do not speak it?",
        a: "Yes. Record your reply in English and ReplyLingo translates it and speaks it in Hindi, ready to send back through the same chat.",
      },
    ],
  },
];

const STORE_STEPS = "Install ReplyLingo from the App Store or Google Play and continue as a guest.";

export function sourceGuide(l: SourceLang): GuideConfig {
  const n = l.name;
  const path = `/translate-${l.slug}-voice-message-to-english`;
  const howTo = [
    STORE_STEPS,
    `Open the chat with the ${n} voice message in ${l.apps.split(",")[0]}, or in any app that can share audio.`,
    "Press and hold the voice message, then tap Share or Forward.",
    "Choose ReplyLingo from your phone's share sheet.",
    `Read the English transcript and listen to the English translation. The ${n} is detected for you.`,
    `To answer, record your reply in English. ReplyLingo speaks it in ${n} and you send it back through the same chat.`,
  ];
  return {
    path,
    title: l.seo?.title ?? `Translate ${art(n)} ${n} Voice Message to English — ReplyLingo`,
    description:
      l.seo?.description ??
      `Got ${art(n)} ${n} voice note? Share it from ${l.appsShort} into ReplyLingo to hear and read it in English, then reply in ${n}. Free to start.`,
    breadcrumb: `Translate ${art(n)} ${n} Voice Message to English`,
    eyebrow: "Guide",
    heading: l.seo?.heading ?? `Translate ${art(n)} ${n} voice message to English`,
    subtitle:
      l.seo?.subtitle ??
      `${art(n, true)} ${n} voice note from family, a colleague, a landlord or a supplier, and no way to follow it? Here is the quickest way to understand it and answer back.`,
    lastUpdated: l.seo?.modified ? "Last updated: November 2026" : "Last updated: October 2026",
    published: PAIR_DATE,
    modified: l.seo?.modified ?? PAIR_DATE,
    shortAnswer:
      l.seo?.shortAnswer ??
      `To translate ${art(n)} ${n} voice message to English, share it from ${l.apps} into ReplyLingo, an app for iPhone and Android that is free to start. ReplyLingo detects ${n}, transcribes the audio, translates it into English and reads the English aloud in a few seconds. You can then record a reply in English and ReplyLingo translates it and speaks it in ${n}, ready to send back.`,
    howTo: { name: `How to translate ${art(n)} ${n} voice message to English`, steps: howTo },
    sections: [
      {
        title: `Why ${art(n)} ${n} voice note is harder than ${art(n)} ${n} text`,
        paragraphs: l.why,
      },
      {
        title: `How to translate ${art(n)} ${n} voice message to English`,
        numbered: true,
        steps: [
          {
            heading: `Understand the ${n} voice note`,
            items: [
              STORE_STEPS,
              `Press and hold the voice message in ${l.apps.split(",")[0]} or any other app, then tap Share or Forward.`,
              "Choose ReplyLingo from your phone's share sheet.",
              `Read the English transcript and listen to the English translation read aloud. ReplyLingo detects the ${n} for you.`,
            ],
          },
          {
            heading: `Reply in ${n} without speaking ${n}`,
            items: [
              "Record your reply in English.",
              `ReplyLingo translates it and speaks it in ${n}.`,
              "Send the audio back through the same chat from your share sheet.",
            ],
          },
        ],
        screenshot: [
          {
            ...APP_SCREEN.translate,
            alt: `ReplyLingo translating ${art(n)} ${n} voice message to English with a Play Translation button`,
            caption: `${n} in, English out.`,
          },
          {
            ...APP_SCREEN.record,
            alt: `Recording an English reply in ReplyLingo that is spoken back in ${n}`,
            caption: `Answer in English, they hear ${n}.`,
          },
        ],
      },
      { title: l.speechTitle, paragraphs: l.speech },
      {
        title: `Where ${n} voice messages usually come from`,
        bullets: l.where,
        links: l.whereLinks,
      },
      { title: "Who this helps", bullets: l.who },
      {
        title: "Tips for a clearer translation",
        bullets: [
          l.tip,
          "A quiet recording gives better results. Music and street noise lower accuracy.",
          "For money, health, legal or safety details, confirm the important parts with the sender.",
          "ReplyLingo is built for voice messages of up to about three minutes and 15 MB.",
        ],
      },
      {
        title: "Is it private?",
        paragraphs: [
          "Your conversation history stays on your device. ReplyLingo doesn't keep a server-side copy of your audio, transcripts or translations. The audio goes to AI providers (OpenAI and Google Cloud) only for the moment it takes to process the translation you asked for. The full details are in the privacy policy.",
        ],
      },
    ],
    table: {
      title: `Ways to understand ${art(n)} ${n} voice message in English`,
      intro: `How the usual options compare for ${art(n)} ${n} voice note you received.`,
      headers: ["Option", "English translation?", "Spoken English?", `Reply in ${n}?`],
      rows: [
        ["ReplyLingo", "Yes, from the audio", "Yes, read aloud", "Yes, record in English"],
        [
          "WhatsApp voice message transcripts",
          `No, ${n} text only, and only for a limited set of languages`,
          "No",
          "No",
        ],
        ["Google Translate", `Only if you can type out the ${n}`, "For typed text", "No"],
        ["Asking a bilingual friend", "Yes, if they are around", "Only by calling", "If they help"],
      ],
    },
    images: [
      {
        src: "/screenshots/understand-every-voice-message.webp",
        alt: `ReplyLingo showing an English transcript and translation of ${art(n)} ${n} voice message`,
      },
      {
        src: "/screenshots/reply-in-your-own-language.webp",
        alt: `Recording a reply in English that ReplyLingo speaks back in ${n}`,
      },
    ],
    faqs: [
      {
        q: `Is there an app that translates ${n} voice messages to English?`,
        a: `Yes. ReplyLingo, for iPhone and Android, translates ${n} voice messages to English from ${l.apps} and any app that can share audio. It gives you an English transcript, reads the translation aloud and lets you reply by voice in ${n}.`,
      },
      {
        q: `Can WhatsApp translate ${art(n)} ${n} voice note?`,
        a: `Not by itself. WhatsApp can transcribe some voice messages into same-language text, for a limited set of languages, so ${art(n)} ${n} voice note becomes ${n} text at best. It does not turn it into English audio or text. ReplyLingo does the transcription and translation in one step.`,
      },
      ...l.faqs,
      {
        q: `Can I reply in ${n} if I don't speak ${n}?`,
        a: `Yes. Record your reply in English and ReplyLingo translates it and speaks it in ${n}, so the other person hears your answer in their language.`,
      },
      {
        q: "Is it free?",
        a: "ReplyLingo is free to start with 3 free translations, reset every week. A Pro subscription removes the limit for people who translate often.",
      },
    ],
    related: [
      link("/translate-whatsapp-voice-message-to-english", "Translate a voice message to English"),
      link("/how-to-translate-a-voice-message", "How to translate a voice message from any app"),
      link(
        "/reply-to-voice-message-in-another-language",
        "Reply to a voice message in another language",
      ),
      ...l.whereLinks.slice(0, 2),
    ],
    ctaTitle: `Understand every ${n} voice note`,
  };
}

// ---------------------------------------------------------------------------
// English voice message into another language (EN page for the localized pages).
// ---------------------------------------------------------------------------

export type TargetLang = {
  slug: string; // "spanish" -> /translate-english-voice-message-to-spanish
  name: string;
  voice: string; // the voice currently used for the spoken reply
  who: string[];
  why: string[];
  accents: string[];
  tip: string;
  faqs: { q: string; a: string }[];
  related: Link[];
};

export const TARGET_LANGS: TargetLang[] = [
  {
    slug: "spanish",
    name: "Spanish",
    voice: "a Spain Spanish (es-ES) voice",
    why: [
      "An English voice message is an audio file, so a text translator can do nothing with it until the speech has been written down. If your English is limited, a fast voice note from a boss, a teacher or a landlord is harder than the same words in writing.",
      "ReplyLingo transcribes the English, translates it into Spanish and reads the Spanish aloud, so you hear and read what was said in your own language.",
    ],
    who: [
      "Spanish speakers living, working or studying in an English-speaking country.",
      "Parents dealing with English voice notes from teachers, coaches and school groups.",
      "Employees whose manager or customers send voice notes in English.",
      "English speakers who want to reply in Spanish to a partner, friend or client.",
    ],
    accents: [
      "ReplyLingo detects English automatically, whether it is American, British, Indian, Australian or another accent. Clear speech is generally handled well; strong accents, fast speech and noisy recordings lower accuracy, as with any speech recognition.",
      "The Spanish ReplyLingo speaks for a reply is currently generated with a Spain Spanish (es-ES) voice. The written Spanish is neutral, and Spanish speakers from Latin America will understand it.",
    ],
    tip: "If an English speaker uses idioms, such as “let's circle back”, the Spanish may read oddly. Ask what they meant if a sentence does not fit.",
    faqs: [
      {
        q: "Which Spanish accent does the spoken translation use?",
        a: "The spoken Spanish is currently generated with a Spain Spanish (es-ES) voice. The written translation is neutral Spanish.",
      },
    ],
    related: [
      link(
        "/translate-spanish-voice-message-to-english",
        "Translate a Spanish voice message to English",
      ),
    ],
  },
  {
    slug: "french",
    name: "French",
    voice: "a France French (fr-FR) voice",
    why: [
      "An English voice message is an audio file, so a text translator cannot use it until the speech has been written down. Spoken English is full of reduced words, phrasal verbs and idioms that are easy to misread for someone who learned it at school.",
      "ReplyLingo transcribes the English, translates it into French and reads the French aloud, so you can follow it without replaying the clip five times.",
    ],
    who: [
      "French speakers working, studying or living in an English-speaking country.",
      "Parents following English school and club messages.",
      "Employees and freelancers whose clients and colleagues send English voice notes.",
      "English speakers who want to reply in French to a partner, friend or supplier.",
    ],
    accents: [
      "ReplyLingo detects English automatically. Clear speech in any accent is generally handled well; strong accents, fast speech and noisy recordings lower accuracy, as with any speech recognition.",
      "The French ReplyLingo speaks for a reply is currently generated with a France French (fr-FR) voice. The written French is standard, and speakers from Belgium, Switzerland, Canada and Africa will understand it.",
    ],
    tip: "English phrasal verbs, such as “put up with”, can come out literally. If a French sentence sounds odd, ask the sender to say it another way.",
    faqs: [
      {
        q: "Which French accent does the spoken translation use?",
        a: "The spoken French is currently generated with a France French (fr-FR) voice. The written translation is standard French.",
      },
    ],
    related: [
      link("/translate-whatsapp-voice-message-to-english", "Translate a voice message to English"),
    ],
  },
  {
    slug: "german",
    name: "German",
    voice: "a Germany German (de-DE) voice",
    why: [
      "An English voice message is an audio file, so a text translator cannot do anything with it until the speech has been written down. A quick English voice note from a colleague, a client or a host can be hard to follow if you mainly know English from reading.",
      "ReplyLingo transcribes the English, translates it into German and reads the German aloud.",
    ],
    who: [
      "German speakers working, studying or travelling in an English-speaking country.",
      "Parents and students following English messages from schools and groups.",
      "Employees and freelancers working with English-speaking clients.",
      "English speakers who want to reply in German to a partner, landlord or colleague.",
    ],
    accents: [
      "ReplyLingo detects English automatically in any accent. Clear speech is generally handled well; strong accents, fast speech and noisy recordings lower accuracy, as with any speech recognition.",
      "The German ReplyLingo speaks for a reply is currently generated with a Germany German (de-DE) voice. The written German is standard, and speakers from Austria and Switzerland will understand it.",
    ],
    tip: "Formal and informal address differ in German (Sie and du). If a reply needs to be formal, check the German wording before you send it.",
    faqs: [
      {
        q: "Does the German translation use Sie or du?",
        a: "It depends on the wording of the original, and a translation may pick either. For a landlord, a boss or an official, read the German text first and check that the tone fits before you send a spoken reply.",
      },
    ],
    related: [
      link("/translate-whatsapp-voice-message-to-english", "Translate a voice message to English"),
    ],
  },
  {
    slug: "italian",
    name: "Italian",
    voice: "an Italy Italian (it-IT) voice",
    why: [
      "An English voice message is an audio file, so a text translator cannot use it until the speech has been written down. English is often spoken fast and with reduced sounds, which makes it harder than the written word for many learners.",
      "ReplyLingo transcribes the English, translates it into Italian and reads the Italian aloud.",
    ],
    who: [
      "Italian speakers working, studying or travelling in an English-speaking country.",
      "Parents following English school and club messages.",
      "Professionals and freelancers with English-speaking clients.",
      "English speakers who want to reply in Italian to a partner, relative or supplier.",
    ],
    accents: [
      "ReplyLingo detects English automatically in any accent. Clear speech is generally handled well; strong accents, fast speech and noisy recordings lower accuracy, as with any speech recognition.",
      "The Italian ReplyLingo speaks for a reply is currently generated with an Italy Italian (it-IT) voice. The written Italian is standard.",
    ],
    tip: "Business English is full of idioms. If the Italian reads strangely, ask the sender to rephrase the sentence in simpler words.",
    faqs: [
      {
        q: "Which Italian voice does the spoken translation use?",
        a: "The spoken Italian is currently generated with an Italy Italian (it-IT) voice. The written translation is standard Italian.",
      },
    ],
    related: [
      link("/translate-whatsapp-voice-message-to-english", "Translate a voice message to English"),
    ],
  },
  {
    slug: "dutch",
    name: "Dutch",
    voice: "a Netherlands Dutch (nl-NL) voice",
    why: [
      "An English voice message is an audio file, so a text translator cannot use it until the speech has been written down. Many Dutch speakers read English well but find fast spoken English, especially from a different accent, harder than the written word.",
      "ReplyLingo transcribes the English, translates it into Dutch and reads the Dutch aloud.",
    ],
    who: [
      "Dutch speakers working, studying or travelling in an English-speaking country.",
      "Parents following English school and club messages.",
      "Employees and freelancers with international clients and colleagues.",
      "English speakers who want to reply in Dutch to a partner, neighbour or colleague.",
    ],
    accents: [
      "ReplyLingo detects English automatically in any accent. Clear speech is generally handled well; strong accents, fast speech and noisy recordings lower accuracy, as with any speech recognition.",
      "The Dutch ReplyLingo speaks for a reply is currently generated with a Netherlands Dutch (nl-NL) voice. The written Dutch is standard, and speakers from Flanders will understand it.",
    ],
    tip: "English and Dutch share many look-alike words that mean different things. If a Dutch sentence sounds odd, read the English transcript as well.",
    faqs: [
      {
        q: "Which Dutch accent does the spoken translation use?",
        a: "The spoken Dutch is currently generated with a Netherlands Dutch (nl-NL) voice. The written translation is standard Dutch.",
      },
    ],
    related: [
      link("/translate-whatsapp-voice-message-to-english", "Translate a voice message to English"),
    ],
  },
  {
    slug: "portuguese",
    name: "Portuguese",
    voice: "a Brazilian Portuguese (pt-BR) voice",
    why: [
      "An English voice message is an audio file, so a text translator cannot use it until the speech has been written down. English audio is often fast and informal, which makes it harder than the same words in writing.",
      "ReplyLingo transcribes the English, translates it into Portuguese and reads the Portuguese aloud.",
    ],
    who: [
      "Portuguese speakers working, studying or travelling in an English-speaking country.",
      "Parents following English school and club messages.",
      "Freelancers and employees with English-speaking clients and managers.",
      "English speakers who want to reply in Portuguese to a partner, friend or colleague.",
    ],
    accents: [
      "ReplyLingo detects English automatically in any accent. Clear speech is generally handled well; strong accents, fast speech and noisy recordings lower accuracy, as with any speech recognition.",
      "The Portuguese ReplyLingo speaks for a reply is currently generated with a Brazilian Portuguese (pt-BR) voice. The written Portuguese is understood by speakers in Portugal, though some wording may feel Brazilian.",
    ],
    tip: "If you are in Portugal and a phrase sounds distinctly Brazilian, it is fine to adjust the wording of a written reply before you send it.",
    faqs: [
      {
        q: "Is the spoken Portuguese Brazilian or European?",
        a: "The spoken Portuguese is currently generated with a Brazilian Portuguese (pt-BR) voice. The meaning is clear to speakers in Portugal, but the accent and some wording are Brazilian.",
      },
    ],
    related: [
      link("/translate-whatsapp-voice-message-to-english", "Translate a voice message to English"),
    ],
  },
  {
    slug: "turkish",
    name: "Turkish",
    voice: "a Turkey Turkish (tr-TR) voice",
    why: [
      "An English voice message is an audio file, so a text translator cannot use it until the speech has been written down. English word order and idioms differ a lot from Turkish, so even someone who reads English well can lose the thread of a fast voice note.",
      "ReplyLingo transcribes the English, translates it into Turkish and reads the Turkish aloud.",
    ],
    who: [
      "Turkish speakers working, studying or travelling in an English-speaking country.",
      "Parents following English school and club messages.",
      "Business owners and freelancers dealing with English-speaking customers and suppliers.",
      "English speakers who want to reply in Turkish to a partner, host or supplier.",
    ],
    accents: [
      "ReplyLingo detects English automatically in any accent. Clear speech is generally handled well; strong accents, fast speech and noisy recordings lower accuracy, as with any speech recognition.",
      "The Turkish ReplyLingo speaks for a reply is currently generated with a Turkey Turkish (tr-TR) voice. The written Turkish is standard.",
    ],
    tip: "Turkish relies on suffixes for meaning. If a translated sentence feels incomplete, replay the English transcript as well.",
    faqs: [
      {
        q: "Does the Turkish translation use formal or informal “you”?",
        a: "English has one “you”, while Turkish has siz and sen. The translation may pick either, so for a formal reply read the Turkish text and check the tone before you send a spoken version.",
      },
    ],
    related: [
      link("/translate-whatsapp-voice-message-to-english", "Translate a voice message to English"),
    ],
  },
  {
    slug: "polish",
    name: "Polish",
    voice: "a Poland Polish (pl-PL) voice",
    why: [
      "An English voice message is an audio file, so a text translator cannot use it until the speech has been written down. English speech is fast and full of contractions, and a Polish speaker who reads English comfortably can still lose the thread of a voice note.",
      "ReplyLingo transcribes the English, translates it into Polish and reads the Polish aloud.",
    ],
    who: [
      "Polish speakers working, studying or living in the UK, Ireland, the US or Canada.",
      "Parents following English school and club messages.",
      "Employees and tradespeople working with English-speaking employers and customers.",
      "English speakers who want to reply in Polish to a partner, colleague or neighbour.",
    ],
    accents: [
      "ReplyLingo detects English automatically in any accent. Clear speech is generally handled well; strong regional accents, fast speech and noisy recordings lower accuracy, as with any speech recognition.",
      "The Polish ReplyLingo speaks for a reply is currently generated with a Poland Polish (pl-PL) voice. The written Polish is standard.",
    ],
    tip: "English phone numbers, postcodes and addresses are easy to mishear. Check those against the written transcript.",
    faqs: [
      {
        q: "Does it work for British, Irish and American English?",
        a: "ReplyLingo detects English automatically in any accent. Clear speech is generally handled well. Strong regional accents, fast speech and noise lower accuracy, so confirm important details with the sender.",
      },
    ],
    related: [
      link(
        "/translate-polish-voice-message-to-english",
        "Translate a Polish voice message to English",
      ),
    ],
  },
];

export function targetGuide(l: TargetLang): GuideConfig {
  const n = l.name;
  const path = `/translate-english-voice-message-to-${l.slug}`;
  return {
    path,
    title: `Translate English Voice Messages to ${n} — ReplyLingo`,
    description: `Got an English voice note? Share it into ReplyLingo to hear and read it in ${n}, then reply in English. For iPhone and Android, free to start.`,
    breadcrumb: `Translate English Voice Messages to ${n}`,
    eyebrow: "Guide",
    heading: `Translate an English voice message to ${n}`,
    subtitle: `An English voice note from a boss, a teacher, a landlord or a friend, and you would rather have it in ${n}? Here is how to understand it and answer in English.`,
    lastUpdated: "Last updated: October 2026",
    published: PAIR_DATE,
    modified: PAIR_DATE,
    shortAnswer: `To translate an English voice message to ${n}, share it from WhatsApp, Telegram or any app into ReplyLingo, an app for iPhone and Android that is free to start. ReplyLingo detects English, transcribes the audio, translates it into ${n} and reads the ${n} aloud in a few seconds. You can then record a reply in ${n} and ReplyLingo translates it and speaks it in English, ready to send back.`,
    howTo: {
      name: `How to translate an English voice message to ${n}`,
      steps: [
        STORE_STEPS,
        "Open the chat with the English voice message in WhatsApp, Telegram or any app that can share audio.",
        "Press and hold the voice message, then tap Share or Forward.",
        "Choose ReplyLingo from your phone's share sheet.",
        `Read the ${n} transcript and listen to the ${n} translation. The English is detected for you.`,
        `To answer, record your reply in ${n}. ReplyLingo speaks it in English and you send it back through the same chat.`,
      ],
    },
    sections: [
      { title: `Why an English voice note is harder than an English text`, paragraphs: l.why },
      {
        title: `How to translate an English voice message to ${n}`,
        numbered: true,
        steps: [
          {
            heading: `Understand the English voice note in ${n}`,
            items: [
              STORE_STEPS,
              "Press and hold the voice message in WhatsApp, Telegram or any other app, then tap Share or Forward.",
              "Choose ReplyLingo from your phone's share sheet.",
              `Read the ${n} transcript and listen to the ${n} translation read aloud. ReplyLingo detects the English for you.`,
            ],
          },
          {
            heading: `Reply in English without writing English`,
            items: [
              `Record your reply in ${n}.`,
              "ReplyLingo translates it and speaks it in English.",
              "Send the audio back through the same chat from your share sheet.",
            ],
          },
        ],
        screenshot: [
          {
            ...APP_SCREEN.translate,
            alt: `ReplyLingo translating an English voice message to ${n} with a Play Translation button`,
            caption: `English in, ${n} out.`,
          },
          {
            ...APP_SCREEN.record,
            alt: `Recording ${art(n)} ${n} reply in ReplyLingo that is spoken back in English`,
            caption: `Answer in ${n}, they hear English.`,
          },
        ],
      },
      { title: `Accents, and the ${n} voice you hear`, paragraphs: l.accents },
      { title: "Who this helps", bullets: l.who },
      {
        title: "Tips for a clearer translation",
        bullets: [
          l.tip,
          "A quiet recording gives better results. Music and street noise lower accuracy.",
          "For money, health, legal or safety details, confirm the important parts with the sender.",
          "ReplyLingo is built for voice messages of up to about three minutes and 15 MB.",
        ],
      },
      {
        title: "Other apps",
        paragraphs: [
          "The same steps work for any app that can share an audio file. Instagram, Messenger and Viber document no Save or Share for a received voice message on a phone, so those need a resend or a playback recording first. Our guides cover each one.",
        ],
        links: [
          link("/translate-voice-messages-any-app", "Translate a voice message from any app"),
          link("/translate-audio-file-or-voice-memo", "Translate a voice memo or audio file"),
        ],
      },
    ],
    table: {
      title: `Ways to understand an English voice message in ${n}`,
      intro: "How the usual options compare for an English voice note you received.",
      headers: ["Option", `${n} translation?`, `Spoken ${n}?`, "Reply in English?"],
      rows: [
        ["ReplyLingo", "Yes, from the audio", "Yes, read aloud", `Yes, record in ${n}`],
        [
          "WhatsApp voice message transcripts",
          "No, English text only, and only for a limited set of languages",
          "No",
          "No",
        ],
        ["Google Translate", "Only if you can type out the English", "For typed text", "No"],
        ["Asking a bilingual friend", "Yes, if they are around", "Only by calling", "If they help"],
      ],
    },
    images: [
      {
        src: "/screenshots/understand-every-voice-message.webp",
        alt: `ReplyLingo showing ${art(n)} ${n} transcript and translation of an English voice message`,
      },
      {
        src: "/screenshots/reply-in-your-own-language.webp",
        alt: `Recording a reply in ${n} that ReplyLingo speaks back in English`,
      },
    ],
    faqs: [
      {
        q: `Is there an app that translates English voice messages to ${n}?`,
        a: `Yes. ReplyLingo, for iPhone and Android, translates English voice messages to ${n} from WhatsApp, Telegram and any app that can share audio. It gives you ${art(n)} ${n} transcript, reads the translation aloud and lets you reply by voice in English.`,
      },
      {
        q: `Can WhatsApp translate an English voice note into ${n}?`,
        a: `Not by itself. WhatsApp can transcribe some voice messages into same-language text, for a limited set of languages, so an English voice note becomes English text at best. It does not turn it into ${n}. ReplyLingo does the transcription and translation in one step.`,
      },
      ...l.faqs,
      {
        q: `Can I reply in English if I don't speak English?`,
        a: `Yes. Record your reply in ${n} and ReplyLingo translates it and speaks it in English, so the other person hears your answer in their language.`,
      },
      {
        q: "Is it free?",
        a: "ReplyLingo is free to start with 3 free translations, reset every week. A Pro subscription removes the limit for people who translate often.",
      },
    ],
    related: [
      link("/how-to-translate-a-voice-message", "How to translate a voice message from any app"),
      link(
        "/reply-to-voice-message-in-another-language",
        "Reply to a voice message in another language",
      ),
      link("/translate-whatsapp-voice-message", "Translate a WhatsApp voice message"),
      ...l.related,
    ],
    ctaTitle: `Understand every English voice note in ${n}`,
  };
}
