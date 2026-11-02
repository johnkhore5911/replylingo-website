import type { LocalizedPage } from "../types";
import { languagesPage, N, V } from "./build";

const G1 = "tlumaczenie-wiadomosci-glosowej-whatsapp";

export const plBatch6: LocalizedPage[] = [
  {
    slug: "cennik",
    enPath: "/pricing",
    navLabel: "Cennik i bezpłatny okres próbny",
    title: "Cennik ReplyLingo: darmowe kredyty i 3 dni próbne",
    description:
      "ReplyLingo na start jest darmowe: 3 kredyty. Pro zaczyna się od 3 dni próbnych, potem plan miesięczny lub roczny. Cena zależy od kraju.",
    h1: "Cennik ReplyLingo: darmowe kredyty, okres próbny i plany",
    subtitle:
      "Co jest za darmo, co dodaje Pro, jak działa 3-dniowy okres próbny i jak zrezygnować. Bez niespodzianek.",
    lastUpdated: "Ostatnia aktualizacja: listopad 2026",
    note: "Kwot nie podajemy tutaj celowo: cena zależy od kraju, a aplikacja zawsze pokazuje ją przed subskrypcją.",
    published: "2026-11-02",
    modified: "2026-11-02",
    sections: [
      {
        title: "Krótka odpowiedź",
        paragraphs: [
          "ReplyLingo na start jest darmowe: po instalacji dostajesz 3 darmowe kredyty i nie musisz podawać karty. Jeśli chcesz tłumaczyć bez limitu, jest ReplyLingo Pro, czyli subskrypcja miesięczna lub roczna, która dla uprawnionych nowych subskrybentów zaczyna się od 3 dni bezpłatnego okresu próbnego. Cena zależy od kraju i jest pokazywana w aplikacji, zanim wykupisz subskrypcję.",
        ],
      },
      {
        title: "Co jest za darmo",
        paragraphs: [
          "Każdy zaczyna z 3 darmowymi kredytami. To jednorazowa pula, która nie odnawia się co miesiąc, a korzystać z niej możesz jako gość albo z kontem Google lub Apple.",
        ],
        bullets: [
          "Wiadomość głosowa udostępniona ReplyLingo kosztuje pół kredytu, więc darmowe kredyty wystarczą na maksymalnie 6 wiadomości głosowych.",
          "Nagrana odpowiedź kosztuje jeden kredyt, bo jest tłumaczona i wypowiadana w języku drugiej osoby.",
          "Darmowe kredyty obejmują wszystko: wykrywanie języka, transkrypcję, tłumaczenie, tłumaczenie na głos i odpowiedź głosową.",
        ],
      },
      {
        title: "ReplyLingo Pro: okres próbny, plan miesięczny i roczny",
        paragraphs: [
          "Pro usuwa limit kredytów, więc tłumaczysz i odpowiadasz tyle, ile chcesz. Są dwa plany, rozliczane przez App Store lub Google Play:",
        ],
        bullets: [
          "Miesięczny: rozliczany co miesiąc. Najbardziej elastyczny, jeśli potrzebujesz go tylko na jakiś czas.",
          "Roczny: rozliczany raz w roku. Aplikacja pokazuje cenę w przeliczeniu na miesiąc i oszczędność względem płacenia co miesiąc.",
          "3 dni bezpłatnego okresu próbnego: po uruchomieniu Pro uprawnieni nowi subskrybenci dostają 3 dni pełnego dostępu przed pierwszą opłatą. Aplikacja pokazuje dokładną datę końca okresu próbnego i cenę obowiązującą po nim.",
        ],
      },
      {
        title: "Dlaczego cena zależy od kraju",
        paragraphs: [
          "Apple i Google ustalają cenę subskrypcji w walucie każdego kraju, razem z lokalnymi podatkami. Dlatego nie podajemy tu liczby: cena na ekranie subskrypcji w aplikacji to ta, którą zapłacisz, wraz z okresem rozliczeniowym, zanim cokolwiek potwierdzisz.",
        ],
      },
      {
        title: "Jak zrezygnować i co się wtedy dzieje",
        numbered: true,
        bullets: [
          "iPhone: otwórz Ustawienia, dotknij swojego imienia i nazwiska, potem Subskrypcje, wybierz ReplyLingo i dotknij Anuluj subskrypcję.",
          "Android: otwórz Google Play, dotknij zdjęcia profilowego, potem Płatności i subskrypcje > Subskrypcje, wybierz ReplyLingo i dotknij Anuluj subskrypcję.",
          "Żeby po okresie próbnym nie została pobrana opłata, zrezygnuj przed datą zakończenia pokazaną w aplikacji. Jeśli zrezygnujesz w trakcie okresu próbnego, Pro działa do jego końca.",
        ],
        paragraphs: [
          "Płatnościami i zwrotami zajmuje się Apple lub Google, a nie bezpośrednio ReplyLingo, więc o zwrot prosisz sklep, w którym kupiłeś subskrypcję. Usunięcie aplikacji nie anuluje subskrypcji.",
        ],
      },
      {
        title: "Darmowy i Pro w skrócie",
        paragraphs: [
          "Darmowy: łącznie 3 kredyty, bez danych płatniczych, wszystkie funkcje. Pro: bez limitu kredytów, 3 dni próbne dla uprawnionych, potem plan miesięczny lub roczny, który możesz anulować w każdej chwili w ustawieniach sklepu. W planie darmowym nagrana odpowiedź kończy się krótką wypowiedzianą wzmianką o ReplyLingo; Pro ją usuwa.",
        ],
      },
    ],
    faqs: [
      {
        q: "Czy ReplyLingo jest darmowe?",
        a: "Na start tak: 3 darmowe kredyty bez danych płatniczych, wystarczy, żeby sprawdzić aplikację na prawdziwych wiadomościach głosowych. Pro usuwa limit.",
      },
      {
        q: "Ile kosztuje ReplyLingo Pro?",
        a: "To zależy od kraju. Apple i Google ustalają cenę w lokalnej walucie, a aplikacja pokazuje dokładną cenę planu miesięcznego i rocznego, zanim wykupisz subskrypcję.",
      },
      {
        q: "Czy jest bezpłatny okres próbny?",
        a: "Tak. Uprawnieni nowi subskrybenci dostają 3 dni Pro za darmo. Aplikacja pokazuje, kiedy okres próbny się kończy i jaka cena obowiązuje potem. Jeśli zrezygnujesz w ustawieniach sklepu przed końcem, nic nie zapłacisz.",
      },
      {
        q: "Plan miesięczny czy roczny?",
        a: "Miesięczny pasuje na krótki okres lub na próbę. Roczny opłaca się przy regularnym użyciu, bo aplikacja pokazuje niższą cenę w przeliczeniu na miesiąc i oszczędność.",
      },
      {
        q: "Czy darmowe kredyty wygasają albo się odnawiają?",
        a: "To jednorazowa pula i nie odnawia się. Gdy się skończy, aplikacja proponuje Pro.",
      },
      {
        q: "Jak anulować okres próbny lub subskrypcję?",
        a: "W ustawieniach telefonu: Ustawienia > Twoje imię > Subskrypcje na iPhonie albo Google Play > Płatności i subskrypcje > Subskrypcje na Androidzie. Zrezygnuj przed końcem okresu próbnego, żeby uniknąć pierwszej opłaty.",
      },
      {
        q: "Czy mogę dostać zwrot pieniędzy?",
        a: "Płatności obsługuje Apple lub Google, więc o zwrot prosisz ich. ReplyLingo nie może samo zwrócić zakupu zrobionego w sklepie.",
      },
    ],
    related: ["najczesciej-zadawane-pytania", "obslugiwane-jezyki", G1],
  },
  languagesPage({
    slug: "obslugiwane-jezyki",
    navLabel: "Obsługiwane języki",
    title: "Języki ReplyLingo: pełna lista według regionów",
    description: `Pełna lista ${N} języków ReplyLingo według regionów: od hiszpańskiego i arabskiego po hindi, pendżabski, ukraiński i suahili.`,
    h1: "Języki obsługiwane przez ReplyLingo",
    subtitle: `Wszystkie ${N} języków, które możesz wybrać w aplikacji, pogrupowane według regionów.`,
    lastUpdated: "Ostatnia aktualizacja: listopad 2026",
    howTitle: "Jak działają języki w ReplyLingo",
    howBullets: [
      `Lista ReplyLingo obejmuje ${N} języków i każdy z nich możesz wybrać jako swój język lub język odpowiedzi. Język odebranej wiadomości głosowej jest wykrywany automatycznie, więc nigdy nie musisz go podawać.`,
      "Wybierasz jeden język, w którym czytasz i słuchasz tłumaczeń; w ustawieniach aplikacji w wersji polskiej nazywa się to „Preferowany język tłumaczenia”.",
      "Gdy odpowiadasz, mówisz w swoim języku, a ReplyLingo tłumaczy to i wypowiada w języku osoby, która do ciebie napisała i którego już wykryło.",
      `Odpowiedź głosowa jest dostępna w ${V} językach; w pozostałych ${N - V} dostajesz tłumaczenie tekstem („Tylko odpowiedź tekstowa” w aplikacji).`,
      "Języki o małych zasobach mają w aplikacji małą etykietę „Beta”: transkrypcja i tłumaczenie mogą być tam mniej dokładne.",
      "Dokładność jest najwyższa dla języków powszechnie używanych i wyraźnego dźwięku, a zmienia się w językach rzadszych oraz przy silnych akcentach i dialektach.",
    ],
    textOnlyLabel: "Tylko tekst:",
    regionTitles: {
      europe: "Europa",
      middleEast: "Bliski Wschód",
      southAsia: "Azja Południowa",
      eastAsia: "Azja Wschodnia",
      southeastAsia: "Azja Południowo-Wschodnia",
      africa: "Afryka",
      centralAsia: "Azja Środkowa",
      americasOceania: "Ameryka i Oceania",
    },
    otherTitle: "Języki spoza listy",
    otherParagraphs: [
      "Powyższa lista to języki, które możesz wybrać w aplikacji. Odebrane wiadomości głosowe są rozpoznawane automatycznie i czasem mogą być w innych językach lub odmianach regionalnych, ale nie ma gwarancji: zanim zaczniesz polegać na takim wyniku, sprawdź go na prawdziwej wiadomości za swoje 3 darmowe kredyty.",
      "Menu i przyciski samej aplikacji są przetłumaczone na 20 języków, czyli mniejszy zestaw niż języki głosowe powyżej.",
    ],
    faqs: [
      {
        q: "Ile języków obsługuje ReplyLingo?",
        a: `Selektor języka w aplikacji zawiera ${N} języków. Odebrane wiadomości są wykrywane automatycznie, a niektóre języki spoza listy też mogą działać.`,
      },
      {
        q: "Czy muszę wybrać język wiadomości głosowej?",
        a: "Nie. ReplyLingo samo wykrywa język mówiony. Wybierasz tylko język, w którym chcesz czytać i słuchać.",
      },
      {
        q: "Czy hindi i pendżabski są obsługiwane?",
        a: "Tak. Hindi, pendżabski, bengalski, gudżarati, marathi, tamilski, telugu, kannada, malajalam i urdu są na liście.",
      },
      {
        q: "Czy każdy język jest czytany na głos?",
        a: `Nie każdy. Odpowiedź głosowa jest dostępna w ${V} językach; w pozostałych ${N - V} dostajesz tłumaczenie tekstem.`,
      },
      {
        q: "Czy arabski jest obsługiwany, także dialekty?",
        a: "Arabski jest na liście. Dialekty są trudniejsze dla każdego systemu rozpoznawania mowy, więc wyniki bywają różne i warto dwa razy sprawdzić imiona oraz liczby.",
      },
    ],
    related: ["cennik", "najczesciej-zadawane-pytania", G1],
  }),
  {
    slug: "najczesciej-zadawane-pytania",
    enPath: "/faq",
    navLabel: "Najczęściej zadawane pytania",
    title: "FAQ ReplyLingo: cena, prywatność, aplikacje, dokładność",
    description:
      "20 odpowiedzi o ReplyLingo: czy jest darmowe, prywatność, aplikacje, dokładność, offline, zwroty i udostępnianie wiadomości głosowej.",
    h1: "Najczęstsze pytania o ReplyLingo: 20 odpowiedzi",
    subtitle: "Cena, prywatność, współpracujące aplikacje, dokładność i udostępnianie wiadomości głosowej.",
    lastUpdated: "Ostatnia aktualizacja: listopad 2026",
    published: "2026-11-02",
    modified: "2026-11-02",
    sections: [
      {
        title: "Krótka odpowiedź",
        paragraphs: [
          "ReplyLingo to aplikacja na iPhone'a i Androida, która tłumaczy wiadomości głosowe: udostępniasz wiadomość z WhatsApp, Telegrama lub innej aplikacji, a ona ją transkrybuje, tłumaczy i czyta na głos w twoim języku, po czym tłumaczy twoją nagraną odpowiedź na język nadawcy. Na start jest darmowa, z 3 kredytami i bez danych płatniczych.",
        ],
      },
      {
        title: "Jak udostępnić wiadomość głosową ReplyLingo",
        numbered: true,
        bullets: [
          "Zainstaluj ReplyLingo z App Store lub Google Play i kontynuuj jako gość.",
          "W WhatsApp lub Telegramie przytrzymaj wiadomość głosową.",
          "Dotknij Udostępnij (na iPhonie najpierw może pojawić się Przekaż dalej, a potem ikona udostępniania).",
          "Wybierz ReplyLingo w menu udostępniania. Na Androidzie aplikacja pojawia się w menu udostępniania dla plików audio.",
          "Poczekaj kilka sekund, potem przeczytaj i posłuchaj tłumaczenia. Przyciskiem „Pokaż oryginał” zobaczysz tekst w języku mówionym.",
        ],
      },
      {
        title: "Co dalej",
        paragraphs: [
          "Koszty opisuje strona z cennikiem, pełną listę języków znajdziesz na stronie języków, a przewodnik krok po kroku zawiera zrzuty ekranu.",
        ],
      },
    ],
    faqs: [
      {
        q: "Czym jest ReplyLingo?",
        a: "ReplyLingo to aplikacja na iPhone'a i Androida, która tłumaczy wiadomości głosowe. Transkrybuje nagranie, tłumaczy je na twój język, czyta na głos i pozwala odpowiedzieć głosem w języku nadawcy.",
      },
      {
        q: "Czy ReplyLingo jest darmowe?",
        a: "Na start tak: 3 darmowe kredyty bez danych płatniczych. Udostępniona wiadomość głosowa kosztuje pół kredytu, a nagrana odpowiedź jeden. Pro usuwa limit.",
      },
      {
        q: "Czy jest bezpłatny okres próbny?",
        a: "Tak. Uprawnieni nowi subskrybenci Pro dostają 3 dni za darmo. Aplikacja pokazuje, kiedy okres próbny się kończy i jaka cena obowiązuje potem.",
      },
      {
        q: "Ile kosztuje Pro?",
        a: "Cena zależy od kraju i jest pokazywana w aplikacji, dla planu miesięcznego i rocznego, zanim wykupisz subskrypcję.",
      },
      {
        q: "Jak anulować okres próbny lub subskrypcję?",
        a: "W ustawieniach sklepu: Ustawienia > Twoje imię > Subskrypcje na iPhonie albo Google Play > Płatności i subskrypcje > Subskrypcje na Androidzie. Zrezygnuj przed końcem okresu próbnego, żeby nie zostać obciążonym.",
      },
      {
        q: "Czy mogę dostać zwrot pieniędzy?",
        a: "Płatności idą przez Apple lub Google, więc o zwrot prosisz sklep, w którym kupiłeś subskrypcję. ReplyLingo nie może samo zwrócić zakupu ze sklepu.",
      },
      {
        q: "Z jakimi aplikacjami działa ReplyLingo?",
        a: "Z każdą aplikacją, która pozwala udostępnić plik audio: WhatsApp, Telegram, Signal, Messenger, Instagram, iMessage, Viber i inne. Jest przeznaczone głównie do wiadomości głosowych z WhatsApp.",
      },
      {
        q: "Jak udostępnić wiadomość głosową na iPhonie?",
        a: "Przytrzymaj wiadomość głosową w WhatsApp lub Telegramie, dotknij Udostępnij albo Przekaż dalej i wybierz ReplyLingo w menu udostępniania. W wiadomości audio iMessage najpierw dotknij Zachowaj, żeby nie wygasła.",
      },
      {
        q: "Jak udostępnić wiadomość głosową na Androidzie?",
        a: "Przytrzymaj wiadomość głosową, dotknij Udostępnij i wybierz ReplyLingo w menu udostępniania Androida. ReplyLingo przyjmuje pliki audio udostępniane z innych aplikacji.",
      },
      {
        q: "Jakie języki są obsługiwane?",
        a: `Lista języków w aplikacji ma ${N} pozycji, m.in. hiszpański, arabski, hindi, pendżabski, rosyjski, ukraiński, chiński i suahili. Pełna lista jest na stronie języków.`,
      },
      {
        q: "Czy muszę znać język wiadomości głosowej?",
        a: "Nie. ReplyLingo automatycznie wykrywa język mówiony.",
      },
      {
        q: "Jak dokładne jest tłumaczenie?",
        a: "Jest dobre przy wyraźnej mowie w powszechnych językach. Hałas, muzyka, kilka osób mówiących naraz i silne dialekty obniżają dokładność, a najczęściej mylą się imiona, liczby i adresy. Ważne rzeczy, takie jak pieniądze, zdrowie czy sprawy prawne, sprawdź jeszcze raz.",
      },
      {
        q: "Czy ReplyLingo działa offline?",
        a: "Nie. Tłumaczenie i nagrywanie wymagają internetu, bo przetwarzanie odbywa się online. Historię możesz jednak otworzyć offline i odtworzyć ponownie tłumaczenia zapisane na urządzeniu.",
      },
      {
        q: "Czy moje dane są prywatne?",
        a: "Audio i tekst są wysyłane bezpiecznym połączeniem do dostawców AI (OpenAI, a dla głosu Google Cloud) wyłącznie po to, by wykonać zamówione tłumaczenie. ReplyLingo nie przechowuje na serwerze kopii historii twoich rozmów: zostaje ona na twoim urządzeniu. Szczegóły są w polityce prywatności.",
      },
      {
        q: "Czy potrzebuję konta?",
        a: "Nie. Możesz kontynuować jako gość albo zalogować się przez Google lub Apple. Konto usuniesz w aplikacji albo na stronie usuwania konta.",
      },
      {
        q: "Jak długa może być wiadomość głosowa?",
        a: "Najlepiej działają nagrania do około 3 minut. Przy dłuższych tłumaczone są pierwsze 3 minuty, a aplikacja ci o tym powie.",
      },
      {
        q: "Czy mogę odpowiedzieć głosem w języku drugiej osoby?",
        a: "Tak. Nagrywasz odpowiedź w swoim języku, słuchasz podglądu, a ReplyLingo odsyła ją jako wiadomość głosową w języku nadawcy. Głos jest syntetyczny, nie twój.",
      },
      {
        q: "Czy mogę przeczytać tekst wiadomości głosowej?",
        a: "Tak. Dostajesz tłumaczenie tekstem, „Pokaż oryginał” odsłania transkrypcję w języku mówionym, a w Historii możesz skopiować transkrypcję.",
      },
      {
        q: "Czy tłumaczy rozmowy telefoniczne na żywo?",
        a: "Nie. ReplyLingo jest zaprojektowane do wiadomości głosowych i plików audio, które udostępniasz lub nagrywasz, pojedynczo, a nie do rozmów na żywo.",
      },
      {
        q: "Czy WhatsApp sam tłumaczy wiadomości głosowe?",
        a: "Nie. WhatsApp tłumaczy wiadomości tekstowe i potrafi transkrybować niektóre nagrania w tym samym języku, ale nie tłumaczy dźwięku. Udostępnienie nagrania ReplyLingo wypełnia tę lukę.",
      },
    ],
    related: ["cennik", "obslugiwane-jezyki", G1],
  },
];
