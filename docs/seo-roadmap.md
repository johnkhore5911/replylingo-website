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

## Batch 2 — platforms (EN + 8 languages)

Only build a page after confirming the app can actually receive audio from that platform.

- Instagram voice message
- Facebook Messenger voice message
- Viber voice message
- Signal voice message
- Translate an audio file / voice memo (only if the app supports it)

## Batch 3 — language pairs

English pages "translate X voice message to English" for: Polish, Arabic, Portuguese, Italian,
French, German, Turkish, Russian, Romanian, Tagalog, Urdu, Chinese, Vietnamese.
Plus, in each locale: "translate an English voice message into [local language]".

## Batch 4 — comparisons and use cases (EN + 8 languages)

- Google Translate vs ReplyLingo for voice messages
- WhatsApp's built-in transcripts vs ReplyLingo
- Best Telegram voice message translator
- Free ways to translate voice messages (honest list)
- Voice translator for families with grandparents abroad
- Voice translator for caregivers/nannies and employers
