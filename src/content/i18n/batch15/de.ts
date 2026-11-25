import { batch15 } from "./build";

// Batch 15 (Deutsch), 25. November 2026. App-Bezeichnungen: ReplyLingo-Mobile/src/locales/de/common.json
// Fakten zu anderen Apps: deren eigene Seiten (VocaLingo 20.11., Microsoft Translator und Hearless 24.11.2026).
export const deB15 = batch15("Zuletzt aktualisiert: 25. November 2026", [
  {
    slug: "app-whatsapp-sprachnachrichten-uebersetzen-vergleich",
    navLabel: "App für WhatsApp-Sprachnachrichten: 5 im Vergleich",
    title: "App für WhatsApp-Sprachnachrichten übersetzen: 5 im Test",
    description:
      "Welche App übersetzt WhatsApp-Sprachnachrichten? ReplyLingo, VocaLingo, Microsoft Übersetzer, Google Übersetzer und Transkriptions-Apps ehrlich verglichen.",
    h1: "App, um WhatsApp-Sprachnachrichten zu übersetzen: 5 Optionen im Vergleich",
    subtitle:
      "Du bekommst eine Sprachnachricht in einer Sprache, die du nicht verstehst, und suchst eine App dafür. Das können die fünf gängigsten Wege wirklich, und wer wofür taugt.",
    howToName: "So übersetzt du eine WhatsApp-Sprachnachricht per App",
    steps: [
      "Installiere ReplyLingo aus dem App Store oder von Google Play. Du brauchst kein Konto.",
      "Halte in WhatsApp die Sprachnachricht gedrückt und tippe auf Teilen.",
      "Wähle ReplyLingo im Teilen-Menü.",
      "Lies die Übersetzung und höre sie dir an. Mit Original anzeigen siehst du das Transkript in der gesprochenen Sprache.",
      "Sprich deine Antwort in deiner Sprache ein, prüfe die Vorschau und teile sie in WhatsApp zurück.",
    ],
    relatedEn: [
      "/best-apps-to-translate-whatsapp-voice-notes",
      "/replylingo-vs-vocalingo",
      "/replylingo-vs-microsoft-translator",
      "/google-translate-vs-replylingo-voice-messages",
    ],
    sections: [
      {
        title: "Die kurze Antwort",
        paragraphs: [
          "Wenn du eine WhatsApp-Sprachnachricht direkt aus dem Chat übersetzen und per Sprache antworten willst, nimm eine App, die sich im Teilen-Menü anbietet: ReplyLingo oder VocaLingo. Wir entwickeln ReplyLingo, deshalb steht unten genau, wo die anderen besser sind. ReplyLingo ist für iPhone und Android, startet kostenlos mit 3 Übersetzungen pro Woche, braucht kein Konto und übersetzt in über 100 Sprachen. VocaLingo antwortet dafür mit deiner geklonten Stimme.",
          "Verstehst du die Sprache und willst nur lesen, reicht eine Transkription. Willst du ein getipptes Wort oder ein Gespräch von Angesicht zu Angesicht übersetzen, sind Google oder Microsoft Übersetzer die richtige Wahl.",
        ],
      },
      {
        title: "Die fünf Optionen im Vergleich",
        paragraphs: [
          "Angaben zu anderen Apps stammen von deren eigenen Seiten (VocaLingo am 20. November, Microsoft Übersetzer und Hearless am 24. November 2026). „Nicht angegeben“ heißt: Die Seite sagt dazu nichts. Apps ändern sich, prüfe vor dem Kauf den Store-Eintrag.",
        ],
        table: {
          headers: ["App", "Sprachnachricht direkt aus WhatsApp", "Übersetzt in andere Sprache", "Antwort per Sprache", "Kosten"],
          minWidth: "44rem",
          rows: [
            ["ReplyLingo", "Ja, über Teilen", "Ja, über 100 Sprachen (gesprochen in 55)", "Ja, mit synthetischer Stimme", "Kostenlos zum Start (3 pro Woche), Pro ohne Limit"],
            ["VocaLingo", "Ja, über Teilen", "Ja", "Ja, mit deiner geklonten Stimme", "Laut eigener Hilfe kein monatliches Freikontingent, Token und Premium"],
            ["Microsoft Übersetzer", "Nicht angegeben", "Text, Sprache und Bilder, 100+ Sprachen", "Nein, für Gespräche gedacht", "Kostenlos"],
            ["Google Übersetzer", "Nein, du musst abtippen oder vorspielen", "Ja, bei Text und Live-Gesprächen", "Nein", "Kostenlos"],
            ["Transkriptions-Apps (WhatsApp-Transkripte, Transcriber for WhatsApp, Hearless)", "In der Regel ja", "Nein, nur Text in der gesprochenen Sprache", "Nein", "Unterschiedlich; Hearless: Android, erste 2 Minuten kostenlos"],
          ],
        },
      },
      {
        title: "Welche App passt zu dir?",
        bullets: [
          "Du verstehst die Sprachnachricht nicht und willst sie in deiner Sprache hören und lesen: ReplyLingo oder VocaLingo.",
          "Du willst nach dem Start nichts einrichten (kein Konto, kein Kauf): ReplyLingo. Du startest als Gast.",
          "Deine Antwort soll nach dir klingen, mit deiner eigenen Stimme: VocaLingo. ReplyLingo spricht mit einer synthetischen Stimme.",
          "Du verstehst die Sprache und willst nur lesen: die Transkription von WhatsApp oder eine Transkriptions-App.",
          "Du willst einen Satz oder ein Gespräch übersetzen, nicht eine verschickte Sprachnachricht: Google oder Microsoft Übersetzer.",
        ],
      },
      {
        title: "So geht es mit ReplyLingo",
        numbered: true,
        bullets: [
          "Installiere ReplyLingo aus dem App Store oder von Google Play und starte als Gast.",
          "Halte in WhatsApp die Sprachnachricht gedrückt, tippe auf Teilen und wähle ReplyLingo.",
          "Lies die Übersetzung und höre sie dir an. Die Sprache wird automatisch erkannt, mit Original anzeigen siehst du das Transkript.",
          "Sprich deine Antwort in deiner Sprache ein, prüfe die Vorschau und teile das übersetzte Audio zurück in den Chat.",
        ],
      },
      {
        title: "Bevor du einer Übersetzung traust",
        bullets: [
          "Sprachnachrichten über 3 Minuten werden gekürzt: ReplyLingo übersetzt die ersten 3 Minuten.",
          "Die Audiodatei wird zur Übersetzung an KI-Dienste geschickt (OpenAI und Google Cloud). ReplyLingo speichert keine Kopie auf einem Server, der Verlauf bleibt auf deinem Handy.",
          "Namen, Zahlen und Adressen gehen als Erstes schief: Bestätige sie beim Absender.",
        ],
        links: [
          { href: "/are-voice-message-translator-apps-safe", label: "Sind Sprachnachrichten-Übersetzer sicher?", en: "/are-voice-message-translator-apps-safe" },
          { href: "/replylingo-vs-vocalingo", label: "ReplyLingo und VocaLingo im Detail", en: "/replylingo-vs-vocalingo" },
        ],
      },
    ],
    faqs: [
      {
        q: "Welche App übersetzt WhatsApp-Sprachnachrichten?",
        a: "ReplyLingo und VocaLingo übersetzen eine Sprachnachricht, die du aus WhatsApp teilst, und lassen dich per Sprache antworten. ReplyLingo ist kostenlos zum Start und braucht kein Konto, VocaLingo antwortet mit deiner geklonten Stimme. Google und Microsoft Übersetzer öffnen keine geteilte Sprachnachricht aus dem Chat.",
      },
      {
        q: "Kann WhatsApp selbst Sprachnachrichten übersetzen?",
        a: "Nein. WhatsApp kann Sprachnachrichten in manchen Sprachen als Text in derselben Sprache transkribieren, aber nicht in eine andere Sprache übersetzen. Dafür brauchst du eine zusätzliche App.",
      },
      {
        q: "Funktioniert das auf dem iPhone und auf Android?",
        a: "Ja. ReplyLingo gibt es im App Store und bei Google Play und arbeitet über das Teilen-Menü des jeweiligen Systems.",
      },
      {
        q: "Wie erkenne ich die Sprache einer Sprachnachricht?",
        a: "ReplyLingo erkennt die gesprochene Sprache automatisch und zeigt sie dir an. Du musst sie nicht vorher auswählen.",
      },
      {
        q: "Wer steht hinter diesem Vergleich?",
        a: "Wir entwickeln ReplyLingo. Deshalb nennen wir bei jeder App, was sie besser kann, und kennzeichnen Lücken in deren Angaben als „nicht angegeben“, statt etwas zu behaupten.",
      },
    ],
  },
  {
    slug: "kostenlose-app-sprachnachrichten-uebersetzen",
    enPath: "/free-voice-message-translator-app",
    navLabel: "Kostenlose App für Sprachnachrichten",
    title: "Kostenlose App, um Sprachnachrichten zu übersetzen",
    description:
      "Gibt es eine kostenlose App zum Übersetzen von Sprachnachrichten? ReplyLingo: 3 kostenlose Übersetzungen pro Woche, ohne Konto, iPhone und Android.",
    h1: "Gibt es eine kostenlose App, um Sprachnachrichten zu übersetzen?",
    subtitle:
      "Was du gratis bekommst, was Geld kostet und welche kostenlosen Umwege es gibt. Ehrlich und ohne Konto-Zwang.",
    howToName: "So übersetzt du eine Sprachnachricht kostenlos mit ReplyLingo",
    steps: [
      "Installiere ReplyLingo aus dem App Store oder von Google Play und starte ohne Konto.",
      "Öffne die Sprachnachricht in WhatsApp oder einer anderen App und tippe auf Teilen.",
      "Wähle ReplyLingo im Teilen-Menü.",
      "Lies die Übersetzung und höre sie dir an.",
      "Wenn du antworten willst: Sprich in deiner Sprache, prüfe die Vorschau und teile die Antwort zurück.",
    ],
    relatedEn: ["/free-voice-message-translator-app", "/pricing", "/translate-whatsapp-voice-message", "/faq"],
    sections: [
      {
        title: "Die kurze Antwort",
        paragraphs: [
          "Ja. ReplyLingo ist für iPhone und Android kostenlos zum Start: 3 kostenlose Übersetzungen pro Woche, ohne Konto und ohne Zahlungsdaten. Die App erkennt die Sprache automatisch, übersetzt in über 100 Sprachen, liest die Übersetzung vor und lässt dich per Sprache antworten (gesprochen in 55 Sprachen). Wer jeden Tag übersetzt, kann auf Pro wechseln, das das Limit aufhebt. Wir entwickeln ReplyLingo.",
        ],
      },
      {
        title: "Das bekommst du kostenlos",
        bullets: [
          "3 Übersetzungen, die sich jede Woche erneuern, ohne Zahlungsdaten.",
          "Automatische Spracherkennung, Transkript mit Original anzeigen und eine vorgelesene Übersetzung.",
          "Antworten per Sprache in der Sprache des Absenders. In der kostenlosen Version endet eine aufgenommene Antwort mit einem kurzen gesprochenen ReplyLingo-Hinweis, Pro entfernt ihn.",
          "Start als Gast: Anmeldung mit Apple oder Google ist optional.",
          "Ein Verlauf deiner Übersetzungen, der auf deinem Handy bleibt.",
        ],
      },
      {
        title: "So startest du kostenlos",
        numbered: true,
        bullets: [
          "Installiere ReplyLingo aus dem App Store oder von Google Play und starte als Gast.",
          "Halte in WhatsApp die Sprachnachricht gedrückt, tippe auf Teilen und wähle ReplyLingo.",
          "Lies die Übersetzung und höre sie dir an.",
          "Antworte per Sprache und teile die Antwort zurück in den Chat.",
        ],
      },
      {
        title: "Andere kostenlose Wege",
        bullets: [
          "Abtippen und in Google Übersetzer einfügen: gratis, aber langsam, und du musst die Sprache schon halbwegs verstehen.",
          "WhatsApp-Transkripte: gratis, aber nur Text in derselben Sprache, nicht übersetzt.",
          "Microsoft oder Google Übersetzer: gratis für Text und Gespräche, öffnen aber keine geteilte Sprachnachricht aus dem Chat.",
        ],
      },
      {
        title: "Wann sich Pro lohnt",
        paragraphs: [
          "Die 3 wöchentlichen Übersetzungen reichen, um die App an echten Nachrichten zu testen. Wenn du regelmäßig mit jemandem in einer anderen Sprache schreibst, brauchst du mehr. Pro hebt das Limit auf. Den aktuellen Preis zeigt die App vor dem Abschluss, abgebucht wird nur, wenn du dich dafür entscheidest.",
        ],
        links: [
          { href: "/pricing", label: "Preise und kostenloser Tarif", en: "/pricing" },
          { href: "/faq", label: "Häufige Fragen", en: "/faq" },
        ],
      },
    ],
    faqs: [
      {
        q: "Ist die App wirklich kostenlos?",
        a: "Der Start ist kostenlos: 3 Übersetzungen pro Woche, ohne Konto und ohne Zahlungsdaten. Wer mehr braucht, kann Pro abonnieren. Es wird nur etwas abgebucht, wenn du dich dafür entscheidest.",
      },
      {
        q: "Brauche ich ein Konto?",
        a: "Nein. Du kannst als Gast starten. Die Anmeldung mit Apple oder Google ist optional.",
      },
      {
        q: "Was passiert, wenn die kostenlosen Übersetzungen aufgebraucht sind?",
        a: "Sie erneuern sich jede Woche. Brauchst du mehr, hebt Pro das Limit auf.",
      },
      {
        q: "Funktioniert die kostenlose Version auch auf dem iPhone?",
        a: "Ja. ReplyLingo gibt es kostenlos zum Start im App Store und bei Google Play. Die Übersetzung läuft über das Teilen-Menü.",
      },
    ],
  },
]);
