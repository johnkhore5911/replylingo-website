import type { LocalizedPage } from "../types";

// Batch 7 (German): voice translator, multilingual voicemail greeting, WhatLingo alternative.
// In-app labels ("Aufnehmen", "Original anzeigen") come from ReplyLingo-Mobile/src/locales/de/common.json.

const U = "Aktualisiert: November 2026";

export const deBatch7: LocalizedPage[] = [
  {
    slug: "sprachuebersetzer-app",
    enPath: "/voice-translator-app",
    navLabel: "Sprachübersetzer-App: Sprachnachrichten übersetzen und per Stimme antworten",
    title: "Sprachübersetzer-App: Sprachnachrichten in 100+ Sprachen",
    description:
      "Sprachübersetzer für iPhone und Android: übersetzt eine Sprachnachricht in Ihre Sprache und antwortet per Stimme in ihrer. 100+ Sprachen, kostenlos testen.",
    h1: "Sprachübersetzer-App: Sprachnachricht verstehen und in ihrer Sprache antworten",
    subtitle:
      "Ein Sprachübersetzer für die Sprachnachrichten, die Sie ohnehin bekommen: Er hört zu, übersetzt, liest vor und spricht Ihre Antwort in der Sprache des anderen.",
    lastUpdated: U,
    published: "2026-11-06",
    modified: "2026-11-06",
    howTo: {
      name: "So nutzen Sie einen Sprachübersetzer mit einer Sprachnachricht",
      steps: [
        "ReplyLingo aus dem App Store oder von Google Play installieren und als Gast fortfahren.",
        "Im Chat die Sprachnachricht gedrückt halten, auf Teilen tippen und ReplyLingo wählen.",
        "Das Transkript lesen und die Übersetzung in Ihrer Sprache anhören.",
        "Die Antwort in Ihrer Sprache aufnehmen und die übersetzte Vorschau anhören.",
        "Die übersetzte Sprachnachricht über das Teilen-Menü in denselben Chat senden.",
      ],
    },
    sections: [
      {
        title: "Die kurze Antwort",
        paragraphs: [
          "ReplyLingo ist ein Sprachübersetzer für iPhone und Android: Sie teilen eine Sprachnachricht mit der App und lesen und hören sie nach wenigen Sekunden in Ihrer Sprache. Danach nehmen Sie Ihre Antwort in Ihrer Sprache auf, und die App spricht sie in der Sprache des anderen; übersetzt wird in über 100 Sprachen, die gesprochene Antwort gibt es in 55.",
        ],
      },
      {
        title: "Schritt für Schritt",
        numbered: true,
        bullets: [
          "ReplyLingo aus dem App Store oder von Google Play installieren. Sie können als Gast starten.",
          "In WhatsApp oder einem anderen Messenger die Sprachnachricht gedrückt halten, auf Teilen tippen und ReplyLingo wählen.",
          "Die App erkennt die gesprochene Sprache. Transkript lesen, Übersetzung anhören; mit „Original anzeigen“ sehen Sie den Text, wie er gesprochen wurde.",
          "Ihre Antwort ganz normal aufnehmen, ohne langsam zu sprechen oder zu vereinfachen.",
          "Die Vorschau der übersetzten Stimme anhören und über Teilen in den Chat senden.",
          "Wenn Sie das Gespräch selbst beginnen: Tab „Aufnehmen“ öffnen, die Sprache des Empfängers wählen und sprechen.",
        ],
      },
      {
        title: "Was die App abdeckt und was nicht",
        table: {
          headers: ["Sie möchten …", "ReplyLingo", "Übliche Alternative"],
          minWidth: "34rem",
          rows: [
            ["Eine erhaltene Sprachnachricht verstehen", "Ja, Sie teilen sie mit der App", "Von Hand abtippen und einen Texttranslator nutzen"],
            ["Per Sprachnachricht antworten", "Ja, in der Sprache des Absenders (Stimme in 55 Sprachen)", "Schriftlich antworten"],
            ["Ein Gespräch live dolmetschen", "Nicht der Zweck der App", "Der Gesprächsmodus eines allgemeinen Übersetzers"],
            ["Ein Telefonat in Echtzeit übersetzen", "Nein", "Von ReplyLingo nicht unterstützt"],
          ],
        },
      },
      {
        title: "Grenzen, die Sie kennen sollten",
        bullets: [
          "Die Stimme der Übersetzung ist synthetisch, keine Aufnahme Ihrer eigenen Stimme.",
          "Am besten klappt es bei Sprachnachrichten bis etwa drei Minuten; längere werden auf die ersten drei Minuten gekürzt.",
          "Hintergrundgeräusche senken die Genauigkeit. Namen, Zahlen und Adressen sollten Sie prüfen.",
          "Zum Übersetzen und Aufnehmen braucht die App Internet; der Verlauf lässt sich offline anhören.",
        ],
        links: [
          { href: "/de/preise", label: "Preise und kostenlose Testphase" },
          { href: "/de/unterstuetzte-sprachen", label: "Unterstützte Sprachen" },
        ],
      },
    ],
    faqs: [
      {
        q: "Welcher Sprachübersetzer eignet sich für WhatsApp-Sprachnachrichten?",
        a: "Das hängt vom Ziel ab. Um eine erhaltene Sprachnachricht zu verstehen und per Sprachnachricht in der Sprache des Absenders zu antworten, ist ReplyLingo genau dafür gebaut. Zum Dolmetschen eines Live-Gesprächs passt ein allgemeiner Übersetzer mit Gesprächsmodus besser.",
      },
      {
        q: "Übersetzt die App meine Stimme, während ich spreche?",
        a: "Sie übersetzt eine aufgenommene Nachricht: Sie sprechen, beenden und erhalten die übersetzte Sprachnachricht zum Anhören und Senden. Ein Dolmetscher für ein Gespräch, das gerade stattfindet, ist sie nicht.",
      },
      {
        q: "Braucht mein Gegenüber die App?",
        a: "Nein. Es bekommt eine normale Sprachnachricht in seiner Sprache in dem Messenger, den es ohnehin nutzt. Nur Sie brauchen ReplyLingo.",
      },
      {
        q: "Ist die App kostenlos?",
        a: "Sie können kostenlos mit 3 wöchentlich erneuerten kostenlosen Übersetzungen starten. Das Pro-Abo hebt das Limit auf, und neue Abonnenten erhalten 3 Tage kostenlos; den aktuellen Preis zeigt die App an.",
      },
    ],
    related: ["sprachnachricht-uebersetzen", "auf-sprachnachricht-in-anderer-sprache-antworten", "whatsapp-sprachnachricht-uebersetzen"],
  },
  {
    slug: "mehrsprachige-mailbox-ansage",
    enPath: "/multilingual-voicemail-greeting",
    navLabel: "Mehrsprachige Mailbox-Ansage erstellen",
    title: "Mehrsprachige Mailbox-Ansage erstellen — ReplyLingo",
    description:
      "Mailbox-Ansage in mehreren Sprachen: in Ihrer Sprache aufnehmen, Zielsprache wählen und das übersetzte Audio erhalten. Ohne andere Sprachen zu sprechen.",
    h1: "So erstellen Sie eine mehrsprachige Mailbox-Ansage",
    subtitle:
      "Sie sprechen nur Ihre Sprache. ReplyLingo macht aus Ihrer Ansage je ein Audio in den gewählten Sprachen, bereit zum Teilen.",
    lastUpdated: U,
    published: "2026-11-06",
    modified: "2026-11-06",
    howTo: {
      name: "So erstellen Sie eine Mailbox-Ansage in mehreren Sprachen",
      steps: [
        "Die Ansage in Ihrer Sprache aufschreiben: wer Sie sind, wann Sie zurückrufen, eine weitere Nummer.",
        "In ReplyLingo den Tab „Aufnehmen“ öffnen und die erste Zielsprache wählen.",
        "Die Ansage in Ihrer Sprache aufnehmen und die übersetzte Vorschau anhören.",
        "Das Audio an einen Ort teilen, wo Sie es speichern können, etwa Dateien oder E-Mail.",
        "Für jede weitere Sprache wiederholen und prüfen, wie Ihr Anbieter oder Ihre Telefonanlage eine Ansage annimmt.",
      ],
    },
    sections: [
      {
        title: "Die kurze Antwort",
        paragraphs: [
          "Für eine Mailbox-Ansage in mehreren Sprachen nehmen Sie Ihren Text im Tab „Aufnehmen“ von ReplyLingo in Ihrer Sprache auf, wählen die Zielsprache und hören das übersetzte Audio an; dann wiederholen Sie das mit der nächsten Sprache und teilen jede Datei. Die App erstellt das Audio, ob Sie es als Ansage hochladen können, hängt von Ihrem Mobilfunkanbieter oder Ihrer Telefonanlage ab.",
        ],
      },
      {
        title: "Was geht und was nicht",
        bullets: [
          "Sie erhalten Ihre Ansage gesprochen in allen Sprachen mit Sprachausgabe (55), ohne sie selbst zu sprechen.",
          "Sie nehmen immer in Ihrer Sprache auf: Eine Aufnahme wird nicht für mehrere Sprachen wiederverwendet. Sprache wählen, aufnehmen, für die nächste wiederholen.",
          "ReplyLingo ändert Ihre Mailbox nicht. Manche Anbieter und Telefonanlagen nehmen eine Audiodatei an, andere nur eine Aufnahme per Anruf.",
          "Die Stimme ist synthetisch und klingt nicht nach Ihnen.",
        ],
      },
      {
        title: "Schritt für Schritt",
        numbered: true,
        bullets: [
          "Formulieren Sie die Ansage kurz: Name oder Firma, wann Sie zurückrufen, was der Anrufer tun soll. Kurze Texte werden sauberer übersetzt.",
          "Öffnen Sie in ReplyLingo „Aufnehmen“ und wählen Sie im Auswahlfeld die Sprache der ersten Fassung.",
          "Tippen Sie, um die Aufnahme zu starten, und lesen Sie die Ansage in normalem Tempo in Ihrer Sprache.",
          "Warten Sie einige Sekunden und hören Sie die Vorschau der übersetzten Stimme an.",
          "Klingt etwas falsch, nehmen Sie neu auf. Zahlen und Namen lohnen ein zweites Hören.",
          "Teilen Sie das Audio nach Dateien, per E-Mail oder in eine andere App, um es zu speichern, und gehen Sie zur nächsten Sprache.",
        ],
      },
      {
        title: "Die Ansage auf die Mailbox bringen",
        paragraphs: [
          "Schauen Sie zuerst in die Mailbox-Einstellungen Ihres Anbieters oder Ihrer Telefonanlage. Wird eine Audiodatei akzeptiert, nutzen Sie die gespeicherte. Wird nur per Anruf aufgenommen, kann ReplyLingo sie nicht für Sie einspielen; fragen Sie Ihren Anbieter nach einem Datei-Upload.",
          "Eine einzelne Ansage, die mehrere Sprachen hintereinander spricht, würde voraussetzen, dass die Audios zu einer Datei verbunden werden – das kann ReplyLingo nicht. Manche Anlagen bieten stattdessen je Sprache eine Ansage oder ein Sprachmenü.",
        ],
        links: [
          { href: "/de/sprachuebersetzer-app", label: "Sprachübersetzer-App: So funktioniert es" },
          { href: "/de/unterstuetzte-sprachen", label: "Unterstützte Sprachen" },
        ],
      },
    ],
    faqs: [
      {
        q: "Kann ich die Ansage einmal aufnehmen und in mehreren Sprachen bekommen?",
        a: "Sie nehmen jedes Mal in Ihrer Sprache auf. Für jede zusätzliche Sprache wählen Sie sie unter „Aufnehmen“, sprechen dieselbe Ansage und erhalten das übersetzte Audio. Die anderen Sprachen müssen Sie nie sprechen.",
      },
      {
        q: "Ändert ReplyLingo meine Mailbox?",
        a: "Nein. Es erzeugt das Audio. Ob Sie es als Ansage nutzen können, hängt davon ab, was Ihr Anbieter oder Ihre Telefonanlage annimmt.",
      },
      {
        q: "In welchen Sprachen kann die Ansage gesprochen werden?",
        a: "ReplyLingo übersetzt in über 100 Sprachen, und die Stimme gibt es in 55 davon. Für die übrigen erhalten Sie nur den übersetzten Text.",
      },
      {
        q: "Kostet das etwas?",
        a: "Sie können es mit 3 wöchentlich erneuerten kostenlosen Übersetzungen testen. Das Pro-Abo hebt das Limit auf, und neue Abonnenten haben 3 Tage kostenlos.",
      },
    ],
    related: ["sprachuebersetzer-app", "auf-sprachnachricht-in-anderer-sprache-antworten", "unterstuetzte-sprachen"],
  },
  {
    slug: "whatlingo-alternative",
    enPath: "/whatlingo-alternative",
    navLabel: "WhatLingo-Alternative",
    title: "WhatLingo-Alternative: ReplyLingo für Sprachnachrichten",
    description:
      "Eine WhatLingo-Alternative gesucht? Sachlicher Vergleich: Was jede App mit Sprachnachrichten macht, wie man antwortet und wie lang die Testphase ist.",
    h1: "WhatLingo-Alternative: Wann ReplyLingo besser passt",
    subtitle:
      "Beide Apps helfen bei WhatsApp in einer anderen Sprache. Sie unterscheiden sich darin, wie Sie antworten – danach richtet sich die Wahl.",
    lastUpdated: U,
    note: "Angaben zum Mitbewerber stammen aus unserem Vergleich vom Oktober 2026 und können sich geändert haben. Bitte im App Store prüfen.",
    published: "2026-11-06",
    modified: "2026-11-06",
    sections: [
      {
        title: "Die kurze Antwort",
        paragraphs: [
          "ReplyLingo ist eine WhatLingo-Alternative, wenn Sie eine Sprachnachricht mit einer Sprachnachricht beantworten wollen: Sie sprechen in Ihrer Sprache, die App sagt es in der des anderen. WhatLingo ist eine App für Chat-Übersetzung, und laut unserem Vergleich vom Oktober 2026 werden Antworten getippt; wer vor allem liest und schreibt, ist dort womöglich besser aufgehoben.",
        ],
      },
      {
        title: "Im direkten Vergleich",
        table: {
          headers: ["", "ReplyLingo", "WhatLingo"],
          minWidth: "36rem",
          rows: [
            ["Am besten für", "Sprachnachrichten in beide Richtungen", "Chats tippend übersetzen"],
            ["Übersetzt erhaltene Sprachnachrichten", "Ja", "Ja"],
            ["Sprachantwort in ihrer Sprache", "Ja (Stimme in 55 Sprachen)", "Nein, Antworten werden getippt"],
            ["Sprachen", "Übersetzt in über 100", "Siehe App-Store-Eintrag"],
            ["Testphase", "3 Tage für neue Abonnenten, dazu 3 wöchentlich erneuerte kostenlose Übersetzungen", "7 Tage (Stand Oktober 2026)"],
          ],
        },
      },
      {
        title: "Wer sollte was wählen",
        bullets: [
          "ReplyLingo, wenn Familie, Partner oder Kollegen Sprachnachrichten schicken und Sie in deren Sprache sprechend antworten möchten.",
          "WhatLingo, wenn Sie hauptsächlich lesen und tippen und Chatnachrichten übersetzt haben wollen.",
          "Im Zweifel beide testen: Beide haben einen kostenlosen Einstieg.",
        ],
      },
      {
        title: "Wo ReplyLingo Grenzen hat",
        bullets: [
          "Es verarbeitet aufgenommene Sprachnachrichten, keine Live-Telefonate.",
          "Die gesprochene Antwort nutzt eine synthetische Stimme, nicht Ihre eigene.",
          "Pro ist nach der Testphase kostenpflichtig; den aktuellen Preis zeigt die App.",
        ],
        links: [
          { href: "/replylingo-vs-whatlingo-vs-transcriber-for-whatsapp", label: "Ausführlicher Vergleich: ReplyLingo, WhatLingo, Transcriber und Owll (auf Englisch)" },
          { href: "/de/beste-app-whatsapp-sprachnachrichten-uebersetzen", label: "Die beste App für WhatsApp-Sprachnachrichten" },
        ],
      },
    ],
    faqs: [
      {
        q: "Was ist eine gute Alternative zu WhatLingo?",
        a: "Zum Antworten per Sprachnachricht ReplyLingo: Sie sprechen in Ihrer Sprache, die App sagt es in der des anderen. Zum Übersetzen von Chats per Tippen kann WhatLingo die bessere Wahl bleiben.",
      },
      {
        q: "Antwortet WhatLingo per Sprachnachricht?",
        a: "In unserem Vergleich vom Oktober 2026 wurden die Antworten bei WhatLingo getippt. Die aktuellen Funktionen stehen im App-Store-Eintrag.",
      },
      {
        q: "Ist ReplyLingo günstiger als WhatLingo?",
        a: "Preise nennen wir hier nicht, da sie je nach Land und Tarif variieren. Jede App zeigt ihren Preis vor dem Abo im App Store.",
      },
      {
        q: "Funktioniert ReplyLingo mit WhatsApp?",
        a: "Ja. Eine WhatsApp-Sprachnachricht gedrückt halten, auf Teilen tippen und ReplyLingo wählen. Es klappt auch mit Telegram und jeder App, die eine Audiodatei teilen kann.",
      },
    ],
    related: ["sprachuebersetzer-app", "auf-sprachnachricht-in-anderer-sprache-antworten", "beste-app-whatsapp-sprachnachrichten-uebersetzen"],
  },
];
