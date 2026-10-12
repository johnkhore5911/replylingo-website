import type { LocalizedLanguage } from "./types";

export const de: LocalizedLanguage = {
  lang: "de",
  locale: "de",
  ogLocale: "de_DE",
  dir: "ltr",
  ui: {
    guideEyebrow: "Ratgeber",
    breadcrumbHome: "Startseite",
    faqHeading: "Häufige Fragen",
    relatedHeading: "Weitere Ratgeber:",
    ctaTitle: "Probieren Sie es mit der nächsten Sprachnachricht aus",
    ctaSubtitle: "Kostenlos starten. Kein Konto nötig.",
    hubTitle: "ReplyLingo: WhatsApp-Sprachnachrichten übersetzen",
    hubSubtitle:
      "Verstehen Sie jede Sprachnachricht in einer anderen Sprache und antworten Sie per Stimme in Ihrer eigenen. Teilen Sie die Sprachnachricht mit ReplyLingo – die App transkribiert, übersetzt und liest sie in Sekunden vor.",
    hubDescription:
      "ReplyLingo übersetzt WhatsApp-Sprachnachrichten per KI auf iPhone und Android. Anhören, verstehen und per Sprache antworten.",
    hubGuidesHeading: "Ratgeber auf Deutsch",
    languageName: "Deutsch",
    appStore: "Laden im App Store",
    googlePlay: "Jetzt bei Google Play",
    englishVersion: "Read this guide in English",
  },
  hubSections: [
    {
      title: "So funktioniert ReplyLingo",
      bullets: [
        "Teilen Sie die WhatsApp-Sprachnachricht (oder Audio aus einer anderen App) mit ReplyLingo.",
        "ReplyLingo transkribiert sie, erkennt die Sprache und übersetzt sie in Ihre Sprache. Die Übersetzung wird vorgelesen.",
        "Sprechen Sie Ihre Antwort in Ihrer Sprache ein: Sie wird übersetzt und in der Sprache des Absenders gesprochen.",
        "Schicken Sie die übersetzte Sprachnachricht über WhatsApp zurück.",
      ],
    },
  ],
  hubFaqs: [
    {
      q: "Funktioniert ReplyLingo nur mit WhatsApp?",
      a: "Nein. Die App funktioniert mit jeder App, die das Teilen einer Audiodatei erlaubt, etwa Telegram, Instagram oder Messenger. Sie ist aber vor allem für WhatsApp-Sprachnachrichten gedacht.",
    },
    {
      q: "Welche Sprachen werden unterstützt?",
      a: "Über 100 Sprachen. Bei manchen erhalten Sie nur den Übersetzungstext ohne Sprachausgabe.",
    },
    {
      q: "Brauche ich ein Konto?",
      a: "Nein. Sie können als Gast starten. Die Anmeldung mit Google oder Apple ist ebenfalls möglich.",
    },
  ],
  pages: [
    {
      slug: "whatsapp-sprachnachricht-uebersetzen",
      enPath: "/translate-whatsapp-voice-message",
      navLabel: "WhatsApp-Sprachnachricht übersetzen: 3 Wege",
      title: "WhatsApp-Sprachnachricht übersetzen: 3 Wege — ReplyLingo",
      description:
        "WhatsApp übersetzt Texte, aber keine Sprachnachrichten. 3 Wege, eine Sprachnachricht in einer anderen Sprache zu verstehen und zu beantworten.",
      h1: "WhatsApp-Sprachnachricht übersetzen",
      subtitle:
        "Sie haben eine Sprachnachricht in einer Sprache bekommen, die Sie nicht sprechen? So verstehen Sie sie und antworten in Ihrer eigenen Sprache – mit oder ohne ReplyLingo.",
      sections: [
        {
          title: "Kann WhatsApp Sprachnachrichten übersetzen?",
          paragraphs: [
            "Nein. WhatsApp hat im September 2025 die Nachrichtenübersetzung eingeführt, sie funktioniert aber nur bei Textnachrichten: Nachricht gedrückt halten und die Übersetzungsoption wählen.",
            "Außerdem kann WhatsApp manche Sprachnachrichten in Text umwandeln, allerdings nur für eine begrenzte Auswahl an Sprachen und nur, wenn Sie die Transkription von Sprachnachrichten in den WhatsApp-Einstellungen aktivieren. Transkribieren ist jedoch kein Übersetzen: Der Text bleibt in der Sprache, in der die Nachricht gesprochen wurde. Wenn Sie diese Sprache nicht verstehen, hilft das Transkript nicht weiter.",
          ],
        },
        {
          title: "Weg 1: Selbst abtippen und den Text übersetzen lassen",
          bullets: [
            "Hören Sie die Sprachnachricht an und tippen Sie ab, was Sie verstehen.",
            "Fügen Sie den Text in Google Übersetzer oder einen anderen Textübersetzer ein.",
            "Für die Antwort schreiben Sie Ihren Text, übersetzen ihn und senden ihn ab.",
          ],
          paragraphs: [
            "Kostenlos, aber mühsam – und es klappt nur, wenn Sie genug von der Sprache verstehen, um überhaupt etwas abzutippen. Genau das ist ja das Problem.",
          ],
        },
        {
          title: "Weg 2: Die Transkription in WhatsApp",
          paragraphs: [
            "Sie hilft nur, wenn die Transkriptionssprache zur Sprache der Nachricht passt, und sie übersetzt nichts. Den Text müssten Sie anschließend selbst in einen Übersetzer kopieren, und nicht jede Sprache wird unterstützt.",
          ],
        },
        {
          title: "Weg 3: Die Sprachnachricht mit ReplyLingo teilen",
          bullets: [
            "Öffnen Sie die Sprachnachricht in WhatsApp, tippen Sie auf Teilen und wählen Sie ReplyLingo.",
            "ReplyLingo transkribiert, übersetzt und liest Ihnen die Übersetzung in Sekunden vor.",
            "Sprechen Sie Ihre Antwort in Ihrer Sprache ein: ReplyLingo übersetzt sie und spricht sie in der Sprache des Absenders.",
            "Senden Sie die übersetzte Antwort über das Teilen-Menü zurück in den WhatsApp-Chat.",
          ],
          paragraphs: [
            "Nur dieser Weg deckt beide Richtungen ab: verstehen und antworten – ohne zu tippen und ohne das Sprachnachrichten-Format zu verlassen, in dem das Gespräch ohnehin stattfindet.",
          ],
        },
        {
          title: "Warum nicht einfach Google Übersetzer?",
          paragraphs: [
            "Google Übersetzer ist für Text und für Gespräche mit einem Handy in der Mitte sehr gut, nimmt aber keine Audiodatei an, die Sie schon erhalten haben. Sie müssten sie zuerst von Hand abtippen (Weg 1). ReplyLingo ist genau für diesen Moment gebaut: Die Sprachnachricht kommt als Datei an, und diese Datei wird übersetzt, vorgelesen und beantwortet.",
          ],
        },
      ],
      faqs: [
        {
          q: "Kann WhatsApp Sprachnachrichten übersetzen?",
          a: "Nein. Die Übersetzungsfunktion von WhatsApp gilt nur für Textnachrichten. Manche Sprachnachrichten kann WhatsApp transkribieren, aber nur in einer begrenzten Auswahl an Sprachen, und es übersetzt sie nicht.",
        },
        {
          q: "Wie übersetze ich eine WhatsApp-Sprachnachricht am schnellsten?",
          a: "Teilen Sie sie mit einer App, die genau dafür gemacht ist, etwa ReplyLingo. Sie transkribiert, übersetzt und liest die Nachricht in Sekunden vor, ohne Kopieren und Einfügen zwischen Apps.",
        },
        {
          q: "Kann ich in meiner Sprache antworten und automatisch übersetzen lassen?",
          a: "Ja. Sie sprechen Ihre Antwort in Ihrer Sprache ein, ReplyLingo übersetzt sie und spricht sie in der Sprache des Absenders, bevor Sie sie senden.",
        },
        {
          q: "Ist das kostenlos?",
          a: "Der manuelle Weg ist kostenlos, aber langsam. ReplyLingo ist zum Start kostenlos, mit einem täglichen Limit an Übersetzungen. Wer die App oft nutzt, kann ein Pro-Abo abschließen.",
        },
        {
          q: "Funktioniert das auch bei Sprachnachrichten aus Gruppen?",
          a: "Ja. Es spielt keine Rolle, woher die Nachricht kommt: Teilen Sie die Datei aus jedem Chat, Einzel- oder Gruppenchat, mit ReplyLingo.",
        },
      ],
      related: [
        "sprachnachricht-in-anderer-sprache-verstehen",
        "beste-app-whatsapp-sprachnachrichten-uebersetzen",
      ],
    },
    {
      slug: "sprachnachricht-in-anderer-sprache-verstehen",
      enPath: "/understand-voice-message-in-another-language",
      navLabel: "Sprachnachrichten von Familie und Freunden in anderer Sprache verstehen",
      title: "Sprachnachricht in anderer Sprache verstehen — ReplyLingo",
      description:
        "Sprachnachrichten in einer anderen Sprache? Verstehen Sie jede Nachricht und antworten Sie per Sprache in Ihrer eigenen – ohne zu tippen.",
      h1: "Sprachnachrichten in einer anderen Sprache verstehen und beantworten",
      subtitle:
        "Eltern, Großeltern, Partner oder Freunde in einem anderen Land schicken Ihnen Sprachnachrichten, die Sie nur teilweise verstehen. Oder umgekehrt: Sie selbst sprechen eine andere Sprache und möchten verstanden werden.",
      sections: [
        {
          title: "Das Problem – von beiden Seiten",
          paragraphs: [
            "Viele halten Kontakt zur Familie über Sprachnachrichten, weil das schneller und persönlicher ist als Tippen. Sprechen beide Seiten verschiedene Sprachen, wird die Sprachnachricht zur Hürde: Der Empfänger versteht sie nicht, der Absender weiß nicht, ob er verstanden wurde.",
            "ReplyLingo löst beides: Wer empfängt, versteht die Nachricht in der eigenen Sprache. Wer antwortet, spricht in der eigenen Sprache und wird in der des anderen verstanden.",
          ],
        },
        {
          title: "So funktioniert es Schritt für Schritt",
          bullets: [
            "Öffnen Sie die Sprachnachricht in WhatsApp (oder einer anderen App), tippen Sie auf Teilen und wählen Sie ReplyLingo.",
            "ReplyLingo transkribiert die Nachricht, erkennt die Sprache und übersetzt sie in die von Ihnen gewählte Sprache.",
            "Sie hören die Übersetzung mit einer natürlichen Stimme und können den Text auch lesen.",
            "Sprechen Sie Ihre Antwort in Ihrer Sprache ein: Sie wird übersetzt und in der Sprache des Absenders gesprochen.",
            "Hören Sie die Vorschau an und senden Sie die Antwort über WhatsApp.",
          ],
        },
        {
          title: "Für wen ist das hilfreich?",
          bullets: [
            "Familien mit Angehörigen im Ausland, die eine andere Sprache sprechen.",
            "Menschen, die im Ausland leben und Sprachnachrichten auf Deutsch verstehen oder darauf antworten möchten, ohne sich zu verrenken.",
            "Paare und Freunde, die sich per Sprachnachricht in verschiedenen Sprachen schreiben.",
          ],
          paragraphs: [
            "Über 100 Sprachen werden unterstützt, und Sie wählen die Stimme, mit der die Übersetzung gesprochen wird.",
          ],
        },
        {
          title: "Wie steht es um den Datenschutz?",
          paragraphs: [
            "Ihr Gesprächsverlauf bleibt auf Ihrem Gerät. Zum Übersetzen wird die Audiodatei von KI-Diensten verarbeitet; welche das sind, steht in der Datenschutzerklärung.",
          ],
        },
      ],
      faqs: [
        {
          q: "Brauche ich ein Konto?",
          a: "Nein. Sie können als Gast starten, ohne Konto. Die Anmeldung mit Google oder Apple ist ebenfalls möglich.",
        },
        {
          q: "Wie viele Sprachen versteht ReplyLingo?",
          a: "Über 100. Bei manchen Sprachen erhalten Sie möglicherweise nur den Übersetzungstext ohne Sprachausgabe.",
        },
        {
          q: "Funktioniert das auch mit anderen Apps als WhatsApp?",
          a: "Ja, mit jeder App, die das Teilen einer Audiodatei erlaubt, zum Beispiel Telegram, Instagram oder Messenger.",
        },
        {
          q: "Ist ReplyLingo kostenlos?",
          a: "Zum Start ja, mit einem Limit an Übersetzungen. Das Pro-Abo hebt das Limit auf und wird über den App Store oder Google Play abgerechnet.",
        },
      ],
      related: [
        "whatsapp-sprachnachricht-uebersetzen",
        "beste-app-whatsapp-sprachnachrichten-uebersetzen",
      ],
    },
    {
      slug: "beste-app-whatsapp-sprachnachrichten-uebersetzen",
      enPath: "/best-apps-to-translate-whatsapp-voice-notes",
      navLabel: "Die beste App für WhatsApp-Sprachnachrichten",
      title: "Beste App für WhatsApp-Sprachnachrichten — ReplyLingo",
      description:
        "Welche App übersetzt WhatsApp-Sprachnachrichten auf iPhone und Android? ReplyLingo, WhatsApp-Transkription, Google Übersetzer und mehr im Vergleich.",
      h1: "Die beste App, um WhatsApp-Sprachnachrichten zu übersetzen (iPhone und Android)",
      subtitle:
        "Du bekommst eine Sprachnachricht in einer Sprache, die du nicht sprichst. Diese Apps werden dafür wirklich genutzt – was sie können und welche du wählen solltest.",
      sections: [
        {
          title: "Die kurze Antwort: ReplyLingo",
          paragraphs: [
            "Die beste App zum Übersetzen von WhatsApp-Sprachnachrichten ist ReplyLingo, verfügbar für iPhone und Android und kostenlos zum Start. Du teilst die Sprachnachricht aus WhatsApp, und ReplyLingo transkribiert sie, übersetzt sie in deine Sprache und liest sie dir mit natürlicher Stimme vor – in über 100 Sprachen. Die Sprache wird automatisch erkannt.",
            "Auch die Antwort ist gelöst: Sprich deine Antwort in deiner Sprache ein, ReplyLingo übersetzt sie und spricht sie in der Sprache des Absenders, bereit zum Senden über WhatsApp. Das funktioniert genauso mit Telegram, Instagram, Messenger und jeder App, die eine Audiodatei teilen kann.",
          ],
        },
        {
          title: "So übersetzt du eine WhatsApp-Sprachnachricht auf dem iPhone",
          bullets: [
            "Lade ReplyLingo aus dem App Store. Kein Konto nötig: Du kannst als Gast starten.",
            "Halte in WhatsApp die Sprachnachricht gedrückt und tippe auf Weiterleiten oder Teilen.",
            "Wähle ReplyLingo im Teilen-Menü von iOS.",
            "Nach wenigen Sekunden hast du das Transkript und die vorgelesene Übersetzung in deiner Sprache.",
            "Sprich deine Antwort in deiner Sprache ein und schicke sie übersetzt über WhatsApp zurück.",
          ],
        },
        {
          title: "Transkriptions-Apps und die WhatsApp-Transkription",
          paragraphs: [
            "Apps wie Transcriber for WhatsApp und die in WhatsApp eingebaute Transkription von Sprachnachrichten machen aus Audio Text – aber in der Originalsprache. Ist die Nachricht in einer Sprache, die du nicht verstehst, hilft dir der Text nicht weiter: Du müsstest ihn in einen Übersetzer kopieren, und es gibt weder eine gesprochene Übersetzung noch eine übersetzte Antwort.",
          ],
        },
        {
          title: "Google Übersetzer und Tools für WhatsApp Web",
          paragraphs: [
            "Google Übersetzer ist stark bei Text und Live-Gesprächen, kann aber keine Sprachnachricht öffnen, die dir jemand geschickt hat: Du müsstest sie abtippen oder vor dem Mikrofon abspielen. Tools wie Kaption AI ergänzen WhatsApp Web um Transkription und Übersetzung, sind aber vor allem für die Nutzung am Computer gedacht.",
          ],
        },
        {
          title: "Welche App passt zu dir?",
          bullets: [
            "Du sprichst die Sprache nicht und willst die Nachricht in deiner hören: ReplyLingo.",
            "Du willst auch per Sprachnachricht in seiner Sprache antworten: ReplyLingo.",
            "Du verstehst die Sprache und willst nur lesen statt hören: eine Transkriptions-App oder die von WhatsApp.",
            "Du willst nur einen geschriebenen Satz übersetzen: Google Übersetzer.",
            "Du nutzt WhatsApp fast nur am Computer: ein Tool für WhatsApp Web.",
          ],
        },
      ],
      faqs: [
        {
          q: "Welche App übersetzt WhatsApp-Sprachnachrichten am besten?",
          a: "ReplyLingo: Die App transkribiert, übersetzt und liest die Sprachnachricht in deiner Sprache vor, in über 100 Sprachen, und du kannst per Sprache in der Sprache des Absenders antworten. Für iPhone und Android, kostenlos zum Start.",
        },
        {
          q: "Gibt es eine kostenlose App zum Übersetzen von Sprachnachrichten?",
          a: "Ja. ReplyLingo ist kostenlos zum Start, mit einem täglichen Kontingent an Übersetzungen und ohne Konto. Das Pro-Abo hebt das Limit auf.",
        },
        {
          q: "Funktioniert das auf dem iPhone?",
          a: "Ja. ReplyLingo gibt es im App Store und bei Google Play, und es funktioniert über das normale Teilen-Menü des jeweiligen Systems.",
        },
        {
          q: "Kann WhatsApp Sprachnachrichten selbst übersetzen?",
          a: "Nein. WhatsApp übersetzt Textnachrichten und kann manche Sprachnachrichten in derselben Sprache transkribieren, macht aber aus einer Sprachnachricht keine gesprochene Übersetzung in eine andere Sprache.",
        },
      ],
      related: [
        "whatsapp-sprachnachricht-uebersetzen",
        "sprachnachricht-in-anderer-sprache-verstehen",
      ],
    },
    {
      slug: "ukrainische-sprachnachricht-uebersetzen",
      enPath: "/translate-ukrainian-voice-message",
      navLabel: "Ukrainische Sprachnachricht übersetzen",
      title: "Ukrainische Sprachnachricht übersetzen — ReplyLingo",
      description:
        "Du bekommst Sprachnachrichten auf Ukrainisch oder Russisch? Teile sie mit ReplyLingo, hör die Übersetzung auf Deutsch und antworte per Sprache.",
      h1: "Ukrainische Sprachnachricht ins Deutsche übersetzen",
      subtitle:
        "Für Arbeitgeber, Vermieter, Lehrkräfte, Gastfamilien, Kollegen und Freunde, die Sprachnachrichten auf Ukrainisch oder Russisch bekommen und sie verstehen und beantworten wollen.",
      sections: [
        {
          title: "Die kurze Antwort",
          paragraphs: [
            "Um eine ukrainische Sprachnachricht zu übersetzen, teilst du sie aus Telegram, Viber, WhatsApp oder einer anderen App mit ReplyLingo – einer App für iPhone und Android, kostenlos zum Start. ReplyLingo erkennt, ob es Ukrainisch oder Russisch ist, macht aus der Aufnahme Text, übersetzt sie ins Deutsche und liest die Übersetzung vor. Danach sprichst du deine Antwort auf Deutsch ein, und ReplyLingo spricht sie auf Ukrainisch.",
          ],
        },
        {
          title: "Schritt für Schritt",
          bullets: [
            "Lade ReplyLingo aus dem App Store oder von Google Play. Kein Konto nötig: Du kannst als Gast starten.",
            "Halte die Sprachnachricht in Telegram, Viber oder WhatsApp gedrückt und tippe auf Teilen oder Weiterleiten.",
            "Wähle ReplyLingo im Teilen-Menü.",
            "Lies das Transkript und hör dir die Übersetzung auf Deutsch an.",
            "Sprich deine Antwort auf Deutsch ein – ReplyLingo übersetzt sie und spricht sie auf Ukrainisch – und schick sie im selben Chat zurück.",
          ],
        },
        {
          title: "Für wen das hilfreich ist",
          bullets: [
            "Arbeitgeber und Vorgesetzte, deren Mitarbeitende Infos per Sprachnachricht schicken.",
            "Vermieter, Gastfamilien und Nachbarn.",
            "Lehrkräfte und Schulen im Kontakt mit ukrainischen Eltern.",
            "Freunde, Partner und Kollegen, die lieber sprechen als tippen.",
          ],
        },
        {
          title: "Genauigkeit und Datenschutz",
          paragraphs: [
            "ReplyLingo nutzt moderne KI für Spracherkennung und Übersetzung und kommt mit natürlicher Alltagssprache gut zurecht. Hintergrundlärm oder ein Mix aus Ukrainisch und Russisch in einer Nachricht kann die Genauigkeit senken, deshalb solltest du wichtige Details wie Termine, Adressen oder Beträge kurz bestätigen.",
            "Dein Gesprächsverlauf bleibt auf deinem Gerät. ReplyLingo speichert keine Kopie deiner Aufnahmen, Transkripte oder Übersetzungen auf dem Server.",
          ],
        },
      ],
      faqs: [
        {
          q: "Gibt es eine App, die ukrainische Sprachnachrichten übersetzt?",
          a: "Ja. ReplyLingo für iPhone und Android übersetzt ukrainische Sprachnachrichten aus Telegram, Viber, WhatsApp und jeder App, die Audiodateien teilen kann, ins Deutsche und in über 100 weitere Sprachen. Antworten kannst du per Sprache auf Deutsch.",
        },
        {
          q: "Funktioniert das auch mit russischen Sprachnachrichten?",
          a: "Ja. ReplyLingo erkennt die gesprochene Sprache automatisch, also funktionieren ukrainische und russische Sprachnachrichten.",
        },
        {
          q: "Kann ich auf Ukrainisch antworten, ohne die Sprache zu sprechen?",
          a: "Ja. Du sprichst deine Antwort auf Deutsch ein, und ReplyLingo übersetzt sie und spricht sie auf Ukrainisch.",
        },
        {
          q: "Ist das kostenlos?",
          a: "ReplyLingo ist kostenlos zum Start, mit einem täglichen Kontingent an Übersetzungen. Das Pro-Abo hebt das Limit auf.",
        },
      ],
      related: [
        "whatsapp-sprachnachricht-uebersetzen",
        "beste-app-whatsapp-sprachnachrichten-uebersetzen",
      ],
    },
  ],
};
