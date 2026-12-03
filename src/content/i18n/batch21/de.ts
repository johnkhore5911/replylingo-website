import { page21 } from "./build";

const updated = "Zuletzt aktualisiert: 3. Dezember 2026";
const credits =
  "Du startest mit 3 Gratis-Guthaben, die sich nicht erneuern: eine Übersetzung kostet ein halbes, eine aufgenommene Antwort eines. Pro hebt das Limit auf.";
const processing =
  "Groq wandelt das Audio in Text um (OpenAI als Reserve), OpenAI übersetzt, die Stimme erzeugt Google Cloud oder ElevenLabs. ReplyLingo behält keine Kopie.";
const headers = ["Option", "Wie die Nachricht hineinkommt", "Übersetzung", "Gesprochene Antwort", "Kostenlos"];
const voiser = ["Voiser", "Teilen, Datei hochladen oder Link", "Transkript, übersetzt in über 120 Sprachen", "Nicht angegeben", "Testminuten, dann PRO"];
const google = ["Google Übersetzer", "Import von Sprachnachrichten nicht angegeben", "Ja, Text und Gespräch", "Nicht für empfangene Nachrichten", "Kostenlos"];

export const deB21 = [
  page21({
    slug: "beste-app-viber-sprachnachrichten-uebersetzen",
    navLabel: "Beste App für Viber-Sprachnachrichten",
    title: "Beste App zum Viber-Sprachnachrichten übersetzen",
    description:
      "Welche App übersetzt Viber-Sprachnachrichten? Was Viber selbst kann, wie du das Audio herausbekommst und vier Optionen im Vergleich.",
    h1: "Die beste App, um Viber-Sprachnachrichten zu übersetzen",
    subtitle: "Viber übersetzt Text, aber keine Sprachnachrichten. Hier steht, welche App hilft und wie du das Audio aus dem Chat holst.",
    updated,
    short: [
      "Die kurze Antwort",
      "Um eine Viber-Sprachnachricht in deiner Sprache zu verstehen und gesprochen zu antworten, nimm ReplyLingo (iPhone und Android). Die Viber-Hilfe nennt am Handy keine Option zum Speichern oder Teilen einer Sprachnachricht: Lass sie dir per WhatsApp oder Telegram erneut schicken, hol die Datei aus Viber am Computer oder nimm die Wiedergabe auf und teile das mit ReplyLingo. VocaLingo gibt an, das direkte Teilen aus Viber zu unterstützen. ReplyLingo ist unsere App.",
    ],
    compare: {
      title: "Die Optionen im Vergleich",
      note: "Viber: die Viber-Hilfe, Oktober 2026. Andere Apps: deren eigene Seiten, gelesen zwischen dem 18. und 27. November 2026. „Nicht angegeben“ heißt, die Seite sagt dazu nichts.",
      headers,
      rows: [
        ["ReplyLingo", "Erneut per WhatsApp oder Telegram, Datei oder Aufnahme", "Über 100 Sprachen, Text und Sprache", "Ja, synthetische Stimme", "3 Guthaben zum Testen"],
        ["VocaLingo", "Gibt Teilen aus Viber an", "Ja, laut Seite über 100 Sprachen", "Ja, geklonte Stimme", "Gratis-Tokens und Premium"],
        voiser,
        google,
      ],
    },
    picks: [
      "Welche passt zu dir?",
      [
        "Direkt aus Viber teilen: VocaLingo gibt an, das zu können.",
        "Übersetzen und gesprochen antworten, sobald du das Audio hast: ReplyLingo.",
        "Übersetztes Transkript einer gespeicherten Datei: Voiser.",
        "Getippte Viber-Nachrichten: die Übersetzen-Funktion von Viber.",
      ],
    ],
    steps: [
      "So übersetzt du eine Viber-Sprachnachricht",
      [
        "Installiere ReplyLingo aus dem App Store oder von Google Play und tippe auf Als Gast fortfahren.",
        "Hol das Audio heraus: erneut per WhatsApp oder Telegram schicken lassen oder die Datei im Medienordner von Viber am Computer suchen.",
        "Öffne die Nachricht oder Datei, tippe auf Teilen und wähle ReplyLingo.",
        "Lies und höre die Übersetzung. Original anzeigen zeigt den Text in der gesprochenen Sprache.",
        "Nimm deine Antwort in deiner Sprache auf, prüfe sie und teile die übersetzte Nachricht.",
      ],
    ],
    checks: [
      "Bevor du dich auf die Übersetzung verlässt",
      [
        "Eine Aufnahme über den Lautsprecher fängt Geräusche ein und senkt die Genauigkeit.",
        "Die Sprachtranskription von Viber Plus ist für iOS angegeben und bleibt in der Originalsprache.",
        "ReplyLingo nimmt Sprachnachrichten bis 15 Minuten an.",
        credits,
        processing,
        "Namen, Zahlen, Termine und Adressen beim Absender nachfragen.",
      ],
    ],
    links: [{ href: "/de/viber-sprachnachricht-uebersetzen", label: "Schritt-für-Schritt-Anleitung für Viber" }],
    faqs: [
      { q: "Gibt es eine App, die Viber-Sprachnachrichten übersetzt?", a: "Ja. VocaLingo gibt an, sie aus dem Viber-Teilen anzunehmen. ReplyLingo übersetzt sie, sobald das Audio als Datei vorliegt oder per WhatsApp oder Telegram erneut kommt, und lässt dich gesprochen antworten." },
      { q: "Übersetzt Viber Sprachnachrichten selbst?", a: "Viber übersetzt Textnachrichten, keine Sprachnachrichten." },
      { q: "Kann ich die Wiedergabe aufnehmen?", a: "Ja. Nimm sie in einem ruhigen Raum mit Sprachmemos oder dem Android-Rekorder auf und teile die Aufnahme." },
      { q: "Ist es kostenlos?", a: "Der Einstieg ist kostenlos, ohne Konto und Zahlungsdaten: 3 Guthaben, die sich nicht erneuern. Danach hebt Pro das Limit auf." },
    ],
    related: ["viber-sprachnachricht-uebersetzen", "beste-app-signal-sprachnachrichten-uebersetzen", "kostenlose-app-sprachnachrichten-uebersetzen", "beste-app-whatsapp-sprachnachrichten-uebersetzen"],
    relatedEn: [],
  }),
  page21({
    slug: "beste-app-signal-sprachnachrichten-uebersetzen",
    navLabel: "Beste App für Signal-Sprachnachrichten",
    title: "Beste App zum Signal-Sprachnachrichten übersetzen",
    description:
      "Welche App übersetzt Signal-Sprachnachrichten? So speicherst du das Audio, vier Optionen im Vergleich und was dabei privat bleibt.",
    h1: "Die beste App, um Signal-Sprachnachrichten zu übersetzen",
    subtitle: "Signal lässt dich das Audio speichern, übersetzt es aber nicht. Das sind die Optionen, samt Haken beim Datenschutz.",
    updated,
    short: [
      "Die kurze Antwort",
      "Um eine Signal-Sprachnachricht in deiner Sprache zu verstehen und gesprochen zu antworten, speichere sie und teile die Datei mit ReplyLingo (iPhone und Android). Sayvo nennt Signal in seinem Eintrag und passt, wenn dir das Lesen reicht. Jede Übersetzer-App verarbeitet das Audio außerhalb der Ende-zu-Ende-Verschlüsselung von Signal, also nutze keine für sehr vertrauliche Nachrichten. ReplyLingo ist unsere App.",
    ],
    compare: {
      title: "Die Optionen im Vergleich",
      note: "Signal: die Signal-Hilfe, Oktober 2026. Andere Apps: deren eigene Seiten, gelesen zwischen dem 18. und 27. November 2026. „Nicht angegeben“ heißt, die Seite sagt dazu nichts.",
      headers,
      rows: [
        ["ReplyLingo", "Gespeicherte Audiodatei teilen", "Über 100 Sprachen, Text und Sprache", "Ja, synthetische Stimme", "3 Guthaben zum Testen"],
        ["Sayvo", "Teilen oder Datei öffnen, Signal im Eintrag genannt", "Ja, Text neben dem Transkript", "Nicht angegeben", "Mit Tageslimits"],
        voiser,
        google,
      ],
    },
    picks: [
      "Welche passt zu dir?",
      [
        "Verstehen und gesprochen antworten: ReplyLingo.",
        "Nur eine Übersetzung lesen: Sayvo.",
        "Übersetztes Transkript einer gespeicherten Datei: Voiser.",
        "Nichts darf Signal verlassen: keine Übersetzer-App, sondern um eine getippte Nachricht bitten.",
      ],
    ],
    steps: [
      "So übersetzt du eine Signal-Sprachnachricht",
      [
        "Installiere ReplyLingo aus dem App Store oder von Google Play und tippe auf Als Gast fortfahren.",
        "Speichere die Nachricht in Signal: auf dem iPhone über das Teilen-Symbol und Save Audio, unter Android über das Drei-Punkte-Menü und Save.",
        "Öffne die gespeicherte Datei in deiner Dateien-App, tippe auf Teilen und wähle ReplyLingo.",
        "Lies und höre die Übersetzung. Original anzeigen zeigt den Text in der gesprochenen Sprache.",
        "Nimm deine Antwort in deiner Sprache auf, prüfe sie und teile sie zurück nach Signal.",
      ],
    ],
    checks: [
      "Datenschutz und Grenzen",
      [
        "Eine gespeicherte Sprachnachricht ist eine normale Datei außerhalb von Signal. Lösche sie, wenn du sie nicht mehr brauchst.",
        processing,
        "ReplyLingo nimmt Sprachnachrichten bis 15 Minuten an.",
        credits,
        "Namen, Zahlen, Termine und Adressen beim Absender nachfragen.",
      ],
    ],
    links: [{ href: "/de/signal-sprachnachricht-uebersetzen", label: "Schritt-für-Schritt-Anleitung für Signal" }],
    faqs: [
      { q: "Gibt es eine App, die Signal-Sprachnachrichten übersetzt?", a: "Ja. Speichere das Audio in Signal und teile es mit ReplyLingo, oder nutze eine andere Übersetzer-App, die Audio annimmt, etwa Sayvo." },
      { q: "Kann Signal Sprachnachrichten übersetzen?", a: "Die Signal-Hilfe nennt keine eingebaute Übersetzung oder Transkription für Sprachnachrichten." },
      { q: "Bleibt die Nachricht dabei verschlüsselt?", a: "Nein. Während der Übersetzung verlässt das Audio die Ende-zu-Ende-Verschlüsselung von Signal und geht an die Verarbeitungsdienste. ReplyLingo behält keine Kopie." },
      { q: "Ist es kostenlos?", a: "Der Einstieg ist kostenlos, ohne Konto und Zahlungsdaten: 3 Guthaben, die sich nicht erneuern. Danach hebt Pro das Limit auf." },
    ],
    related: ["signal-sprachnachricht-uebersetzen", "beste-app-viber-sprachnachrichten-uebersetzen", "kostenlose-app-sprachnachrichten-uebersetzen", "sind-sprachnachricht-uebersetzer-apps-sicher"],
    relatedEn: [],
  }),
];
