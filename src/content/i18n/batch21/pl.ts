import { page21 } from "./build";

const updated = "Ostatnia aktualizacja: 3 grudnia 2026";
const credits =
  "Na start dostajesz 3 darmowe kredyty, które się nie odnawiają: tłumaczenie głosówki zużywa pół, nagranie odpowiedzi jeden. Pro znosi limit.";
const processing =
  "Groq zamienia nagranie na tekst (zapasowo OpenAI), OpenAI tłumaczy, a głos generuje Google Cloud lub ElevenLabs. ReplyLingo nie przechowuje kopii.";
const headers = ["Opcja", "Jak trafia nagranie", "Tłumaczenie", "Odpowiedź głosowa", "Za darmo"];
const replylingo = ["ReplyLingo", "Ponowne wysłanie przez WhatsApp lub Telegram albo udostępnione nagranie", "Ponad 100 języków, tekst i głos", "Tak, głos syntetyczny", "3 kredyty na próbę"];
const vocalingo = ["VocaLingo", "Udostępnienie, plik lub nagranie", "Tak, ponad 100 języków według strony", "Tak, sklonowany głos", "Darmowe tokeny i Premium"];
const voiser = ["Voiser", "Udostępnienie, plik lub link", "Transkrypcja tłumaczona na ponad 120 języków", "Nie podano", "Minuty próbne i PRO"];
const google = ["Tłumacz Google", "Import głosówek nie podano", "Tak, tekst i rozmowa", "Nie dla otrzymanej głosówki", "Za darmo"];

export const plB21 = [
  page21({
    slug: "najlepsza-aplikacja-tlumaczenie-glosowek-messenger",
    navLabel: "Najlepsza aplikacja do głosówek z Messengera",
    title: "Najlepsza aplikacja do tłumaczenia głosówek z Messengera",
    description:
      "Jaka aplikacja tłumaczy głosówki z Messengera? Co potrafi sam Messenger, jak wydobyć nagranie i pięć opcji w porównaniu.",
    h1: "Najlepsza aplikacja do tłumaczenia głosówek z Messengera",
    subtitle: "Messenger zamienia głosówkę na tekst, ale jej nie tłumaczy. Sprawdź, która aplikacja pomoże i jakiego kroku nie pominąć.",
    updated,
    short: [
      "Krótka odpowiedź",
      "Aby zrozumieć głosówkę z Messengera w swoim języku i odpowiedzieć głosem, użyj ReplyLingo (iPhone i Android). Pomoc Messengera nie opisuje zapisu ani udostępniania otrzymanej głosówki innym aplikacjom, więc poproś o ponowne wysłanie przez WhatsApp lub Telegram albo nagraj ją podczas odtwarzania i udostępnij ReplyLingo. Start jest darmowy, bez konta. ReplyLingo to nasza aplikacja.",
    ],
    compare: {
      title: "Opcje obok siebie",
      note: "Messenger: jego Centrum pomocy, październik 2026. Inne aplikacje: ich własne strony, czytane 18–27 listopada 2026. „Nie podano” znaczy, że strona o tym nie mówi.",
      headers,
      rows: [
        replylingo,
        ["Messenger", "W czacie (transkrypcja)", "Tylko transkrypcja w języku nagrania", "Nie", "Za darmo"],
        vocalingo,
        voiser,
        google,
      ],
    },
    picks: [
      "Którą wybrać?",
      [
        "Tłumaczenie i odpowiedź głosem: ReplyLingo.",
        "Krótka głosówka za darmo: transkrypcja w Messengerze i wklejenie tekstu do Tłumacza Google.",
        "Tłumaczenie sklonowanym głosem, gdy masz już plik: VocaLingo.",
        "Długie nagrania z tekstem do przejrzenia: Voiser.",
        "Wiadomości pisane: dowolny tłumacz tekstu.",
      ],
    ],
    steps: [
      "Jak przetłumaczyć głosówkę z Messengera",
      [
        "Zainstaluj ReplyLingo z App Store lub Google Play i stuknij Kontynuuj jako gość.",
        "Poproś o ponowne wysłanie przez WhatsApp lub Telegram albo nagraj głosówkę dyktafonem podczas odtwarzania w cichym miejscu.",
        "Stuknij Udostępnij przy tej wiadomości lub nagraniu i wybierz ReplyLingo.",
        "Przeczytaj tłumaczenie i odsłuchaj je. Pokaż oryginał wyświetla tekst w języku nagrania.",
        "Nagraj odpowiedź w swoim języku, sprawdź ją i udostępnij przetłumaczone nagranie.",
      ],
    ],
    checks: [
      "Zanim zaufasz tłumaczeniu",
      [
        "Nagrywanie z głośnika dodaje szum i obniża dokładność.",
        "Meta podaje, że głosówka transkrybowana w Messengerze jest przekazywana Mecie, także w czatach szyfrowanych end-to-end.",
        "ReplyLingo przyjmuje nagrania do 15 minut.",
        credits,
        processing,
        "Nagrywaj tylko rozmowy, w których uczestniczysz, i potwierdzaj imiona, liczby i daty.",
      ],
    ],
    links: [{ href: "/pl/tlumaczenie-glosowki-messenger", label: "Instrukcja krok po kroku dla Messengera" }],
    faqs: [
      { q: "Czy jest aplikacja do tłumaczenia głosówek z Messengera?", a: "Tak. ReplyLingo tłumaczy je, gdy nagranie trafi do aplikacji: wysłane ponownie przez WhatsApp lub Telegram albo nagrane podczas odtwarzania. Możesz też odpowiedzieć głosem." },
      { q: "Czy Messenger tłumaczy głosówki?", a: "Nie. Potrafi zapisać je jako tekst w języku nagrania, ale nie tłumaczy." },
      { q: "Czy mogę udostępnić głosówkę prosto z Messengera?", a: "Pomoc Messengera nie opisuje takiej opcji: Przekaż wysyła ją tylko do innego czatu w Messengerze. Użyj innej aplikacji albo nagrania." },
      { q: "Czy to darmowe?", a: "Start jest darmowy, bez konta i danych płatniczych: 3 kredyty, które się nie odnawiają. Potem Pro znosi limit." },
    ],
    related: ["tlumaczenie-glosowki-messenger", "najlepsza-aplikacja-tlumaczenie-glosowek-instagram", "darmowa-aplikacja-do-tlumaczenia-wiadomosci-glosowych", "jak-pobrac-glosowke-messenger-instagram-telegram"],
    relatedEn: [],
  }),
  page21({
    slug: "najlepsza-aplikacja-tlumaczenie-glosowek-instagram",
    navLabel: "Najlepsza aplikacja do głosówek z Instagrama",
    title: "Najlepsza aplikacja do tłumaczenia głosówek z Instagrama",
    description:
      "Jaka aplikacja tłumaczy głosówki z Instagrama? Co potrafi sam Instagram, jak wydobyć nagranie i pięć opcji w porównaniu.",
    h1: "Najlepsza aplikacja do tłumaczenia głosówek z Instagrama",
    subtitle: "Instagram zamienia głosówkę na tekst, ale jej nie tłumaczy. Sprawdź, która aplikacja pomoże i jakiego kroku nie pominąć.",
    updated,
    short: [
      "Krótka odpowiedź",
      "Aby zrozumieć głosówkę z Instagrama w swoim języku i odpowiedzieć głosem, użyj ReplyLingo (iPhone i Android). Centrum pomocy Instagrama nie opisuje zapisu ani udostępniania otrzymanej głosówki, więc poproś o ponowne wysłanie przez WhatsApp lub Telegram albo nagraj ją podczas odtwarzania i udostępnij ReplyLingo. Start jest darmowy, bez konta. ReplyLingo to nasza aplikacja.",
    ],
    compare: {
      title: "Opcje obok siebie",
      note: "Instagram: jego Centrum pomocy, październik 2026. Inne aplikacje: ich własne strony, czytane 18–27 listopada 2026. „Nie podano” znaczy, że strona o tym nie mówi.",
      headers,
      rows: [
        replylingo,
        ["Instagram", "W czacie (transkrypcja)", "Tylko transkrypcja w języku nagrania", "Nie", "Za darmo"],
        vocalingo,
        voiser,
        google,
      ],
    },
    picks: [
      "Którą wybrać?",
      [
        "Tłumaczenie i odpowiedź głosem: ReplyLingo.",
        "Tylko przeczytać, co powiedziano, w języku nagrania: transkrypcja Instagrama.",
        "Tłumaczenie sklonowanym głosem, gdy masz już plik: VocaLingo.",
        "Długie nagrania z tekstem do przejrzenia: Voiser.",
        "Wiadomości pisane: opcja tłumaczenia w Instagramie.",
      ],
    ],
    steps: [
      "Jak przetłumaczyć głosówkę z Instagrama",
      [
        "Zainstaluj ReplyLingo z App Store lub Google Play i stuknij Kontynuuj jako gość.",
        "Poproś o ponowne wysłanie przez WhatsApp lub Telegram albo nagraj głosówkę dyktafonem podczas odtwarzania w cichym miejscu.",
        "Stuknij Udostępnij przy tej wiadomości lub nagraniu i wybierz ReplyLingo.",
        "Przeczytaj tłumaczenie i odsłuchaj je. Pokaż oryginał wyświetla tekst w języku nagrania.",
        "Nagraj odpowiedź w swoim języku, sprawdź ją i udostępnij przetłumaczone nagranie.",
      ],
    ],
    checks: [
      "Zanim zaufasz tłumaczeniu",
      [
        "Nagrywanie z głośnika dodaje szum i obniża dokładność.",
        "ReplyLingo przyjmuje nagrania do 15 minut.",
        credits,
        processing,
        "Nagrywaj tylko rozmowy, w których uczestniczysz, i potwierdzaj imiona, liczby i daty.",
      ],
    ],
    links: [{ href: "/pl/tlumaczenie-glosowki-instagram", label: "Instrukcja krok po kroku dla Instagrama" }],
    faqs: [
      { q: "Czy jest aplikacja do tłumaczenia głosówek z Instagrama?", a: "Tak. ReplyLingo tłumaczy je, gdy nagranie trafi do aplikacji: wysłane ponownie przez WhatsApp lub Telegram albo nagrane podczas odtwarzania. Możesz też odpowiedzieć głosem." },
      { q: "Czy Instagram tłumaczy głosówki?", a: "Nie znaleźliśmy takiej funkcji. Instagram pokazuje transkrypcję w języku nagrania, a tłumaczenie opisuje dla wiadomości tekstowych." },
      { q: "Czy mogę udostępnić głosówkę prosto z Instagrama?", a: "Centrum pomocy Instagrama nie opisuje takiej opcji, więc nie licz na nią w żadnej aplikacji." },
      { q: "Czy to darmowe?", a: "Start jest darmowy, bez konta i danych płatniczych: 3 kredyty, które się nie odnawiają. Potem Pro znosi limit." },
    ],
    related: ["tlumaczenie-glosowki-instagram", "najlepsza-aplikacja-tlumaczenie-glosowek-messenger", "darmowa-aplikacja-do-tlumaczenia-wiadomosci-glosowych", "najlepsza-aplikacja-tlumacz-glosowek-whatsapp"],
    relatedEn: [],
  }),
];
