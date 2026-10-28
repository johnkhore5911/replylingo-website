# Batch 3 research: language-pair pages

Researched 28 October 2026. App limits are the same as `batch2-common.md` (3 minutes, 15 MB, share-sheet in, one file on iOS).

## What the app can do for each language (from `ReplyLingo_Backend/src/config/voiceCatalog.js`)
Every language in this batch has a spoken (text-to-speech) voice, so "hear it in English" and "reply in X, they hear X" both work:
- Chirp3-HD tier: pl, ar (ar-XA, Modern Standard Arabic voice), pt (pt-BR), it, fr, de, tr, ru, ro, ur (ur-IN), zh (cmn-CN, Mandarin), vi, es, nl.
- Wavenet tier: tl (fil-PH).
- Spoken replies therefore use these locales: es-ES, fr-FR, de-DE, it-IT, nl-NL, pt-BR, tr-TR, pl-PL. Pages say "currently" because the voice setup can change.
- The spoken Arabic reply is standard Arabic, not a dialect. The spoken Chinese reply is Mandarin.
- Transcription: OpenAI `whisper-1`, which lists ~99 languages with uneven quality (third-party summary; the mintlify copy of the Whisper docs returned 410, so no per-language figures were quotable). Pages therefore never give accuracy numbers, only "clear speech works best; dialects, code-switching, noise and fast speech lower accuracy; double-check names, numbers, money and health details".

## Platform facts used on the pair pages
- Messenger / Instagram / Viber / Signal: see `batch2-*.md` (unchanged). Pages link to those guides instead of repeating them.
- WeChat (zh): WeChat's help centre describes a "Convert to Text" long-press option for voice messages (cs.help.wechat.com, article 11917834863247, and blog.wechat.com October 2025 post about converting to text and translating a voice message you are recording). A vendor page claims received voice messages can be saved as AMR/SILK; that is a third-party claim and was NOT confirmed. The page says so and gives the resend / record-the-playback workaround.
- Zalo (vi): third-party guides (mytour.vn) and a Zalo 24.06.02 release note describe a voice-to-text button. No source found for saving a received voice message as a file. Page says so.
- Telegram, WhatsApp: documented in Batch 1/2.

## Keyword framing (UNVALIDATED, same status as `src/content/i18n/README.md`)
- English: "translate [language] voice message to English", "[language] voice note translator", "how to translate [language] WhatsApp audio".
- Locale pages: es "traducir audio de inglés a español", fr "traduire un message vocal en anglais", de "englische Sprachnachricht übersetzen", it "tradurre un vocale in inglese", nl "Engelse spraakbericht vertalen", pt "traduzir áudio em inglês", tr "İngilizce sesli mesaj çevirme", pl "tłumaczenie angielskiej wiadomości głosowej".
- The search tool could not read People Also Ask or live SERPs, so no volume data exists. Nothing on the pages claims volumes.

## Why each page is different (anti thin-content rule)
Each language page has its own: reasons the audio is hard, accuracy/variant notes, the apps that language group mostly uses (with honest save/share limits), who it helps, one language-specific tip and two language-specific FAQs. Shared parts are only the steps and the comparison table.

## Could not confirm
1. Real-device test of WeChat / Zalo audio reaching the share sheet.
2. Accuracy per language, dialect and code-switching (no figures available; pages say so).
3. That the deployed voice locales match the repo (pages say "currently").
