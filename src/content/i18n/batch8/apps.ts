import type { LocalizedFaq, LocalizedPage } from "../types";

// SEO batch 8 (November 2026): "translate voice messages from another app" pages for
// Snapchat, Discord, LINE and WeChat. One data model drives the English routes and the
// six localized languages; every language bundle is written natively (see apps-<lang>.ts).
//
// Honest framing (do not "improve" without re-checking the apps' own help pages): none of the four
// apps translates a voice message, and none has a confirmed official Share/Save button for a received
// one, so every page uses the same two real routes: ask for a resend through WhatsApp/Telegram, or record
// the message as it plays. App-specific facts are kept to what could be confirmed and are hedged otherwise.

export type AppKey = "snapchat" | "discord" | "line" | "wechat";
export const APP_KEYS: AppKey[] = ["snapchat", "discord", "line", "wechat"];

export type AppText = {
  name: string; // "Snapchat"
  slug: string;
  navLabel: string;
  title: string; // <= 60 chars
  description: string; // <= 155 chars
  h1: string;
  subtitle: string;
  short: string; // the direct answer (first two sentences of the page)
  own: string[]; // what the app itself does (3 bullets, hedged where unconfirmed)
  faqs: LocalizedFaq[]; // 2 app-specific FAQs
};

export type AppsBundle = {
  lang: string; // "" for English, otherwise the URL prefix
  updated: string; // "Last updated: November 2026"
  note: string; // honesty note shown under the title
  howToName: (n: string) => string;
  howToSteps: (n: string) => string[];
  shortTitle: string;
  ownTitle: (n: string) => string;
  stepsTitle: string;
  routeA: { heading: string; items: string[] };
  routeB: (n: string) => { heading: string; items: string[] };
  limitsTitle: string;
  limits: string[];
  replyTitle: string;
  reply: (n: string) => string;
  shortTail: string; // appended to every short answer: what ReplyLingo then does
  faqsGeneric: LocalizedFaq[]; // 3 generic FAQs
  waLabel: string;
  replyLabel: string;
  howLabel: string;
  waSlug: string;
  replySlug: string;
  howSlug: string;
  apps: Record<AppKey, AppText>;
};

const DATE = "2026-11-10";

function related(b: AppsBundle, self: AppKey): string[] {
  return [b.waSlug, b.replySlug, ...APP_KEYS.filter((k) => k !== self).map((k) => b.apps[k].slug)];
}

export function appPages(b: AppsBundle): LocalizedPage[] {
  return APP_KEYS.map((key): LocalizedPage => {
    const a = b.apps[key];
    const n = a.name;
    const rb = b.routeB(n);
    return {
      slug: a.slug,
      enPath: `/translate-${key}-voice-message`,
      navLabel: a.navLabel,
      title: a.title,
      description: a.description,
      h1: a.h1,
      subtitle: a.subtitle,
      lastUpdated: b.updated,
      note: b.note,
      published: DATE,
      modified: DATE,
      howTo: { name: b.howToName(n), steps: b.howToSteps(n) },
      sections: [
        { title: b.shortTitle, paragraphs: [`${a.short} ${b.shortTail}`] },
        { title: b.ownTitle(n), bullets: a.own },
        { title: b.routeA.heading, numbered: true, bullets: b.routeA.items },
        { title: rb.heading, numbered: true, bullets: rb.items },
        { title: b.limitsTitle, bullets: b.limits },
        {
          title: b.replyTitle,
          paragraphs: [b.reply(n)],
          links: [
            { href: `/${b.lang}/${b.waSlug}`, label: b.waLabel },
            { href: `/${b.lang}/${b.replySlug}`, label: b.replyLabel },
          ],
        },
      ],
      faqs: [...a.faqs, ...b.faqsGeneric],
      related: related(b, key),
    };
  });
}

// ---------------------------------------------------------------------------
// English bundle. Also used by the four English routes (src/routes/translate-*-voice-message.tsx).
// ---------------------------------------------------------------------------

export const EN_APPS: AppsBundle = {
  lang: "",
  updated: "Last updated: November 2026",
  note: "Based on public help pages and reports as read in November 2026. App menus change between versions, so check your own app.",
  howToName: (n) => `How to translate a ${n} voice message with ReplyLingo`,
  howToSteps: (n) => [
    "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
    `Ask the sender to resend the message as a WhatsApp or Telegram voice message, or play it in ${n} with the volume up and record it with your phone's voice recorder.`,
    "Open the message or the recording, tap Share and choose ReplyLingo.",
    "Read the transcript, tap Show original to see the text in the language spoken, and listen to the translation in your language.",
    "Tap Record, say your answer in your own language, preview the translated voice and send it with the share sheet.",
  ],
  shortTitle: "The short answer",
  ownTitle: (n) => `What ${n} does with voice messages`,
  stepsTitle: "Steps",
  routeA: {
    heading: "Easiest: ask for it again",
    items: [
      "Ask the sender to send the same message as a WhatsApp or Telegram voice message, or as an audio file.",
      "Press and hold it there, tap Share and choose ReplyLingo.",
      "ReplyLingo detects the language, transcribes the message and plays the translation.",
    ],
  },
  routeB: (n) => ({
    heading: "Otherwise: record it as it plays",
    items: [
      `Open the ${n} chat and play the voice message with the volume up, in a quiet room.`,
      "Record it with Voice Memos on iPhone, or with your recorder app on Android (for example Google Recorder or Samsung Voice Recorder).",
      "Open the recording, tap Share and choose ReplyLingo.",
      "Read the transcript, tap Show original to see the text in the language spoken, and listen to the translation.",
    ],
  }),
  limitsTitle: "What does not work well",
  limits: [
    "A recording made from the speaker also picks up room noise, so accuracy drops. Names, numbers and addresses are the first things to go wrong, so double-check them with the sender.",
    "ReplyLingo works best on clips of about three minutes. A longer clip is translated up to the first three minutes.",
    "The spoken translation is a synthetic voice, not the sender's voice or yours.",
    "Only record conversations you are part of, and keep other people's voice messages private.",
  ],
  replyTitle: "Reply in their language",
  reply: (n) =>
    `Tap Record in ReplyLingo, pick the sender's language and say your answer in your own. ReplyLingo translates it and speaks it in their language (spoken replies in 55 languages, text for the rest). Preview it, then send the audio through the share sheet to the app you use to talk to them; WhatsApp and Telegram accept it, and ${n} may not, so check there first.`,
  shortTail:
    "ReplyLingo then detects the language, transcribes the audio and reads the translation aloud in a few seconds, in 100+ languages, and you can answer with a voice reply in 55 of them.",
  faqsGeneric: [
    {
      q: "Does this work on iPhone and Android?",
      a: "Yes. ReplyLingo is on the App Store and Google Play, and both the resend route and the recording route work on either phone.",
    },
    {
      q: "Which languages does it handle?",
      a: "ReplyLingo translates between 100+ languages and detects the language of the message for you. Spoken (voice) replies are available in 55 of them; for the others you get the translated text.",
    },
    {
      q: "Is it free to start?",
      a: "Yes. You start with 3 free credits and no card is needed. A voice message you share costs half a credit and a recorded reply costs one; the Pro plan removes the limit.",
    },
  ],
  waLabel: "How to translate a WhatsApp voice message",
  replyLabel: "Reply to a voice message in another language",
  howLabel: "How to translate a voice message from any app",
  waSlug: "translate-whatsapp-voice-message",
  replySlug: "reply-to-voice-message-in-another-language",
  howSlug: "how-to-translate-a-voice-message",
  apps: {
    snapchat: {
      name: "Snapchat",
      slug: "translate-snapchat-voice-message",
      navLabel: "Translate a Snapchat voice message",
      title: "Translate Snapchat Voice Messages — ReplyLingo",
      description:
        "Snapchat doesn't translate voice notes in chat. What it does offer, and how to get a Snapchat voice message translated with ReplyLingo.",
      h1: "How to translate a Snapchat voice message",
      subtitle:
        "Snapchat lets friends send voice notes in a chat, but we found no way to translate them inside the app. Here is what works today.",
      short:
        "Yes, with a workaround. Snapchat does not translate voice notes itself and we could not confirm a Save or Share button for one you received, so ReplyLingo needs the audio to reach it as a file: ask the sender to resend it as a WhatsApp or Telegram voice message, or record it with your phone's voice recorder while it plays and share that recording to ReplyLingo.",
      own: [
        "Sending: you can record and send a voice note in a Snapchat chat, and the other person plays it there.",
        "Translation and transcription: we found no translate or transcribe option for chat voice notes in the sources we checked.",
        "Saving or sharing: we could not confirm a Save, Download or Share option for a received voice note. Tools online that claim to extract Snapchat audio are not Snapchat features and we do not recommend them.",
      ],
      faqs: [
        {
          q: "Can Snapchat translate a voice note?",
          a: "Not that we can find. Snapchat's chat voice notes play as audio and we found no built-in translation or transcript. ReplyLingo can translate one once the audio reaches it as a file.",
        },
        {
          q: "Can I save a Snapchat voice note to share it?",
          a: "We could not confirm a built-in way to save or share a received voice note. Ask the sender to resend it through WhatsApp or Telegram, or record it as it plays.",
        },
      ],
    },
    discord: {
      name: "Discord",
      slug: "translate-discord-voice-message",
      navLabel: "Translate a Discord voice message",
      title: "Translate Discord Voice Messages — ReplyLingo",
      description:
        "Discord voice messages have no translate button. What Discord offers, and how to translate a Discord voice message with ReplyLingo.",
      h1: "How to translate a Discord voice message",
      subtitle:
        "Discord voice messages play in the channel or DM, but there is no translate button. Here is what Discord does and the ways to get a translation.",
      short:
        "Yes, with a workaround. Discord does not translate voice messages itself, and as far as we could confirm it has no built-in download button for them in the mobile app, so ask the sender to resend the message as a WhatsApp or Telegram voice message or as an audio file, or record it with your phone's voice recorder while it plays and share that recording to ReplyLingo.",
      own: [
        "Sending: Discord has voice messages that you record from the microphone button next to the message box and others play in the chat.",
        "Translation: we found no translate or transcribe feature for Discord voice messages.",
        "Saving: members have asked Discord for a download option on its support forum, and online guides describe pulling the file out with browser developer tools. That is not an official feature, so we do not recommend it. A normal audio file attached to a message is different: it can be downloaded and shared like any other attachment.",
      ],
      faqs: [
        {
          q: "Can Discord translate voice messages?",
          a: "Not that we can find. Discord plays the audio but offers no translation or transcript for voice messages. ReplyLingo translates the audio once it reaches the app as a file.",
        },
        {
          q: "How do I get a Discord voice message into ReplyLingo?",
          a: "Ask the sender to send it again as a WhatsApp or Telegram voice message or as an attached audio file, or record it as it plays. Then share it to ReplyLingo.",
        },
      ],
    },
    line: {
      name: "LINE",
      slug: "translate-line-voice-message",
      navLabel: "Translate a LINE voice message",
      title: "Translate LINE Voice Messages — ReplyLingo",
      description:
        "LINE has no translate button for voice messages. What LINE offers and how to translate a LINE voice message with ReplyLingo on iPhone or Android.",
      h1: "How to translate a LINE voice message",
      subtitle:
        "LINE voice messages are popular in Japan, Taiwan and Thailand, but we found no built-in translation for them. Here is how to get one translated.",
      short:
        "Yes. LINE does not translate voice messages itself; some guides describe saving one through Keep (press and hold the message, choose Keep, then save it to your device), and if your version shows that option you can share the saved file to ReplyLingo. If not, ask the sender to resend it as a WhatsApp or Telegram voice message, or record it with your phone's voice recorder while it plays.",
      own: [
        "Sending: you record a voice message with the microphone button in a LINE chat and the other person plays it there.",
        "Translation and transcription: we found no translate or transcribe option for received voice messages in LINE's help pages.",
        "Saving: guides describe long-pressing the message, choosing Keep and then Save to device, or saving it from LINE on a computer. We could not confirm this in LINE's own help, and menus differ between versions, so try it in your app before relying on it.",
      ],
      faqs: [
        {
          q: "Can LINE translate voice messages?",
          a: "Not that we can find. LINE plays voice messages but we found no translation or transcript for received ones. Share the audio to ReplyLingo to read and hear it in your language.",
        },
        {
          q: "Can I save a LINE voice message to my phone?",
          a: "Guides describe using Keep and then Save to device, but we could not confirm it in LINE's own help. If you do not see it, ask for a resend or record the message as it plays.",
        },
      ],
    },
    wechat: {
      name: "WeChat",
      slug: "translate-wechat-voice-message",
      navLabel: "Translate a WeChat voice message",
      title: "Translate WeChat Voice Messages — ReplyLingo",
      description:
        "WeChat can turn a voice message into text but not translate it. What WeChat offers and how to translate a WeChat voice message with ReplyLingo.",
      h1: "How to translate a WeChat voice message",
      subtitle:
        "WeChat can convert a voice message to text, but only in one language and not as a translation. Here is what it offers and how to get a translation.",
      short:
        "Yes, with a workaround. WeChat does not translate voice messages itself, and we could not confirm an official way to save a received one as an audio file, so ask the sender to resend it as a WhatsApp or Telegram voice message, or record it with your phone's voice recorder while it plays and share that recording to ReplyLingo.",
      own: [
        "Voice to text: WeChat's Help Center describes converting a voice message to text while you record it, using the language set on your account. That is speech to text in one language, not a translation.",
        "Received messages: guides mention a convert-to-text option on received voice messages, but we could not confirm it in WeChat's help, and the text stays in the language that was spoken.",
        "Saving: we could not confirm an official way to save a received voice message as a file. Guides mention formats such as AMR or SILK, which many apps cannot open, which is one more reason to use a resend or a recording.",
      ],
      faqs: [
        {
          q: "Can WeChat translate a voice message?",
          a: "Not that we can find. WeChat's help describes converting a voice message to text, in the language set for your account. ReplyLingo translates it into your language and reads it aloud.",
        },
        {
          q: "Can I save a WeChat voice message?",
          a: "We could not confirm an official way to save a received voice message. Ask the sender to resend it through WhatsApp or Telegram, or record it as it plays.",
        },
      ],
    },
  },
};
