// Every English guide page, in one place, so the footer and homepage can link
// to all of them (Google only discovers pages that other pages link to).
// When you add a guide route, add it here and in public/sitemap.xml.
export const GUIDE_LINKS = [
  { to: "/translate-whatsapp-voice-message", label: "Translate a WhatsApp Voice Message" },
  {
    to: "/translate-whatsapp-voice-message-to-english",
    label: "Translate a Voice Message to English",
  },
  { to: "/translate-voice-messages-any-app", label: "Translate Voice Messages from Any App" },
  {
    to: "/understand-voice-message-in-another-language",
    label: "Understand a Voice Message in Another Language",
  },
  {
    to: "/best-apps-to-translate-whatsapp-voice-notes",
    label: "Best Apps to Translate WhatsApp Voice Notes",
  },
  { to: "/best-whatsapp-voice-message-translator", label: "WhatsApp Voice Message Translator" },
  {
    to: "/best-iphone-app-to-translate-voice-messages",
    label: "Best iPhone App to Translate Voice Messages",
  },
  { to: "/replylingo-vs-sayvo", label: "ReplyLingo vs Sayvo" },
  { to: "/replylingo-vs-vocalingo", label: "ReplyLingo vs VocaLingo" },
  { to: "/replylingo-vs-hearless", label: "ReplyLingo vs Hearless" },
  { to: "/replylingo-vs-microsoft-translator", label: "ReplyLingo vs Microsoft Translator" },
  { to: "/replylingo-vs-notta", label: "ReplyLingo vs Notta" },
  { to: "/replylingo-vs-spiik", label: "ReplyLingo vs Spiik" },
  { to: "/best-app-to-translate-telegram-voice-messages", label: "Best App to Translate Telegram Voice Messages" },
  { to: "/best-app-to-translate-viber-voice-messages", label: "Best App to Translate Viber Voice Messages" },
  { to: "/best-app-to-translate-discord-voice-messages", label: "Best App to Translate Discord Voice Messages" },
  { to: "/best-app-to-translate-signal-voice-messages", label: "Best App to Translate Signal Voice Messages" },
  { to: "/best-app-to-translate-messenger-voice-messages", label: "Best App to Translate Messenger Voice Messages" },
  { to: "/free-app-to-translate-voice-notes", label: "Free App to Translate Voice Notes" },
  { to: "/best-android-app-to-translate-whatsapp-audio", label: "Best Android App to Translate WhatsApp Audio" },
  { to: "/replylingo-vs-voiser", label: "ReplyLingo vs Voiser" },
  {
    to: "/are-voice-message-translator-apps-safe",
    label: "Are Voice Message Translator Apps Safe?",
  },
  { to: "/voice-message-translator-for-family", label: "Translator for Family" },
  { to: "/voice-message-translator-for-couples", label: "Translator for Long-Distance Couples" },
  { to: "/voice-message-translator-for-business", label: "Translator for Work & Business" },
  { to: "/voice-message-translator-app-iphone-android", label: "Translator for iPhone & Android" },
  { to: "/free-voice-message-translator-app", label: "Free Voice Message Translator App" },
  { to: "/translate-telegram-voice-message", label: "Translate Telegram Voice Messages" },
  {
    to: "/translate-hindi-punjabi-voice-message-to-english",
    label: "Hindi & Punjabi Voice Messages to English",
  },
  { to: "/whatsapp-voice-message-transcripts", label: "WhatsApp Voice Message Transcripts" },
  { to: "/translate-voicemail", label: "Translate a Voicemail" },
  { to: "/can-chatgpt-translate-voice-messages", label: "Can ChatGPT Translate Voice Messages?" },
  { to: "/translate-long-voice-message", label: "Translate a Long Voice Message" },
  { to: "/how-accurate-is-voice-message-translation", label: "How Accurate Is Voice Message Translation?" },
  { to: "/whatsapp-voice-message-transcript-language", label: "WhatsApp Transcript Language" },
  { to: "/save-voice-message-messenger-instagram-telegram", label: "Save a Voice Message from Messenger, Instagram, Telegram" },
  {
    to: "/translate-spanish-voice-message-to-english",
    label: "Translate a Spanish Voice Message to English",
  },
  { to: "/translate-voice-message-on-iphone", label: "Translate a Voice Message on iPhone" },
  { to: "/translate-imessage-audio-message", label: "Translate an iMessage Audio Message" },
  { to: "/translate-ukrainian-voice-message", label: "Translate a Ukrainian Voice Message" },
  { to: "/can-whatsapp-translate-voice-messages", label: "Can WhatsApp Translate Voice Messages?" },
  { to: "/whatsapp-voice-message-to-text", label: "WhatsApp Voice Message to Text" },
  {
    to: "/translate-whatsapp-voice-message-android",
    label: "Translate a WhatsApp Voice Message on Android",
  },
  {
    to: "/translator-for-long-distance-relationship",
    label: "Translator for a Long-Distance Relationship",
  },
  { to: "/what-is-replylingo", label: "What Is ReplyLingo?" },
  { to: "/pricing", label: "ReplyLingo Pricing and Free Trial" },
  { to: "/languages", label: "Languages ReplyLingo Supports" },
  { to: "/faq", label: "ReplyLingo FAQ" },
  { to: "/how-to-translate-a-voice-message", label: "How to Translate a Voice Message" },
  { to: "/google-translate-vs-replylingo-voice-messages", label: "Google Translate vs ReplyLingo" },
  { to: "/identify-language-of-a-voice-message", label: "Find Out What Language a Voice Message Is In" },
  { to: "/translate-punjabi-voice-message-to-english", label: "Translate a Punjabi Voice Message to English" },
  { to: "/translate-hindi-voice-message-to-english", label: "Translate a Hindi Voice Message to English" },
  { to: "/translate-hindi-voice-message-to-punjabi", label: "Translate Hindi Voice Messages to Punjabi" },
  {
    to: "/reply-to-voice-message-in-another-language",
    label: "Reply to a Voice Message in Another Language",
  },
  { to: "/translate-instagram-voice-message", label: "Translate an Instagram Voice Message" },
  { to: "/translate-messenger-voice-message", label: "Translate a Messenger Voice Message" },
  { to: "/translate-viber-voice-message", label: "Translate a Viber Voice Message" },
  { to: "/translate-signal-voice-message", label: "Translate a Signal Voice Message" },
  { to: "/translate-snapchat-voice-message", label: "Translate a Snapchat Voice Message" },
  { to: "/translate-discord-voice-message", label: "Translate a Discord Voice Message" },
  { to: "/translate-line-voice-message", label: "Translate a LINE Voice Message" },
  { to: "/translate-wechat-voice-message", label: "Translate a WeChat Voice Message" },
  { to: "/translate-audio-file-or-voice-memo", label: "Translate a Voice Memo or Audio File" },
  {
    to: "/replylingo-vs-whatlingo-vs-transcriber-for-whatsapp",
    label: "ReplyLingo vs WhatLingo vs Transcriber",
  },
  {
    to: "/translate-polish-voice-message-to-english",
    label: "Translate a Polish Voice Message to English",
  },
  {
    to: "/translate-arabic-voice-message-to-english",
    label: "Translate an Arabic Voice Message to English",
  },
  {
    to: "/translate-portuguese-voice-message-to-english",
    label: "Translate a Portuguese Voice Message to English",
  },
  {
    to: "/translate-italian-voice-message-to-english",
    label: "Translate an Italian Voice Message to English",
  },
  {
    to: "/translate-french-voice-message-to-english",
    label: "Translate a French Voice Message to English",
  },
  {
    to: "/translate-german-voice-message-to-english",
    label: "Translate a German Voice Message to English",
  },
  {
    to: "/translate-turkish-voice-message-to-english",
    label: "Translate a Turkish Voice Message to English",
  },
  {
    to: "/translate-russian-voice-message-to-english",
    label: "Translate a Russian Voice Message to English",
  },
  {
    to: "/translate-romanian-voice-message-to-english",
    label: "Translate a Romanian Voice Message to English",
  },
  {
    to: "/translate-tagalog-voice-message-to-english",
    label: "Translate a Tagalog Voice Message to English",
  },
  {
    to: "/translate-urdu-voice-message-to-english",
    label: "Translate an Urdu Voice Message to English",
  },
  {
    to: "/translate-chinese-voice-message-to-english",
    label: "Translate a Chinese Voice Message to English",
  },
  {
    to: "/translate-vietnamese-voice-message-to-english",
    label: "Translate a Vietnamese Voice Message to English",
  },
  {
    to: "/translate-english-voice-message-to-spanish",
    label: "Translate English Voice Messages to Spanish",
  },
  {
    to: "/translate-english-voice-message-to-french",
    label: "Translate English Voice Messages to French",
  },
  {
    to: "/translate-english-voice-message-to-german",
    label: "Translate English Voice Messages to German",
  },
  {
    to: "/translate-english-voice-message-to-italian",
    label: "Translate English Voice Messages to Italian",
  },
  {
    to: "/translate-english-voice-message-to-dutch",
    label: "Translate English Voice Messages to Dutch",
  },
  {
    to: "/translate-english-voice-message-to-portuguese",
    label: "Translate English Voice Messages to Portuguese",
  },
  {
    to: "/translate-english-voice-message-to-turkish",
    label: "Translate English Voice Messages to Turkish",
  },
  {
    to: "/translate-english-voice-message-to-polish",
    label: "Translate English Voice Messages to Polish",
  },
  {
    to: "/voice-translator-app",
    label: "Voice Translator App",
  },
  {
    to: "/multilingual-voicemail-greeting",
    label: "Multilingual Voicemail Greeting",
  },
  {
    to: "/whatlingo-alternative",
    label: "WhatLingo Alternative",
  },
] as const;
