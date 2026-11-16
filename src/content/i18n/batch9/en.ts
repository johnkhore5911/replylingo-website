import type { GuideConfig } from "../../../components/site/GuideTemplate";

// SEO batch 9 (English). Facts checked against the app source (ReplyLingo-Mobile / ReplyLingo_Backend):
// share sheet + in-app "Upload an audio file" accept audio files (m4a, mp3, wav, ogg/opus, aac, webm are mapped);
// voice messages over 3 minutes are trimmed to the first 3 minutes; spoken reply is synthetic TTS in 55 languages.
const DATE = "2026-11-16";
const UPDATED = "Last updated: November 2026";

export const voicemailGuide: GuideConfig = {
  path: "/translate-voicemail",
  title: "Translate Voicemail on iPhone and Android | ReplyLingo",
  description:
    "How to translate a voicemail on iPhone and Android: share the voicemail into ReplyLingo, read and hear it in your language, and reply by voice.",
  breadcrumb: "Translate a Voicemail",
  eyebrow: "Guide",
  heading: "How to translate a voicemail on iPhone and Android",
  subtitle:
    "A voicemail in a language you do not speak is just a recording until someone transcribes it. Here is the quickest way to understand it and call back in their language.",
  lastUpdated: UPDATED,
  published: DATE,
  modified: DATE,
  shortAnswer:
    "To translate a voicemail, share the voicemail audio from your phone into ReplyLingo, a voicemail translator app for iPhone and Android. ReplyLingo detects the language, writes out what was said, translates it into your language and reads it aloud in a few seconds, and you can then reply by voice in the caller's language.",
  howTo: {
    name: "How to translate a voicemail on iPhone",
    steps: [
      "Install ReplyLingo from the App Store or Google Play.",
      "On iPhone, open the Phone app and tap Voicemail.",
      "Tap the voicemail, then tap the Share button.",
      "Choose ReplyLingo from the share sheet.",
      "Read the transcript and listen to the translation in your language.",
      "Record your reply in your own language and send the translated audio back.",
    ],
  },
  sections: [
    {
      title: "Translate a voicemail on iPhone",
      numbered: true,
      steps: [
        {
          heading: "Share the voicemail",
          items: [
            "Install ReplyLingo from the App Store and open it once.",
            "Open the Phone app, tap Voicemail and tap the message you want to translate.",
            "Tap the Share button (a square with an arrow) on that voicemail.",
            "Choose ReplyLingo from the share sheet. If it is not in the first row of apps, scroll the row or tap More and pick it from the list.",
          ],
        },
        {
          heading: "Read it and hear it",
          items: [
            "ReplyLingo detects the language the caller spoke, so you do not need to know what it is.",
            "Read the transcript and the translation, and tap Play Translation to hear it read aloud.",
            "Tap Show original if you want the text in the language that was spoken.",
          ],
        },
      ],
    },
    {
      title: "Translate a voicemail on Android",
      paragraphs: [
        "Android is less uniform than iPhone, because the voicemail screen depends on your carrier and on your phone's app (Google Phone, Samsung, or a carrier voicemail app). Check which of these your phone offers:",
      ],
      bullets: [
        "If the voicemail has a Share, Send or Download option, share the audio to ReplyLingo (it appears in the Android share menu), or save it and open ReplyLingo's Upload an audio file option.",
        "If your voicemail app has no export option, play the voicemail on speaker in a quiet room and record it with your phone's voice recorder, then share that recording to ReplyLingo.",
        "If your carrier sends voicemails by email or text with an audio attachment, open the attachment and share it the same way.",
      ],
    },
    {
      title: "If you cannot share the voicemail at all",
      bullets: [
        "Play it on speaker and record it with Voice Memos (iPhone) or your recorder app (Android), then share the recording into ReplyLingo.",
        "Ask the caller to send the same message as a WhatsApp or Telegram voice note, which can be shared directly.",
        "Use a second phone or device to record the playback if your phone will not record while the voicemail is playing.",
      ],
    },
    {
      title: "Reply by voice in their language",
      paragraphs: [
        "Open the Record tab in ReplyLingo, choose the caller's language, and say your answer in your own language. ReplyLingo translates it, lets you hear a preview, and gives you an audio file to send through WhatsApp, Telegram, iMessage or any other app that accepts audio. You cannot leave an audio file in someone's voicemail box this way, so send the reply through a messaging app, or use the translated text to prepare before you call back.",
      ],
      links: [
        { to: "/reply-to-voice-message-in-another-language", label: "How to reply to a voice message in another language" },
      ],
    },
    {
      title: "What to know before you try it",
      bullets: [
        "ReplyLingo does not read your carrier's own voicemail transcription and does not intercept voicemails on its own. You choose which voicemail to share, one at a time.",
        "Voicemails over 3 minutes are trimmed: only the first 3 minutes are translated.",
        "A recording made from a phone speaker picks up room noise, so names, numbers and addresses are the first things to go wrong. Confirm them with the caller.",
        "Which voicemail formats can be exported depends on your carrier and phone. Voicemails shared from the iPhone Phone app have worked in our testing, but we cannot promise every carrier's file will.",
        "The spoken translation is a synthetic voice, not the caller's voice or yours. ReplyLingo is not a live interpreter and needs an internet connection.",
        "Only translate voicemails left for you, and be careful with anything that contains other people's private details.",
      ],
    },
  ],
  images: [],
  faqs: [
    {
      q: "How do I translate a voicemail on iPhone?",
      a: "Open the Phone app, tap Voicemail, tap the message, tap the Share button and choose ReplyLingo. ReplyLingo detects the language, shows the transcript and translation, and reads the translation aloud.",
    },
    {
      q: "Is there a voicemail translator app?",
      a: "Yes. ReplyLingo is an iPhone and Android app that translates voicemails once you share them into it, as well as voice messages from WhatsApp, Telegram and other apps. It does not translate voicemails automatically in the background.",
    },
    {
      q: "Can I translate a voicemail to English?",
      a: "Yes. ReplyLingo translates into the language you choose, including English, from more than 100 languages, and detects the spoken language for you.",
    },
    {
      q: "Can I translate a voicemail on Android?",
      a: "Usually, but it depends on your carrier and voicemail app. If your voicemail has a Share or Download option, share it to ReplyLingo. If not, play it on speaker, record it with your recorder app and share the recording.",
    },
    {
      q: "Does the iPhone translate voicemail by itself?",
      a: "Visual Voicemail can show a text transcription in some languages and regions, but it is in the language that was spoken and is not a translation. ReplyLingo gives you the translation and a spoken version.",
    },
  ],
  related: [
    { to: "/translate-voice-message-on-iphone", label: "Translate a voice message on iPhone" },
    { to: "/translate-audio-file-or-voice-memo", label: "Translate an audio file or voice memo" },
    { to: "/multilingual-voicemail-greeting", label: "Write a voicemail greeting in several languages" },
    { to: "/reply-to-voice-message-in-another-language", label: "Reply to a voice message in another language" },
    { to: "/translate-whatsapp-voice-message-android", label: "Translate a WhatsApp voice message on Android" },
  ],
  ctaTitle: "Understand your next voicemail",
};

export const transcriptLanguageGuide: GuideConfig = {
  path: "/whatsapp-voice-message-transcript-language",
  title: "WhatsApp Voice Message Transcript Language | ReplyLingo",
  description:
    "What a WhatsApp voice message transcript is, how to change the transcript language, and how to get a translation when the transcript is not enough.",
  breadcrumb: "WhatsApp Transcript Language",
  eyebrow: "Guide",
  heading: "WhatsApp voice message transcript language: what it is and how to change it",
  subtitle:
    "WhatsApp can write out a voice note as text, but only in the language you choose and never as a translation. Here is how it works and what to do when you need to understand another language.",
  lastUpdated: UPDATED,
  note: "Menu names and available languages depend on your phone and WhatsApp version, so check your own app.",
  published: DATE,
  modified: DATE,
  shortAnswer:
    "A WhatsApp voice message transcript is the text WhatsApp writes under a voice note in the language it was spoken, and you choose the transcript language in WhatsApp's chat settings. It is a transcript, not a translation: to read or hear a voice note in a different language, share it into ReplyLingo, an iPhone and Android app that transcribes, translates and reads it aloud.",
  sections: [
    {
      title: "What is a voice message transcript in WhatsApp?",
      paragraphs: [
        "A voice message transcript is the written text of what someone said in a voice note, shown under the message so you can read it without playing the audio. WhatsApp creates it on your device for voice notes you receive after you turn the feature on.",
        "In Urdu: وائس میسج ٹرانسکرپٹ کا مطلب ہے آواز کے پیغام کا تحریری متن، یعنی وہ تحریر جو وائس نوٹ کو سن کر لکھی جاتی ہے۔ یہ ترجمہ نہیں ہوتا، صرف اسی زبان میں لکھا ہوا متن ہوتا ہے۔",
      ],
    },
    {
      title: "How to change the transcript language",
      numbered: true,
      bullets: [
        "Open WhatsApp and go to Settings, then Chats.",
        "Tap Voice message transcripts and turn it on.",
        "Choose the transcript language, then pick the language you expect to receive voice notes in.",
        "To use another language later, return to the same screen and change it. Turning the feature off may reset your language choice.",
      ],
    },
    {
      title: "Why there is no transcript, or the wrong language",
      bullets: [
        "The transcript language is the language WhatsApp tries to recognise. If the voice note is in a different language, you may see no transcript, or an unavailable message.",
        "Which languages are offered depends on your phone, its operating system and your WhatsApp version, and the list changes over time. We do not list them here: check Settings, Chats, Voice message transcripts in your own app.",
        "Transcripts are made for voice notes received after you turn the feature on, and may not appear for very short or noisy messages.",
        "If your language is not offered, WhatsApp cannot make a transcript in it. You can still get a transcript and a translation by sharing the voice note into ReplyLingo.",
      ],
    },
    {
      title: "A transcript is not a translation",
      paragraphs: [
        "WhatsApp's transcript stays in the language that was spoken. A Spanish voice note gets a Spanish transcript, which does not help if you read English. WhatsApp's message translation works on typed text, not on voice notes.",
      ],
    },
    {
      title: "Translate a WhatsApp voice message with ReplyLingo",
      numbered: true,
      bullets: [
        "Install ReplyLingo from the App Store or Google Play.",
        "In WhatsApp, press and hold the voice message and tap Share, then choose ReplyLingo.",
        "ReplyLingo detects the spoken language, so you do not have to select it.",
        "Read the transcript and the translation, tap Show original for the text in the spoken language, and listen to the translation.",
        "To answer, record in your own language, check the translated preview, and share it back into the chat.",
      ],
      links: [
        { to: "/whatsapp-voice-message-transcripts", label: "WhatsApp voice message transcripts, explained" },
        { to: "/can-whatsapp-translate-voice-messages", label: "Can WhatsApp translate voice messages?" },
      ],
    },
    {
      title: "Limits to know about",
      bullets: [
        "ReplyLingo does not change your WhatsApp transcript setting and does not read WhatsApp's transcript. It transcribes the audio itself.",
        "It needs an internet connection and works best on voice notes of up to about 3 minutes; longer ones are trimmed to the first 3 minutes.",
        "Strong accents, noise and several people talking at once lower accuracy, so check names and numbers with the sender.",
        "Free to try; heavier use needs a Pro subscription.",
      ],
    },
  ],
  images: [],
  faqs: [
    {
      q: "How do I change the transcript language in WhatsApp?",
      a: "Go to Settings, then Chats, then Voice message transcripts, and choose the transcript language there. The exact menu names and the languages offered depend on your phone and WhatsApp version.",
    },
    {
      q: "What is a voice message transcript in WhatsApp?",
      a: "It is the text WhatsApp writes under a voice note so you can read it instead of playing it. It is in the language that was spoken, not a translation.",
    },
    {
      q: "What does voice message transcripts mean in Urdu?",
      a: "اردو میں اس کا مطلب ہے آواز کے پیغام کا تحریری متن۔ It is the written text of a voice note, in the same language as the voice note, and it is not translated.",
    },
    {
      q: "Can WhatsApp translate a voice message transcript?",
      a: "No. WhatsApp can show a transcript in a supported language but does not translate it. To read or hear a voice note in your own language, share it into ReplyLingo.",
    },
    {
      q: "What if my language is not supported by WhatsApp transcripts?",
      a: "WhatsApp will not make a transcript in a language it does not offer. You can share the voice note into ReplyLingo, which transcribes it, translates it into your language and reads the translation aloud.",
    },
  ],
  related: [
    { to: "/whatsapp-voice-message-transcripts", label: "WhatsApp voice message transcripts, explained" },
    { to: "/can-whatsapp-translate-voice-messages", label: "Can WhatsApp translate voice messages?" },
    { to: "/whatsapp-voice-message-to-text", label: "WhatsApp voice message to text" },
    { to: "/translate-whatsapp-voice-message", label: "How to translate a WhatsApp voice message" },
  ],
  ctaTitle: "Understand any WhatsApp voice message",
};

export const saveVoiceGuide: GuideConfig = {
  path: "/save-voice-message-messenger-instagram-telegram",
  title: "Save a Voice Message: Messenger, Instagram, Telegram | ReplyLingo",
  description:
    "How to save, download or share a voice message from Messenger, Instagram, Telegram and WhatsApp on iPhone and Android, so you can translate it.",
  breadcrumb: "Save a Voice Message",
  eyebrow: "Guide",
  heading: "How to save or download a voice message from Messenger, Instagram, Telegram and WhatsApp",
  subtitle:
    "Some apps let you share a voice message as a file and some do not. Here is what each one allows, and the honest workaround when it does not.",
  lastUpdated: UPDATED,
  note: "Based on each app's public help pages and on testing in November 2026. Menus change between versions.",
  published: DATE,
  modified: DATE,
  shortAnswer:
    "WhatsApp and Telegram let you share a voice message straight out of the chat, so you can send it to ReplyLingo with the share sheet. Messenger and Instagram do not describe any save or download option for a received voice message, so for those you ask the sender to resend it through another app or record it while it plays.",
  howTo: {
    name: "How to get a voice message out of a chat and into ReplyLingo",
    steps: [
      "Open the chat that contains the voice message.",
      "Press and hold the voice message.",
      "Tap Share or Forward and choose ReplyLingo. If the app has no Share option, ask the sender to resend it through WhatsApp or Telegram.",
      "If that is not possible, play the message and record it with Voice Memos on iPhone or your recorder app on Android, then share the recording into ReplyLingo.",
      "Read the transcript and listen to the translation in your language.",
    ],
  },
  sections: [
    {
      title: "WhatsApp: share or export a voice note",
      bullets: [
        "iPhone and Android: press and hold the voice message, tap Share (on Android it may be under the three-dot menu), then choose ReplyLingo.",
        "To keep a voice note as a file, share it to Files or another app instead. Older notes can also come out with the chat export (Export chat, with media), which bundles the voice notes as audio files.",
        "WhatsApp voice notes are normally .opus audio. ReplyLingo accepts them from the share sheet.",
      ],
      links: [{ to: "/translate-whatsapp-voice-message", label: "Translate a WhatsApp voice message" }],
    },
    {
      title: "Telegram: share or forward a voice message",
      bullets: [
        "Press and hold the voice message, then tap Forward or Share and choose ReplyLingo from the share sheet.",
        "On some Android versions the same menu also offers a save-to-device option. Which one you see depends on the app version.",
        "Voice messages in private chats, groups and channels work the same way.",
      ],
      links: [{ to: "/translate-telegram-voice-message", label: "Translate a Telegram voice message" }],
    },
    {
      title: "Messenger: no documented save or download",
      bullets: [
        "Messenger's Help Center describes no Save or Share-to-other-apps option for a received voice message. Forwarding keeps it inside Messenger and does not give you an audio file.",
        "Best option: ask the sender to send the same message again as a WhatsApp or Telegram voice note, or as an audio file.",
        "Otherwise, play the voice message with the volume up in a quiet room and record it with Voice Memos (iPhone) or your Android recorder, then share the recording into ReplyLingo.",
        "Facebook's Download Your Information export may include messages with their media, but it covers your whole account and is slow, and we have not tested it with ReplyLingo.",
      ],
      links: [{ to: "/translate-messenger-voice-message", label: "Translate a Messenger voice message" }],
    },
    {
      title: "Instagram: no documented save or download",
      bullets: [
        "Instagram's help pages describe no way to save or share a received direct message voice note as a file.",
        "Ask the sender to resend it through WhatsApp or Telegram, or record the playback with your voice recorder and share that recording.",
        "A recording made from the speaker is lower quality, so double-check names, numbers and places with the sender.",
      ],
      links: [{ to: "/translate-instagram-voice-message", label: "Translate an Instagram voice message" }],
    },
    {
      title: "Then translate it with ReplyLingo",
      numbered: true,
      bullets: [
        "Share the voice message or your recording to ReplyLingo, or open ReplyLingo and use Upload an audio file.",
        "ReplyLingo detects the language, transcribes it and translates it into your language.",
        "Read it, listen to it, and tap Show original for the text in the spoken language.",
        "Record your reply in your own language and send the translated audio back through the app you are chatting in.",
      ],
    },
    {
      title: "Things to keep in mind",
      bullets: [
        "Only save voice messages from conversations you are part of, and do not share other people's messages without their consent.",
        "Voice messages over 3 minutes are trimmed to the first 3 minutes.",
        "ReplyLingo needs an internet connection and is free to try; heavier use needs a Pro subscription.",
      ],
    },
  ],
  images: [],
  faqs: [
    {
      q: "How do I download a Messenger voice message?",
      a: "Messenger does not document a download or save option for received voice messages. Ask the sender to resend it through WhatsApp or Telegram, or record it while it plays and share that recording into ReplyLingo.",
    },
    {
      q: "How do I save an Instagram voice message?",
      a: "Instagram's help pages describe no save option for a voice message in a direct message. The workarounds are asking for a resend through another app or recording the playback.",
    },
    {
      q: "How do I save a Telegram voice message?",
      a: "Press and hold the voice message and use Forward or Share. You can send it to ReplyLingo straight from the share sheet. Some Android versions also offer a save-to-device option.",
    },
    {
      q: "How do I export a WhatsApp voice note?",
      a: "Press and hold the voice note and tap Share, or use Export chat with media to get older voice notes as audio files. Menu names depend on your phone and WhatsApp version.",
    },
    {
      q: "Can I translate a voice message I recorded off the speaker?",
      a: "Yes. ReplyLingo works on any audio you share into it, including a recording of a voice message playing, but quality is lower than the original file.",
    },
  ],
  related: [
    { to: "/translate-messenger-voice-message", label: "Translate a Messenger voice message" },
    { to: "/translate-instagram-voice-message", label: "Translate an Instagram voice message" },
    { to: "/translate-telegram-voice-message", label: "Translate a Telegram voice message" },
    { to: "/translate-whatsapp-voice-message", label: "Translate a WhatsApp voice message" },
    { to: "/translate-audio-file-or-voice-memo", label: "Translate an audio file or voice memo" },
  ],
  ctaTitle: "Get your voice message into ReplyLingo",
};
