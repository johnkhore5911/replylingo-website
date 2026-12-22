import type { GuideConfig } from "../../../components/site/GuideTemplate";
import { page30, ownVoiceFaq, notLiveFaq } from "../batch30/en";
import { B35_DATE } from "./build";

// SEO batch 35 (English), 22 Dec 2026: Nepali, Amharic and X (Twitter) DM voice messages. ChatGPT left ReplyLingo out
// of its answer for all three (see ./build.ts).

const dated = (g: GuideConfig): GuideConfig => ({
  ...g,
  published: B35_DATE,
  modified: B35_DATE,
  lastUpdated: "Last updated: 22 December 2026",
});

// ---------- 1. Nepali ----------
export const nepaliVoice = dated(
  page30({
    path: "/translate-nepali-voice-message-to-english",
    title: "Translate Nepali Voice Messages to English",
    description:
      "Understand Nepali voice notes from WhatsApp, Messenger or Viber in English: transcript, translation and audio. Free to start on iPhone and Android.",
    heading: "Translate a Nepali voice message to English",
    subtitle:
      "For voice notes from a partner's family in Nepal, colleagues, trekking guides or friends. Read them in English without knowing Devanagari.",
    eyebrow: "Nepali",
    shortAnswer:
      "To translate a Nepali voice message to English, share it from WhatsApp or another chat app to ReplyLingo, an app for iPhone and Android that is free to start. It detects Nepali by itself, writes out what was said, translates it into English and can read the English aloud, so there is no separate transcription step. To answer, record in English and send back the Nepali text: Nepali replies are text only for now, not audio. ReplyLingo is our app.",
    howTitle: "How to translate a Nepali voice note to English",
    steps: [
      "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
      "In WhatsApp, press and hold the Nepali voice message and tap Share (on iPhone: Forward, then Share).",
      "Choose ReplyLingo in the share sheet. You do not have to pick Nepali; it is detected.",
      "Read the Nepali transcript and the English translation, or tap play to hear the English.",
      "To answer, record in English and share the Nepali text translation back to the chat.",
    ],
    body: [
      {
        title: "Dates and times to double-check in Nepali voice notes",
        bullets: [
          "Nepal uses the Bikram Sambat calendar, which runs about 56 to 57 years ahead. \"Poush 10\" is not 10 December: ask for the English date before you book anything.",
          "Nepal time is UTC+5:45, so a call \"at seven\" is 15 minutes off the time in India.",
          "Aaja is today, bholi is tomorrow, hijo is yesterday, parsi is the day after tomorrow.",
          "Large numbers are counted in lakh (100,000) and crore (10,000,000). Check prices in digits.",
        ],
      },
      {
        title: "Phrases you will hear",
        bullets: [
          "Kasto chha? / K chha khabar? How are you? / What's new? A usual answer is thikai chha (fine).",
          "Khana khanu bhayo? \"Have you eaten?\" It is often a warm greeting, not an invitation.",
          "Hunchha: OK, all right. Hajur: a polite \"yes\", or \"pardon?\" as a question.",
          "Dai, didi, bhai, bahini: older brother, older sister, younger brother, younger sister. They are used for friends and strangers too.",
          "Tapai is the polite \"you\", timi the familiar one. English loses that difference, so the tone may be more respectful than it reads.",
        ],
      },
      {
        title: "ReplyLingo or a transcription website?",
        paragraphs: [
          "Transcription services and chatbots can also handle Nepali audio. The difference is the route: there you save the voice note as a file, upload it and download or copy the text. That suits an interview or a long recording you want to edit.",
          "For everyday voice notes, sharing straight from the chat is quicker. WhatsApp's own transcripts, where available, stay in the spoken language and do not translate.",
        ],
      },
      {
        title: "Where accuracy drops",
        bullets: [
          "Nepali mixed with English or Hindi is common and usually understood, but sentences that switch every few words produce more mistakes.",
          "Nepali is not the first language of everyone in Nepal. A voice note in Newar, Maithili, Tamang or Sherpa is a different language, and ReplyLingo may get it wrong.",
          "Wind, traffic and several people talking lower accuracy, as with any speech recognition.",
        ],
      },
    ],
    faqs: [
      {
        q: "What app can translate Nepali WhatsApp voice messages into English?",
        a: "ReplyLingo, on iPhone and Android. Share the voice note from WhatsApp and you get the Nepali transcript, the English translation and English audio. It is free to start and needs no account.",
      },
      {
        q: "Can I reply with a Nepali voice message?",
        a: "Not as audio yet. ReplyLingo translates your recorded English into Nepali text, which you can share to the chat.",
      },
      {
        q: "Do I need to read Devanagari?",
        a: "No. The transcript is there if you want to show it to someone, but the English text and audio are all you need.",
      },
      {
        q: "Can it translate Nepali voice messages from Messenger or Viber?",
        a: "Yes, once the audio reaches ReplyLingo as a file. Those apps may not offer a Share button for a voice message you received; if so, ask for a resend on WhatsApp or record it while it plays.",
      },
      notLiveFaq,
    ],
    related: [
      { to: "/translate-hindi-voice-message-to-english", label: "Translate a Hindi voice message to English" },
      { to: "/translate-voice-notes-from-in-laws", label: "Translate voice notes from your in-laws" },
      { to: "/translate-messenger-voice-message", label: "Translate a Messenger voice message" },
      { to: "/languages", label: "All languages ReplyLingo supports" },
    ],
  }),
);

// ---------- 2. Amharic ----------
export const amharicVoice = dated(
  page30({
    path: "/translate-amharic-voice-message-to-english",
    title: "Translate Amharic Voice Messages to English",
    description:
      "Understand Amharic voice notes from Telegram or WhatsApp in English, and avoid the six-hour Ethiopian time mix-up. iPhone and Android, free to start.",
    heading: "Translate an Amharic voice message to English",
    subtitle:
      "For Telegram and WhatsApp voice notes from family, partners, colleagues or suppliers in Ethiopia and the diaspora.",
    eyebrow: "Amharic",
    shortAnswer:
      "Yes, there is an app that translates Amharic voice messages into English: share the voice note from Telegram or WhatsApp to ReplyLingo, for iPhone and Android, free to start. It detects Amharic, writes out what was said, translates it into English and can read it aloud. You can record your answer in English and send it back as Amharic text or as a voice message. Amharic is marked beta in our app, so expect more mistakes than with Spanish or French and confirm anything important. ReplyLingo is our app.",
    howTitle: "How to translate an Amharic voice note to English",
    steps: [
      "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
      "In Telegram or WhatsApp, press and hold the Amharic voice message and share it (on iPhone in WhatsApp: Forward, then Share).",
      "Choose ReplyLingo in the share sheet. It detects Amharic by itself.",
      "Read the English translation or tap play to hear it. The Amharic transcript is there to check names.",
      "To answer, record in English, check the Amharic preview and share it back to the chat.",
    ],
    body: [
      {
        title: "Ethiopian time: the mistake a translation will not catch",
        paragraphs: [
          "Many Ethiopians count the hours from sunrise, about six hours apart from the international clock. \"Two o'clock in the morning\" (ke-tewatu hulet se'at) usually means 8 a.m. A translation gives you the words that were said, \"two o'clock\", so the number can be right and the meeting still wrong.",
        ],
        bullets: [
          "Ask: \"Ethiopian time or international time?\" People are used to the question.",
          "Quick rule: add or subtract six hours.",
          "The Ethiopian calendar is about seven to eight years behind and has 13 months, so confirm dates too.",
        ],
      },
      {
        title: "Amharic you will hear in voice notes",
        bullets: [
          "Selam: hello. Dehna neh? (to a man) / Dehna nesh? (to a woman): are you well?",
          "Ameseginalehu: thank you. Often followed by several more good wishes, so greetings can fill the first half minute.",
          "Eshi: OK, all right. It can mean \"I heard you\" rather than a firm yes.",
          "Zare: today. Nege: tomorrow. Ahun: now.",
          "Konjo: beautiful, also used as a friendly way to address someone.",
        ],
      },
      {
        title: "Getting a better result with Amharic",
        bullets: [
          "Short, clear voice notes of under a minute or two work best. Ask for prices, names and addresses in writing.",
          "Tigrinya, Oromo and Somali are different languages. Tigrinya and Somali are also in beta in ReplyLingo; Oromo is not on our language list.",
          "Listen to your Amharic voice reply only as a check that it sounds complete. If the message matters, send the text as well.",
        ],
      },
      {
        title: "Other ways to do it",
        bullets: [
          "Transcription websites: some accept Amharic audio and can give an English version. You save the voice note as a file and upload it. Good for long recordings.",
          "A chatbot that accepts audio: useful when you want to ask questions about the message.",
          "Asking a relative: still the best choice for legal, medical or money matters.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there an app to translate Amharic voice messages from Telegram into English?",
        a: "Yes. Share the Telegram voice message to ReplyLingo on iPhone or Android. You get an Amharic transcript, an English translation and English audio, without uploading a file to a website.",
      },
      {
        q: "How accurate is it for Amharic?",
        a: "Amharic is in beta. Clear speech usually gives you the message, but there are more errors than in widely spoken European languages. Confirm names, times, dates and amounts with the sender.",
      },
      {
        q: "Can I reply by voice in Amharic?",
        a: "Yes, also in beta. Record in English, listen to the preview and share the Amharic voice message or the text.",
      },
      ownVoiceFaq("Amharic"),
      notLiveFaq,
    ],
    related: [
      { to: "/translate-telegram-voice-message", label: "Translate a Telegram voice message" },
      { to: "/translate-swahili-voice-message-to-english", label: "Translate a Swahili voice message to English" },
      { to: "/how-accurate-is-voice-message-translation", label: "How accurate is voice message translation?" },
      { to: "/languages", label: "All languages ReplyLingo supports" },
    ],
  }),
);

// ---------- 3. X (Twitter) DMs ----------
export const xVoice = dated(
  page30({
    path: "/translate-x-twitter-voice-message",
    title: "Translate a Voice Message in X (Twitter) DMs",
    description:
      "Got a voice note in X Chat (Twitter DMs) in another language? X has no translate button for it that we could find. Two ways to get it in your language.",
    heading: "How to translate a voice message in X (Twitter) DMs",
    subtitle:
      "Voice notes came back to X's direct messages, now called X Chat, in April 2026. Here is how to understand one in a language you do not speak.",
    eyebrow: "X (Twitter)",
    shortAnswer:
      "We found no option in X's help pages to translate a voice message in DMs, or to save or share one you received. So get the audio out first: ask the sender to resend it on WhatsApp or Telegram, or play it out loud and record it with another phone's voice recorder. Then share that audio to ReplyLingo, an app for iPhone and Android that is free to start. It detects the language, and gives you a transcript, a translation and audio in your language. ReplyLingo is our app.",
    howTitle: "How to translate an X voice message",
    steps: [
      "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
      "Ask the sender to resend the voice note on WhatsApp or Telegram. If that is not possible, play it out loud in X and record it with the voice recorder of a second device.",
      "Press and hold the resent voice message, or open the recording, and tap Share.",
      "Choose ReplyLingo. It detects the language by itself.",
      "Read or play the translation. To answer, record in your language and get a translated voice message or text to share.",
    ],
    body: [
      {
        title: "What X does and does not do",
        bullets: [
          "Voice notes: X removed them from DMs when it rebuilt its messaging, then brought them back in X Chat in April 2026, for one-to-one and group chats.",
          "Translation: X can translate the text of posts. We found nothing in its Direct Messages help about translating a voice note.",
          "Saving: we could not confirm a Save or Share button for a voice note you received. If your version shows one, use it and share the file to ReplyLingo directly.",
          "Voice posts and Spaces are different features from voice notes in DMs.",
        ],
      },
      {
        title: "Which route to use",
        table: {
          minWidth: "36rem",
          headers: ["Route", "Sound quality", "Best when"],
          rows: [
            ["Sender resends it on WhatsApp or Telegram", "Original", "You know the person and can ask"],
            ["Record it with a second device while it plays", "Lower: use a quiet room, phones close together", "You cannot or do not want to ask"],
            ["Ask for the message as text", "Not needed", "It is short; then any text translator works"],
          ],
        },
      },
      {
        title: "Before you act on a voice note from a stranger",
        bullets: [
          "Translation tells you what was said, not whether it is true. Be careful with voice messages that ask for money, crypto, codes or a move to another app.",
          "Do not share your phone number just to get a voice note resent. Recording the playback avoids that.",
          "Only record and translate messages that were sent to you, and avoid websites that ask for your X login to \"download\" voice notes.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can X (Twitter) translate voice messages?",
        a: "Not that we can find. X offers translation for posts, but its Direct Messages help describes no translation or transcript for voice notes.",
      },
      {
        q: "Can I download a voice message from X DMs?",
        a: "We could not confirm an official download or share option for a received voice note. Ask the sender to resend it elsewhere, or record it as it plays.",
      },
      {
        q: "Can I share an X voice note straight to ReplyLingo?",
        a: "Only if your version of X lets you share or save the audio. ReplyLingo needs the voice note as an audio file.",
      },
      {
        q: "How do I reply in the other person's language?",
        a: "Record in your own language in ReplyLingo. You get the translated text to paste into X, and in 55 languages a spoken version in a synthetic voice.",
      },
      notLiveFaq,
    ],
    related: [
      { to: "/translate-instagram-voice-message", label: "Translate an Instagram voice message" },
      { to: "/translate-discord-voice-message", label: "Translate a Discord voice message" },
      { to: "/translate-audio-file-or-voice-memo", label: "Translate an audio file or voice memo" },
      { to: "/translate-voice-messages-any-app", label: "Translate voice messages from any app" },
    ],
  }),
);
