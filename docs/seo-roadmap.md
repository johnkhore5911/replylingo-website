# SEO roadmap

Goal: get ReplyLingo recommended by ChatGPT/Copilot (Bing index) and ranking on Google for
"how do I translate a voice message" questions, in English and in the 8 localized languages
(es, fr, de, it, nl, pt, tr, pl).

## Page rules (every page, every language)

- One question per page. The first two sentences give the direct answer, then numbered steps
  (with `howTo` for HowTo schema), then 4–6 FAQs (FAQPage schema).
- Localized pages are written natively with the words locals search, not translated word for word.
  Use the exact in-app labels (see `ReplyLingo-Mobile/src/locales/<lang>/common.json`: `showOriginal`,
  `howItWorksStep2`, `history`) and do not name WhatsApp's own localized menu labels.
- Slugs: lowercase, native words, no accents.
- Title ≤ 60 chars, meta description ≤ 155 chars, one H1, App Store + Google Play buttons.
- No fake reviews, ratings, user counts or invented statistics. Honest comparisons only.
- Only write about apps the user can actually share audio from into ReplyLingo.
- Each new page: add to `src/content/i18n/batch*/<lang>.ts` (localized) or a route in
  `src/routes/` (English), `src/content/guides.ts`, `src/routes/guides.tsx`, link it from 2–3
  existing pages, then run `npm run seo:sync`, `npm run seo:check`, `npm run build`,
  and submit with `npm run indexnow`.

## Batch 1 — DONE (October 2026), EN + 8 languages

1. WhatsApp voice message to text
2. Translate a WhatsApp voice message on Android
3. Translator for a long-distance relationship
4. How to translate a voice message (any app)
5. Reply to a voice message in another language

## Batch 2: platforms and localized evergreen pages: DONE (October 2026), EN + 8 languages

Research notes with sources: `docs/research/batch2-*.md`. URLs to submit: `docs/indexnow-batch2-urls.txt`.

- Instagram voice message (`/translate-instagram-voice-message`)
- Facebook Messenger voice message (`/translate-messenger-voice-message`)
- Viber voice message (`/translate-viber-voice-message`)
- Signal voice message (`/translate-signal-voice-message`)
- Voice memo / audio file (`/translate-audio-file-or-voice-memo`): built, because the app accepts audio files
  (Android `audio/*` intent filter, iOS share extension with one file)
- Localized (8 languages) from the English-only pages: Telegram, iMessage audio message, voice message translator for family

Honest framing used on the pages (do not "improve" this without re-checking the official help centres):
Instagram, Messenger and Viber document no Save/Share for a received voice message on a phone, so those pages give real
workarounds (ask for a resend, record the playback, Viber Desktop media folder) and the platforms' own same-language
transcription. Signal documents saving the audio, so its page uses that. Re-check these help pages before the next refresh.

Open items for a human: see the "could not confirm" list in the Batch 2 hand-off (real-device share tests for Signal /
Viber Desktop files, in-app labels, localized iOS labels for Keep / Expire).

## Batch 3: language pairs: DONE (October 2026)

Research notes: `docs/research/batch3-language-pairs.md`. URLs to submit: `docs/indexnow-batch3-urls.txt`.
Page content lives in `src/content/pairs.ts` (one data entry per language; routes are thin wrappers).

- English "translate [language] voice message to English" for Polish, Arabic, Portuguese, Italian, French, German,
  Turkish, Russian, Romanian, Tagalog, Urdu, Chinese, Vietnamese (Spanish, Ukrainian and Hindi/Punjabi already existed).
- English "translate English voice messages to [language]" for Spanish, French, German, Italian, Dutch, Portuguese,
  Turkish, Polish, each with a native page in that locale (`src/content/i18n/batch3/<lang>.ts`) in the same hreflang cluster.

Still open: real-device tests for WeChat / Zalo audio, per-dialect accuracy (no figures; pages say so), validating
the keyword phrases once Search Console data exists. Possible follow-ups: localize the 13 source-language pages.

## Batch 4 — comparisons and use cases (EN + 8 languages)

- Google Translate vs ReplyLingo for voice messages
- WhatsApp's built-in transcripts vs ReplyLingo
- Best Telegram voice message translator
- Free ways to translate voice messages (honest list)
- Voice translator for families with grandparents abroad
- Voice translator for caregivers/nannies and employers
