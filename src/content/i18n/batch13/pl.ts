import { batch13 } from "./build";

// Partia 13 (polski), listopad 2026. Nazwy w aplikacji: ReplyLingo-Mobile/src/locales/pl/common.json
export const plB13 = batch13("Ostatnia aktualizacja: listopad 2026", [
  {
    slug: "chatgpt-tlumaczenie-wiadomosci-glosowej",
    navLabel: "Czy ChatGPT tłumaczy głosówki?",
    title: "Czy ChatGPT przetłumaczy wiadomość głosową z WhatsApp?",
    description:
      "Czy ChatGPT przetłumaczy głosówkę z WhatsApp? Co robi dobrze, co jest uciążliwe i szybszy sposób z ReplyLingo, by zrozumieć i odpowiedzieć.",
    h1: "Czy ChatGPT potrafi przetłumaczyć wiadomość głosową?",
    subtitle:
      "ChatGPT świetnie tłumaczy tekst. Głosówka z WhatsApp to co innego: dźwięk zamknięty w innej aplikacji. Oto, co działa, a co sprawia kłopot.",
    howToName: "Jak przetłumaczyć głosówkę z WhatsApp w ReplyLingo zamiast kopiować ją do ChatGPT",
    steps: [
      "Zainstaluj ReplyLingo z App Store lub Google Play.",
      "W WhatsApp przytrzymaj głosówkę i stuknij Udostępnij.",
      "Wybierz ReplyLingo w menu udostępniania.",
      "Przeczytaj tłumaczenie i stuknij Pokaż oryginał, by zobaczyć transkrypcję w języku nagrania.",
      "Odsłuchaj tłumaczenie albo nagraj odpowiedź w swoim języku i udostępnij ją z powrotem.",
    ],
    sections: [
      {
        title: "Krótka odpowiedź",
        paragraphs: [
          "ChatGPT bardzo dobrze tłumaczy tekst i, zależnie od planu i wersji aplikacji, może przyjąć dźwięk, ale głosówka z WhatsApp tkwi w WhatsAppie: trzeba ją najpierw wyeksportować jako plik, a odpowiedź wraca jako tekst w czacie. ReplyLingo jest zrobiona właśnie do tego: udostępniasz głosówkę z WhatsApp, a aplikacja rozpoznaje język, transkrybuje, tłumaczy, czyta na głos i pozwala odpowiedzieć głosem.",
        ],
      },
      {
        title: "Co ChatGPT robi dobrze, a co sprawia kłopot",
        bullets: [
          "Świetnie tłumaczy tekst, wyjaśnia idiomy i pomaga napisać uprzejmą odpowiedź.",
          "Wyciągnięcie dźwięku z czatu to najtrudniejsza część i różni się w każdej aplikacji.",
          "Odpowiedź wraca jako tekst: nie dostajesz gotowego nagrania w języku rozmówcy do wysłania.",
          "To asystent ogólny: nie podaje, w jakim języku mówiono, i nie prowadzi historii przetłumaczonych głosówek.",
        ],
      },
      {
        title: "Jak przetłumaczyć głosówkę w ReplyLingo",
        numbered: true,
        bullets: [
          "Zainstaluj ReplyLingo z App Store lub Google Play.",
          "W WhatsApp przytrzymaj głosówkę, stuknij Udostępnij i wybierz ReplyLingo.",
          "Przeczytaj tłumaczenie, stuknij Pokaż oryginał, by zobaczyć tekst w języku nagrania, i odsłuchaj je.",
          "Aby odpowiedzieć, nagraj się w swoim języku, sprawdź podgląd i udostępnij przetłumaczone nagranie na czacie.",
        ],
      },
      {
        title: "Jeśli wolisz zostać przy ChatGPT",
        paragraphs: [
          "Najpierw zamień głosówkę na tekst i wklej go. Jeśli WhatsApp oferuje transkrypcje w Twoim języku, włącz je w Ustawieniach, Czaty, i skopiuj tekst pod głosówką. Potem poproś ChatGPT o tłumaczenie i propozycję odpowiedzi. Najlepiej łączyć oba: ReplyLingo do dźwięku, ChatGPT do dopracowania słów.",
        ],
      },
      {
        title: "Zanim zaufasz tłumaczeniu",
        bullets: [
          "W ReplyLingo głosówki dłuższe niż 3 minuty są przycinane: tłumaczone są tylko pierwsze 3 minuty.",
          "W obu narzędziach dźwięk przetwarzają usługi AI. Nie udostępniaj nagrań z prywatnymi danymi innych osób.",
          "Imiona, liczby i adresy mylą się najczęściej: potwierdź je u nadawcy.",
        ],
      },
    ],
    faqs: [
      {
        q: "Czy ChatGPT przetłumaczy głosówkę z WhatsApp?",
        a: "Nie bezpośrednio z czatu. Potrzebujesz dźwięku jako pliku albo tekstu. ReplyLingo pomija ten krok: udostępniasz głosówkę prosto z WhatsApp.",
      },
      {
        q: "Jak najłatwiej zrozumieć głosówkę w obcym języku?",
        a: "Udostępnij ją w ReplyLingo z aplikacji do czatu. Rozpozna język, pokaże transkrypcję i tłumaczenie oraz przeczyta tłumaczenie na głos.",
      },
      {
        q: "Czy ReplyLingo jest lepsza od ChatGPT do głosówek?",
        a: "Do głosówek jest szybsza, bo bierze dźwięk z menu udostępniania i może odpowiedzieć głosem w drugim języku. Do pytań tekstowych i pomocy w redagowaniu lepszy jest ChatGPT.",
      },
      {
        q: "Czy to jest darmowe?",
        a: "ReplyLingo zaczyna się za darmo, z kilkoma tłumaczeniami odnawianymi co tydzień. Aplikacja pokazuje każdy płatny plan przed subskrypcją.",
      },
    ],
  },
  {
    slug: "tlumaczenie-dlugiej-wiadomosci-glosowej",
    navLabel: "Tłumaczenie długiej głosówki",
    title: "Jak przetłumaczyć długą głosówkę (ponad 3 minuty)",
    description:
      "Jak przetłumaczyć długą głosówkę z WhatsApp: co dzieje się po 3 minutach, jak podzielić nagranie i przetłumaczyć całą wiadomość.",
    h1: "Jak przetłumaczyć długą wiadomość głosową",
    subtitle:
      "Niektórzy wysyłają pięciominutowe głosówki. Oto, co ReplyLingo robi z długim nagraniem i jak przetłumaczyć całość.",
    howToName: "Jak przetłumaczyć głosówkę dłuższą niż 3 minuty",
    steps: [
      "Sprawdź, jak długa jest głosówka. Powyżej 3 minut tłumaczone są tylko pierwsze 3.",
      "Zapisz nagranie jako plik albo poproś nadawcę o ponowne wysłanie w krótszych wiadomościach.",
      "Jeśli masz plik, potnij go na części do 3 minut w dyktafonie lub edytorze audio na telefonie.",
      "Udostępnij pierwszą część w ReplyLingo i przeczytaj lub odsłuchaj tłumaczenie.",
      "Udostępnij kolejną część i powtarzaj, aż obejmiesz całe nagranie.",
    ],
    sections: [
      {
        title: "Krótka odpowiedź",
        paragraphs: [
          "ReplyLingo tłumaczy pierwsze 3 minuty głosówki, a resztę przycina. Aby przetłumaczyć długą wiadomość w całości, podziel nagranie na części do 3 minut albo poproś nadawcę o krótsze głosówki, a następnie udostępnij każdą część w ReplyLingo po kolei.",
        ],
      },
      {
        title: "Co dzieje się z długą głosówką",
        paragraphs: [
          "ReplyLingo obsługuje głosówki do około 3 minut. Dłuższa wiadomość jest przycinana: pierwsze 3 minuty są transkrybowane i tłumaczone, a reszta zostaje pominięta. Jeśli transkrypcja kończy się wcześniej niż to, co usłyszałeś, wiadomość trwała dłużej niż 3 minuty.",
        ],
      },
      {
        title: "Sposób 1: poproś o krótsze głosówki",
        paragraphs: [
          "To najszybsze, jeśli możesz napisać do tej osoby. Poproś, by to samo wysłała w dwóch lub trzech krótkich głosówkach albo przekazała tylko najważniejsze. Większość ludzi robi to chętnie.",
        ],
      },
      {
        title: "Sposób 2: podziel nagranie i przetłumacz każdą część",
        numbered: true,
        bullets: [
          "Zapisz głosówkę jako plik audio. Jeśli aplikacja na to nie pozwala, poproś o ponowne wysłanie.",
          "Otwórz ją w dyktafonie lub edytorze audio na telefonie i potnij na części do 3 minut, w naturalnej przerwie między zdaniami.",
          "Udostępnij pierwszą część w ReplyLingo albo użyj w aplikacji opcji wgrania pliku audio.",
          "Przeczytaj tłumaczenie i udostępnij następną część. Każda część jest przetwarzana jako jedno tłumaczenie.",
          "Zanotuj, co mówiła każda część, albo znajdź je później w zakładce Historia.",
        ],
      },
      {
        title: "Wskazówki",
        bullets: [
          "Stuknij Pokaż oryginał, by zobaczyć transkrypcję w języku nagrania i sprawdzić imiona oraz liczby.",
          "Głosówki do 3 minut nie trzeba dzielić: udostępnij ją jak zwykle.",
          "Głos tłumaczenia jest syntetyczny, a ReplyLingo nie jest tłumaczem na żywo.",
        ],
      },
    ],
    faqs: [
      {
        q: "Czy w ReplyLingo jest limit długości głosówki?",
        a: "Tak. Głosówki dłuższe niż 3 minuty są przycinane: tłumaczone są pierwsze 3 minuty, a reszta zostaje pominięta.",
      },
      {
        q: "Jak przetłumaczyć pięciominutową głosówkę?",
        a: "Podziel ją na dwie części do 3 minut albo poproś o ponowne wysłanie w dwóch krótszych głosówkach i udostępnij każdą część w ReplyLingo.",
      },
      {
        q: "Skąd wiem, że moja głosówka została przycięta?",
        a: "Jeśli transkrypcja i tłumaczenie kończą się przed nagraniem, trwało ono dłużej niż 3 minuty. Resztę przetłumacz osobno.",
      },
      {
        q: "Czy długa głosówka zużywa więcej tłumaczeń?",
        a: "Każda udostępniona część jest przetwarzana jako jedno tłumaczenie, więc podzielona głosówka zużywa jedno tłumaczenie na część.",
      },
    ],
  },
  {
    slug: "jak-dokladne-jest-tlumaczenie-wiadomosci-glosowych",
    navLabel: "Jak dokładne jest tłumaczenie?",
    title: "Jak dokładne jest tłumaczenie wiadomości głosowych?",
    description:
      "Jak dokładne jest tłumaczenie głosówek? Co wpływa na wynik (akcent, hałas, slang, imiona), jak sprawdzić tłumaczenie i kiedy dopytać.",
    h1: "Jak dokładne jest tłumaczenie wiadomości głosowych?",
    subtitle:
      "Wyraźną głosówkę zwykle tłumaczy się dobrze. Z hałasem, slangiem i imionami trzeba uważać bardziej. Oto, co robi różnicę i jak to sprawdzić.",
    sections: [
      {
        title: "Krótka odpowiedź",
        paragraphs: [
          "Tłumaczenie głosówki jest zwykle na tyle dokładne, by zrozumieć główną treść, gdy dźwięk jest wyraźny, ale pogarsza się przy hałasie w tle, silnym akcencie, slangu, mieszaniu języków oraz przy imionach i liczbach. ReplyLingo pokazuje oryginalną transkrypcję obok tłumaczenia, byś mógł sprawdzić to, co ważne, a niektóre języki są oznaczone jako Beta, bo mogą być mniej dokładne.",
        ],
      },
      {
        title: "Dwa etapy, dwa miejsca na błędy",
        paragraphs: [
          "Najpierw dźwięk zamienia się w tekst, potem jest tłumaczony. Jeśli słowo zostanie źle usłyszane w pierwszym etapie, tłumaczenie poda je pewnie, ale błędnie. Dlatego warto widzieć transkrypcję oprócz tłumaczenia.",
        ],
      },
      {
        title: "Co poprawia, a co pogarsza dokładność",
        bullets: [
          "Poprawia: czysty dźwięk, jedna osoba mówiąca, normalne tempo i pełne zdania.",
          "Pogarsza: hałas, muzyka, kilka osób naraz, silne akcenty i dialekty, bardzo szybka mowa.",
          "Pogarsza: slang, żarty, ironia i idiomy, których nie da się tłumaczyć słowo w słowo.",
          "Pogarsza: wiadomości mieszające dwa języki, bardzo krótkie nagrania i języki oznaczone jako Beta.",
          "Najłatwiej źle usłyszeć: imiona, liczby, adresy i godziny.",
        ],
      },
      {
        title: "Jak sprawdzić tłumaczenie w ReplyLingo",
        numbered: true,
        bullets: [
          "Udostępnij głosówkę w ReplyLingo i przeczytaj tłumaczenie.",
          "Stuknij Pokaż oryginał, by zobaczyć transkrypcję w języku nagrania.",
          "Sprawdź imiona, liczby, miejsca i daty. Jeśli coś brzmi dziwnie, poproś osobę o potwierdzenie.",
          "Odsłuchaj oryginał jeszcze raz w miejscu, które nie ma sensu, i zwróć uwagę na hałas.",
          "Jeśli to ważne, odpowiedz w jej języku i poproś o potwierdzenie tego, co zrozumiałeś.",
        ],
      },
      {
        title: "Kiedy nie polegać wyłącznie na tłumaczeniu",
        bullets: [
          "Sprawy prawne, medyczne i finansowe, umowy i dokumenty urzędowe.",
          "Wszystko, gdzie błędna liczba lub imię kosztowałyby pieniądze albo wyrządziły szkodę.",
          "W takich przypadkach potwierdź u osoby lub skorzystaj z wykwalifikowanego tłumacza.",
        ],
      },
    ],
    faqs: [
      {
        q: "Jak dokładne jest tłumaczenie głosówki?",
        a: "Zwykle wystarczy, by zrozumieć główną treść, jeśli dźwięk jest wyraźny. Przy hałasie, silnych akcentach, slangu lub mieszaniu języków spada, a imiona i liczby zawsze warto sprawdzić.",
      },
      {
        q: "Dlaczego tłumaczenie czasem brzmi źle?",
        a: "Często słowo zostało źle usłyszane w transkrypcji. Stuknij Pokaż oryginał, by zobaczyć tekst i znaleźć błąd.",
      },
      {
        q: "Czy mogę polegać na tym przy ważnych wiadomościach?",
        a: "W codziennych sprawach tak. Przy sprawach prawnych, medycznych, finansowych lub urzędowych potwierdź u osoby albo skorzystaj z tłumacza.",
      },
      {
        q: "Co oznacza Beta przy niektórych językach?",
        a: "To nowsze języki w aplikacji, które mogą być mniej dokładne niż główne. Sprawdzaj te tłumaczenia staranniej.",
      },
    ],
  },
]);
