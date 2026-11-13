import type { LocalizedPage } from "../types";

// SEO-Batch 2 (Oktober 2026): Plattform-Seiten und lokale Versionen von drei englischen Ratgebern.
// Nativ geschrieben, nicht Wort für Wort übersetzt.
const WA = "/de/whatsapp-sprachnachricht-uebersetzen";
const REPLY = "/de/auf-sprachnachricht-in-anderer-sprache-antworten";
const links = (...extra: { href: string; label: string }[]) => [
  { href: WA, label: "WhatsApp-Sprachnachricht übersetzen" },
  { href: REPLY, label: "Auf eine Sprachnachricht in einer anderen Sprache antworten" },
  ...extra,
];

export const deBatch2: LocalizedPage[] = [
  {
    slug: "instagram-sprachnachricht-uebersetzen",
    enPath: "/translate-instagram-voice-message",
    navLabel: "Instagram-Sprachnachricht übersetzen",
    title: "Instagram-Sprachnachricht übersetzen (DM) — ReplyLingo",
    description:
      "Instagram wandelt Sprachnachrichten in Text um, übersetzt sie aber nicht. Was wirklich geht und wie du sie mit ReplyLingo übersetzt.",
    h1: "Instagram-Sprachnachricht übersetzen",
    subtitle:
      "Instagram kann den Text einer Sprachnachricht in deinen DMs anzeigen, aber nur in der gesprochenen Sprache. Das bietet die App, und so kommst du an eine Übersetzung.",
    lastUpdated: "Zuletzt aktualisiert: Oktober 2026",
    note: "Nach dem Instagram-Hilfebereich, Stand Oktober 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "So übersetzt du eine Instagram-Sprachnachricht mit ReplyLingo",
      steps: [
        "Installiere ReplyLingo aus dem App Store oder von Google Play und starte als Gast.",
        "Bitte den Absender, die Sprachnachricht per WhatsApp oder Telegram noch einmal zu schicken, oder spiele sie in Instagram laut ab.",
        "Beim Abspielen nimmst du sie an einem ruhigen Ort mit Sprachmemos auf dem iPhone oder mit dem Diktiergerät unter Android auf.",
        "Öffne die Nachricht oder Aufnahme, tippe auf Teilen und wähle ReplyLingo.",
        "Lies die Übersetzung, hör sie dir in deiner Sprache an und nimm bei Bedarf eine Antwort auf.",
      ],
    },
    sections: [
      {
        title: "Kurze Antwort",
        paragraphs: [
          "Ja, aber über einen Umweg. Instagram übersetzt Sprachnachrichten nicht selbst, und im Hilfebereich ist keine Schaltfläche zum Speichern oder Teilen einer empfangenen Sprachnachricht beschrieben, daher braucht ReplyLingo das Audio als Datei. Lass sie dir per WhatsApp oder Telegram noch einmal schicken oder nimm die Sprachnachricht mit dem Diktiergerät auf, während sie läuft, und teile die Aufnahme.",
        ],
      },
      {
        title: "Was Instagram mit Sprachnachrichten macht",
        bullets: [
          "Transkription: Unter der Sprachnachricht gibt es eine Schaltfläche für die Transkription (in der englischen Version „View transcription“). Sie zeigt den Text in der gesprochenen Sprache.",
          "Übersetzung: Die Übersetzen-Funktion (Nachricht gedrückt halten) beschreibt Instagram für Textnachrichten auf iPhone und Android. Von Sprachnachrichten steht dort nichts.",
          "Speichern oder Teilen: Im Hilfebereich haben wir keine Möglichkeit gefunden, eine empfangene Sprachnachricht zu speichern oder an eine andere App zu schicken. Browser-Erweiterungen und „Downloader“ aus dem Netz sind keine Instagram-Funktion, deshalb empfehlen wir sie nicht.",
        ],
      },
      {
        title: "Auf dem iPhone: Sprachnachricht beim Abspielen aufnehmen",
        numbered: true,
        bullets: [
          "Öffne den Instagram-Chat und spiele die Sprachnachricht laut ab.",
          "Nimm sie mit der App Sprachmemos (Voice Memos) in einem ruhigen Raum auf, das iPhone nah am Lautsprecher.",
          "Tippe in Sprachmemos auf die Aufnahme, dann auf die Schaltfläche Mehr und auf Teilen.",
          "Wähle ReplyLingo und warte ein paar Sekunden auf Text und Übersetzung.",
        ],
      },
      {
        title: "Unter Android: Sprachnachricht beim Abspielen aufnehmen",
        numbered: true,
        bullets: [
          "Spiele die Sprachnachricht in Instagram laut ab.",
          "Nimm sie in einer ruhigen Umgebung mit dem Diktiergerät des Handys auf, etwa Google Recorder oder Samsung Voice Recorder, oder mit einem zweiten Handy.",
          "Halte die Aufnahme gedrückt und tippe auf Teilen (in Google Recorder: Datei teilen, dann Audio).",
          "Wähle ReplyLingo. Die Übersetzung kommt nach wenigen Sekunden.",
        ],
      },
      {
        title: "Am einfachsten: noch einmal schicken lassen",
        paragraphs: [
          "Nutzt dein Gegenüber auch WhatsApp oder Telegram, bitte um dieselbe Nachricht dort. Dann genügt es, sie gedrückt zu halten, auf Teilen zu tippen und ReplyLingo zu wählen, und die Qualität ist besser als bei einer Aufnahme vom Lautsprecher.",
        ],
      },
      {
        title: "Was das nicht löst",
        bullets: [
          "Eine Aufnahme vom Lautsprecher fängt Raumgeräusche ein, daher können Namen, Zahlen und Adressen falsch ankommen. Wichtige Details klärst du mit dem Absender.",
          "ReplyLingo funktioniert am besten mit Aufnahmen von etwa drei Minuten. Längere Dateien werden auf drei Minuten gekürzt oder je nach Format abgelehnt.",
          "Die Transkription von Instagram allein hilft dir nicht, wenn du die Sprache nicht liest.",
          "Nimm nur Gespräche auf, an denen du selbst beteiligt bist, und gib fremde Sprachnachrichten nicht weiter.",
        ],
      },
      {
        title: "Wie es weitergeht",
        paragraphs: [
          "Hast du die Nachricht verstanden, antworte per Stimme in deiner Sprache und schick die Übersetzung zurück.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Kann Instagram Sprachnachrichten übersetzen?",
        a: "Eine solche Funktion haben wir nicht gefunden. Die Übersetzen-Funktion ist für Textnachrichten beschrieben; bei Sprachnachrichten bietet Instagram eine Transkription in der Originalsprache.",
      },
      {
        q: "Wandelt Instagram Sprachnachrichten in Text um?",
        a: "Ja. Unter der Sprachnachricht erscheint eine Schaltfläche für die Transkription. Der Text ist in derselben Sprache wie das Audio, eine Sprachliste nennt der Hilfebereich nicht.",
      },
      {
        q: "Kann ich eine Instagram-Sprachnachricht herunterladen oder speichern?",
        a: "Der Instagram-Hilfebereich beschreibt das für empfangene Nachrichten nicht. Am sichersten ist es, den Absender zu bitten, sie per WhatsApp oder Telegram zu schicken.",
      },
      {
        q: "Reicht eine Aufnahme vom Lautsprecher zum Übersetzen?",
        a: "Meist ja, wenn es ruhig ist und du nah an der Quelle bist. Die Genauigkeit ist geringer als bei einer direkt geteilten Datei.",
      },
      {
        q: "Funktioniert das auf iPhone und Android?",
        a: "Ja. ReplyLingo gibt es im App Store und bei Google Play, und das Audio kommt über das normale Teilen-Menü an.",
      },
    ],
    related: [
      "sprachnachricht-uebersetzen",
      "whatsapp-sprachnachricht-uebersetzen",
      "messenger-sprachnachricht-uebersetzen",
      "sprachmemo-audiodatei-uebersetzen",
    ],
  },
  {
    slug: "messenger-sprachnachricht-uebersetzen",
    enPath: "/translate-messenger-voice-message",
    navLabel: "Messenger-Sprachnachricht übersetzen",
    title: "Messenger-Sprachnachricht übersetzen — ReplyLingo",
    description:
      "Messenger wandelt Sprachnachrichten nur in der Originalsprache in Text um. Was es bietet und wie du sie mit ReplyLingo übersetzt.",
    h1: "Facebook-Messenger-Sprachnachricht übersetzen",
    subtitle:
      "Messenger hat eine Transkriptions-Funktion, übersetzt aber nicht. Das deckt sie ab, und so verstehst du eine Sprachnachricht in einer fremden Sprache.",
    lastUpdated: "Zuletzt aktualisiert: Oktober 2026",
    note: "Nach der Messenger-Hilfe, Stand Oktober 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "So übersetzt du eine Messenger-Sprachnachricht mit ReplyLingo",
      steps: [
        "Installiere ReplyLingo aus dem App Store oder von Google Play und starte als Gast.",
        "Bitte den Absender, die Sprachnachricht per WhatsApp oder Telegram oder als Audiodatei noch einmal zu schicken.",
        "Geht das nicht, spiel die Sprachnachricht in Messenger ab und nimm sie an einem ruhigen Ort mit dem Diktiergerät auf.",
        "Tippe bei Nachricht oder Aufnahme auf Teilen und wähle ReplyLingo.",
        "Lies die Übersetzung, hör sie dir an und nimm bei Bedarf eine Antwort auf.",
      ],
    },
    sections: [
      {
        title: "Kurze Antwort",
        paragraphs: [
          "Ja, aber über einen Umweg. Messenger kann eine empfangene Sprachnachricht in Text umwandeln (gedrückt halten und die Transkriptions-Option wählen), übersetzt sie aber nicht, und die Hilfe beschreibt keinen Weg, sie zu speichern oder an andere Apps zu teilen. Für die Übersetzung mit ReplyLingo brauchst du das Audio als Datei: lass es dir per WhatsApp oder Telegram schicken oder nimm es mit dem Diktiergerät beim Abspielen auf.",
        ],
      },
      {
        title: "Was Messenger mit Sprachnachrichten macht",
        bullets: [
          "Transkription: Halte eine empfangene Sprachnachricht gedrückt und wähle die Transkriptions-Option (englisch „Transcribe“). Der Text erscheint unter der Nachricht und ist nur für dich sichtbar. Die Funktion wird schrittweise ausgerollt und fehlt vielleicht noch bei dir.",
          "Sprachen: Die Liste in der Messenger-Hilfe nennt unter anderem Deutsch, Englisch, Französisch, Italienisch, Spanisch, Portugiesisch, Polnisch, Türkisch, Niederländisch und Russisch. Ukrainisch stand bei unserer Prüfung nicht darauf.",
          "Datenschutz: Meta gibt an, dass die transkribierte Sprachnachricht an Meta weitergegeben wird, auch in Ende-zu-Ende-verschlüsselten Chats.",
          "Weiterleiten: Nachricht gedrückt halten, More und dann Forward (Weiterleiten) wählen. Das schickt sie nur in einen anderen Messenger-Chat und liefert dir keine Audiodatei.",
          "Auf dem Handy speichern: Einen Artikel der Messenger-Hilfe zum Speichern einer empfangenen Sprachnachricht haben wir nicht gefunden.",
        ],
      },
      {
        title: "Auf dem iPhone",
        numbered: true,
        bullets: [
          "Spiele die Sprachnachricht in Messenger laut ab.",
          "Nimm sie mit der App Sprachmemos (Voice Memos) in einem ruhigen Raum auf.",
          "Tippe in Sprachmemos auf die Aufnahme, auf Mehr und auf Teilen.",
          "Wähle ReplyLingo. Nach wenigen Sekunden siehst du Text und Übersetzung.",
        ],
      },
      {
        title: "Unter Android",
        numbered: true,
        bullets: [
          "Spiele die Sprachnachricht in Messenger laut ab.",
          "Nimm sie mit einer Aufnahme-App wie Google Recorder oder Samsung Voice Recorder auf.",
          "Halte die Aufnahme gedrückt und tippe auf Teilen (in Google Recorder: Datei teilen, dann Audio).",
          "Wähle ReplyLingo, um Transkription und Übersetzung zu bekommen.",
        ],
      },
      {
        title: "Grenzen",
        bullets: [
          "Aufnehmen vom Lautsprecher bringt Rauschen mit; Zahlen, Namen und Adressen solltest du beim Absender gegenprüfen.",
          "Dateien über etwa drei Minuten werden auf drei Minuten gekürzt oder je nach Format abgelehnt.",
          "Auf dem iPhone nimmt ReplyLingo jeweils eine Datei entgegen.",
          "Audionachrichten sind in Messenger nicht für jedes Konto verfügbar, daher können die Schritte auf deinem Handy abweichen.",
        ],
      },
      {
        title: "Transkription oder Übersetzung?",
        paragraphs: [
          "Wenn du die Sprache deines Gegenübers lesen kannst, reicht dir vielleicht die Transkription von Messenger. Wenn nicht, hilft dir ein Text in derselben Sprache kaum. ReplyLingo schreibt das Gesagte auf, übersetzt es in deine Sprache und liest es vor, und macht aus deiner Antwort eine Sprachnachricht in der Sprache des Absenders.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Übersetzt Messenger Sprachnachrichten?",
        a: "Nein. Messenger wandelt Sprachnachrichten in einigen Sprachen in Text um, die Hilfe beschreibt aber keine Übersetzung. Der Text ist in der Sprache des Audios.",
      },
      {
        q: "Wo ist die Transkriptions-Schaltfläche in Messenger?",
        a: "Halte eine empfangene Sprachnachricht gedrückt und wähle die Transkriptions-Option. Meta schreibt, die Funktion werde schrittweise eingeführt und unterstütze nicht alle Sprachen.",
      },
      {
        q: "Kann ich eine Messenger-Sprachnachricht speichern?",
        a: "Einen solchen Hilfeartikel haben wir nicht gefunden. Weiterleiten lässt die Nachricht in Messenger. Am sichersten: über eine andere App erneut schicken lassen oder die Wiedergabe aufnehmen.",
      },
      {
        q: "Unterstützt die Messenger-Transkription Deutsch?",
        a: "Ja, Deutsch steht auf der Sprachliste der Messenger-Hilfe, auch wenn die Funktion nicht für alle verfügbar ist.",
      },
      {
        q: "Ist das privat?",
        a: "Dein Verlauf bleibt auf deinem Gerät, und ReplyLingo speichert keine Kopien auf Servern. Das Audio geht nur für die Dauer der Verarbeitung an OpenAI und Google Cloud.",
      },
    ],
    related: [
      "sprachnachricht-uebersetzen",
      "whatsapp-sprachnachricht-uebersetzen",
      "instagram-sprachnachricht-uebersetzen",
      "viber-sprachnachricht-uebersetzen",
    ],
  },
  {
    slug: "viber-sprachnachricht-uebersetzen",
    enPath: "/translate-viber-voice-message",
    navLabel: "Viber-Sprachnachricht übersetzen",
    title: "Viber-Sprachnachricht übersetzen — ReplyLingo",
    description:
      "Viber übersetzt Text, aber keine Sprachnachrichten. So holst du eine Sprachnachricht aus Viber und übersetzt sie mit ReplyLingo.",
    h1: "Viber-Sprachnachricht übersetzen",
    subtitle:
      "Viber ist in Osteuropa weit verbreitet, hat aber keine Schaltfläche zum Übersetzen von Sprachnachrichten. Das bietet es, und so kommst du trotzdem weiter.",
    lastUpdated: "Zuletzt aktualisiert: Oktober 2026",
    note: "Nach der Viber-Hilfe, Stand Oktober 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "So übersetzt du eine Viber-Sprachnachricht mit ReplyLingo",
      steps: [
        "Installiere ReplyLingo aus dem App Store oder von Google Play und starte als Gast.",
        "Hol das Audio aus Viber: Lass es dir per WhatsApp oder Telegram erneut schicken oder such die Datei im Medienordner von Viber am Computer.",
        "Bring die Datei aufs Handy, zum Beispiel per E-Mail oder Cloud.",
        "Öffne die Datei, tippe auf Teilen und wähle ReplyLingo.",
        "Lies die Transkription, hör die Übersetzung an und nimm bei Bedarf eine Antwort auf.",
      ],
    },
    sections: [
      {
        title: "Kurze Antwort",
        paragraphs: [
          "Ja, aber über einen Umweg. Viber übersetzt Textnachrichten, keine Sprachnachrichten, und die Viber-Hilfe kennt am Handy keine Option zum Speichern oder Teilen einer Sprachnachricht. Am sichersten lässt du sie dir per WhatsApp oder Telegram erneut schicken oder kopierst die Datei aus dem Medienordner von Viber am Computer und teilst sie mit ReplyLingo.",
        ],
      },
      {
        title: "Was Viber mit Sprachnachrichten macht",
        bullets: [
          "Übersetzung: Nachricht gedrückt halten und die Übersetzungs-Option wählen. Viber schreibt, dass nur du die Übersetzung siehst, erwähnt aber keine Sprachnachrichten.",
          "Sprache zu Text: Abonnenten von Viber Plus können eine empfangene Sprachnachricht über das Symbol in der Sprechblase transkribieren. Laut Viber bisher nur unter iOS, mit Internetverbindung, bis 7.000 Zeichen und in den Sprachen der iOS-Diktierfunktion. Der Text bleibt in der Originalsprache.",
          "Menü am Handy: Die Viber-Hilfe nennt Optionen wie Antworten, Kopieren, Weiterleiten, Übersetzen, Anheften und Löschen. Herunterladen und Speichern unter (Download, Save as) sind für Viber am Computer beschrieben.",
          "Am Computer: Viber gibt an, dass empfangene Fotos, Videos und Sprachnachrichten in einem Ordner gespeichert werden, den die Einstellungen anzeigen. Nicht geöffnete Dateien werden nach 14 Tagen gelöscht.",
        ],
      },
      {
        title: "Weg 1: die Datei aus Viber am Computer",
        numbered: true,
        bullets: [
          "Öffne Viber am Computer und spiele die Sprachnachricht ab, damit sie geladen wird.",
          "Sieh in den Viber-Einstellungen nach, welcher Medienordner angezeigt wird, und such dort die neue Datei.",
          "Schick die Datei per E-Mail oder Cloud aufs Handy und öffne sie.",
          "Tippe auf Teilen und wähle ReplyLingo.",
        ],
      },
      {
        title: "Weg 2: über eine andere App schicken lassen",
        numbered: true,
        bullets: [
          "Bitte dein Gegenüber, dieselbe Sprachnachricht per WhatsApp oder Telegram oder als Audiodatei zu schicken.",
          "Halte die Nachricht gedrückt, tippe auf Teilen und wähle ReplyLingo.",
        ],
      },
      {
        title: "Weg 3: die Wiedergabe aufnehmen",
        numbered: true,
        bullets: [
          "Spiele die Sprachnachricht in Viber laut ab.",
          "Nimm sie mit Sprachmemos (Voice Memos) auf dem iPhone oder mit Google Recorder oder Samsung Voice Recorder unter Android auf.",
          "Öffne die Aufnahme, tippe auf Teilen (in Sprachmemos zuerst auf Mehr) und wähle ReplyLingo.",
        ],
      },
      {
        title: "Ein typischer Fall: Kollegin aus der Ukraine oder Bulgarien",
        paragraphs: [
          "Du arbeitest in Deutschland, und eine Kollegin aus der Ukraine oder Bulgarien schickt dir Viber-Sprachnachrichten in ihrer Sprache. Die Transkription von Viber Plus würde nur ukrainischen oder bulgarischen Text liefern. Mit dem Audio in ReplyLingo bekommst du Text, Übersetzung ins Deutsche und eine Antwort, die du auf Deutsch sprichst und die bei ihr in ihrer Sprache ankommt.",
        ],
      },
      {
        title: "Was nicht funktioniert",
        bullets: [
          "Viber dokumentiert das Audioformat seiner Sprachnachrichten nicht. Öffnet ReplyLingo die Datei vom Computer nicht, nimm Weg 2 oder 3.",
          "Aufnahmen vom Lautsprecher fangen Rauschen ein: Namen, Beträge und Daten solltest du beim Absender gegenprüfen.",
          "ReplyLingo arbeitet mit Clips von etwa drei Minuten; längere werden gekürzt oder abgelehnt.",
          "Sprache zu Text in Viber Plus ist kostenpflichtig, nicht in jedem Land verfügbar und übersetzt nicht.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Kann Viber Sprachnachrichten übersetzen?",
        a: "Viber hat eine Übersetzungsoption für Nachrichten, aber die Hilfe sagt nicht, dass sie bei Sprachnachrichten funktioniert. Viber Plus bietet unter iOS eine Transkription in der Originalsprache.",
      },
      {
        q: "Wandelt Viber Sprachnachrichten in Text um?",
        a: "Ja, als Funktion von Viber Plus und laut Hilfe bisher nur unter iOS. Du tippst das Symbol in der Sprechblase an. Es braucht Internet, das Limit liegt bei 7.000 Zeichen.",
      },
      {
        q: "Kann ich eine Viber-Sprachnachricht speichern?",
        a: "Am Handy zeigt die Viber-Hilfe keine Speicher-Option für Sprachnachrichten. Am Computer landen empfangene Sprachnachrichten in einem Ordner, den die Einstellungen anzeigen.",
      },
      {
        q: "Versteht ReplyLingo Ukrainisch oder Bulgarisch?",
        a: "ReplyLingo unterstützt mehr als 100 Sprachen und erkennt die Sprache des Audios selbst. Die gesprochene Antwort gibt es in 55 davon; bei den übrigen bekommst du den Text der Übersetzung.",
      },
      {
        q: "Ist das privat?",
        a: "Dein Verlauf bleibt auf deinem Gerät, und ReplyLingo speichert keine Kopien auf Servern. Das Audio geht nur für die Verarbeitung an OpenAI und Google Cloud. Eine Kopie der Sprachnachricht auf Handy oder Computer liegt außerhalb von Viber.",
      },
    ],
    related: [
      "sprachnachricht-uebersetzen",
      "whatsapp-sprachnachricht-uebersetzen",
      "signal-sprachnachricht-uebersetzen",
      "telegram-sprachnachricht-uebersetzen",
    ],
  },
  {
    slug: "signal-sprachnachricht-uebersetzen",
    enPath: "/translate-signal-voice-message",
    navLabel: "Signal-Sprachnachricht übersetzen",
    title: "Signal-Sprachnachricht übersetzen — ReplyLingo",
    description:
      "Signal lässt dich Sprachnachrichten speichern, übersetzt sie aber nicht. Speichere sie und teile sie mit ReplyLingo, um sie in deiner Sprache zu hören.",
    h1: "Signal-Sprachnachricht übersetzen",
    subtitle:
      "Signal hat keine Übersetzen-Schaltfläche, lässt dich aber den Ton speichern. Hier die genauen Schritte für iPhone und Android und ein Hinweis zum Datenschutz.",
    lastUpdated: "Zuletzt aktualisiert: Oktober 2026",
    note: "Nach der Signal-Hilfe, Stand Oktober 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "So übersetzt du eine Signal-Sprachnachricht mit ReplyLingo",
      steps: [
        "Installiere ReplyLingo aus dem App Store oder von Google Play und starte als Gast.",
        "Öffne in Signal den Chat, tippe auf den Kontaktnamen und geh in die Medienliste, auf den Audio-Tab.",
        "Wähle die Sprachnachricht und speichere sie: auf dem iPhone mit dem Teilen-Symbol und Save Audio, unter Android mit den drei Punkten und Save.",
        "Öffne die gespeicherte Datei in der Dateien-App, tippe auf Teilen und wähle ReplyLingo.",
        "Lies die Transkription, hör die Übersetzung an und nimm bei Bedarf eine Antwort auf.",
      ],
    },
    sections: [
      {
        title: "Kurze Antwort",
        paragraphs: [
          "Ja. Signal übersetzt Sprachnachrichten nicht selbst, aber du kannst den Ton aus der Medienliste des Chats speichern und die Datei dann mit ReplyLingo teilen. Auf dem iPhone geht das über das Teilen-Symbol und Save Audio, unter Android über das Drei-Punkte-Menü und Save.",
        ],
      },
      {
        title: "Was Signal bei Sprachnachrichten bietet",
        paragraphs: [
          "Die Signal-Hilfe erklärt, wie man Medien und Dateien ansieht und speichert, auch Sprachnachrichten. Eine eingebaute Transkription oder Übersetzung von Sprachnachrichten nennt sie nicht, also musst du zuerst den Ton aus der App holen.",
        ],
      },
      {
        title: "Auf dem iPhone",
        numbered: true,
        bullets: [
          "Öffne den Chat und tippe auf den Kontaktnamen, um die Chat-Einstellungen zu öffnen.",
          "Wähle All Media und den Tab Audio.",
          "Wähle die Sprachnachricht, tippe auf das Teilen-Symbol und dann auf Save Audio. Schneller: Nachricht im Chat gedrückt halten, Teilen-Symbol antippen und Save Items wählen.",
          "Öffne das gespeicherte Audio in der Dateien-App, tippe auf Teilen und wähle ReplyLingo.",
        ],
      },
      {
        title: "Unter Android",
        numbered: true,
        bullets: [
          "Öffne den Chat, tippe auf den Kontaktnamen und dann auf Shared media.",
          "Geh zu Audio und öffne die Sprachnachricht.",
          "Tippe auf die drei Punkte und dann auf Save.",
          "Öffne die gespeicherte Datei in deiner Dateien-App, tippe auf Teilen und wähle ReplyLingo.",
        ],
      },
      {
        title: "Ein Wort zum Datenschutz",
        paragraphs: [
          "Signal-Chats sind Ende-zu-Ende-verschlüsselt. Eine gespeicherte Sprachnachricht ist eine normale Datei auf dem Handy außerhalb von Signal, und wenn du sie mit ReplyLingo teilst, geht der Ton für Transkription und Übersetzung an OpenAI und Google Cloud. ReplyLingo speichert danach keine Kopie auf Servern, und dein Verlauf bleibt auf dem Gerät. Ist der Inhalt sehr sensibel, überleg es dir vor dem Teilen gut.",
        ],
      },
      {
        title: "Was nicht funktioniert",
        bullets: [
          "Signal nennt das Format der gespeicherten Audiodatei nicht. Lässt sich die Datei nicht öffnen, bitte um die Nachricht per WhatsApp oder Telegram.",
          "ReplyLingo arbeitet mit Clips von etwa drei Minuten; längere werden gekürzt oder abgelehnt.",
          "Auf dem iPhone nimmt die App jeweils eine Datei entgegen.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Übersetzt Signal Sprachnachrichten?",
        a: "Nein. Die Signal-Hilfe beschreibt weder Übersetzung noch Transkription von Sprachnachrichten. Speichere den Ton und übersetze ihn mit ReplyLingo.",
      },
      {
        q: "Wie speichere ich eine Sprachnachricht in Signal?",
        a: "iPhone: Chat-Einstellungen, All Media, Audio, auswählen, Teilen-Symbol und Save Audio. Android: Kontaktname, Shared media, Audio, öffnen, drei Punkte und Save.",
      },
      {
        q: "Ist es sicher, private Signal-Chats zu übersetzen?",
        a: "Eine gespeicherte Sprachnachricht liegt außerhalb der Signal-Verschlüsselung, und der Ton geht für die Übersetzung an OpenAI und Google Cloud. Teile nichts, was nicht so verarbeitet werden soll.",
      },
      {
        q: "Kann ich per Stimme in der Sprache des anderen antworten?",
        a: "Ja. Nimm deine Antwort in ReplyLingo auf, hör dir die übersetzte Vorschau an und teile das Audio im Signal-Chat.",
      },
    ],
    related: [
      "sprachnachricht-uebersetzen",
      "whatsapp-sprachnachricht-uebersetzen",
      "telegram-sprachnachricht-uebersetzen",
      "sprachmemo-audiodatei-uebersetzen",
    ],
  },
  {
    slug: "sprachmemo-audiodatei-uebersetzen",
    enPath: "/translate-audio-file-or-voice-memo",
    navLabel: "Sprachmemo oder Audiodatei übersetzen",
    title: "Sprachmemo oder Audiodatei übersetzen — ReplyLingo",
    description:
      "Übersetze ein kurzes Sprachmemo, eine Aufnahme oder eine Audiodatei aus einer E-Mail auf iPhone und Android. Formate und Grenzen.",
    h1: "Sprachmemo oder Audiodatei übersetzen",
    subtitle:
      "Eine Aufnahme aus Sprachmemos, vom Diktiergerät, ein E-Mail-Anhang oder eine Datei auf dem Handy lässt sich direkt mit ReplyLingo teilen. So geht's, und das sind die Grenzen.",
    lastUpdated: "Zuletzt aktualisiert: Oktober 2026",
    note: "Nach den Hilfeseiten von Apple, Google und Samsung, Stand Oktober 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "So übersetzt du eine Aufnahme oder Audiodatei mit ReplyLingo",
      steps: [
        "Installiere ReplyLingo aus dem App Store oder von Google Play und starte als Gast.",
        "Such die Aufnahme: in Sprachmemos oder Dateien auf dem iPhone, in deiner Aufnahme-App oder Dateien unter Android.",
        "Tippe auf Teilen und wähle ReplyLingo. Auf dem iPhone jeweils eine Datei.",
        "Warte ein paar Sekunden auf Spracherkennung, Transkription und Übersetzung.",
        "Lies den Text, hör die Übersetzung an und nimm bei Bedarf eine Antwort auf.",
      ],
    },
    sections: [
      {
        title: "Kurze Antwort",
        paragraphs: [
          "Ja. Öffne die Aufnahme in Sprachmemos, Dateien oder deiner Aufnahme-App, tippe auf Teilen und wähle ReplyLingo, dann hast du in wenigen Sekunden Transkription und Übersetzung in deiner Sprache. Die App ist für kurze Clips bis etwa drei Minuten gedacht, und eine längere Aufnahme aus Sprachmemos musst du vorher kürzen.",
        ],
      },
      {
        title: "Auf dem iPhone",
        numbered: true,
        bullets: [
          "Öffne Sprachmemos und tippe auf die Aufnahme, die du übersetzen willst.",
          "Tippe auf die Schaltfläche Mehr und dann auf Teilen.",
          "Tippe auf Optionen und wähle die Variante, die eine einzelne .m4a-Datei erzeugt (englisch Rendered).",
          "Wähle ReplyLingo im Teilen-Menü.",
          "Bei einer Datei aus der Dateien-App oder einem E-Mail-Anhang: öffnen, auf Teilen tippen und ReplyLingo wählen.",
        ],
      },
      {
        title: "Unter Android",
        numbered: true,
        bullets: [
          "Google Recorder: Aufnahme gedrückt halten, Datei teilen antippen, Audio wählen, dann ReplyLingo.",
          "Samsung Voice Recorder: Aufnahme gedrückt halten, auf Teilen tippen, die Sprachdatei (Voice file) wählen und ReplyLingo. Die Menünamen hängen vom Modell ab.",
          "Datei aus der Dateien-App oder einer E-Mail: öffnen, auf Teilen tippen und ReplyLingo wählen.",
        ],
      },
      {
        title: "Formate und Grenzen",
        bullets: [
          "ReplyLingo nimmt Audiodateien entgegen, die aus anderen Apps geteilt werden: unter Android aus jeder App, die Ton teilt, auf dem iPhone jeweils eine Datei.",
          "Länge: etwa drei Minuten. Längere WAV-, MP3- und Ogg-Dateien werden bis zu den ersten drei Minuten übersetzt. Eine längere .m4a, das Format von Sprachmemos, wird mit dem Hinweis abgelehnt, unter drei Minuten zu bleiben, kürze sie also vorher.",
          "Zum Kürzen auf dem iPhone öffnest du die Aufnahme in Sprachmemos und nutzt die Bearbeitung.",
          "Größe: Dateien über etwa 15 MB werden nicht angenommen.",
          "Kein Werkzeug für Meetings oder Vorlesungen. ReplyLingo ist für Sprachnachrichten und kurze Aufnahmen gebaut.",
        ],
      },
      {
        title: "Was dein Handy schon kann",
        paragraphs: [
          "Sprachmemos auf dem iPhone 12 oder neuer kann eine Aufnahme in einer begrenzten Liste von Sprachen transkribieren, nicht in jedem Land, und Google Recorder bietet auf unterstützten Pixel-Geräten eine Transkription. Beide liefern Text in der Originalsprache und übersetzen nicht, und genau das ergänzt ReplyLingo.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Kann ich ein Sprachmemo vom iPhone übersetzen?",
        a: "Ja. Öffne die Aufnahme, tippe auf Mehr, Teilen und wähle ReplyLingo. Ist sie länger als drei Minuten, kürze sie zuerst.",
      },
      {
        q: "Welche Audioformate funktionieren?",
        a: "ReplyLingo nimmt Audiodateien an, die aus anderen Apps geteilt werden, etwa .m4a aus Sprachmemos, MP3, WAV und das Ogg von WhatsApp. Ein nicht lesbares Format kann abgelehnt werden.",
      },
      {
        q: "Wie lang darf die Aufnahme sein?",
        a: "Etwa drei Minuten. Bei WAV, MP3 und Ogg werden die ersten drei Minuten übersetzt, eine längere .m4a musst du kürzen.",
      },
      {
        q: "Kann ich eine Audiodatei aus einer E-Mail oder aus Dateien übersetzen?",
        a: "Ja. Öffne die Datei, tippe auf Teilen und wähle ReplyLingo. Auf dem iPhone jeweils eine Datei.",
      },
      {
        q: "Übersetzt Sprachmemos Aufnahmen?",
        a: "Nein. Auf unterstützten iPhones zeigt es eine Transkription in der Sprache der Aufnahme. Übersetzung und gesprochene Version kommen von ReplyLingo.",
      },
    ],
    related: [
      "sprachnachricht-uebersetzen",
      "sprachnachricht-uebersetzen-iphone",
      "whatsapp-sprachnachricht-uebersetzen",
      "signal-sprachnachricht-uebersetzen",
    ],
  },
  {
    slug: "telegram-sprachnachricht-uebersetzen",
    enPath: "/translate-telegram-voice-message",
    navLabel: "Telegram-Sprachnachricht übersetzen",
    title: "Telegram-Sprachnachricht übersetzen — ReplyLingo",
    description:
      "Telegram übersetzt Text, keine Sprachnachrichten. Teile die Telegram-Sprachnachricht mit ReplyLingo und antworte per Stimme in deiner Sprache.",
    h1: "Telegram-Sprachnachricht übersetzen",
    subtitle:
      "Eine Telegram-Sprachnachricht auf Russisch, Türkisch oder in einer anderen Sprache, die du nicht sprichst? So verstehst du sie am schnellsten und antwortest.",
    lastUpdated: "Zuletzt aktualisiert: Oktober 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "So übersetzt du eine Telegram-Sprachnachricht",
      steps: [
        "Installiere ReplyLingo aus dem App Store oder von Google Play.",
        "Öffne in Telegram den Chat mit der Sprachnachricht.",
        "Halte die Sprachnachricht gedrückt und wähle Weiterleiten oder Teilen.",
        "Wähle ReplyLingo im Teilen-Menü.",
        "Lies die Transkription und hör die Übersetzung in deiner Sprache.",
        "Nimm deine Antwort in deiner Sprache auf und schick das übersetzte Audio über Telegram zurück.",
      ],
    },
    sections: [
      {
        title: "Kurze Antwort",
        paragraphs: [
          "Um eine Telegram-Sprachnachricht zu übersetzen, teilst du sie auf iPhone oder Android mit ReplyLingo. ReplyLingo schreibt die Sprache auf, übersetzt sie in deine Sprache und liest die Übersetzung in wenigen Sekunden vor, danach kannst du eine Antwort aufnehmen und zurückschicken.",
        ],
      },
      {
        title: "Warum Telegram-Sprachnachrichten so mühsam sind",
        paragraphs: [
          "Telegram kann geschriebene Nachrichten übersetzen, aber eine Sprachnachricht ist eine Audiodatei: Bevor etwas übersetzt wird, muss jemand die Sprache in Text verwandeln. Von Hand heißt das, mitzutippen, was du hörst, und es in einen Übersetzer zu kopieren, was nur klappt, wenn du das meiste ohnehin verstehst.",
          "Auch die bloße Transkription reicht nicht: Ein russischer Text bleibt ein russischer Text. Du brauchst Sprache, die in einem Schritt aufgeschrieben, übersetzt und vorgelesen wird.",
        ],
      },
      {
        title: "Schritt für Schritt",
        numbered: true,
        bullets: [
          "Installiere ReplyLingo aus dem App Store oder von Google Play und starte als Gast.",
          "Halte in Telegram die Sprachnachricht gedrückt und wähle Weiterleiten oder Teilen.",
          "Wähle ReplyLingo im Teilen-Menü deines Handys.",
          "ReplyLingo erkennt die Sprache selbst, du musst sie nicht kennen.",
          "Lies den Text und hör die Übersetzung.",
          "Nimm deine Antwort auf Deutsch auf: Die App übersetzt sie und spricht sie in der Sprache des anderen. Schick sie über Telegram zurück.",
        ],
      },
      {
        title: "Gruppen und Kanäle",
        paragraphs: [
          "ReplyLingo braucht nur die Audiodatei, deshalb funktioniert eine Sprachnachricht aus einem privaten Chat, einer Gruppe oder einem Kanal gleich, solange Telegram das Weiterleiten oder Teilen erlaubt. In einer lebhaften Gruppe übersetzt du am besten nur die, die dich betreffen: Jede zählt im kostenlosen Tarif zu den enthaltenen Übersetzungen.",
        ],
      },
      {
        title: "Tipps",
        bullets: [
          "Kurze Nachrichten zu einem Thema werden sauberer übersetzt. Bitte darum, einen langen Gedanken in zwei Nachrichten zu teilen.",
          "Aufnahmen bis etwa drei Minuten funktionieren am besten; längere werden auf drei Minuten gekürzt.",
          "Hintergrundgeräusche verringern die Genauigkeit jeder Spracherkennung.",
          "Bei wichtigen Themen wie Geld, Gesundheit oder Verträgen klärst du die Details mit dem Absender.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Gibt es eine App zum Übersetzen von Telegram-Sprachnachrichten?",
        a: "Ja. ReplyLingo für iPhone und Android übersetzt Sprachnachrichten aus Telegram und aus jeder App, aus der du eine Audiodatei teilen kannst.",
      },
      {
        q: "Übersetzt Telegram Sprachnachrichten selbst?",
        a: "Die Übersetzungsfunktionen von Telegram beziehen sich auf Text. Eine Sprachnachricht muss erst in Text umgewandelt werden. ReplyLingo macht Transkription, Übersetzung und Vorlesen in einem Schritt.",
      },
      {
        q: "Welche Sprachen werden unterstützt?",
        a: "Mehr als 100, die gesprochene Sprache wird automatisch erkannt. Die gesprochene Antwort gibt es in 55 davon; bei den übrigen bekommst du den Text der Übersetzung.",
      },
      {
        q: "Ist das kostenlos?",
        a: "Du kannst kostenlos starten, mit 3 wöchentlich erneuerten kostenlosen Übersetzungen. Das Pro-Abo hebt das Limit auf.",
      },
      {
        q: "Funktioniert es offline?",
        a: "Übersetzen und Aufnehmen nicht, weil die Verarbeitung online läuft. Frühere Übersetzungen kannst du im Verlauf auch offline abspielen.",
      },
    ],
    related: [
      "sprachnachricht-uebersetzen",
      "whatsapp-sprachnachricht-uebersetzen",
      "signal-sprachnachricht-uebersetzen",
      "messenger-sprachnachricht-uebersetzen",
    ],
  },
  {
    slug: "imessage-audionachricht-uebersetzen",
    enPath: "/translate-imessage-audio-message",
    navLabel: "iMessage-Audionachricht übersetzen",
    title: "iMessage-Audionachricht auf dem iPhone übersetzen",
    description:
      "Übersetze eine Audionachricht aus der Nachrichten-App des iPhone: mit ReplyLingo teilen, in deiner Sprache lesen und per Stimme in seiner antworten.",
    h1: "iMessage-Audionachricht auf dem iPhone übersetzen",
    subtitle:
      "Jemand hat dir in Nachrichten eine Audionachricht in einer Sprache geschickt, die du nicht kennst? So verstehst du sie und antwortest, direkt auf deinem iPhone.",
    lastUpdated: "Zuletzt aktualisiert: Oktober 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "So übersetzt du eine iMessage-Audionachricht",
      steps: [
        "Lade ReplyLingo aus dem App Store und starte als Gast.",
        "Tippe in Nachrichten bei der Audionachricht auf Behalten, damit sie nicht abläuft.",
        "Halte die Audionachricht gedrückt und teile sie.",
        "Wähle ReplyLingo im Teilen-Menü von iOS.",
        "Lies die Transkription und hör die Übersetzung in deiner Sprache.",
        "Nimm deine Antwort in deiner Sprache auf und teile das übersetzte Audio in der Unterhaltung.",
      ],
    },
    sections: [
      {
        title: "Kurze Antwort",
        paragraphs: [
          "Um eine iMessage-Audionachricht zu übersetzen, teilst du sie aus der Nachrichten-App mit ReplyLingo auf deinem iPhone. ReplyLingo schreibt sie auf, übersetzt sie in deine Sprache und liest sie in wenigen Sekunden vor, und deine Antwort nimmst du in deiner Sprache auf, sodass sie bei der anderen Person in ihrer ankommt.",
        ],
      },
      {
        title: "Warum das iPhone es nicht von allein tut",
        paragraphs: [
          "Eine iMessage-Audionachricht ist eine Tondatei: Zuerst muss die Sprache in Text verwandelt, dann übersetzt werden. Ohne passende App müsstest du mitschreiben, was du hörst, und es in einen Übersetzer einfügen, und per Stimme in ihrer Sprache antworten könntest du trotzdem nicht.",
        ],
      },
      {
        title: "Schritt für Schritt",
        numbered: true,
        bullets: [
          "Lade ReplyLingo aus dem App Store. Du brauchst kein Konto: Starte als Gast.",
          "Wenn du in Nachrichten neben der Audionachricht Behalten siehst, tippe darauf, damit sie nicht verschwindet.",
          "Halte die Audionachricht gedrückt und teile sie.",
          "Wähle ReplyLingo im Teilen-Menü von iOS.",
          "Lies den Text und hör die Übersetzung.",
          "Nimm deine Antwort auf Deutsch auf. ReplyLingo übersetzt sie und spricht sie in der Sprache des anderen, und du teilst das Audio in der Unterhaltung.",
        ],
      },
      {
        title: "Damit Audionachrichten nicht verschwinden",
        paragraphs: [
          "Standardmäßig kann das iPhone Audionachrichten kurz nach dem Anhören löschen, wenn du nicht auf Behalten tippst. Damit sie automatisch erhalten bleiben, geh zu Einstellungen, dann Nachrichten und stelle bei den Audionachrichten das Ablaufen auf Nie. So kannst du eine Audionachricht auch später übersetzen und nicht nur direkt nach dem Empfang.",
        ],
      },
      {
        title: "Ein Beispiel",
        paragraphs: [
          "Du hast ein iPhone, und ein Freund in den USA schickt dir iMessage-Audionachrichten auf Englisch. Du teilst sie mit ReplyLingo und liest sie auf Deutsch; wenn du antwortest, kommt deine deutsche Nachricht bei ihm auf Englisch an.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Gibt es eine App zum Übersetzen von iMessage-Audionachrichten?",
        a: "Ja. ReplyLingo für das iPhone übersetzt Audionachrichten aus der Nachrichten-App, wenn du sie über das iOS-Teilen-Menü teilst, und lässt dich per Stimme in der Sprache des Absenders antworten.",
      },
      {
        q: "Warum ist meine Audionachricht verschwunden?",
        a: "Das iPhone kann Audionachrichten kurz nach dem Anhören löschen, wenn du nicht auf Behalten tippst. Stelle das Ablaufen in den Einstellungen unter Nachrichten auf Nie.",
      },
      {
        q: "Welche Sprachen werden unterstützt?",
        a: "Mehr als 100, automatisch erkannt.",
      },
      {
        q: "Ist das kostenlos?",
        a: "Du kannst kostenlos starten, mit 3 wöchentlich erneuerten kostenlosen Übersetzungen. Das Pro-Abo hebt das Limit auf.",
      },
    ],
    related: [
      "sprachnachricht-uebersetzen-iphone",
      "sprachnachricht-uebersetzen",
      "sprachmemo-audiodatei-uebersetzen",
      "telegram-sprachnachricht-uebersetzen",
    ],
  },
  {
    slug: "sprachnachrichten-uebersetzer-familie",
    enPath: "/voice-message-translator-for-family",
    navLabel: "Sprachnachrichten-Übersetzer für die Familie",
    title: "Sprachnachrichten-Übersetzer für die Familie",
    description:
      "Großeltern, Eltern oder Verwandte schicken Sprachnachrichten in einer Sprache, die du kaum sprichst? Übersetze sie mit ReplyLingo und antworte in ihrer.",
    h1: "Sprachnachrichten-Übersetzer für die Familie: nah bleiben trotz Sprachbarriere",
    subtitle:
      "Eltern, Großeltern oder Verwandte im Ausland schicken Sprachnachrichten in einer Sprache, die du nicht ganz sprichst. So bleibt ihr in Kontakt, jeder in seiner Sprache.",
    lastUpdated: "Zuletzt aktualisiert: Oktober 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "So verstehst du die Sprachnachrichten deiner Familie in einer anderen Sprache",
      steps: [
        "Bitte deine Familie, Sprachnachrichten wie gewohnt zu schicken. Sie müssen nichts installieren.",
        "Installiere ReplyLingo aus dem App Store oder von Google Play und starte als Gast.",
        "Halte in WhatsApp die Sprachnachricht gedrückt, tippe auf Teilen und wähle ReplyLingo.",
        "Lies den Text und hör die Übersetzung.",
        "Nimm deine Antwort in deiner Sprache auf und schick das übersetzte Audio über WhatsApp.",
      ],
    },
    sections: [
      {
        title: "Kurze Antwort",
        paragraphs: [
          "Ja, du kannst die Sprachnachrichten deiner Familie in einer anderen Sprache verstehen, ohne dass sich bei ihnen etwas ändert. Sie schicken ihre Nachrichten wie immer; du teilst sie mit ReplyLingo, liest und hörst die Übersetzung und nimmst eine Antwort auf, die bei ihnen in ihrer Sprache ankommt.",
        ],
      },
      {
        title: "Eine häufige Lage in Familien mit Wurzeln im Ausland",
        paragraphs: [
          "Die Großeltern in der Türkei oder in Polen sprechen Sprachnachrichten in ihrer Sprache ein, und die Enkel, die in Deutschland aufgewachsen sind, verstehen nur einen Teil. Oder umgekehrt: Deine Eltern sind umgezogen, und du sprichst die Sprache ihres neuen Landes kaum. Alle schicken trotzdem Sprachnachrichten, weil man sich im Alltag so unterhält.",
          "Tippen in einen Übersetzer reicht für Kurzes, verliert aber das Wichtigste an einer Familien-Sprachnachricht: die Stimme deiner Mutter oder deines Großvaters, den Ton und die Wärme.",
        ],
      },
      {
        title: "So passt es in den Alltag",
        bullets: [
          "Die Familie schickt die Sprachnachricht wie immer, ohne neue App und ohne Änderung auf ihrer Seite.",
          "Du teilst sie mit ReplyLingo und hast nach wenigen Sekunden Text und Übersetzung zum Anhören.",
          "Du antwortest laut in deiner Sprache, so wie du mit ihnen sprichst.",
          "ReplyLingo übersetzt deine Antwort und spricht sie in ihrer Sprache, und du schickst sie über WhatsApp.",
        ],
      },
      {
        title: "Gut zu wissen",
        bullets: [
          "ReplyLingo arbeitet mit Sprachnachrichten von etwa drei Minuten; längere werden auf drei Minuten gekürzt.",
          "Bei wichtigen Dingen wie Arztterminen, Geld oder Papieren klärst du die Details mit deinem Angehörigen.",
          "Es ist asynchron wie die Sprachnachrichten selbst: Ihr müsst nicht zur gleichen Zeit Zeit haben.",
          "Der Verlauf bleibt auf deinem Handy im Tab Verlauf, falls du zu einer besonderen Nachricht zurückwillst.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Müssen meine Eltern oder Großeltern etwas installieren?",
        a: "Nein. Nur du brauchst ReplyLingo. Sie schicken ihre Sprachnachrichten in WhatsApp wie bisher.",
      },
      {
        q: "Klappt es auch, wenn meine Oma Dialekt oder starken Akzent spricht?",
        a: "ReplyLingo erkennt die Sprache selbst und unterstützt mehr als 100, aber starker Dialekt oder Rauschen können die Genauigkeit senken. Wichtige Details klärst du mit dem Absender.",
      },
      {
        q: "Ist das privat? Es sind Familiengespräche.",
        a: "Dein Verlauf bleibt auf deinem Gerät, und ReplyLingo speichert keine Kopien auf Servern. Das Audio geht nur für die Verarbeitung an OpenAI und Google Cloud.",
      },
      {
        q: "Wie lang darf eine Sprachnachricht sein?",
        a: "Am besten bis etwa drei Minuten. Eine längere wird vom Anfang bis zu drei Minuten übersetzt, und die App weist darauf hin.",
      },
      {
        q: "Ist das kostenlos?",
        a: "Du kannst kostenlos starten, mit 3 wöchentlich erneuerten kostenlosen Übersetzungen. Das Pro-Abo hebt das Limit auf.",
      },
    ],
    related: [
      "whatsapp-sprachnachricht-uebersetzen",
      "auf-sprachnachricht-in-anderer-sprache-antworten",
      "sprachnachricht-in-anderer-sprache-verstehen",
      "uebersetzer-fernbeziehung",
    ],
  },
];
