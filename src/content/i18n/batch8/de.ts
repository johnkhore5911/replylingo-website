import type { LocalizedPage } from "../types";
import { appPages, type AppsBundle } from "./apps";

// Batch 8 (Deutsch): Snapchat, Discord, LINE und WeChat. Muttersprachlich geschrieben, nicht wörtlich übersetzt.
// App-Beschriftungen („Teilen“, „Original anzeigen“, „Aufnehmen“) aus ReplyLingo-Mobile/src/locales/de/common.json.

const B: AppsBundle = {
  lang: "de",
  updated: "Aktualisiert im November 2026",
  note: "Stand: öffentliche Hilfeseiten und Anleitungen, gelesen im November 2026. Menüs ändern sich je nach App-Version, prüfe also deine eigene App.",
  howToName: (n) => `So übersetzt du eine ${n}-Sprachnachricht mit ReplyLingo`,
  howToSteps: (n) => [
    "Installiere ReplyLingo aus dem App Store oder von Google Play und starte als Gast.",
    `Bitte die Person, die Nachricht als WhatsApp- oder Telegram-Sprachnachricht noch einmal zu schicken, oder spiele sie in ${n} laut ab und nimm sie mit dem Sprachrekorder deines Handys auf.`,
    "Öffne die Nachricht oder die Aufnahme, tippe auf Teilen und wähle ReplyLingo.",
    "Lies das Transkript, tippe auf Original anzeigen, um den Text in der gesprochenen Sprache zu sehen, und höre die Übersetzung in deiner Sprache.",
    "Tippe auf Aufnehmen, sprich deine Antwort in deiner Sprache, höre die übersetzte Vorschau an und sende sie über das Teilen-Menü.",
  ],
  shortTitle: "Kurze Antwort",
  ownTitle: (n) => `Was ${n} mit Sprachnachrichten macht`,
  stepsTitle: "Schritte",
  routeA: {
    heading: "Am einfachsten: noch einmal schicken lassen",
    items: [
      "Bitte die Person, dieselbe Nachricht als WhatsApp- oder Telegram-Sprachnachricht oder als Audiodatei zu schicken.",
      "Halte die Sprachnachricht dort gedrückt, tippe auf Teilen und wähle ReplyLingo.",
      "ReplyLingo erkennt die Sprache, transkribiert die Nachricht und spielt die Übersetzung ab.",
    ],
  },
  routeB: (n) => ({
    heading: "Sonst: beim Abspielen aufnehmen",
    items: [
      `Öffne den ${n}-Chat und spiele die Sprachnachricht laut ab, am besten in einem ruhigen Raum.`,
      "Nimm sie auf dem iPhone mit Sprachmemos auf, auf Android mit deiner Rekorder-App (zum Beispiel Google Recorder oder Samsung Diktiergerät).",
      "Öffne die Aufnahme, tippe auf Teilen und wähle ReplyLingo.",
      "Lies das Transkript, tippe auf Original anzeigen, um den Text in der gesprochenen Sprache zu sehen, und höre die Übersetzung.",
    ],
  }),
  limitsTitle: "Was nicht gut funktioniert",
  limits: [
    "Eine Aufnahme über den Lautsprecher fängt auch Raumgeräusche ein, dadurch sinkt die Genauigkeit. Namen, Zahlen und Adressen gehen als Erstes schief, frag also bei der Person nach.",
    "ReplyLingo funktioniert am besten bei Nachrichten von etwa drei Minuten. Bei längeren werden die ersten drei Minuten übersetzt.",
    "Die gesprochene Übersetzung ist eine synthetische Stimme, weder die des Absenders noch deine.",
    "Nimm nur Gespräche auf, an denen du beteiligt bist, und gib Sprachnachrichten anderer nicht weiter.",
  ],
  replyTitle: "In ihrer Sprache antworten",
  reply: (n) =>
    `Tippe in ReplyLingo auf Aufnehmen, wähle die Sprache deines Gegenübers und sprich deine Antwort in deiner eigenen. ReplyLingo übersetzt sie und spricht sie in dessen Sprache (gesprochene Antworten in 55 Sprachen, in den übrigen als Text). Höre dir die Vorschau an und sende das Audio über das Teilen-Menü an die App, in der ihr schreibt; WhatsApp und Telegram nehmen es an, ${n} vielleicht nicht, prüfe das also vorher.`,
  shortTail:
    "ReplyLingo erkennt danach die Sprache, transkribiert das Audio und liest dir die Übersetzung in wenigen Sekunden vor, in über 100 Sprachen, und du kannst in 55 davon mit einer gesprochenen Antwort reagieren.",
  faqsGeneric: [
    {
      q: "Funktioniert das auf iPhone und Android?",
      a: "Ja. ReplyLingo gibt es im App Store und bei Google Play, und sowohl das erneute Senden als auch die Aufnahme funktionieren auf beiden.",
    },
    {
      q: "Welche Sprachen versteht ReplyLingo?",
      a: "ReplyLingo übersetzt zwischen über 100 Sprachen und erkennt die Sprache der Nachricht selbst. Gesprochene Antworten gibt es in 55 davon; bei den anderen bekommst du den übersetzten Text.",
    },
    {
      q: "Ist der Einstieg kostenlos?",
      a: "Ja. Du startest mit 3 kostenlosen Credits, ohne Karte. Eine geteilte Sprachnachricht kostet einen halben Credit, eine aufgenommene Antwort einen; mit Pro entfällt das Limit.",
    },
  ],
  waLabel: "WhatsApp-Sprachnachricht übersetzen",
  replyLabel: "Auf eine Sprachnachricht in einer anderen Sprache antworten",
  howLabel: "Sprachnachricht übersetzen",
  waSlug: "whatsapp-sprachnachricht-uebersetzen",
  replySlug: "auf-sprachnachricht-in-anderer-sprache-antworten",
  howSlug: "sprachnachricht-uebersetzen",
  apps: {
    snapchat: {
      name: "Snapchat",
      slug: "snapchat-sprachnachricht-uebersetzen",
      navLabel: "Snapchat-Sprachnachricht übersetzen",
      title: "Snapchat-Sprachnachricht übersetzen — ReplyLingo",
      description:
        "Snapchat übersetzt Sprachnotizen im Chat nicht. Was die App bietet und wie du eine Snapchat-Sprachnachricht mit ReplyLingo übersetzt.",
      h1: "So übersetzt du eine Snapchat-Sprachnachricht",
      subtitle:
        "In Snapchat kannst du Sprachnotizen im Chat verschicken, aber wir haben keine Möglichkeit gefunden, sie in der App zu übersetzen. Das funktioniert heute.",
      short:
        "Ja, mit einem Umweg. Snapchat übersetzt Sprachnotizen nicht selbst, und wir konnten keine Schaltfläche zum Speichern oder Teilen einer empfangenen Notiz bestätigen, deshalb muss das Audio als Datei bei ReplyLingo ankommen: Lass es dir als WhatsApp- oder Telegram-Sprachnachricht erneut schicken oder nimm es mit dem Sprachrekorder deines Handys beim Abspielen auf und teile die Aufnahme mit ReplyLingo.",
      own: [
        "Senden: Du kannst in einem Snapchat-Chat eine Sprachnotiz aufnehmen und schicken, und die andere Person hört sie dort ab.",
        "Übersetzung und Transkription: In den Quellen, die wir geprüft haben, gibt es keine Option zum Übersetzen oder Transkribieren von Sprachnotizen im Chat.",
        "Speichern oder teilen: Eine Option zum Speichern, Herunterladen oder Teilen einer empfangenen Notiz konnten wir nicht bestätigen. Online-Tools, die Snapchat-Audio angeblich extrahieren, sind keine Funktion der App, und wir empfehlen sie nicht.",
      ],
      faqs: [
        {
          q: "Kann Snapchat eine Sprachnotiz übersetzen?",
          a: "Nach unserem Wissen nicht. Sprachnotizen im Chat werden als Audio abgespielt, eine eingebaute Übersetzung oder ein Transkript haben wir nicht gefunden. ReplyLingo übersetzt sie, sobald das Audio als Datei dort ankommt.",
        },
        {
          q: "Kann ich eine Snapchat-Sprachnotiz speichern, um sie zu teilen?",
          a: "Einen eingebauten Weg zum Speichern oder Teilen konnten wir nicht bestätigen. Lass sie dir per WhatsApp oder Telegram noch einmal schicken oder nimm sie beim Abspielen auf.",
        },
      ],
    },
    discord: {
      name: "Discord",
      slug: "discord-sprachnachricht-uebersetzen",
      navLabel: "Discord-Sprachnachricht übersetzen",
      title: "Discord-Sprachnachricht übersetzen — ReplyLingo",
      description:
        "Discord-Sprachnachrichten haben keine Übersetzen-Taste. Was Discord bietet und wie du eine Discord-Sprachnachricht mit ReplyLingo übersetzt.",
      h1: "So übersetzt du eine Discord-Sprachnachricht",
      subtitle:
        "Discord-Sprachnachrichten werden im Kanal oder in der Direktnachricht abgespielt, eine Übersetzen-Taste gibt es nicht. Das macht Discord selbst und so kommst du zur Übersetzung.",
      short:
        "Ja, mit einem Umweg. Discord übersetzt Sprachnachrichten nicht selbst, und soweit wir bestätigen konnten, hat die mobile App keine eingebaute Download-Taste dafür, deshalb lass dir die Nachricht als WhatsApp- oder Telegram-Sprachnachricht oder als Audiodatei noch einmal schicken oder nimm sie beim Abspielen mit dem Sprachrekorder deines Handys auf und teile die Aufnahme mit ReplyLingo.",
      own: [
        "Senden: Discord hat Sprachnachrichten, die du mit dem Mikrofon-Button neben dem Eingabefeld aufnimmst und die andere im Chat abspielen.",
        "Übersetzung: Eine Übersetzungs- oder Transkriptionsfunktion für Discord-Sprachnachrichten haben wir nicht gefunden.",
        "Speichern: Im Discord-Supportforum wünschen sich Nutzer eine Download-Option, und Anleitungen im Netz holen die Datei über die Entwicklertools des Browsers heraus. Das ist keine offizielle Funktion, und wir empfehlen es nicht. Eine als Anhang gesendete Audiodatei ist etwas anderes: Sie lässt sich wie jeder Anhang herunterladen und teilen.",
      ],
      faqs: [
        {
          q: "Kann Discord Sprachnachrichten übersetzen?",
          a: "Nach unserem Wissen nicht. Discord spielt das Audio ab, bietet aber weder Übersetzung noch Text für Sprachnachrichten. ReplyLingo übersetzt es, sobald das Audio als Datei dort ankommt.",
        },
        {
          q: "Wie bekomme ich eine Discord-Sprachnachricht in ReplyLingo?",
          a: "Lass sie dir als WhatsApp- oder Telegram-Sprachnachricht oder als angehängte Audiodatei noch einmal schicken oder nimm sie beim Abspielen auf. Teile sie dann mit ReplyLingo.",
        },
      ],
    },
    line: {
      name: "LINE",
      slug: "line-sprachnachricht-uebersetzen",
      navLabel: "LINE-Sprachnachricht übersetzen",
      title: "LINE-Sprachnachricht übersetzen — ReplyLingo",
      description:
        "LINE hat keine Taste zum Übersetzen von Sprachnachrichten. Was LINE bietet und wie du eine LINE-Sprachnachricht mit ReplyLingo übersetzt.",
      h1: "So übersetzt du eine LINE-Sprachnachricht",
      subtitle:
        "LINE-Sprachnachrichten sind in Japan, Taiwan und Thailand weit verbreitet, eine eingebaute Übersetzung haben wir aber nicht gefunden. So bekommst du eine.",
      short:
        "Ja. LINE übersetzt Sprachnachrichten nicht selbst; manche Anleitungen beschreiben das Speichern über Keep (Nachricht gedrückt halten, Keep wählen, dann auf dem Gerät speichern), und zeigt deine Version diese Option, kannst du die gespeicherte Datei mit ReplyLingo teilen. Wenn nicht, lass dir die Nachricht als WhatsApp- oder Telegram-Sprachnachricht erneut schicken oder nimm sie beim Abspielen mit dem Sprachrekorder deines Handys auf.",
      own: [
        "Senden: Du nimmst in einem LINE-Chat mit dem Mikrofon-Button eine Sprachnachricht auf, und die andere Person spielt sie dort ab.",
        "Übersetzung und Transkription: In der LINE-Hilfe haben wir keine Option zum Übersetzen oder Transkribieren empfangener Sprachnachrichten gefunden.",
        "Speichern: Anleitungen beschreiben, die Nachricht gedrückt zu halten, Keep zu wählen und dann auf dem Gerät zu speichern, oder sie über LINE am Computer zu sichern. In der LINE-Hilfe konnten wir das nicht bestätigen, und Menüs unterscheiden sich je nach Version, probiere es also in deiner App aus, bevor du dich darauf verlässt.",
      ],
      faqs: [
        {
          q: "Kann LINE Sprachnachrichten übersetzen?",
          a: "Nach unserem Wissen nicht. LINE spielt Sprachnachrichten ab, für empfangene haben wir aber weder Übersetzung noch Text gefunden. Teile das Audio mit ReplyLingo, um es in deiner Sprache zu lesen und zu hören.",
        },
        {
          q: "Kann ich eine LINE-Sprachnachricht auf dem Handy speichern?",
          a: "Anleitungen nennen Keep und dann Auf Gerät speichern, bestätigen konnten wir das in der LINE-Hilfe nicht. Wenn du die Option nicht siehst, lass die Nachricht erneut schicken oder nimm sie beim Abspielen auf.",
        },
      ],
    },
    wechat: {
      name: "WeChat",
      slug: "wechat-sprachnachricht-uebersetzen",
      navLabel: "WeChat-Sprachnachricht übersetzen",
      title: "WeChat-Sprachnachricht übersetzen — ReplyLingo",
      description:
        "WeChat wandelt Sprachnachrichten in Text um, übersetzt sie aber nicht. Was WeChat bietet und wie du eine WeChat-Sprachnachricht mit ReplyLingo übersetzt.",
      h1: "So übersetzt du eine WeChat-Sprachnachricht",
      subtitle:
        "WeChat kann eine Sprachnachricht in Text umwandeln, aber nur in einer Sprache und ohne Übersetzung. Das bietet die App und so kommst du zur Übersetzung.",
      short:
        "Ja, mit einem Umweg. WeChat übersetzt Sprachnachrichten nicht selbst, und einen offiziellen Weg, eine empfangene als Audiodatei zu speichern, konnten wir nicht bestätigen. Lass sie dir daher als WhatsApp- oder Telegram-Sprachnachricht erneut schicken oder nimm sie beim Abspielen mit dem Sprachrekorder deines Handys auf und teile die Aufnahme mit ReplyLingo.",
      own: [
        "Sprache zu Text: Das WeChat-Hilfecenter beschreibt, eine Sprachnachricht schon beim Aufnehmen in Text umzuwandeln, in der Sprache, die in deinem Konto eingestellt ist. Das ist Spracherkennung in einer Sprache, keine Übersetzung.",
        "Empfangene Nachrichten: Anleitungen erwähnen eine Option zum Umwandeln in Text bei empfangenen Sprachnachrichten, bestätigen konnten wir sie in der WeChat-Hilfe nicht, und der Text bleibt in der gesprochenen Sprache.",
        "Speichern: Einen offiziellen Weg, eine empfangene Sprachnachricht als Datei zu speichern, konnten wir nicht bestätigen. Anleitungen nennen Formate wie AMR oder SILK, die viele Apps nicht öffnen, ein Grund mehr für erneutes Senden oder Aufnehmen.",
      ],
      faqs: [
        {
          q: "Kann WeChat eine Sprachnachricht übersetzen?",
          a: "Nach unserem Wissen nicht. Die WeChat-Hilfe beschreibt das Umwandeln einer Sprachnachricht in Text in der Sprache deines Kontos. ReplyLingo übersetzt sie in deine Sprache und liest sie vor.",
        },
        {
          q: "Kann ich eine WeChat-Sprachnachricht speichern?",
          a: "Einen offiziellen Weg, eine empfangene Nachricht zu speichern, konnten wir nicht bestätigen. Lass sie dir per WhatsApp oder Telegram noch einmal schicken oder nimm sie beim Abspielen auf.",
        },
      ],
    },
  },
};

export const deBatch8: LocalizedPage[] = appPages(B);
