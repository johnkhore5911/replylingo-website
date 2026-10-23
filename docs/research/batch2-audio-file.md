# Batch 2: translate an audio file or voice memo

BUILT, because the app accepts audio files (Android `audio/*` filter; iOS share extension takes one file). See batch2-common.md.

## Platform facts (official, read 23 Oct 2026)
- iPhone Voice Memos share: https://support.apple.com/guide/iphone/share-a-recording-iph3d6dc359/ios
  Tap the recording, then the More button, then Share; "Tap Options ... Rendered: Create a single .m4a file with all audio
  effects and layers mixed in. Editable: ..." Export to Files: https://support.apple.com/guide/iphone/export-a-recording-to-files-iph831c37815/ios
  (Save to Files, default .m4a).
- Voice Memos transcription: https://support.apple.com/guide/iphone/view-a-transcription-iph00953a982/ios
  iPhone 12 or later; English, Spanish, Portuguese, Italian, French, German, Japanese, Korean, Chinese; not in all countries.
  Same-language text, no translation. (Language list taken from a search summary of Apple's page.)
- Google Recorder (Pixel): https://support.google.com/pixelphone/answer/16267696
  "Touch and hold a recording. Tap Share File. Select an option: Audio / Transcript. Select the app."
- Samsung Voice Recorder: touch and hold the recording, tap Share, choose Voice file / Text file
  (https://www.samsung.com/ca/support/mobile-devices/how-to-record-play-back-and-share-voice-recordings-on-your-samsung-galaxy-phone/;
  menu names vary by model).
- Files app / email attachments: the normal Share button; not separately verified.

## ReplyLingo specifics
One file at a time on iPhone. 15 MB. 3 minutes: an m4a longer than 3 minutes is rejected, WAV/MP3/Ogg are trimmed to the first 3
minutes. Voice Memos produce .m4a => trim first. It is a short-message translator, not a meeting transcriber.

## Search phrases (unvalidated)
en: translate voice memo; translate audio file; voice memo translator iphone. es: traducir nota de voz / archivo de audio |
fr: traduire mémo vocal / enregistrement audio | de: Sprachmemo übersetzen / Audiodatei übersetzen | it: tradurre memo vocale / file audio |
nl: spraakmemo vertalen / audiobestand vertalen | pt: traduzir gravação de voz / arquivo de áudio | tr: ses kaydı çevirme / ses dosyası çevirme |
pl: tłumaczenie nagrania z dyktafonu / pliku audio

## Competitors
Whole-file translators and subtitle tools (VMEG, Kapwing, ScreenApp, Notta, Otter) aimed at long recordings; Apple/Google
transcription (same-language only). ReplyLingo fits short clips.

## FAQ questions covered
Can I translate a Voice Memo? Which formats? How long? Audio from email/Files? Does Voice Memos translate? iPhone and Android?
