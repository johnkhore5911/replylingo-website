import { page22 } from "./build";

const updated = "Zuletzt aktualisiert: 5. Dezember 2026";
const processing =
  "Groq wandelt das Audio in Text um (OpenAI als Reserve), OpenAI übersetzt, die Stimme erzeugt Google Cloud oder ElevenLabs. ReplyLingo behält keine Kopie.";
const headers = ["Option", "Wie die Nachricht hineinkommt", "Übersetzung", "Gesprochene Antwort", "Kostenlos"];
const voiser = ["Voiser", "Teilen, Datei hochladen oder Link", "Transkript, übersetzt in über 120 Sprachen", "Nicht angegeben", "Testminuten, dann PRO"];
const google = ["Google Übersetzer", "Import von Sprachnachrichten nicht angegeben", "Ja, Text und Gespräch", "Nicht für empfangene Nachrichten", "Kostenlos"];
const note = "Angaben zu anderen Apps stammen von deren eigenen Seiten, gelesen zwischen dem 18. und 27. November 2026. „Nicht angegeben“ heißt, die Seite sagt dazu nichts.";

export const deB22 = [
  page22({
    slug: "beste-app-telegram-sprachnachrichten-uebersetzen",
    navLabel: "Beste App für Telegram-Sprachnachrichten",
    title: "Beste App zum Telegram-Sprachnachrichten übersetzen",
    description: "Welche App übersetzt Telegram-Sprachnachrichten? ReplyLingo, Sayvo, VocaLingo, Voiser und Google Übersetzer ehrlich verglichen.",
    h1: "Die beste App, um Telegram-Sprachnachrichten zu übersetzen",
    subtitle: "Eine Telegram-Sprachnachricht, die du nicht verstehst? Hier steht, welche App wofür passt.",
    updated,
    short: [
      "Die kurze Antwort",
      "Um eine Telegram-Sprachnachricht zu übersetzen und gesprochen zu antworten, nimm ReplyLingo (iPhone und Android): Nachricht an die App teilen, in deiner Sprache lesen und hören, dann eine Antwort aufnehmen, die in der Sprache des Gegenübers ausgegeben wird. Der Einstieg ist kostenlos und ohne Konto. Sayvo passt, wenn Lesen genügt, VocaLingo für eine geklonte Stimme. ReplyLingo ist unsere App.",
    ],
    compare: {
      title: "Die Apps im Vergleich",
      note,
      headers,
      rows: [
        ["ReplyLingo", "Teilen-Menü", "Über 100 Sprachen, Text und Sprache", "Ja, synthetische Stimme", "Kostenlos starten"],
        ["Sayvo", "Teilen oder Datei öffnen", "Ja, Text neben dem Transkript", "Nicht angegeben", "Mit Tageslimits"],
        ["VocaLingo", "Teilen, Datei hochladen oder aufnehmen", "Ja, laut Seite über 100 Sprachen", "Ja, geklonte Stimme", "Gratis-Tokens und Premium"],
        voiser,
        google,
      ],
    },
    picks: [
      "Welche passt zu dir?",
      [
        "Verstehen und gesprochen antworten: ReplyLingo.",
        "Kurz eine Übersetzung lesen: Sayvo.",
        "Übersetzung mit geklonter Stimme hören: VocaLingo.",
        "Lange Aufnahmen als Transkript: Voiser.",
        "Getippte Telegram-Nachrichten: die Übersetzen-Funktion von Telegram.",
      ],
    ],
    steps: [
      "So übersetzt du eine Telegram-Sprachnachricht",
      [
        "Installiere ReplyLingo aus dem App Store oder von Google Play und tippe auf Als Gast fortfahren.",
        "Halte in Telegram die Sprachnachricht gedrückt und wähle Teilen oder Weiterleiten. Siehst du nur Telegram-Chats, speichere die Datei und teile sie aus deiner Dateien-App.",
        "Wähle ReplyLingo.",
        "Lies und höre die Übersetzung. Original anzeigen zeigt den Text in der gesprochenen Sprache.",
        "Nimm deine Antwort in deiner Sprache auf, prüfe sie und schick sie in den Chat.",
      ],
    ],
    checks: ["Bevor du dich auf die Übersetzung verlässt", [processing, "Namen, Zahlen, Termine und Adressen beim Absender nachfragen."]],
    links: [{ href: "/de/telegram-sprachnachricht-uebersetzen", label: "Schritt-für-Schritt-Anleitung für Telegram" }],
    faqs: [
      { q: "Gibt es eine App, die Telegram-Sprachnachrichten übersetzt?", a: "Ja. ReplyLingo, Sayvo und VocaLingo nehmen eine geteilte Sprachnachricht an. ReplyLingo liest die Übersetzung vor und lässt dich gesprochen antworten." },
      { q: "Brauche ich einen Telegram-Bot?", a: "Nein. ReplyLingo ist eine App auf dem Handy und läuft über das Teilen-Menü." },
      { q: "Ist es kostenlos?", a: "Der Einstieg ist kostenlos, ohne Konto und Zahlungsdaten." },
    ],
    related: ["telegram-sprachnachricht-uebersetzen", "beste-app-whatsapp-sprachnachrichten-uebersetzen", "kostenlose-app-sprachnachrichten-uebersetzen", "beste-app-instagram-sprachnachrichten-uebersetzen"],
    relatedEn: [],
  }),
  page22({
    slug: "beste-app-instagram-sprachnachrichten-uebersetzen",
    navLabel: "Beste App für Instagram-Sprachnachrichten",
    title: "Beste App zum Instagram-Sprachnachrichten übersetzen",
    description: "Welche App übersetzt Instagram-Sprachnachrichten? So nimmst du den Bildschirm auf, holst das Audio heraus und übersetzt es.",
    h1: "Die beste App, um Instagram-Sprachnachrichten zu übersetzen",
    subtitle: "Instagram lässt dich eine Sprachnachricht nicht an andere Apps teilen. Mit diesem Weg übersetzt du sie trotzdem.",
    updated,
    short: [
      "Die kurze Antwort",
      "Um eine Instagram-Sprachnachricht in deiner Sprache zu verstehen und gesprochen zu antworten, nimm ReplyLingo (iPhone und Android). Instagram erlaubt kein Teilen der Sprachnachricht, deshalb: Bildschirmaufnahme starten, Nachricht abspielen, das Audio aus dem Video herausziehen und die Audiodatei an ReplyLingo teilen. Der Einstieg ist kostenlos und ohne Konto. ReplyLingo ist unsere App.",
    ],
    compare: {
      title: "Die Optionen im Vergleich",
      note: "Instagram: der Instagram-Hilfebereich, Oktober 2026. " + note,
      headers,
      rows: [
        ["ReplyLingo", "Bildschirmaufnahme, Audio herausziehen, Datei teilen", "Über 100 Sprachen, Text und Sprache", "Ja, synthetische Stimme", "Kostenlos starten"],
        ["Instagram", "Im Chat (Transkription)", "Nur Transkript in der gesprochenen Sprache", "Nein", "Kostenlos"],
        ["VocaLingo", "Teilen, Datei hochladen oder aufnehmen", "Ja, laut Seite über 100 Sprachen", "Ja, geklonte Stimme", "Gratis-Tokens und Premium"],
        voiser,
        google,
      ],
    },
    picks: [
      "Welche passt zu dir?",
      [
        "Übersetzen und gesprochen antworten: ReplyLingo.",
        "Nur lesen, was gesagt wurde, in der Originalsprache: die Transkription von Instagram.",
        "Übersetzung mit geklonter Stimme, sobald du die Datei hast: VocaLingo.",
        "Getippte Nachrichten: die Übersetzen-Funktion von Instagram.",
      ],
    ],
    steps: [
      "So übersetzt du eine Instagram-Sprachnachricht",
      [
        "Installiere ReplyLingo aus dem App Store oder von Google Play und tippe auf Als Gast fortfahren.",
        "Starte die Bildschirmaufnahme deines Handys (iPhone: Kontrollzentrum; Android: Schnelleinstellungen, mit Medienton) und spiele die Sprachnachricht in Instagram ab. Dann stoppe die Aufnahme.",
        "Zieh das Audio aus dem Video: auf dem iPhone in der App Kurzbefehle mit der Aktion „Medien codieren“ und der Option „Nur Audio“, unter Android mit einer Video-zu-Audio-App.",
        "Teile die Audiodatei und wähle ReplyLingo.",
        "Lies und höre die Übersetzung, nimm deine Antwort in deiner Sprache auf und teile sie.",
      ],
    ],
    checks: [
      "Bevor du dich auf die Übersetzung verlässt",
      [
        "Ist die Aufnahme stumm, nimm die Wiedergabe stattdessen mit dem Diktiergerät eines zweiten Handys auf.",
        processing,
        "Nimm nur Unterhaltungen auf, an denen du beteiligt bist, und frage bei Namen, Zahlen und Terminen nach.",
      ],
    ],
    links: [{ href: "/de/instagram-sprachnachricht-uebersetzen", label: "Mehr zu Instagram-Sprachnachrichten" }],
    faqs: [
      { q: "Kann ich eine Instagram-Sprachnachricht direkt teilen?", a: "Nein, Instagram bietet das nicht an. Nimm den Bildschirm auf, zieh das Audio heraus und teile die Audiodatei mit ReplyLingo." },
      { q: "Übersetzt Instagram Sprachnachrichten selbst?", a: "Wir haben eine solche Funktion nicht gefunden. Instagram zeigt ein Transkript in der gesprochenen Sprache." },
      { q: "Ist es kostenlos?", a: "Der Einstieg ist kostenlos, ohne Konto und Zahlungsdaten." },
    ],
    related: ["instagram-sprachnachricht-uebersetzen", "beste-app-telegram-sprachnachrichten-uebersetzen", "kostenlose-app-sprachnachrichten-uebersetzen", "sprachnachricht-speichern-messenger-instagram-telegram"],
    relatedEn: [],
  }),
];
