import { batch11 } from "./build";
import { APP_SCREEN } from "../../appScreens";

// Batch 11 (Deutsch), 20. November 2026. App-Beschriftungen: ReplyLingo-Mobile/src/locales/de/common.json.
export const deB11 = batch11("Zuletzt aktualisiert: 20. November 2026", [
  {
    slug: "replylingo-vs-vocalingo",
    navLabel: "ReplyLingo vs VocaLingo",
    title: "ReplyLingo vs VocaLingo: Sprachnachrichten übersetzen",
    description:
      "ReplyLingo vs VocaLingo fair verglichen: Sprachnachrichten übersetzen, Antwort per Stimme, Voice-Cloning, Gratis-Tarif, Preis und Datenschutz.",
    h1: "ReplyLingo vs VocaLingo: Welche App zum Übersetzen von Sprachnachrichten ist besser?",
    subtitle:
      "Zwei Apps, die Sprachnachrichten aus WhatsApp und Telegram übersetzen und mit denen Sie per Sprache antworten. Hier der faire Vergleich, unser Urteil und wer welche App wählen sollte.",
    note: "Wir entwickeln ReplyLingo. Die Angaben zu VocaLingo stammen von den eigenen Seiten von VocaLingo, gelesen am 20. November 2026. Apps ändern sich, prüfen Sie den Eintrag deshalb vor dem Kauf.",
    itemList: [
      {
        name: "ReplyLingo",
        description:
          "Übersetzt eine Sprachnachricht, die Sie aus WhatsApp oder Telegram teilen, und lässt Sie per Sprachnachricht in der Sprache des Absenders antworten. Kostenloser Start, kein Konto, keine Kopie Ihres Audios auf dem Server.",
      },
      {
        name: "VocaLingo",
        description:
          "Übersetzt geteilte Sprachnachrichten und antwortet in Ihrer eigenen geklonten Stimme, mit Videoübersetzung und weiteren Sprachwerkzeugen, mit Token- und Premium-Preismodell.",
      },
    ],
    sections: [
      {
        title: "Die kurze Antwort",
        paragraphs: [
          "ReplyLingo vs VocaLingo: Für die Kernaufgabe, eine Sprachnachricht zu verstehen und zu beantworten, ist ReplyLingo die bessere Wahl. Sie teilen die Sprachnachricht aus WhatsApp oder Telegram, lesen und hören die Übersetzung und antworten per Sprachnachricht in der Sprache des Absenders. Der Start ist kostenlos (3 Gratis-Übersetzungen pro Woche), es braucht kein Konto, auf dem Server bleibt keine Kopie Ihres Audios, und Ihre Daten gehen an zwei KI-Anbieter, nicht an eine lange Liste. Wählen Sie VocaLingo, wenn Ihre Antworten nach Ihnen klingen sollen: Die App klont Ihre eigene Stimme, was ReplyLingo nicht tut. Beide Apps funktionieren über das Teilen-Menü Ihres Handys.",
        ],
      },
      {
        title: "Unser Urteil: Wählen Sie ReplyLingo, wenn …",
        bullets: [
          "Sie den einfachsten Weg von einer Sprachnachricht, die Sie nicht verstehen, zu einer Antwort wollen, die die andere Person versteht: teilen, Übersetzung lesen und hören, Antwort aufnehmen, und sie wird in deren Sprache gesprochen (55 Sprachen für gesprochene Antworten, über 100 Sprachen als Zielsprache).",
          "Sie ohne Einrichtung loslegen wollen: ReplyLingo startet kostenlos mit 3 Gratis-Übersetzungen pro Woche, und Sie fahren als Gast fort. Laut den Hilfeseiten von VocaLingo gibt es dort keinen Gratis-Tarif mit Monatskontingent, und ein neues Konto startet mit 0 Tokens.",
          "Ihnen wichtig ist, was mit Ihrem Audio passiert: ReplyLingo speichert auf dem Server keine Kopie Ihres Audios, Ihrer Transkripte oder Übersetzungen, Ihr Verlauf bleibt auf Ihrem Handy, und die Daten gehen an zwei Anbieter, OpenAI und Google Cloud. Die Datenschutzerklärung von VocaLingo nennt viele Auftragsverarbeiter und sagt, Ergebnisse und ihre Quelldateien blieben in Ihrem Konto, solange der Verlaufseintrag besteht.",
          "Sie einen einfachen Tarif wollen: ReplyLingo hat ein Gratis-Kontingent und ein Pro-Abo, das das Limit aufhebt, ohne Tokens zum Nachkaufen.",
          "Sie auch getippten oder gesprochenen Text übersetzen: ReplyLingo hat einen Tab Text und die Option Per Text antworten.",
        ],
      },
      {
        title: "Wählen Sie VocaLingo, wenn …",
        bullets: [
          "Ihre Antworten nach Ihnen klingen sollen. VocaLingo klont Ihre eigene Stimme und spricht die Übersetzung damit. Laut seinen Hilfeseiten funktioniert das sofortige Klonen in 10 Sprachen, und laut App-Store-Eintrag funktioniert die Audioübersetzung in Ihrer eigenen Stimme in 22 Sprachen. ReplyLingo spricht Antworten mit einer synthetischen Stimme, nicht mit Ihrer.",
          "Sie auch Videos übersetzen oder synchronisieren und weitere Sprachwerkzeuge nutzen wollen. Der App-Store-Eintrag beschreibt Klonen, Synchronisieren und Video-Zusammenfassungen, und ReplyLingo übersetzt keine Videos.",
          "Sie auch eine Webversion möchten. VocaLingo hat eine (sie kann keine geteilten Dateien empfangen, das Teilen übernimmt die Handy-App).",
        ],
      },
      {
        title: "So schneiden die beiden in der Praxis ab",
        paragraphs: [
          "Die Kernaufgabe ist dieselbe. Sie halten eine Sprachnachricht in WhatsApp oder Telegram gedrückt, tippen auf Teilen oder Weiterleiten und wählen die App. Sie lesen, was gesagt wurde, in Ihrer Sprache, nehmen Ihre Antwort auf, und die App liefert eine Sprachantwort in der Sprache der anderen Person zurück.",
          "Der Unterschied liegt darin, worauf jede App optimiert ist. ReplyLingo setzt auf den kürzesten, günstigsten Weg zum Verstehen und Antworten, mit möglichst wenigen gespeicherten Daten. VocaLingo setzt darauf, wie die Antwort klingt (Ihre eigene geklonte Stimme), und auf einen größeren Werkzeugkasten. Deshalb arbeitet es mit Tokens und einem teureren Premium-Tarif.",
          "Keine der beiden ist ein Werkzeug für Live-Gespräche. Wenn Sie sich von Angesicht zu Angesicht unterhalten wollen, sind Apple Übersetzen oder Google Übersetzer besser, wie unser iPhone-Ratgeber erklärt.",
        ],
        screenshots: [
          {
            ...APP_SCREEN.translate,
            alt: "ReplyLingo zeigt eine übersetzte Sprachnachricht mit erkannter Sprache und der Taste Übersetzung zum Abspielen",
            caption: "ReplyLingo: Übersetzung lesen und hören",
          },
          {
            ...APP_SCREEN.record,
            alt: "ReplyLingo nimmt eine Sprachantwort auf, die in der Sprache des Absenders übersetzt und gesprochen wird",
            caption: "ReplyLingo: per Sprachnachricht in ihrer Sprache antworten",
          },
        ],
        links: [
          {
            href: "/best-iphone-app-to-translate-voice-messages",
            en: "/best-iphone-app-to-translate-voice-messages",
            label: "Beste iPhone-App zum Übersetzen von Sprachnachrichten: sechs Apps im Vergleich",
          },
          {
            href: "/replylingo-vs-sayvo",
            en: "/replylingo-vs-sayvo",
            label: "ReplyLingo vs Sayvo",
          },
          {
            href: "/whatlingo-alternative",
            en: "/whatlingo-alternative",
            label: "WhatLingo-Alternative",
          },
          {
            href: "/pricing",
            en: "/pricing",
            label: "Preise und kostenloser Tarif von ReplyLingo",
          },
        ],
      },
      {
        title: "ReplyLingo vs VocaLingo auf einen Blick",
        paragraphs: [
          "Die Spalte zu VocaLingo beruht auf den eigenen Seiten von VocaLingo, gelesen am 20. November 2026. \"Nicht beschrieben\" heißt, dass die Seiten es nicht erwähnen.",
        ],
        table: {
          minWidth: "40rem",
          headers: ["Funktion", "ReplyLingo", "VocaLingo"],
          rows: [
            [
              "Geteilte Sprachnachricht übersetzen",
              "Ja, über das Teilen-Menü (WhatsApp, Telegram, jede App, die Audio teilt)",
              "Ja, über das Teilen-Menü (WhatsApp, Telegram, Viber, iMessage)",
            ],
            ["Per Sprache antworten", "Ja, gesprochen in der Sprache des Absenders (55 Sprachen)", "Ja"],
            ["Stimme für die Antwort", "Synthetische Stimme, nicht Ihre eigene", "Ihre eigene geklonte Stimme"],
            ["Per Text antworten", "Ja", "Nicht beschrieben"],
            [
              "Sprachen",
              "Über 100 als Zielsprache, 55 mit gesprochenen Antworten",
              "Die Seiten nennen unterschiedliche Zahlen: 22 für Audio in Ihrer eigenen Stimme, andernorts 80+ oder 100+",
            ],
            ["Videoübersetzung", "Nein", "Ja, laut Eintrag"],
            ["Plattformen", "iPhone und Android", "iPhone, Android und Web"],
            ["Konto nötig", "Nein, Sie fahren als Gast fort", "Anmeldung nötig (Konto oder Gast)"],
            [
              "Gratis-Tarif",
              "3 Gratis-Übersetzungen pro Woche",
              "Hilfeseite: kein Monatskontingent, ein neues Konto startet mit 0 Tokens; Gratis-Tokens für Empfehlungen und Bewertungen",
            ],
            [
              "Preis",
              "Kostenloser Start, Pro-Abo (Preis wird in der App angezeigt)",
              "Premium etwa 19,99 $ im Monat oder 119 $ im Jahr, dazu Token-Pakete ab 2,99 $",
            ],
            [
              "Länge der Sprachnachricht",
              "Bis etwa 3 Minuten",
              "Keine Längenbegrenzung genannt; zusammengefügte Nachrichten müssen in 100 MB passen",
            ],
            [
              "Gespeichertes Audio und Ergebnisse",
              "Keine Serverkopie von Audio, Transkripten oder Übersetzungen; Verlauf bleibt auf Ihrem Handy",
              "Ergebnisse und Quelldateien bleiben in Ihrem Konto, solange der Verlaufseintrag besteht (die 3 neuesten Einträge ohne Premium)",
            ],
            [
              "Auftragsverarbeiter",
              "OpenAI und Google Cloud",
              "Viele aufgeführt, darunter OpenAI, Google, Anthropic, xAI, DeepSeek, MiniMax und ElevenLabs",
            ],
          ],
        },
      },
      {
        title: "Quellen",
        paragraphs: [
          "Die Angaben zu VocaLingo stammen von den eigenen Seiten von VocaLingo, gelesen am 20. November 2026. Wo die Seiten unterschiedliche Zahlen nennen (die Startseite nennt 80+ und 100+ Sprachen, der Eintrag 22 für Audio in Ihrer eigenen Stimme, und die Startseite zeigt einen Gratis-Tarif, während die Hilfeseite sagt, es gebe kein Monatskontingent), sagen wir das, statt uns für eine Zahl zu entscheiden. Die Angaben zu ReplyLingo stammen aus der ReplyLingo-App und dieser Website.",
        ],
        links: [
          { href: "https://www.vocalingo.app/", label: "Startseite von VocaLingo", external: true },
          {
            href: "https://www.vocalingo.app/help/translate-a-whatsapp-voice-message-in-30-seconds",
            label: "Hilfe von VocaLingo: eine WhatsApp-Sprachnachricht übersetzen",
            external: true,
          },
          {
            href: "https://www.vocalingo.app/en/privacy-policy",
            label: "Datenschutzerklärung von VocaLingo",
            external: true,
          },
          {
            href: "https://apps.apple.com/app/vocalingo-audio-tools-ai/id6758815817",
            label: "VocaLingo im App Store",
            external: true,
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Ist ReplyLingo oder VocaLingo besser für WhatsApp-Sprachnachrichten?",
        a: "ReplyLingo ist die bessere Wahl, wenn Sie eine Sprachnachricht einfach verstehen und beantworten wollen, mit kostenlosem Start, ohne Konto und mit möglichst wenigen gespeicherten Daten. VocaLingo ist die bessere Wahl, wenn Ihre Antwort in Ihrer eigenen geklonten Stimme gesprochen werden soll. Beide funktionieren über das Teilen-Menü in WhatsApp und Telegram.",
      },
      {
        q: "Klont ReplyLingo meine Stimme?",
        a: "Nein. ReplyLingo spricht Ihre Antwort mit einer synthetischen Stimme in der Sprache des Absenders (55 Sprachen) und liefert für die übrigen Sprachen den übersetzten Text. Wenn Sie ausdrücklich eine geklonte Version Ihrer eigenen Stimme wollen, sagt VocaLingo, dass es das anbietet.",
      },
      {
        q: "Ist VocaLingo kostenlos?",
        a: "Seine Startseite zeigt einen Gratis-Tarif mit Gratis-Tokens für Empfehlungen und Bewertungen, während die Hilfeseite sagt, es gebe keinen Gratis-Tarif mit Monatskontingent und ein neues Konto starte mit 0 Tokens. Premium wird mit etwa 19,99 $ im Monat oder 119 $ im Jahr aufgeführt, dazu Token-Pakete ab 2,99 $. ReplyLingo startet kostenlos mit 3 Gratis-Übersetzungen pro Woche.",
      },
      {
        q: "Brauche ich für ReplyLingo oder VocaLingo ein Konto?",
        a: "ReplyLingo braucht kein Konto: Sie fahren als Gast fort. Laut den Hilfeseiten von VocaLingo müssen Sie dessen Anmeldebildschirm passieren, entweder mit einem Konto oder als Gast, und Belohnungen in Gratis-Tokens setzen ein vollständiges Konto voraus.",
      },
      {
        q: "Welche App speichert weniger von meinen Daten?",
        a: "ReplyLingo speichert auf dem Server keine Kopie Ihres Audios, Ihrer Transkripte oder Übersetzungen und sendet Daten an zwei Anbieter, OpenAI und Google Cloud. Laut der Datenschutzerklärung von VocaLingo bleiben Ergebnisse und ihre Quelldateien in Ihrem Konto, solange der Verlaufseintrag besteht, und sie nennt viele Drittanbieter als Auftragsverarbeiter. Lesen Sie die Datenschutzerklärung beider Apps, bevor Sie eine nutzen.",
      },
      {
        q: "Kann ReplyLingo wie VocaLingo Videos übersetzen?",
        a: "Nein. ReplyLingo übersetzt Sprachnachrichten, Audio und Text. Der Eintrag von VocaLingo beschreibt zusätzlich Videosynchronisation und Zusammenfassungen.",
      },
      {
        q: "Funktioniert VocaLingo auf iPhone und Android?",
        a: "Ja. Es gibt iPhone- und Android-Apps sowie eine Webversion. ReplyLingo gibt es für iPhone und Android.",
      },
    ],
  },
  {
    slug: "sind-sprachnachricht-uebersetzer-apps-sicher",
    navLabel: "Sind Übersetzer-Apps sicher?",
    title: "Sind Apps zum Übersetzen von Sprachnachrichten sicher?",
    description:
      "Sind Apps zum Übersetzen von Sprachnachrichten sicher? Was mit Ihrem Audio passiert, was Sie vorab prüfen sollten und wie ReplyLingo es handhabt.",
    h1: "Sind Apps zum Übersetzen von Sprachnachrichten sicher? Was mit Ihrem Audio passiert",
    subtitle:
      "Eine Sprachnachricht ist persönlich. Hier steht, was eine Übersetzer-App wirklich damit macht, welche fünf Fragen Sie vor der Installation stellen sollten und wie ReplyLingo Ihr Audio behandelt.",
    sections: [
      {
        title: "Die kurze Antwort",
        paragraphs: [
          "Sind Apps zum Übersetzen von Sprachnachrichten sicher? Sie können es sein, aber nicht automatisch: Fast jede sendet Ihr Audio über das Internet an einen KI-Dienst, der es in Text umwandelt. Prüfen Sie deshalb, wohin es geht, ob es gespeichert wird, ob Sie ein Konto brauchen und wie Sie es löschen. ReplyLingo sendet Ihr Audio über eine verschlüsselte Verbindung zur Transkription und Übersetzung an OpenAI und speichert es auf keinem ReplyLingo-Server. Nur der übersetzte Text, nie Ihre Aufnahme, geht an Google Cloud, um die gesprochene Übersetzung zu erzeugen. Ihr Verlauf bleibt auf Ihrem Handy, Sie können die App als Gast nutzen, und sie verarbeitet nur die Sprachnachrichten, die Sie selbst teilen.",
        ],
      },
      {
        title: "Was mit einer Sprachnachricht in einer Übersetzer-App passiert",
        numbered: true,
        bullets: [
              "Sie teilen eine Sprachnachricht mit der App (oder nehmen eine auf). Vorher wird nichts gesendet.",
              "Das Audio wird über das Internet an einen Spracherkennungsdienst gesendet, weil Handys Sprache allein nicht gut übersetzen können.",
              "Der Text wird übersetzt, meist von einem zweiten KI-Dienst.",
              "Spricht die App die Übersetzung, wird der übersetzte Text an einen Text-zu-Sprache-Dienst gesendet, und das Audio kommt zurück.",
              "Die App zeigt das Ergebnis. Was sie danach speichert, hängt von der App ab, und genau das sollten Sie prüfen.",
            ],
      },
      {
        title: "Fünf Fragen, die Sie vor der Installation stellen sollten",
        bullets: [
          "Wohin geht mein Audio? Die App sollte die KI-Anbieter nennen, die es erhalten.",
          "Werden mein Audio, mein Transkript oder meine Übersetzung auf den Servern der App gespeichert, und wie lange?",
          "Brauche ich ein Konto, oder kann ich die App als Gast nutzen?",
          "Welche Berechtigungen verlangt sie? Ein Sprachübersetzer braucht das Mikrofon für Antworten. Zugriff auf Ihre Kontakte, Ihre anderen Chats oder Ihre Benachrichtigungen sollte er nicht brauchen.",
          "Wie lösche ich meine Daten, und was bleibt danach übrig?",
        ],
      },
      {
        title: "So behandelt ReplyLingo Ihr Audio",
        paragraphs: [
          "Ihr Audio wird nicht gespeichert. Wenn Sie eine Sprachnachricht teilen oder aufnehmen, geht sie über eine verschlüsselte Verbindung an OpenAI, das sie in Text umwandelt und übersetzt. ReplyLingo speichert sie weder auf einem Server noch in einer Datenbank oder auf der Festplatte: Sie existiert nur im Arbeitsspeicher, solange Ihre Anfrage verarbeitet wird, und ist danach weg. Das Gleiche gilt für Transkript, Übersetzung und die erzeugte Stimme.",
          "Die gesprochene Stimme entsteht aus Text, nicht aus Ihrer Aufnahme. Nur der übersetzte Text wird an Google Cloud Text-to-Speech gesendet, um die gesprochene Übersetzung zu erzeugen. Für Sprachen ohne gesprochene Stimme liefert ReplyLingo den übersetzten Text und sendet nichts an einen Text-zu-Sprache-Anbieter.",
          "Ihr Verlauf bleibt auf Ihrem Handy. Unterhaltungen werden auf Ihrem eigenen Gerät gespeichert, es gibt also keine Kopie auf ReplyLingo-Servern, die jemand lesen, verkaufen oder verlieren könnte.",
          "Was ReplyLingo speichert, ist ein kleiner Nutzungsdatensatz gegen Missbrauch: Ihre Konto-ID, wenn Sie sich angemeldet haben, wie viele Gratis-Übersetzungen genutzt wurden, Ihr Abo-Status und eine gehashte Gerätekennung. Er enthält kein Audio, keinen Text und nichts von dem, was Sie gesagt haben. Gäste haben keine Kontodaten.",
          "Berechtigungen: Auf Android fragt ReplyLingo nach dem Mikrofon (für Ihre Antwort), nach Benachrichtigungen und nach Vibration. Es fragt nicht nach Bedienungshilfen oder dem Lesen von Benachrichtigungen und kann deshalb Ihre anderen Chats nicht lesen. Es erhält nur die Sprachnachricht, die Sie teilen.",
        ],
        links: [
          {
            href: "/privacy",
            en: "/privacy",
            label: "Datenschutzerklärung von ReplyLingo (alle Details)",
          },
          {
            href: "/what-is-replylingo",
            en: "/what-is-replylingo",
            label: "Was ist ReplyLingo?",
          },
        ],
      },
      {
        title: "Was die KI-Anbieter zu Ihren Daten sagen",
        paragraphs: [
          "OpenAI und Google verarbeiten die Daten, um Ihr Ergebnis zu liefern, nach ihren eigenen Bedingungen, und ReplyLingo hat auf deren Praktiken keinen Einfluss. Laut ihren eigenen Angaben vom November 2026 gilt: OpenAI gibt an, seine Modelle nicht mit API-Daten zu trainieren und für die Transkription gesendetes Audio nicht aufzubewahren. Text, der zur Übersetzung gesendet wird, kann OpenAI nach seinen Standardbedingungen bis zu 30 Tage zur Missbrauchserkennung aufbewahren. Google gibt an, den an Cloud Text-to-Speech gesendeten Text nicht zu protokollieren. Diese Praktiken können sich ändern, prüfen Sie deshalb die Quellen unten.",
        ],
        links: [
          {
            href: "https://developers.openai.com/api/docs/guides/your-data",
            label: "Datenkontrollen von OpenAI",
            external: true,
          },
          {
            href: "https://docs.cloud.google.com/text-to-speech/docs/data-logging",
            label: "Richtlinie von Google zur Datenprotokollierung",
            external: true,
          },
        ],
      },
      {
        title: "Warnsignale, die Sie meiden sollten",
        bullets: [
          "Die App verlangt Zugriff auf alle Ihre Chats, Ihre Kontakte oder Ihre Benachrichtigungen, nur um eine Sprachnachricht zu übersetzen.",
          "Sie verlangt für eine einfache Übersetzung ein Konto und persönliche Angaben.",
          "Die Datenschutzerklärung fehlt oder bleibt vage, ob Audio gespeichert wird und wer es erhält.",
          "Sie bietet keine Möglichkeit, Ihre Daten zu löschen.",
          "Sie behauptet, völlig offline zu funktionieren, braucht zum Übersetzen aber trotzdem eine Internetverbindung.",
        ],
      },
      {
        title: "Ist es sicher, sensible Nachrichten zu übersetzen?",
        paragraphs: [
          "WhatsApp schützt Ihre Nachrichten innerhalb von WhatsApp mit Ende-zu-Ende-Verschlüsselung. Wenn Sie eine Sprachnachricht mit einer anderen App teilen, verlässt diese Kopie WhatsApp, und die andere App und ihre KI-Anbieter verarbeiten sie. Diese Entscheidung treffen Sie, Nachricht für Nachricht.",
          "Bei sehr Sensiblem wie medizinischen, rechtlichen oder finanziellen Angaben überlegen Sie es sich zweimal, bevor Sie es mit irgendeiner App teilen, und fragen Sie die entscheidenden Details beim Absender noch einmal nach, denn KI-Übersetzung kann Fehler machen.",
        ],
      },
    ],
    faqs: [
      {
        q: "Sind Apps zum Übersetzen von Sprachnachrichten sicher?",
        a: "Sie können es sein, wenn Sie eine wählen, die offen sagt, wohin Ihr Audio geht, es nicht speichert, kein Konto erzwingt und Ihnen das Löschen Ihrer Daten erlaubt. Fast alle senden Audio an einen KI-Dienst im Internet, lesen Sie deshalb zuerst die Datenschutzerklärung.",
      },
      {
        q: "Speichert ReplyLingo meine Sprachnachrichten?",
        a: "Nein. Ihr Audio, Transkript, Ihre Übersetzung und die erzeugte Stimme liegen nur im Arbeitsspeicher, solange Ihre Anfrage verarbeitet wird, und werden nie auf einem ReplyLingo-Server gespeichert. Ihr Verlauf bleibt auf Ihrem Handy.",
      },
      {
        q: "Wer erhält mein Audio, wenn ich ReplyLingo nutze?",
        a: "OpenAI erhält das Audio, um es in Text umzuwandeln und zu übersetzen. Google Cloud erhält nur den übersetzten Text, nie Ihre Aufnahme, um die gesprochene Übersetzung zu erzeugen. Für Sprachen ohne gesprochene Stimme wird nichts an Google gesendet.",
      },
      {
        q: "Hört eine Übersetzer-App meine Chats die ganze Zeit mit?",
        a: "ReplyLingo nicht. Es nimmt nicht im Hintergrund auf und verarbeitet eine Sprachnachricht nur, wenn Sie sie teilen oder eine Antwort aufnehmen. Auf Android fragt es nicht nach Bedienungshilfen oder dem Lesen von Benachrichtigungen.",
      },
      {
        q: "Bricht das Teilen einer Sprachnachricht aus WhatsApp die Verschlüsselung?",
        a: "Die Ende-zu-Ende-Verschlüsselung von WhatsApp schützt die Nachricht innerhalb von WhatsApp. Sobald Sie sich entscheiden, eine Kopie mit einer anderen App zu teilen, verarbeitet diese App die Kopie nach ihrer eigenen Datenschutzerklärung. Teilen Sie deshalb nur, womit Sie sich wohlfühlen.",
      },
      {
        q: "Brauche ich für ReplyLingo ein Konto?",
        a: "Nein. Sie können als Gast fortfahren. Wenn Sie sich mit Apple oder Google anmelden, speichert ReplyLingo Ihre grundlegenden Anmeldedaten; Gäste haben keine.",
      },
      {
        q: "Wie lösche ich meine Daten aus ReplyLingo?",
        a: "Löschen Sie Ihren Verlauf in der App oder löschen Sie die App-Daten bzw. deinstallieren Sie die App, um alles zu entfernen, was auf Ihrem Handy gespeichert ist. Da es keine Serverkopie Ihres Audios, Ihrer Transkripte oder Übersetzungen gibt, gibt es davon nichts zu löschen. Für die Löschung des Kontos folgen Sie den Schritten in der Datenschutzerklärung.",
      },
      {
        q: "Funktioniert ReplyLingo offline?",
        a: "Nicht zum Übersetzen oder Aufnehmen, weil die Verarbeitung online stattfindet. Den Bildschirm Verlauf können Sie offline öffnen und frühere Übersetzungen abspielen, da sie auf Ihrem Handy gespeichert sind.",
      },
    ],
  },
]);
