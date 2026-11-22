import { batch13 } from "./build";

// Batch 13 (Deutsch), November 2026. App-Bezeichnungen: ReplyLingo-Mobile/src/locales/de/common.json
export const deB13 = batch13("Zuletzt aktualisiert: November 2026", [
  {
    slug: "chatgpt-sprachnachricht-uebersetzen",
    navLabel: "Übersetzt ChatGPT Sprachnachrichten?",
    title: "Kann ChatGPT eine WhatsApp-Sprachnachricht übersetzen?",
    description:
      "Kann ChatGPT eine WhatsApp-Sprachnachricht übersetzen? Was es gut kann, was umständlich ist und ein schnellerer Weg mit ReplyLingo.",
    h1: "Kann ChatGPT eine Sprachnachricht übersetzen?",
    subtitle:
      "ChatGPT übersetzt Text sehr gut. Eine WhatsApp-Sprachnachricht ist etwas anderes: Audio, das in einer anderen App steckt. Das funktioniert, und hier hakt es.",
    howToName: "So übersetzt du eine WhatsApp-Sprachnachricht mit ReplyLingo statt sie in ChatGPT zu kopieren",
    steps: [
      "Installiere ReplyLingo aus dem App Store oder von Google Play.",
      "Halte in WhatsApp die Sprachnachricht gedrückt und tippe auf Teilen.",
      "Wähle ReplyLingo im Teilen-Menü.",
      "Lies die Übersetzung und tippe auf Original anzeigen, um das Transkript in der gesprochenen Sprache zu sehen.",
      "Höre dir die Übersetzung an oder nimm eine Antwort in deiner Sprache auf und teile sie zurück.",
    ],
    sections: [
      {
        title: "Die kurze Antwort",
        paragraphs: [
          "ChatGPT übersetzt Text sehr gut und kann je nach Tarif und App-Version auch Audio annehmen, aber eine WhatsApp-Sprachnachricht steckt in WhatsApp fest: Du musst sie erst als Datei exportieren, und die Antwort kommt als Text im Chat. ReplyLingo ist genau dafür gebaut: Du teilst die Sprachnachricht aus WhatsApp, die App erkennt die Sprache, transkribiert, übersetzt, liest vor und lässt dich per Sprache antworten.",
        ],
      },
      {
        title: "Was ChatGPT gut kann und wo es hakt",
        bullets: [
          "Sehr gut beim Übersetzen von Text, beim Erklären von Redewendungen und beim Formulieren einer höflichen Antwort.",
          "Das Audio aus dem Chat zu holen ist der schwierige Teil und unterscheidet sich von App zu App.",
          "Die Antwort kommt als Text: Du bekommst kein sendefertiges Audio in der Sprache des anderen.",
          "Es ist ein allgemeiner Assistent: Er nennt dir nicht die gesprochene Sprache und führt keinen Verlauf übersetzter Sprachnachrichten.",
        ],
      },
      {
        title: "Die Sprachnachricht mit ReplyLingo übersetzen",
        numbered: true,
        bullets: [
          "Installiere ReplyLingo aus dem App Store oder von Google Play.",
          "Halte in WhatsApp die Sprachnachricht gedrückt, tippe auf Teilen und wähle ReplyLingo.",
          "Lies die Übersetzung, tippe auf Original anzeigen für den Text in der gesprochenen Sprache und höre sie dir an.",
          "Zum Antworten sprichst du in deiner Sprache, prüfst die Vorschau und teilst das übersetzte Audio im Chat.",
        ],
      },
      {
        title: "Wenn du bei ChatGPT bleiben willst",
        paragraphs: [
          "Mach die Sprachnachricht zuerst zu Text und füge ihn ein. Bietet WhatsApp für deine Sprache Transkripte an, aktiviere sie unter Einstellungen, Chats, und kopiere den Text unter der Sprachnachricht. Dann bittest du ChatGPT um Übersetzung und einen Antwortvorschlag. Am besten kombinierst du beides: ReplyLingo fürs Audio, ChatGPT für die Formulierung.",
        ],
      },
      {
        title: "Bevor du einer Übersetzung traust",
        bullets: [
          "In ReplyLingo werden Sprachnachrichten über 3 Minuten gekürzt: Nur die ersten 3 Minuten werden übersetzt.",
          "In beiden Tools verarbeiten KI-Dienste das Audio. Teile keine Aufnahmen mit privaten Daten anderer Personen.",
          "Namen, Zahlen und Adressen gehen als Erstes schief: Bestätige sie beim Absender.",
        ],
      },
    ],
    faqs: [
      {
        q: "Kann ChatGPT eine WhatsApp-Sprachnachricht übersetzen?",
        a: "Nicht direkt aus dem Chat. Du brauchst das Audio als Datei oder als Text. ReplyLingo spart diesen Schritt: Du teilst die Sprachnachricht direkt aus WhatsApp.",
      },
      {
        q: "Wie verstehe ich am einfachsten eine Sprachnachricht in einer anderen Sprache?",
        a: "Teile sie aus deiner Chat-App in ReplyLingo. Die App erkennt die Sprache, zeigt Transkript und Übersetzung und liest die Übersetzung vor.",
      },
      {
        q: "Ist ReplyLingo für Sprachnachrichten besser als ChatGPT?",
        a: "Für Sprachnachrichten ist es schneller, weil es das Audio über das Teilen-Menü bekommt und per Sprache in der anderen Sprache antworten kann. Für Textfragen und Formulierungshilfe ist ChatGPT besser.",
      },
      {
        q: "Ist es kostenlos?",
        a: "ReplyLingo startet kostenlos mit einigen Übersetzungen, die sich jede Woche erneuern. Die App zeigt jeden kostenpflichtigen Tarif vor dem Abschluss.",
      },
    ],
  },
  {
    slug: "lange-sprachnachricht-uebersetzen",
    navLabel: "Lange Sprachnachricht übersetzen",
    title: "Lange Sprachnachricht übersetzen (über 3 Minuten)",
    description:
      "So übersetzt du eine lange WhatsApp-Sprachnachricht: Was nach 3 Minuten passiert, wie du das Audio teilst und die ganze Nachricht übersetzt bekommst.",
    h1: "So übersetzt du eine lange Sprachnachricht",
    subtitle:
      "Manche schicken Sprachnachrichten von fünf Minuten. Das macht ReplyLingo mit einer langen Nachricht und so bekommst du alles übersetzt.",
    howToName: "So übersetzt du eine Sprachnachricht von mehr als 3 Minuten",
    steps: [
      "Prüfe die Länge der Sprachnachricht. Bei über 3 Minuten werden nur die ersten 3 übersetzt.",
      "Speichere das Audio als Datei oder bitte den Absender, es in kürzeren Nachrichten erneut zu senden.",
      "Hast du die Datei, schneide sie mit der Sprachmemo-App oder einem Audio-Editor in Teile von höchstens 3 Minuten.",
      "Teile den ersten Teil in ReplyLingo und lies oder höre die Übersetzung.",
      "Teile den nächsten Teil und wiederhole das, bis das ganze Audio abgedeckt ist.",
    ],
    sections: [
      {
        title: "Die kurze Antwort",
        paragraphs: [
          "ReplyLingo übersetzt die ersten 3 Minuten einer Sprachnachricht und kürzt den Rest. Um eine lange Nachricht vollständig zu übersetzen, teile das Audio in Teile von höchstens 3 Minuten oder bitte den Absender um kürzere Nachrichten und teile jeden Teil nacheinander in ReplyLingo.",
        ],
      },
      {
        title: "Was mit einer langen Sprachnachricht passiert",
        paragraphs: [
          "ReplyLingo verarbeitet Sprachnachrichten bis etwa 3 Minuten. Ist die Nachricht länger, wird sie gekürzt: Die ersten 3 Minuten werden transkribiert und übersetzt, der Rest bleibt außen vor. Endet das Transkript vor dem Ende dessen, was du gehört hast, war die Nachricht länger als 3 Minuten.",
        ],
      },
      {
        title: "Möglichkeit 1: Um kürzere Sprachnachrichten bitten",
        paragraphs: [
          "Das geht am schnellsten, wenn du die Person anschreiben kannst. Bitte sie, dasselbe in zwei oder drei kurzen Nachrichten zu schicken oder nur das Wichtigste. Die meisten machen das gern.",
        ],
      },
      {
        title: "Möglichkeit 2: Audio aufteilen und jeden Teil übersetzen",
        numbered: true,
        bullets: [
          "Speichere die Sprachnachricht als Audiodatei. Erlaubt deine App das nicht, bitte um erneutes Senden.",
          "Öffne sie in der Sprachmemo-App oder einem Audio-Editor und schneide sie an einer natürlichen Pause zwischen Sätzen in Teile von höchstens 3 Minuten.",
          "Teile den ersten Teil in ReplyLingo oder nutze in der App das Hochladen einer Audiodatei.",
          "Lies die Übersetzung und teile dann den nächsten Teil. Jeder Teil zählt als eine Übersetzung.",
          "Notiere, was jeder Teil sagte, oder finde sie später im Tab Verlauf wieder.",
        ],
      },
      {
        title: "Tipps",
        bullets: [
          "Tippe auf Original anzeigen, um das Transkript in der gesprochenen Sprache zu sehen und Namen und Zahlen zu prüfen.",
          "Eine Sprachnachricht bis 3 Minuten musst du nicht teilen: Teile sie wie gewohnt.",
          "Die Stimme der Übersetzung ist synthetisch, und ReplyLingo ist kein Live-Dolmetscher.",
        ],
      },
    ],
    faqs: [
      {
        q: "Gibt es in ReplyLingo ein Zeitlimit für Sprachnachrichten?",
        a: "Ja. Sprachnachrichten über 3 Minuten werden gekürzt: Die ersten 3 Minuten werden übersetzt, der Rest bleibt außen vor.",
      },
      {
        q: "Wie übersetze ich eine Sprachnachricht von 5 Minuten?",
        a: "Teile sie in zwei Teile von höchstens 3 Minuten oder bitte um erneutes Senden in zwei kürzeren Nachrichten, und teile jeden Teil in ReplyLingo.",
      },
      {
        q: "Woran erkenne ich, ob meine Sprachnachricht abgeschnitten wurde?",
        a: "Enden Transkript und Übersetzung vor der Sprachnachricht, war sie länger als 3 Minuten. Übersetze den Rest getrennt.",
      },
      {
        q: "Braucht eine lange Sprachnachricht mehr Übersetzungen?",
        a: "Jeder Teil, den du teilst, zählt als eine Übersetzung. Eine aufgeteilte Nachricht braucht also eine Übersetzung pro Teil.",
      },
    ],
  },
  {
    slug: "wie-genau-ist-sprachnachricht-uebersetzung",
    navLabel: "Wie genau ist es?",
    title: "Wie genau ist die Übersetzung von Sprachnachrichten?",
    description:
      "Wie genau ist die Übersetzung von Sprachnachrichten? Was sie beeinflusst (Akzent, Lärm, Slang, Namen), wie du sie prüfst und wann du nachfragen solltest.",
    h1: "Wie genau ist die Übersetzung von Sprachnachrichten?",
    subtitle:
      "Eine klare Sprachnachricht lässt sich meist gut übersetzen. Bei Lärm, Slang und Namen ist mehr Vorsicht nötig. Das macht den Unterschied, und so prüfst du es.",
    sections: [
      {
        title: "Die kurze Antwort",
        paragraphs: [
          "Die Übersetzung einer Sprachnachricht ist bei klarem Ton meist genau genug, um die Hauptaussage zu verstehen, lässt aber bei Hintergrundlärm, starkem Akzent, Slang, gemischten Sprachen sowie bei Namen und Zahlen nach. ReplyLingo zeigt das Original-Transkript neben der Übersetzung, damit du Wichtiges prüfen kannst, und manche Sprachen sind als Beta markiert, weil sie weniger genau sein können.",
        ],
      },
      {
        title: "Zwei Schritte, zwei Stellen für Fehler",
        paragraphs: [
          "Zuerst wird das Audio zu Text, dann wird übersetzt. Wird ein Wort im ersten Schritt falsch verstanden, übersetzt die App es selbstsicher, aber falsch. Darum lohnt sich der Blick auf das Transkript zusätzlich zur Übersetzung.",
        ],
      },
      {
        title: "Was die Genauigkeit verbessert und was sie verschlechtert",
        bullets: [
          "Besser: klarer Ton, nur eine sprechende Person, normales Tempo und ganze Sätze.",
          "Schlechter: Lärm, Musik, mehrere Personen gleichzeitig, starke Akzente und Dialekte, sehr schnelles Sprechen.",
          "Schlechter: Slang, Witze, Ironie und Redewendungen, die man nicht Wort für Wort übersetzen kann.",
          "Schlechter: Nachrichten mit zwei gemischten Sprachen, sehr kurze Clips und als Beta markierte Sprachen.",
          "Am leichtesten falsch verstanden: Namen, Zahlen, Adressen und Uhrzeiten.",
        ],
      },
      {
        title: "So prüfst du eine Übersetzung in ReplyLingo",
        numbered: true,
        bullets: [
          "Teile die Sprachnachricht in ReplyLingo und lies die Übersetzung.",
          "Tippe auf Original anzeigen, um das Transkript in der gesprochenen Sprache zu sehen.",
          "Prüfe Namen, Zahlen, Orte und Daten. Kommt dir etwas seltsam vor, bitte die Person um Bestätigung.",
          "Höre das Originalaudio an der unklaren Stelle noch einmal und achte auf Geräusche.",
          "Ist es wichtig, antworte in ihrer Sprache und bitte um Bestätigung dessen, was du verstanden hast.",
        ],
      },
      {
        title: "Wann du dich nicht allein auf die Übersetzung verlassen solltest",
        bullets: [
          "Rechtliche, medizinische oder finanzielle Fragen, Verträge und amtliche Dokumente.",
          "Alles, wo eine falsche Zahl oder ein falscher Name Geld kostet oder Schaden anrichtet.",
          "Bestätige in solchen Fällen mit der Person oder beauftrage einen qualifizierten menschlichen Übersetzer.",
        ],
      },
    ],
    faqs: [
      {
        q: "Wie genau ist die Übersetzung von Sprachnachrichten?",
        a: "Bei klarem Audio meist genau genug, um die Hauptaussage zu verstehen. Bei Lärm, starken Akzenten, Slang oder gemischten Sprachen lässt sie nach, und Namen und Zahlen solltest du immer prüfen.",
      },
      {
        q: "Warum klingt die Übersetzung manchmal falsch?",
        a: "Oft wurde im Transkript ein Wort falsch verstanden. Tippe auf Original anzeigen, um den Text zu sehen und den Fehler zu finden.",
      },
      {
        q: "Kann ich mich bei wichtigen Nachrichten darauf verlassen?",
        a: "Im Alltag ja. Bei rechtlichen, medizinischen, finanziellen oder amtlichen Themen bestätige mit der Person oder nutze einen menschlichen Übersetzer.",
      },
      {
        q: "Was bedeutet Beta neben manchen Sprachen?",
        a: "Das sind neuere Sprachen in der App, die weniger genau sein können als die wichtigsten. Prüfe diese Übersetzungen sorgfältiger.",
      },
    ],
  },
]);
