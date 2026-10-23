# Batch 2 research: what ReplyLingo can receive (shared by all topics)

Researched 23 October 2026. The mobile app source (`ReplyLingo-Mobile`) is NOT on this machine. The facts below come from
the old `app.json` copies (`Desktop/Replylingo-old/android-current.txt`, `ios-old.txt`) and the backend repo
(`ReplyLingo_Backend`). Anything marked "inferred" still needs one real-device test.

## What the app accepts
- Android: `expo-share-intent` with `androidIntentFilters: ["audio/*"]`. Any app that shares an `audio/*` file shows ReplyLingo.
- iOS: `expo-share-intent` with `NSExtensionActivationSupportsFileWithMaxCount: 1`. The share extension takes ONE file at a time.
  There are no URL/text/image activation rules, so links, text and screenshots are not accepted.
- Sources: `ReplyLingo_Backend/src/routes/translate.routes.js`, `src/controllers/translate.controller.js`, `src/services/audioTrim.service.js`.

## Limits (backend)
- Hard file ceiling 15 MB (multer).
- `MAX_AUDIO_SECONDS = 180` (3 minutes).
  - Ogg (Opus/Vorbis, i.e. WhatsApp .opus), WAV and MP3 longer than 3 minutes are trimmed: the first 3 minutes are translated.
  - Anything else (m4a/mp4, aac, webm: iPhone Voice Memos, most Android recorder files) longer than 3 minutes is REJECTED with
    "Audio is too long. Please keep messages under 3 minutes." (HTTP 413, `AUDIO_TOO_LONG`). Pages tell people to trim first.
- Transcription: OpenAI `whisper-1`. The buffer is always named `audio.m4a`; the format is sniffed by the API.
- Then language detection and translation; 100+ languages; some languages return text without a spoken version.

## Not confirmed (needs a person with a phone)
1. That a file saved from Signal / Viber Desktop / a recorder opens in ReplyLingo for every codec (Signal .aac? Viber .m4a?).
   Whisper takes m4a/mp3/wav/ogg/webm/flac; raw .aac and AMR are unverified.
2. That the deployed backend matches this repo (trim rules).
3. In-app labels beyond what Batch 1 already uses (`Show original`, `History`, per language).

## Not possible with the tools used
- People Also Ask boxes and live Bing/Google result pages could not be read (the search tool returns summaries only).
  FAQ questions come from the official help centres, secondary coverage and forum-style titles that did surface.
  Keyword phrases per language are UNVALIDATED (same status as `src/content/i18n/README.md`).
