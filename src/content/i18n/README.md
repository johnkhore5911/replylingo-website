# Localized pages (`/<lang>/...`)

One content file per language drives every localized page. The React side is shared
(`LocalizedGuide`, `routes/$lang.index.tsx`, `routes/$lang.$slug.tsx`), so there is no
per-language component.

## Add (or remove) a language

1. Create `src/content/i18n/<lang>.ts` exporting a `LocalizedLanguage` (copy `es.ts`).
2. Register it in `LANGUAGES` (`index.ts`) and in `LANGUAGE_LINKS` (`codes.ts`).
3. `npm run seo:sync` regenerates the localized blocks of `public/sitemap.xml` and `public/llms.txt`.
4. `npm run seo:check` verifies hreflang reciprocity, that every referenced URL exists, sitemap and
   `llms.txt` coverage, slug/title/description uniqueness and minimum content.

Each page has an `enPath`: the English page it is a genuine equivalent of. Pages sharing an
`enPath` form one hreflang cluster. Only point `enPath` at an English page with the same search intent.

| Localized page                                           | `enPath`                                        |
| -------------------------------------------------------- | ----------------------------------------------- |
| hub (`/<lang>`)                                          | `/`                                             |
| Guide 1 (translate a WhatsApp voice message)             | `/translate-whatsapp-voice-message`             |
| Guide 2 (understand a voice message in another language) | `/understand-voice-message-in-another-language` |

## SEO batches

Pages added after the first three guides live in `batch<N>/<lang>.ts` (exported as `<lang>Batch<N>`
and spread into `pages` at the end of each language file) so a batch can be reviewed as one unit.
Batch 2 lives in `batch2/<lang>.ts` (`<lang>Batch2`), batch 3 in `batch3/<lang>.ts` (`<lang>Batch3`). The plan for upcoming batches is in `docs/seo-roadmap.md`. Pages may set `howTo` to emit HowTo JSON-LD.

## Primary keywords (UNVALIDATED)

**No search-volume or keyword-difficulty data has been collected.** The terms below are the
natural local words for "voice message" and "translate", chosen from language usage and from
checking which phrases the top results use. Validate each with Google Keyword Planner, Search Console
or a third-party tool before investing further, and revisit slugs if the data disagrees.

| Lang | Primary keyword (Guide 1)                | Why this phrasing                                                                             |
| ---- | ---------------------------------------- | --------------------------------------------------------------------------------------------- |
| es   | traducir audio de WhatsApp               | "audio" is the everyday Spanish word for a WhatsApp voice note; "traducir" is the direct verb |
| fr   | traduire message vocal WhatsApp          | French speakers say "message vocal" (or "vocal"), not "audio"                                 |
| de   | WhatsApp Sprachnachricht übersetzen      | "Sprachnachricht" is the standard term; the exact phrase is used by German tech media         |
| it   | tradurre messaggio vocale WhatsApp       | "messaggio vocale" is standard (colloquially "vocale")                                        |
| nl   | WhatsApp spraakbericht vertalen          | "spraakbericht" is the standard Dutch term                                                    |
| pt   | traduzir áudio do WhatsApp               | in Brazil voice notes are "áudios"                                                            |
| tr   | WhatsApp sesli mesaj çevirme             | "sesli mesaj" is the standard term; "çeviri/çevirme" is the common noun/verb form             |
| pl   | tłumaczenie wiadomości głosowej WhatsApp | "wiadomość głosowa" is the standard term                                                      |

Guide 2 targets the broader "understand a voice message in another language" intent in each
language (for example "entender audio en otro idioma", "comprendre message vocal autre langue").
These are also unvalidated.

## Content rules

- Do not name WhatsApp's own menu labels in the local language unless verified against the app.
- Do not state which languages WhatsApp's transcription supports. Say it covers a limited set.
- No invented numbers (search volumes, user counts, language counts beyond "100+").
