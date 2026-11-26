import { pairs12, type Pair12, type Ui12 } from "../batch12/build";
import { B16_DATE } from "./free";

// Batch 16 (Deutsch). App-Bezeichnungen: ReplyLingo-Mobile/src/locales/de/common.json
const ui: Ui12 = {
  updated: "Zuletzt aktualisiert: 26. November 2026",
  shortTitle: "Die kurze Antwort",
  stepsTitle: "Schritt für Schritt",
  replyTitle: "Antworten, ohne die Sprache zu sprechen",
  whoTitle: "Für wen das hilft",
  tipsTitle: "Tipps für bessere Übersetzungen",
  short: (p) =>
    `Um eine ${p.l} Sprachnachricht ins Deutsche zu übersetzen, teile sie aus WhatsApp oder Telegram mit ReplyLingo, einer App für iPhone und Android, die kostenlos zum Start ist. Die App erkennt ${p.lThe}, schreibt das Gesagte mit, übersetzt es ins Deutsche und liest es vor. Danach sprichst du deine Antwort auf Deutsch, und ReplyLingo gibt sie auf ${p.lThe.replace("das ", "").replace(/e$/, "")} aus, bereit zum Zurückschicken.`,
  steps: (p) => [
    "Installiere ReplyLingo aus dem App Store oder von Google Play und tippe auf Als Gast fortfahren.",
    "Öffne in den Einstellungen Bevorzugte Übersetzungssprache und wähle Deutsch.",
    `Halte in WhatsApp oder Telegram die ${p.l} Sprachnachricht gedrückt und tippe auf Teilen.`,
    "Wähle ReplyLingo im Teilen-Menü.",
    "Lies die Übersetzung und höre sie dir an. Original anzeigen zeigt den Text in der gesprochenen Sprache.",
    "Sprich deine Antwort auf Deutsch ein, prüfe die Vorschau und teile das übersetzte Audio zurück in den Chat.",
  ],
  howTo: (p) => `Eine ${p.l} Sprachnachricht mit ReplyLingo ins Deutsche übersetzen`,
  reply: (p) =>
    `Zum Antworten musst du ${p.lThe} nicht sprechen: Du redest Deutsch, ReplyLingo übersetzt und spricht die Antwort mit einer synthetischen Stimme (nicht deiner eigenen). Du hörst sie vor dem Senden an. Bei Zahlen, Terminen oder Adressen lohnt sich ein zweiter Blick.`,
  tips: [
    "Sehr lange Nachrichten am besten teilen: ReplyLingo übersetzt die ersten 3 Minuten und sagt dir das.",
    "Eine Aufnahme in ruhiger Umgebung wird deutlich besser verstanden als eine mit Musik oder Straßenlärm.",
    "Bei Geld, Gesundheit oder Behörden das Wichtigste beim Absender bestätigen.",
  ],
  faqs: (p) => [
    {
      q: `Kann WhatsApp ${p.l} Sprachnachrichten übersetzen?`,
      a: "Nicht selbst. WhatsApp kann manche Sprachnachrichten in einigen Sprachen in derselben Sprache verschriftlichen, übersetzt sie aber nicht. ReplyLingo liefert Transkript und Übersetzung in einem Schritt.",
    },
    {
      q: "Was kostet das?",
      a: "Der Start ist kostenlos: 3 Übersetzungen pro Woche ohne Zahlungsdaten. Pro hebt das Limit auf, der aktuelle Preis steht in der App.",
    },
    {
      q: "Was passiert mit der Aufnahme?",
      a: "Der Verlauf bleibt auf deinem Handy, und ReplyLingo speichert keine Kopie von Audio, Transkript oder Übersetzung auf einem Server. Das Audio geht nur für die Verarbeitung an KI-Anbieter (OpenAI und Google Cloud).",
    },
  ],
  baseRelated: [
    "whatsapp-sprachnachricht-uebersetzen",
    "auf-sprachnachricht-in-anderer-sprache-antworten",
    "kostenlose-app-sprachnachrichten-uebersetzen",
  ],
  relatedEn: ["/how-to-translate-a-voice-message", "/pricing", "/languages"],
};

const pairs: Pair12[] = [
  {
    slug: "arabische-sprachnachricht-ins-deutsche-uebersetzen",
    l: "arabische",
    lThe: "das Arabische",
    navLabel: "Arabische Sprachnachricht ins Deutsche übersetzen",
    title: "Arabische Sprachnachricht ins Deutsche übersetzen",
    description:
      "Arabische Sprachnachricht auf Deutsch verstehen: aus WhatsApp mit ReplyLingo teilen, lesen, anhören und per Sprache auf Arabisch antworten.",
    h1: "Arabische WhatsApp-Sprachnachricht ins Deutsche übersetzen",
    subtitle:
      "Eine Nachricht auf Arabisch von Familie, Nachbarn, Kunden oder Schülereltern, und du verstehst kein Wort. So bekommst du sie auf Deutsch.",
    whyTitle: "Gesprochenes Arabisch ist nicht gleich Arabisch",
    why: [
      "Im Alltag wird selten Hocharabisch gesprochen, sondern zum Beispiel syrischer, ägyptischer, irakischer oder marokkanischer Dialekt. Wer ein paar Wörter aus dem Unterricht kennt, scheitert oft an der Umgangssprache, und ein Textübersetzer hilft nicht, solange kein Text da ist.",
      "ReplyLingo erkennt Arabisch automatisch und arbeitet direkt mit dem Ton. Starke Dialekte, besonders aus dem Maghreb, schnelles Sprechen und Lärm senken die Genauigkeit. Namen, Zahlen und Termine solltest du nachfragen.",
    ],
    who: [
      "Familien und Paare mit arabischsprachigen Angehörigen.",
      "Lehrkräfte, Erzieherinnen und Beratungsstellen im Kontakt mit Eltern.",
      "Vermieter, Handwerksbetriebe und Arbeitgeber.",
      "Ehrenamtliche und Nachbarn in der Integrationshilfe.",
    ],
    faqs: [
      {
        q: "Gibt es eine App, die arabische Sprachnachrichten auf Deutsch übersetzt?",
        a: "Ja. ReplyLingo auf iPhone und Android übersetzt arabische Sprachnachrichten aus WhatsApp, Telegram oder anderen Apps ins Deutsche, liest sie vor und lässt dich auf Arabisch antworten.",
      },
      {
        q: "Versteht die App arabische Dialekte?",
        a: "Sie erkennt Arabisch automatisch. Wie genau ein Dialekt verstanden wird, hängt von Aussprache, Tempo und Aufnahmequalität ab, also Wichtiges bestätigen.",
      },
    ],
  },
  {
    slug: "polnische-sprachnachricht-ins-deutsche-uebersetzen",
    l: "polnische",
    lThe: "das Polnische",
    navLabel: "Polnische Sprachnachricht ins Deutsche übersetzen",
    title: "Polnische Sprachnachricht ins Deutsche übersetzen",
    description:
      "Polnische Sprachnachricht auf Deutsch verstehen: aus WhatsApp mit ReplyLingo teilen, lesen, anhören und per Sprache auf Polnisch antworten.",
    h1: "Polnische WhatsApp-Sprachnachricht ins Deutsche übersetzen",
    subtitle:
      "Die Pflegekraft, der Handwerker oder die Schwiegerfamilie schickt eine Nachricht auf Polnisch. So verstehst du sie auf Deutsch und antwortest.",
    whyTitle: "Warum Polnisch beim Hören so schwer ist",
    why: [
      "Polnisch hat viele Zischlaute und Konsonantenhäufungen, und Endungen verändern sich je nach Fall. Selbst einzelne bekannte Wörter hört man im Redefluss kaum heraus.",
      "ReplyLingo erkennt Polnisch automatisch und übersetzt den gesamten Inhalt. Original anzeigen zeigt den polnischen Text. Bei Dialekt, Lärm oder sehr schnellem Sprechen kann die Genauigkeit sinken.",
    ],
    who: [
      "Familien, die mit polnischen Betreuungs- und Pflegekräften zusammenarbeiten.",
      "Bau- und Handwerksbetriebe mit polnischsprachigen Teams.",
      "Paare und Familien mit Verwandten in Polen.",
      "Vermieter und Nachbarn.",
    ],
    faqs: [
      {
        q: "Gibt es eine App für polnische Sprachnachrichten auf Deutsch?",
        a: "Ja. ReplyLingo auf iPhone und Android übersetzt polnische Sprachnachrichten ins Deutsche und spricht deine deutsche Antwort auf Polnisch.",
      },
      {
        q: "Muss ich die Sprache vorher einstellen?",
        a: "Nur die Zielsprache Deutsch. Die gesprochene Sprache erkennt die App selbst.",
      },
    ],
  },
];

export const deB16 = pairs12(ui, pairs, B16_DATE);
