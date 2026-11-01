import type { LocalizedPage } from "../types";

// SEO batch 4 (November 2026): pages written natively for one language, with no English twin
// (no enPath), so they carry a self-only hreflang. Evidence: Search Console / Bing queries.

const steps = (lang: string, noun: string) => [
  "Installiere ReplyLingo aus dem App Store oder von Google Play und starte als Gast.",
  "Öffne in den Einstellungen die Bevorzugte Übersetzungssprache und wähle Deutsch, falls es noch nicht eingestellt ist.",
  `Halte die ${lang}e Sprachnachricht in WhatsApp oder Telegram gedrückt und tippe auf Teilen.`,
  "Wähle ReplyLingo im Teilen-Menü.",
  "Lies die deutsche Übersetzung und höre sie dir an. Mit Original anzeigen siehst du das Transkript in der gesprochenen Sprache.",
  `Sprich deine Antwort auf Deutsch auf. ReplyLingo übersetzt sie ins ${noun} und spricht sie aus. Schicke sie über das Teilen-Menü im selben Chat zurück.`,
];

const faqShared = [
  {
    q: "Kostet das etwas?",
    a: "ReplyLingo ist kostenlos zum Starten, mit 3 enthaltenen Übersetzungen und ohne Zahlungsdaten. Eine geteilte Sprachnachricht kostet eine halbe Übersetzung, eine aufgenommene Antwort eine ganze. Ein Pro-Abo hebt das Limit auf. Den aktuellen Preis siehst du in der App.",
  },
  {
    q: "Wie lang darf die Sprachnachricht sein?",
    a: "ReplyLingo funktioniert am besten bei Sprachnachrichten bis etwa drei Minuten. Bei einer längeren werden die ersten drei Minuten übersetzt, und die App weist darauf hin.",
  },
];

export const deBatch4: LocalizedPage[] = [
  {
    slug: "tuerkische-sprachnachricht-ins-deutsche-uebersetzen",
    title: "Türkische Sprachnachricht ins Deutsche übersetzen",
    description:
      "Türkische Sprachnachricht aus WhatsApp oder Telegram ins Deutsche übersetzen: mit ReplyLingo teilen, auf Deutsch lesen, per Sprache auf Türkisch antworten.",
    h1: "Türkische Sprachnachricht ins Deutsche übersetzen",
    subtitle:
      "Die Familie, ein Kollege oder der Vermieter schickt eine Sprachnachricht auf Türkisch, und du verstehst nur Bruchstücke? So bekommst du sie auf Deutsch und antwortest zurück.",
    navLabel: "Türkische Sprachnachricht ins Deutsche übersetzen",
    lastUpdated: "Zuletzt aktualisiert: November 2026",
    published: "2026-11-01",
    modified: "2026-11-01",
    howTo: { name: "Eine türkische Sprachnachricht ins Deutsche übersetzen", steps: steps("türkisch", "Türkische") },
    sections: [
      {
        title: "Die kurze Antwort",
        paragraphs: [
          "Eine türkische Sprachnachricht übersetzt du ins Deutsche, indem du sie aus WhatsApp oder Telegram mit ReplyLingo teilst. Die App erkennt das Türkische automatisch, schreibt auf, was gesagt wurde, übersetzt es ins Deutsche und liest die Übersetzung vor. Danach kannst du auf Deutsch antworten, und ReplyLingo spricht deine Antwort auf Türkisch.",
        ],
      },
      {
        title: "So geht es Schritt für Schritt",
        numbered: true,
        bullets: steps("türkisch", "Türkische"),
      },
      {
        title: "Warum Türkisch per Ohr schwer zu fassen ist",
        paragraphs: [
          "Türkisch hängt viel an die Wortstämme an: Endungen zeigen, wem etwas gehört, wann es passiert und wer es tut. Für deutsche Ohren verschwimmen deshalb schnell ganze Sätze zu einem einzigen langen Wort, und eine Sprachnachricht lässt sich nicht wie ein Text Wort für Wort nachschlagen.",
          "Dazu kommt: Viele Menschen in Deutschland haben Familie in der Türkei und wechseln im Alltag zwischen Türkisch und Deutsch. Auch in Sprachnachrichten mischen sich oft deutsche Wörter ins Türkische. ReplyLingo erkennt die Sprache selbst, bei vermischten Sätzen, schnellem Sprechen und Hintergrundgeräuschen sinkt die Genauigkeit aber, wie bei jeder Spracherkennung. Namen und Orte solltest du immer noch einmal prüfen.",
        ],
      },
      {
        title: "Wem das hilft",
        bullets: [
          "Partnerinnen und Partnern, die die Familie ihres Gegenübers in der Türkei verstehen möchten.",
          "Arbeitgebern, Vermietern und Hausverwaltungen, die mit türkischsprachigen Mitarbeitenden oder Mieterinnen und Mietern schreiben.",
          "Eltern in Schule und Kita, die Nachrichten von türkischsprachigen Familien bekommen.",
          "Allen, die Türkisch lernen und prüfen wollen, ob sie eine Nachricht richtig verstanden haben.",
        ],
      },
      {
        title: "Tipps für eine klarere Übersetzung",
        bullets: [
          "Bitte bei sehr langen Nachrichten darum, sie in Clips von ein bis zwei Minuten aufzuteilen.",
          "Eine ruhige Aufnahme liefert deutlich bessere Ergebnisse als eine mit Musik oder Straßenlärm.",
          "Bei Geld, Gesundheit oder Rechtlichem frag zur Sicherheit beim Absender nach.",
        ],
      },
    ],
    faqs: [
      {
        q: "Gibt es eine App, die türkische Sprachnachrichten ins Deutsche übersetzt?",
        a: "Ja. ReplyLingo für iPhone und Android übersetzt türkische Sprachnachrichten aus WhatsApp, Telegram und jeder App, aus der du Audio teilen kannst, ins Deutsche, liest die Übersetzung vor und lässt dich per Sprache auf Türkisch antworten.",
      },
      {
        q: "Kann WhatsApp türkische Sprachnachrichten ins Deutsche übersetzen?",
        a: "Nicht von selbst. WhatsApp kann manche Sprachnachrichten in Text derselben Sprache umwandeln, nur für eine begrenzte Auswahl an Sprachen, und übersetzt dabei nicht. Mit ReplyLingo bekommst du Transkription und Übersetzung in einem Schritt.",
      },
      {
        q: "Muss ich Türkisch sprechen, um zu antworten?",
        a: "Nein. Du sprichst deine Antwort auf Deutsch auf, und ReplyLingo übersetzt sie ins Türkische und spricht sie aus. Die Stimme ist eine Computerstimme, keine Aufnahme von dir.",
      },
      ...faqShared,
    ],
    related: [
      "sprachnachricht-uebersetzen",
      "auf-sprachnachricht-in-anderer-sprache-antworten",
      "russische-sprachnachricht-ins-deutsche-uebersetzen",
    ],
  },
  {
    slug: "russische-sprachnachricht-ins-deutsche-uebersetzen",
    title: "Russische Sprachnachricht ins Deutsche übersetzen",
    description:
      "Russische Sprachnachricht aus Telegram, WhatsApp oder Viber ins Deutsche übersetzen: mit ReplyLingo teilen, auf Deutsch lesen und auf Russisch antworten.",
    h1: "Russische Sprachnachricht ins Deutsche übersetzen",
    subtitle:
      "Eine Sprachnachricht auf Russisch, kyrillisch nicht lesbar und vom Klang her kaum zu fassen? So verstehst du sie auf Deutsch und antwortest zurück.",
    navLabel: "Russische Sprachnachricht ins Deutsche übersetzen",
    lastUpdated: "Zuletzt aktualisiert: November 2026",
    published: "2026-11-01",
    modified: "2026-11-01",
    howTo: { name: "Eine russische Sprachnachricht ins Deutsche übersetzen", steps: steps("russisch", "Russische") },
    sections: [
      {
        title: "Die kurze Antwort",
        paragraphs: [
          "Eine russische Sprachnachricht übersetzt du ins Deutsche, indem du sie aus Telegram oder WhatsApp mit ReplyLingo teilst. Die App erkennt das Russische automatisch, schreibt es auf, übersetzt es ins Deutsche und liest die Übersetzung vor. Auf Deutsch kannst du antworten, und ReplyLingo spricht deine Antwort auf Russisch.",
        ],
      },
      {
        title: "So geht es Schritt für Schritt",
        numbered: true,
        bullets: steps("russisch", "Russische"),
      },
      {
        title: "Russisch, Ukrainisch und die Frage der Schrift",
        paragraphs: [
          "Russisch wird kyrillisch geschrieben, aber in einer Sprachnachricht brauchst du keine Schrift: ReplyLingo arbeitet mit dem Ton und gibt dir das Deutsche als Text und als Audio. Du musst weder Kyrillisch lesen noch tippen können.",
          "Russisch und Ukrainisch klingen für ungeübte Ohren ähnlich, und viele Menschen wechseln zwischen beiden. ReplyLingo erkennt die gesprochene Sprache automatisch und zeigt sie dir an. Bei Mischsprache, schnellem Sprechen und Lärm sinkt die Genauigkeit, wie bei jeder Spracherkennung, und Namen von Personen und Orten solltest du prüfen.",
        ],
        links: [
          {
            href: "/de/ukrainische-sprachnachricht-uebersetzen",
            label: "Ukrainische Sprachnachricht übersetzen",
          },
        ],
      },
      {
        title: "Aus welchen Apps die Nachrichten kommen",
        bullets: [
          "Telegram: Sprachnachricht gedrückt halten, Weiterleiten oder Teilen wählen und ReplyLingo auswählen.",
          "WhatsApp: Sprachnachricht gedrückt halten, auf Teilen tippen und ReplyLingo wählen.",
          "Viber: Auf dem Handy gibt es für empfangene Sprachnachrichten keine dokumentierte Teilen-Funktion. Wie es trotzdem klappt, steht in unserer Viber-Anleitung.",
        ],
        links: [
          { href: "/de/viber-sprachnachricht-uebersetzen", label: "Viber-Sprachnachricht übersetzen" },
        ],
      },
      {
        title: "Wem das hilft",
        bullets: [
          "Familien, in denen Großeltern oder Verwandte Sprachnachrichten auf Russisch schicken.",
          "Arbeitgebern, Teams und Vermietern mit russischsprachigen Mitarbeitenden oder Mietern.",
          "Lehrkräften, Behörden und Vereinen, die Nachrichten von russischsprachigen Eltern oder Mitgliedern bekommen.",
        ],
      },
    ],
    faqs: [
      {
        q: "Kann ich russische Sprachnachrichten ins Deutsche übersetzen lassen?",
        a: "Ja. Teile die Sprachnachricht aus Telegram oder WhatsApp mit ReplyLingo. Die App erkennt das Russische, übersetzt ins Deutsche und liest die Übersetzung vor. Du kannst dann auf Deutsch antworten, und die App spricht die Antwort auf Russisch.",
      },
      {
        q: "Muss ich Kyrillisch lesen können?",
        a: "Nein. Eine Sprachnachricht ist Audio, und ReplyLingo liefert dir die deutsche Übersetzung als Text und als Ton.",
      },
      {
        q: "Erkennt die App den Unterschied zwischen Russisch und Ukrainisch?",
        a: "ReplyLingo erkennt die gesprochene Sprache automatisch und zeigt sie an. Bei kurzen Clips, Lärm und Mischsprache ist die Erkennung weniger sicher, dann lohnt sich eine Rückfrage beim Absender.",
      },
      ...faqShared,
    ],
    related: [
      "sprachnachricht-uebersetzen",
      "ukrainische-sprachnachricht-uebersetzen",
      "tuerkische-sprachnachricht-ins-deutsche-uebersetzen",
    ],
  },
];
