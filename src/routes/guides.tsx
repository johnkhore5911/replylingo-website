import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Prose } from "../components/site/PageShell";
import { Reveal } from "../components/site/Reveal";
import { absoluteUrl } from "../lib/site";

const title = "Voice Message Translator Guides — ReplyLingo";
const description =
  "Every guide on translating voice messages with ReplyLingo — WhatsApp, any app, English, family, couples, and how to pick the right voice translator.";

const guides = [
  {
    to: "/translate-whatsapp-voice-message",
    title: "How to Translate a WhatsApp Voice Message",
    body: "The core walkthrough: what WhatsApp does and doesn't cover, and 3 real ways to translate a voice note.",
  },
  {
    to: "/translate-whatsapp-voice-message-to-english",
    title: "Translate a WhatsApp Voice Message to English",
    body: "Got a voice note in Spanish, Hindi, Punjabi, Arabic or another language? Here's how to get it in English.",
  },
  {
    to: "/translate-voice-messages-any-app",
    title: "Translate a Voice Message from Any App",
    body: "Telegram, Instagram, Messenger, iMessage — how to translate a voice note no matter where it came from.",
  },
  {
    to: "/understand-voice-message-in-another-language",
    title: "Understand a Voice Message in Another Language",
    body: "Friends or family sending voice messages in a language you don't speak? Understand them and reply by voice, in your own language.",
  },
  {
    to: "/voice-message-translator-for-family",
    title: "Voice Message Translator for Family",
    body: "For parents, grandparents or relatives abroad who send voice notes in a language you don't fully speak.",
  },
  {
    to: "/voice-message-translator-for-couples",
    title: "Voice Message Translator for Couples",
    body: "Dating or married across a language gap? How to keep voice notes flowing naturally, in both your languages.",
  },
  {
    to: "/best-apps-to-translate-whatsapp-voice-notes",
    title: "Best Apps to Translate WhatsApp Voice Notes",
    body: "ReplyLingo, Transcriber for WhatsApp, Google Translate and more, compared: which ones really translate a voice note.",
  },
  {
    to: "/translate-spanish-voice-message-to-english",
    title: "Translate a Spanish Voice Message to English",
    body: "Spanish voice note from family, a nanny or a contractor? Hear it in English and reply by voice in Spanish.",
  },
  {
    to: "/translate-voice-message-on-iphone",
    title: "How to Translate a Voice Message on iPhone",
    body: "What iPhone can and can't do on its own, and how to translate a WhatsApp, Telegram or iMessage voice note and reply by voice.",
  },
  {
    to: "/translate-imessage-audio-message",
    title: "Translate an iMessage Audio Message",
    body: "Translate an audio message from the iPhone Messages app and reply by voice in the sender's language.",
  },
  {
    to: "/translate-ukrainian-voice-message",
    title: "Translate a Ukrainian Voice Message",
    body: "For employers, landlords, teachers and friends who get voice notes in Ukrainian or Russian.",
  },
  {
    to: "/best-iphone-app-to-translate-voice-messages",
    title: "Best iPhone App to Translate Voice Messages",
    body: "Six iPhone apps compared for translating a voice message you received, and for answering it: ReplyLingo, Apple Translate, Google Translate, DeepL, WhatLingo and Sayvo.",
  },
  {
    to: "/replylingo-vs-hearless",
    title: "ReplyLingo vs Hearless: Translate or Transcribe Voice Notes?",
    body: "Hearless writes a voice note out as text; ReplyLingo translates it and lets you answer. Which one fits?",
  },
  {
    to: "/replylingo-vs-microsoft-translator",
    title: "ReplyLingo vs Microsoft Translator for Voice Messages",
    body: "A free all-round translator versus a voice message translator you answer from.",
  },
  {
    to: "/replylingo-vs-notta",
    title: "ReplyLingo vs Notta: Voice Messages or Meeting Transcripts?",
    body: "Meeting transcripts or chat voice notes: which tool fits your voice notes?",
  },
  {
    to: "/replylingo-vs-spiik",
    title: "ReplyLingo vs Spiik: Voice Messages or Voice Recorder?",
    body: "A voice recorder for Apple devices versus a translator for voice messages you receive.",
  },
  {
    to: "/best-app-to-translate-telegram-voice-messages",
    title: "Best App to Translate Telegram Voice Messages",
    body: "ReplyLingo, Sayvo, VocaLingo, Voiser and Google Translate compared for Telegram voice messages. ReplyLingo translates and lets you reply by voice; free for 3 translations a week.",
  },
  {
    to: "/best-app-to-translate-viber-voice-messages",
    title: "Best App to Translate Viber Voice Messages",
    body: "Which app translates Viber voice messages, and how to get the audio out of Viber.",
  },
  {
    to: "/best-app-to-translate-discord-voice-messages",
    title: "Best App to Translate Discord Voice Messages",
    body: "When a Discord bot is better and when a phone app such as ReplyLingo translates a single voice message.",
  },
  {
    to: "/best-app-to-translate-signal-voice-messages",
    title: "Best App to Translate Signal Voice Messages",
    body: "Save Signal audio and translate it; apps compared with the privacy trade-off.",
  },
  {
    to: "/best-app-to-translate-messenger-voice-messages",
    title: "Best App to Translate Messenger Voice Messages",
    body: "Messenger transcribes but does not translate voice messages; the options and workarounds.",
  },
  {
    to: "/free-app-to-translate-voice-notes",
    title: "Free App to Translate Voice Notes",
    body: "Free voice note translation compared: ReplyLingo, Sayvo, Voiser, Google Translate, Hearless and WhatsApp transcripts, with free limits.",
  },
  {
    to: "/best-android-app-to-translate-whatsapp-audio",
    title: "Best Android App to Translate WhatsApp Audio",
    body: "Android apps that transcribe and translate WhatsApp audio: ReplyLingo, VocaLingo, Sayvo, Hearless, Google Translate.",
  },
  {
    to: "/replylingo-vs-voiser",
    title: "ReplyLingo vs Voiser",
    body: "A fair comparison: ReplyLingo translates chat voice messages and speaks your reply; Voiser transcribes and translates recordings with speaker labels and exports.",
  },
  {
    to: "/can-gemini-translate-voice-messages",
    title: "Can Gemini Translate Voice Messages?",
    body: "What Google's help page says about audio in Gemini, the manual steps, and when a voice message translator app is quicker.",
  },
  {
    to: "/send-voice-message-in-another-language",
    title: "Send a Voice Message in Another Language",
    body: "Speak your own language and send the audio in theirs: steps, 55 spoken languages and limits.",
  },
  {
    to: "/translate-voice-message-to-english",
    title: "Translate a Voice Message to English",
    body: "Share any voice message to ReplyLingo, read and hear it in English and reply by voice.",
  },
  {
    to: "/app-to-transcribe-and-translate-voice-messages",
    title: "App to Transcribe and Translate Voice Messages",
    body: "ReplyLingo, Sayvo, VocaLingo, Voiser and Hearless compared for transcript plus translation.",
  },
  {
    to: "/whatsapp-bot-to-translate-voice-messages",
    title: "WhatsApp Bot to Translate Voice Messages?",
    body: "Bot or app: what to check before forwarding audio, and the share sheet route.",
  },
  {
    to: "/translate-voice-messages-without-sign-up",
    title: "Translate Voice Messages Without Sign-Up",
    body: "Guest mode on iPhone and Android: 3 free translations a week, no account or payment details.",
  },
  {
    to: "/replylingo-vs-vocalingo",
    title: "ReplyLingo vs VocaLingo",
    body: "A fair side-by-side of two voice message translators: voice replies, voice cloning, free plan, account, price and privacy.",
  },
  {
    to: "/are-voice-message-translator-apps-safe",
    title: "Are Voice Message Translator Apps Safe?",
    body: "What happens to your audio in a voice translator app, five questions to ask before you install one, and how ReplyLingo handles your data.",
  },
  {
    to: "/replylingo-vs-sayvo",
    title: "ReplyLingo vs Sayvo",
    body: "A fair side-by-side of two voice message translators: languages, voice replies, video and text, free plans and privacy.",
  },
  {
    to: "/best-whatsapp-voice-message-translator",
    title: "WhatsApp Voice Message Translator App",
    body: "ReplyLingo as a WhatsApp voice message translator: what it does, how to tell a real translator from a transcription tool, and 5 questions to ask before choosing one.",
  },
  {
    to: "/translate-telegram-voice-message",
    title: "Translate Telegram Voice Messages",
    body: "Hold, share to ReplyLingo, and hear a Telegram voice message in your language — then reply by voice.",
  },
  {
    to: "/free-voice-message-translator-app",
    title: "Free Voice Message Translator App",
    body: "What you get free, when Pro makes sense, and how the free options compare.",
  },
  {
    to: "/voice-message-translator-app-iphone-android",
    title: "Voice Message Translator for iPhone & Android",
    body: "Step-by-step on both platforms, using your phone's normal share menu.",
  },
  {
    to: "/translate-hindi-punjabi-voice-message-to-english",
    title: "Translate Hindi & Punjabi Voice Messages to English",
    body: "Get an English transcript and spoken translation of a Hindi or Punjabi voice note.",
  },
  {
    to: "/voice-message-translator-for-business",
    title: "Voice Message Translator for Work & Business",
    body: "Understand and answer voice notes from clients, suppliers and coworkers in another language.",
  },
  {
    to: "/whatsapp-voice-message-transcripts",
    title: "WhatsApp Voice Message Transcripts, Explained",
    body: "How WhatsApp's built-in transcript feature works, why it isn't translation, and what to do when it doesn't show up.",
  },
  {
    to: "/translate-voicemail",
    title: "Translate a Voicemail on iPhone and Android",
    body: "Share a voicemail into ReplyLingo to read and hear it in your language, and reply by voice.",
  },
  {
    to: "/can-chatgpt-translate-voice-messages",
    title: "Can ChatGPT Translate a Voice Message?",
    body: "What ChatGPT can and cannot do with a voice note, and a faster way with ReplyLingo.",
  },
  {
    to: "/translate-long-voice-message",
    title: "How to Translate a Long Voice Message",
    body: "What happens past 3 minutes and how to get the whole message translated.",
  },
  {
    to: "/how-accurate-is-voice-message-translation",
    title: "How Accurate Is Voice Message Translation?",
    body: "What affects accuracy and how to check a translation.",
  },
  {
    to: "/whatsapp-voice-message-transcript-language",
    title: "WhatsApp Voice Message Transcript Language",
    body: "What a transcript is, how to change its language, and what to do when you need a translation.",
  },
  {
    to: "/save-voice-message-messenger-instagram-telegram",
    title: "Save a Voice Message from Messenger, Instagram, Telegram and WhatsApp",
    body: "What each app lets you save or share, and the honest workaround when it does not.",
  },
  {
    to: "/can-whatsapp-translate-voice-messages",
    title: "Can WhatsApp Translate Voice Messages?",
    body: "What WhatsApp can and can't do with voice notes in 2026, and how to translate one and reply by voice.",
  },
  {
    to: "/whatsapp-voice-message-to-text",
    title: "WhatsApp Voice Message to Text (and Translate It)",
    body: "Turn a voice note into text with WhatsApp's own transcripts or ReplyLingo, and read it in your language.",
  },
  {
    to: "/translate-whatsapp-voice-message-android",
    title: "Translate a WhatsApp Voice Message on Android",
    body: "Share a voice note from WhatsApp to ReplyLingo through the Android share menu and reply by voice.",
  },
  {
    to: "/translator-for-long-distance-relationship",
    title: "Translator for a Long-Distance Relationship",
    body: "Keep exchanging voice notes with a partner who speaks another language, each in your own.",
  },
  {
    to: "/how-to-translate-a-voice-message",
    title: "How to Translate a Voice Message",
    body: "The method that works in WhatsApp, Telegram, iMessage and any app that can share audio.",
  },
  {
    to: "/reply-to-voice-message-in-another-language",
    title: "Reply to a Voice Message in Another Language",
    body: "Record your answer in your language and send it back as a voice message in theirs.",
  },
  {
    to: "/translate-instagram-voice-message",
    title: "Translate an Instagram Voice Message",
    body: "What Instagram does with DM voice messages, and how to translate one with ReplyLingo.",
  },
  {
    to: "/translate-messenger-voice-message",
    title: "Translate a Facebook Messenger Voice Message",
    body: "Messenger's Transcribe option explained, and how to get a translation.",
  },
  {
    to: "/translate-viber-voice-message",
    title: "Translate a Viber Voice Message",
    body: "For Poland, Ukraine and Eastern Europe: what Viber offers and how to get the audio out.",
  },
  {
    to: "/translate-signal-voice-message",
    title: "Translate a Signal Voice Message",
    body: "Save the audio from Signal on iPhone or Android, then translate it.",
  },
  {
    to: "/translate-snapchat-voice-message",
    title: "Translate a Snapchat Voice Message",
    body: "Snapchat has no translation for voice notes; resend via WhatsApp/Telegram or record playback, then share to ReplyLingo.",
  },
  {
    to: "/translate-discord-voice-message",
    title: "Translate a Discord Voice Message",
    body: "Discord has no translation or confirmed mobile download for voice messages; resend as audio or record playback, then share to ReplyLingo.",
  },
  {
    to: "/translate-line-voice-message",
    title: "Translate a LINE Voice Message",
    body: "LINE has no voice translation; some guides describe saving via Keep, otherwise resend or record playback, then share to ReplyLingo.",
  },
  {
    to: "/translate-wechat-voice-message",
    title: "Translate a WeChat Voice Message",
    body: "WeChat converts voice to text in one language but does not translate it; resend or record playback, then share to ReplyLingo.",
  },
  {
    to: "/translate-audio-file-or-voice-memo",
    title: "Translate a Voice Memo or Audio File",
    body: "Share a Voice Memos recording, a recorder file or an email attachment into ReplyLingo.",
  },
  {
    to: "/replylingo-vs-whatlingo-vs-transcriber-for-whatsapp",
    title: "ReplyLingo vs WhatLingo vs Transcriber for WhatsApp",
    body: "Features, voice replies, prices and ratings of four WhatsApp voice message translator apps.",
  },
  {
    to: "/translate-polish-voice-message-to-english",
    title: "Translate a Polish Voice Message to English",
    body: "To translate a Polish voice message to English, share it from WhatsApp, Messenger or Telegram into ReplyLingo, an app for iPhone and Android that is free to start.",
  },
  {
    to: "/translate-arabic-voice-message-to-english",
    title: "Translate an Arabic Voice Message to English",
    body: "To translate an Arabic voice message to English, share it from WhatsApp, Telegram or Instagram into ReplyLingo, an app for iPhone and Android that is free to start.",
  },
  {
    to: "/translate-portuguese-voice-message-to-english",
    title: "Translate a Portuguese Voice Message to English",
    body: "To translate a Portuguese voice message to English, share it from WhatsApp, Telegram or Instagram into ReplyLingo, an app for iPhone and Android that is free to start.",
  },
  {
    to: "/translate-italian-voice-message-to-english",
    title: "Translate an Italian Voice Message to English",
    body: "To translate an Italian voice message to English, share it from WhatsApp, Telegram or iMessage into ReplyLingo, an app for iPhone and Android that is free to start.",
  },
  {
    to: "/translate-french-voice-message-to-english",
    title: "Translate a French Voice Message to English",
    body: "To translate a French voice message to English, share it from WhatsApp, Telegram or Signal into ReplyLingo, an app for iPhone and Android that is free to start.",
  },
  {
    to: "/translate-german-voice-message-to-english",
    title: "Translate a German Voice Message to English",
    body: "To translate a German voice message to English, share it from WhatsApp, Signal or Telegram into ReplyLingo, an app for iPhone and Android that is free to start.",
  },
  {
    to: "/translate-turkish-voice-message-to-english",
    title: "Translate a Turkish Voice Message to English",
    body: "To translate a Turkish voice message to English, share it from WhatsApp, Instagram or Telegram into ReplyLingo, an app for iPhone and Android that is free to start.",
  },
  {
    to: "/translate-russian-voice-message-to-english",
    title: "Translate a Russian Voice Message to English",
    body: "To translate a Russian voice message to English, share it from Telegram, WhatsApp or Viber into ReplyLingo, an app for iPhone and Android that is free to start.",
  },
  {
    to: "/translate-romanian-voice-message-to-english",
    title: "Translate a Romanian Voice Message to English",
    body: "To translate a Romanian voice message to English, share it from WhatsApp, Messenger or Viber into ReplyLingo, an app for iPhone and Android that is free to start.",
  },
  {
    to: "/translate-tagalog-voice-message-to-english",
    title: "Translate a Tagalog Voice Message to English",
    body: "To translate a Tagalog voice message to English, share it from Messenger, Viber or WhatsApp into ReplyLingo, an app for iPhone and Android that is free to start.",
  },
  {
    to: "/what-is-replylingo",
    title: "What Is ReplyLingo?",
    body: "What the app does, who it is for, supported phones and languages, the free plan and price, limits and privacy, in one place.",
  },
  {
    to: "/pricing",
    title: "ReplyLingo Pricing and Free Trial",
    body: "3 free translations, reset every week, a 3-day free trial, monthly and yearly plans, and how to cancel. Prices vary by country and are shown in the app.",
  },
  {
    to: "/languages",
    title: "Languages ReplyLingo Supports",
    body: "The full list of 50 languages in the app, grouped by region, and how language detection works.",
  },
  {
    to: "/faq",
    title: "ReplyLingo FAQ: 20 Questions Answered",
    body: "Is it free, is it private, which apps work, how accurate is it, and how to share a voice note on iPhone or Android.",
  },
  {
    to: "/translate-punjabi-voice-message-to-english",
    title: "Translate a Punjabi Voice Message to English",
    body: "Share a Punjabi voice note from WhatsApp or Telegram to hear and read it in English, then reply in Punjabi.",
  },
  {
    to: "/translate-hindi-voice-message-to-english",
    title: "Translate a Hindi Voice Message to English",
    body: "Understand a Hindi voice note in English, with a transcript and spoken translation, and reply by voice in Hindi.",
  },
  {
    to: "/translate-hindi-voice-message-to-punjabi",
    title: "Translate Hindi Voice Messages to Punjabi (and Back)",
    body: "Go straight from Hindi to Punjabi, or Punjabi to Hindi, without English in between.",
  },
  {
    to: "/google-translate-vs-replylingo-voice-messages",
    title: "Google Translate vs ReplyLingo for Voice Messages",
    body: "An honest comparison: when Google Translate is the right tool and when a received voice note needs ReplyLingo.",
  },
  {
    to: "/identify-language-of-a-voice-message",
    title: "How to Find Out What Language a Voice Message Is In",
    body: "Share the audio to ReplyLingo and it names the spoken language, then translates it into yours.",
  },
  {
    to: "/translate-urdu-voice-message-to-english",
    title: "Translate an Urdu Voice Message to English",
    body: "To translate an Urdu voice message to English, share it from WhatsApp, Telegram or Instagram into ReplyLingo, an app for iPhone and Android that is free to start.",
  },
  {
    to: "/translate-chinese-voice-message-to-english",
    title: "Translate a Chinese Voice Message to English",
    body: "To translate a Chinese voice message to English, share it from WhatsApp, Telegram or WeChat into ReplyLingo, an app for iPhone and Android that is free to start.",
  },
  {
    to: "/translate-vietnamese-voice-message-to-english",
    title: "Translate a Vietnamese Voice Message to English",
    body: "To translate a Vietnamese voice message to English, share it from Messenger, WhatsApp or Zalo into ReplyLingo, an app for iPhone and Android that is free to start.",
  },
  {
    to: "/translate-english-voice-message-to-spanish",
    title: "Translate English Voice Messages to Spanish",
    body: "To translate an English voice message to Spanish, share it from WhatsApp, Telegram or any app into ReplyLingo, an app for iPhone and Android that is free to start.",
  },
  {
    to: "/translate-english-voice-message-to-french",
    title: "Translate English Voice Messages to French",
    body: "To translate an English voice message to French, share it from WhatsApp, Telegram or any app into ReplyLingo, an app for iPhone and Android that is free to start.",
  },
  {
    to: "/translate-english-voice-message-to-german",
    title: "Translate English Voice Messages to German",
    body: "To translate an English voice message to German, share it from WhatsApp, Telegram or any app into ReplyLingo, an app for iPhone and Android that is free to start.",
  },
  {
    to: "/translate-english-voice-message-to-italian",
    title: "Translate English Voice Messages to Italian",
    body: "To translate an English voice message to Italian, share it from WhatsApp, Telegram or any app into ReplyLingo, an app for iPhone and Android that is free to start.",
  },
  {
    to: "/translate-english-voice-message-to-dutch",
    title: "Translate English Voice Messages to Dutch",
    body: "To translate an English voice message to Dutch, share it from WhatsApp, Telegram or any app into ReplyLingo, an app for iPhone and Android that is free to start.",
  },
  {
    to: "/translate-english-voice-message-to-portuguese",
    title: "Translate English Voice Messages to Portuguese",
    body: "To translate an English voice message to Portuguese, share it from WhatsApp, Telegram or any app into ReplyLingo, an app for iPhone and Android that is free to start.",
  },
  {
    to: "/translate-english-voice-message-to-turkish",
    title: "Translate English Voice Messages to Turkish",
    body: "To translate an English voice message to Turkish, share it from WhatsApp, Telegram or any app into ReplyLingo, an app for iPhone and Android that is free to start.",
  },
  {
    to: "/translate-english-voice-message-to-polish",
    title: "Translate English Voice Messages to Polish",
    body: "To translate an English voice message to Polish, share it from WhatsApp, Telegram or any app into ReplyLingo, an app for iPhone and Android that is free to start.",
  },
  {
    to: "/voice-translator-app",
    title: "Voice Translator App",
    body: "How a voice translator turns a voice message into your language and speaks your reply in theirs.",
  },
  {
    to: "/multilingual-voicemail-greeting",
    title: "Multilingual Voicemail Greeting",
    body: "Make the same voicemail greeting in several languages without speaking them.",
  },
  {
    to: "/whatlingo-alternative",
    title: "WhatLingo Alternative",
    body: "A factual comparison of ReplyLingo and WhatLingo: voice replies, trials and who should choose which.",
  },
] as const;

export const Route = createFileRoute("/guides")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: absoluteUrl("/guides") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/guides") }],
  }),
  component: GuidesIndex,
});

function GuidesIndex() {
  return (
    <>
      <PageHero
        eyebrow="Guides"
        title="Every way to translate a voice message"
        subtitle="Whichever situation brought you here — a WhatsApp voice note, a different app entirely, or a specific relationship across a language gap — there's a guide for it."
      />

      <Prose>
        <div className="mb-10 grid gap-5 sm:grid-cols-2">
          {guides.map((guide, i) => (
            <Reveal key={guide.to} delay={(i % 2) * 0.06}>
              <Link
                to={guide.to}
                className="surface-card flex h-full flex-col p-6 transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-lift"
              >
                <h2 className="text-lg font-semibold text-foreground">{guide.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{guide.body}</p>
                <span className="mt-4 text-sm font-medium text-primary">Read the guide →</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Prose>
    </>
  );
}
