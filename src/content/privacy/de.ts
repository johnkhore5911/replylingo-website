import type { PrivacyDoc } from "./types";

export const de: PrivacyDoc = {
  "title": "ReplyLingo Datenschutz: Wir speichern deine Stimme nicht",
  "description": "ReplyLingo speichert deine Sprachnachrichten nie dauerhaft, und niemand hört sie an. Was verarbeitet wird, wer es erhält und das Wenige, das wir behalten.",
  "h1": "Datenschutzerklärung",
  "subtitle": "Kurz gesagt: ReplyLingo behält deine Audios, Transkripte und Übersetzungen nicht, und niemand hört deine Sprachnachrichten an. Hier steht genau, was verarbeitet wird, wer es erhält, warum, und das Wenige, das wir behalten.",
  "updated": "Zuletzt aktualisiert: Dezember 2026",
  "languageLabel": "Sprache",
  "notice": "Diese Übersetzung dient deiner Bequemlichkeit. Bei Abweichungen gilt die englische Fassung.",
  "englishLinkLabel": "Englische Fassung lesen",
  "summary": {
    "heading": "Kurz gesagt: Wir speichern deine Stimme nie",
    "points": [
      {
        "lead": "Dein Audio wird nur zum Übersetzen genutzt und danach gelöscht. Niemand hört es an.",
        "body": "Wenn du eine Sprachnachricht teilst oder aufnimmst, geht das Audio über eine verschlüsselte Verbindung an Groq, das es in Text umwandelt (ist Groq nicht verfügbar, übernimmt OpenAI das). Danach übersetzt OpenAI den Text. Niemand bei ReplyLingo hört dein Audio an oder liest deine Nachrichten. Die meisten Sprachnachrichten werden nur im Arbeitsspeicher verarbeitet und nie gespeichert. Dateien über 2 MB werden nur deshalb in einen privaten, verschlüsselten Cloudflare-R2-Speicher hochgeladen, weil sie zu groß für den direkten Versand sind; sie werden gelöscht, sobald die Verarbeitung endet – egal ob erfolgreich oder nicht –, und eine automatische Bereinigung entfernt Übriggebliebenes innerhalb von 1 Tag. Transkript, Übersetzung und erzeugte Stimme werden nie auf unseren Servern gespeichert."
      },
      {
        "lead": "Die Stimme entsteht aus Text, nicht aus deiner Aufnahme.",
        "body": "Nur der übersetzte Text (nie dein Audio) geht an Google Cloud Text-to-Speech oder bei einigen Sprachen wie Persisch, Zulu und Irisch an ElevenLabs, um die gesprochene Übersetzung zu erzeugen, die direkt auf dein Handy zurückgeht."
      },
      {
        "lead": "Dein Verlauf bleibt auf deinem Handy.",
        "body": "Gespräche werden nur auf deinem eigenen Gerät gespeichert. Es gibt keine Kopie auf unseren Servern, also nichts, was wir lesen, verkaufen oder verlieren könnten."
      },
      {
        "lead": "Außer den grundlegenden Anmeldedaten behalten wir nur die Nutzung, um Missbrauch zu verhindern.",
        "body": "Wenn du dich mit Apple oder Google anmeldest, behalten wir deine grundlegenden Anmeldedaten; Gäste haben keine. Darüber hinaus speichern wir nur einen Zähler: deine Konto-ID, wie viele kostenlose Übersetzungen genutzt wurden, deinen Abostatus und eine gehashte Gerätekennung, damit das Gratis-Guthaben nicht missbraucht werden kann. Mehr nicht. Nichts davon enthält Audio, Text oder das, was du gesagt hast. Wenn du dein Konto löschst, entfernen wir es und alles, was damit verbunden ist. Wir behalten nur die gehashte Gerätekennung und ihren Zähler für kostenlose Nutzung, ohne Verbindung zu dir oder deinem Konto, und löschen sie nach 12 Monaten ohne Nutzung. Wenn du uns über „Hilfe & Feedback“ schreibst, speichern wir den Text dieser Unterhaltung (und deine Konto-ID) außerdem 12 Monate lang, damit wir antworten können, und löschen ihn dann automatisch."
      }
    ],
    "transparency": {
      "before": "Der Transparenz halber: Groq, OpenAI, Google und ElevenLabs verarbeiten die Daten, um dir das Ergebnis zu liefern, nach ihren eigenen Bedingungen. ReplyLingo hat bei Groq Zero Data Retention aktiviert, daher speichert Groq weder dein Audio noch dessen Transkript. OpenAI gibt an, seine Modelle nicht mit API-Daten zu trainieren und für die Transkription gesendetes Audio nicht aufzubewahren; zur Übersetzung gesendeter Text kann von OpenAI nach den Standardbedingungen bis zu 30 Tage zur Missbrauchserkennung gespeichert werden. Google gibt an, den an Cloud Text-to-Speech gesendeten Text nicht zu protokollieren. Siehe ",
      "openaiLink": "die Datenkontrollen von OpenAI",
      "between": " und ",
      "googleLink": "die Protokollierungsrichtlinie von Google",
      "after": ". Ihre Praktiken entsprechen ihren eigenen Angaben vom Dezember 2026 und können sich ändern."
    }
  },
  "sections": [
    {
      "title": "Was ReplyLingo verarbeitet",
      "paragraphs": [
        "Nur wenn du eine Übersetzung startest, verarbeitet ReplyLingo die folgenden Dinge. Es nimmt nie im Hintergrund oder ohne dein Zutun auf. Der Mikrofonzugriff wird über dein Betriebssystem angefragt und kann jederzeit in den Geräteeinstellungen entzogen werden."
      ],
      "bullets": [
        "Sprachaufnahmen, die du in ReplyLingo machst, und Audio, das du aus einer anderen App teilst",
        "Das Transkript (der Text) dieses Audios",
        "Der übersetzte Text",
        "Die gesprochene Übersetzung (erzeugte Stimme)"
      ]
    },
    {
      "title": "Wer es erhält",
      "bullets": [
        "Groq: Spracherkennung, wird zuerst verwendet. Erhält dein Audio.",
        "OpenAI: Erkennung der Sprache und Übersetzung. Erhält das Transkript; dein Audio nur, wenn Groq nicht verfügbar ist.",
        "Google Cloud: Sprachausgabe. Erhält nur den übersetzten Text, um das gesprochene Audio zu erzeugen. Bei Sprachen ohne Stimme wird nichts gesendet.",
        "ElevenLabs: Sprachausgabe für einige Sprachen (z. B. Persisch, Zulu und Irisch). Erhält nur den übersetzten Text.",
        "Cloudflare R2: vorübergehender Speicher für Sprachnachrichten über 2 MB. Hält die Audiodatei nur bis zum Ende der Verarbeitung, danach wird sie gelöscht (automatische Bereinigung innerhalb von 1 Tag)."
      ],
      "paragraphs": [
        "Jeder Anbieter verarbeitet die Daten nur, um das Ergebnis deiner Anfrage zurückzugeben, nach seinen eigenen Bedingungen. Kein anderer Dienst erhält deine Aufnahmen, Transkripte oder Übersetzungen."
      ]
    },
    {
      "title": "Was wir speichern und wie lange",
      "bullets": [
        "Transkripte, Übersetzungen und erzeugte Stimme: ReplyLingo speichert sie nicht. Sie liegen nur im Arbeitsspeicher, solange deine Anfrage verarbeitet wird, und werden nie in eine Datenbank geschrieben. Niemand bei ReplyLingo hört dein Audio an oder liest deine Nachrichten.",
        "Sprachnachrichten über 2 MB: liegen nur während der Verarbeitung in einem privaten Cloudflare-R2-Speicher und werden danach sofort gelöscht, egal ob die Verarbeitung erfolgreich war oder nicht. Eine automatische Regel löscht Übriggebliebenes nach 1 Tag. Kleinere Sprachnachrichten werden nie gespeichert.",
        "Gesprächsverlauf: wird nur auf deinem eigenen Gerät gespeichert, bis du ihn löschst, die App-Daten löschst oder die App deinstallierst. Er wird nicht zu ReplyLingo hochgeladen.",
        "Nutzungsdaten (Konto-ID, Übersetzungszähler, Abostatus, eine gehashte Gerätekennung und technische Protokolle, die nur Anbietername, Dauer und Erfolg enthalten): werden gespeichert, um Gratis-Limits durchzusetzen und Missbrauch zu verhindern. Sie enthalten weder Audio noch Text.",
        "Geräte-Datensatz gegen Missbrauch (ein Einweg-Hash einer Gerätekennung, ein Zähler der auf diesem Gerät genutzten kostenlosen Übersetzungen und ob ein einmaliger Aktionsbonus bereits genutzt wurde): wird nur verwendet, um Gratis-Limits durchzusetzen und Missbrauch zu verhindern. Wenn du dein Konto löschst, wird er vom Konto getrennt und ist nicht mehr mit dir verbunden; er wird weder für Werbung oder Tracking verwendet noch weitergegeben. Er wird nach 12 Monaten ohne Nutzung automatisch gelöscht.",
        "Kontodaten (Name und E-Mail aus der Apple- oder Google-Anmeldung, falls du sie nutzt): werden gespeichert, solange dein Konto besteht, und gelöscht, wenn du es löschst.",
        "Das einzige Audio auf ReplyLingo-Servern sind unsere vorab erzeugten Beispielstimmen und der kurze Hinweis „Sent with ReplyLingo“, nie Aufnahmen von Nutzern.",
        "Nachrichten aus „Hilfe & Feedback“ (der Text, den du uns in den Einstellungen sendest, unsere Antworten, deine Konto-ID, App-Version und App-Sprache): werden nur verwendet, um dir zu antworten und Probleme zu beheben, nie für Werbung. Jede Nachricht wird 12 Monate nach dem Verfassen automatisch gelöscht, und alle werden sofort gelöscht, wenn du dein Konto löschst."
      ]
    },
    {
      "title": "Konto und Nutzung",
      "paragraphs": [
        "Du kannst ReplyLingo als Gast nutzen oder dich mit Apple oder Google anmelden. Ein Konto ist nicht erforderlich.",
        "Kostenlose Übersetzungen werden pro Konto und pro Gerät gezählt, damit das Gratis-Guthaben nicht missbraucht werden kann. Dieser Zähler ist alles, was über deine Nutzung gespeichert wird."
      ]
    },
    {
      "title": "Wie deine Daten verwendet werden",
      "bullets": [
        "Sprache in Text umwandeln",
        "Nachrichten zwischen Sprachen übersetzen",
        "Gesprochene Übersetzungen und Antworten erzeugen",
        "Deinen Gesprächsverlauf auf deinem Gerät halten"
      ],
      "paragraphs": [
        "Deine Gespräche werden nie für Werbung, Profilbildung oder sachfremde Zwecke verwendet."
      ]
    },
    {
      "title": "Deine Wahlmöglichkeiten und Einwilligung",
      "paragraphs": [
        "ReplyLingo kann ohne KI-Verarbeitung nicht übersetzen. Mit der Nutzung von Aufnahme, Teilen oder Übersetzen wirst du darüber informiert, dass deine Stimme und dein Text wie oben beschrieben an Groq, OpenAI, Google Cloud und ElevenLabs gesendet werden, allein um die gewünschte Übersetzung oder Sprachausgabe zu erzeugen.",
        "Du behältst die Kontrolle: Es wird nichts an einen KI-Anbieter gesendet, solange du keine Übersetzung startest. Du kannst die Mikrofonberechtigung jederzeit in den Geräteeinstellungen entziehen oder die KI-Funktionen nicht mehr nutzen.",
        "Wenn du die Einwilligung widerrufst, sendet ReplyLingo keine Daten mehr an die KI-Anbieter, und davon abhängige Funktionen (Transkription, Übersetzung, Stimme) sind nicht verfügbar, bis du wieder zustimmst. Der Verlauf auf deinem Gerät bleibt unberührt."
      ]
    },
    {
      "title": "Deine Daten löschen",
      "bullets": [
        "Gesprächsverlauf, Audio, Transkripte und Übersetzungen: lösche deinen Verlauf in der App oder lösche die App-Daten bzw. deinstalliere die App, um alles auf deinem Gerät zu entfernen.",
        "Konto: lösche dein Konto in der App oder schreibe uns an die unten stehende Adresse, um die Löschung deines Kontos und deiner Anmeldedaten zu beantragen."
      ],
      "paragraphs": [
        "Da ReplyLingo keine Kopie deiner Gespräche auf einem Server hält, gibt es keine Gesprächsdaten, die wir löschen könnten. Daten, die Groq, OpenAI, Google Cloud oder ElevenLabs zur Erfüllung einer Anfrage verarbeiten, unterliegen deren eigenen Richtlinien. Große Sprachnachrichten, die vorübergehend in Cloudflare R2 liegen, werden bereits direkt nach der Verarbeitung gelöscht (spätestens nach 1 Tag). Wenn dein Konto gelöscht wird, werden der Kontodatensatz, die Anmeldekennungen, Name, E-Mail und alle von dir gesendeten Rückmeldungen gelöscht. Wir behalten nur den oben beschriebenen Geräte-Datensatz gegen Missbrauch (einen Einweg-Hash einer Gerätekennung und einen Zähler für kostenlose Nutzung, ohne Verbindung zu dir oder deinem Konto), damit durch Löschen und Neuanlegen eines Kontos keine erneute kostenlose Nutzung erlangt werden kann; er wird nach 12 Monaten ohne Nutzung automatisch entfernt."
      ]
    },
    {
      "title": "Analysen",
      "paragraphs": [
        "Wir erheben anonyme Nutzungsstatistiken. Sie enthalten kein Audio, keinen Text und keine Gesprächsinhalte und werden nie für Werbung genutzt. Dazu gehören:"
      ],
      "bullets": [
        "App-Version",
        "Gerätemodell",
        "Absturzprotokolle",
        "Funktionsnutzung"
      ]
    },
    {
      "title": "Abonnements",
      "paragraphs": [
        "Abonnements werden über RevenueCat verwaltet und vom App Store oder Google Play abgerechnet.",
        "RevenueCat verarbeitet den Abostatus, der zur Verwaltung der Käufe nötig ist. ReplyLingo erhält deine Zahlungskartendaten nicht."
      ]
    },
    {
      "title": "Sicherheit",
      "paragraphs": [
        "Wir setzen branchenübliche Sicherheitsmaßnahmen ein. An KI-Anbieter gesendete Daten laufen über verschlüsselte Verbindungen. Das meiste Audio wird nur im Arbeitsspeicher verarbeitet. Sprachnachrichten über 2 MB liegen kurz in einem privaten, verschlüsselten Cloudflare-R2-Speicher, auf den nur unser Server zugreifen kann, und werden gelöscht, sobald die Verarbeitung endet (spätestens nach 1 Tag). Nichts wird in eine Datenbank geschrieben, sodass es keine gespeicherte Aufnahme gibt, die abfließen könnte."
      ]
    },
    {
      "title": "Kinder",
      "paragraphs": [
        "ReplyLingo richtet sich nicht an Kinder unter 13 Jahren."
      ]
    }
  ],
  "contact": {
    "heading": "Kontakt",
    "email": "E-Mail:",
    "phone": "Telefon:"
  }
};
