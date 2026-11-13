import type { LocalizedPage } from "../types";

// Batch 7 (Polish): voice translator, multilingual voicemail greeting, WhatLingo alternative.
// In-app labels ("Nagraj", "Pokaż oryginał") come from ReplyLingo-Mobile/src/locales/pl/common.json.

const U = "Zaktualizowano: listopad 2026";

export const plBatch7: LocalizedPage[] = [
  {
    slug: "tlumacz-glosowy",
    enPath: "/voice-translator-app",
    navLabel: "Tłumacz głosowy: tłumacz głosówki i odpowiadaj głosem",
    title: "Tłumacz głosowy: aplikacja do głosówek w 100+ językach",
    description:
      "Tłumacz głosowy na iPhone’a i Androida: tłumaczy głosówkę na Twój język i odpowiada głosem w jego. Ponad 100 języków, 3 darmowe tłumaczenia co tydzień.",
    h1: "Tłumacz głosowy: zrozum głosówkę i odpowiedz w jej języku",
    subtitle:
      "Tłumacz głosowy działający na głosówkach, które i tak dostajesz: słucha, tłumaczy, czyta wynik na głos i wypowiada Twoją odpowiedź w języku rozmówcy.",
    lastUpdated: U,
    published: "2026-11-06",
    modified: "2026-11-06",
    howTo: {
      name: "Jak użyć tłumacza głosowego z głosówką",
      steps: [
        "Zainstaluj ReplyLingo z App Store lub Google Play i kontynuuj jako gość.",
        "W czacie przytrzymaj głosówkę, dotknij Udostępnij i wybierz ReplyLingo.",
        "Przeczytaj transkrypcję i posłuchaj tłumaczenia w swoim języku.",
        "Nagraj odpowiedź w swoim języku i posłuchaj przetłumaczonego podglądu.",
        "Wyślij przetłumaczoną głosówkę do tego samego czatu z menu udostępniania.",
      ],
    },
    sections: [
      {
        title: "Krótka odpowiedź",
        paragraphs: [
          "ReplyLingo to tłumacz głosowy na iPhone’a i Androida: udostępniasz głosówkę aplikacji i po kilku sekundach czytasz ją i słuchasz w swoim języku. Potem nagrywasz odpowiedź po swojemu, a aplikacja wypowiada ją w języku rozmówcy; tłumaczy na ponad 100 języków, a odpowiedź głosowa jest dostępna w 55.",
        ],
      },
      {
        title: "Jak go używać, krok po kroku",
        numbered: true,
        bullets: [
          "Zainstaluj ReplyLingo z App Store lub Google Play. Możesz kontynuować jako gość.",
          "W WhatsAppie lub innym czacie przytrzymaj głosówkę, dotknij Udostępnij i wybierz ReplyLingo.",
          "Aplikacja rozpoznaje język nagrania. Przeczytaj transkrypcję i posłuchaj tłumaczenia; przycisk Pokaż oryginał wyświetla tekst tak, jak został powiedziany.",
          "Nagraj odpowiedź naturalnie, bez mówienia powoli i upraszczania.",
          "Posłuchaj podglądu przetłumaczonego głosu i wyślij go do czatu przez Udostępnij.",
          "Jeśli to Ty zaczynasz rozmowę, otwórz kartę Nagraj, wybierz język odbiorcy i mów.",
        ],
      },
      {
        title: "Co obejmuje, a czego nie",
        table: {
          headers: ["Chcesz…", "ReplyLingo", "Typowa alternatywa"],
          minWidth: "34rem",
          rows: [
            ["Zrozumieć otrzymaną głosówkę", "Tak, udostępniasz ją aplikacji", "Przepisać ją ręcznie i użyć tłumacza tekstu"],
            ["Odpowiedzieć głosówką", "Tak, w języku nadawcy (głos w 55 językach)", "Odpowiedzieć tekstem"],
            ["Tłumaczyć rozmowę na żywo", "To nie jest jego zadanie", "Tryb rozmowy w tłumaczu ogólnego użytku"],
            ["Tłumaczyć rozmowę telefoniczną w czasie rzeczywistym", "Nie", "ReplyLingo tego nie obsługuje"],
          ],
        },
      },
      {
        title: "Ograniczenia, o których warto wiedzieć",
        bullets: [
          "Głos tłumaczenia jest syntetyczny: to nie nagranie Twojego własnego głosu.",
          "Najlepiej działa przy głosówkach do około trzech minut; dłuższe są tłumaczone do pierwszych trzech minut.",
          "Hałas w tle obniża dokładność. Sprawdź imiona, liczby i adresy.",
          "Tłumaczenie i nagrywanie wymagają internetu; Historię można odsłuchać offline.",
        ],
        links: [
          { href: "/pl/cennik", label: "Cennik i bezpłatny okres próbny" },
          { href: "/pl/obslugiwane-jezyki", label: "Obsługiwane języki" },
        ],
      },
    ],
    faqs: [
      {
        q: "Jaki tłumacz głosowy jest najlepszy do głosówek z WhatsAppa?",
        a: "To zależy od potrzeby. Do zrozumienia otrzymanej głosówki i odpowiedzi głosówką w języku nadawcy ReplyLingo jest zrobiony właśnie do tego. Do tłumaczenia rozmowy na żywo lepszy będzie ogólny tłumacz z trybem rozmowy.",
      },
      {
        q: "Czy tłumaczy mój głos w trakcie mówienia?",
        a: "Tłumaczy nagraną wiadomość: mówisz, kończysz i dostajesz przetłumaczoną głosówkę do odsłuchu i wysłania. To nie jest tłumacz ustny dla rozmowy toczącej się w tej chwili.",
      },
      {
        q: "Czy druga osoba musi mieć aplikację?",
        a: "Nie. Dostaje zwykłą głosówkę w swoim języku w komunikatorze, którego już używa. Tylko Ty potrzebujesz ReplyLingo.",
      },
      {
        q: "Czy jest za darmo?",
        a: "Możesz zacząć za darmo z 3 darmowymi tłumaczeniami odnawianymi co tydzień. Subskrypcja Pro znosi limit, a nowi subskrybenci mają 3 dni bezpłatnego okresu próbnego; aktualna cena jest widoczna w aplikacji.",
      },
    ],
    related: ["jak-przetlumaczyc-wiadomosc-glosowa", "odpowiedz-na-wiadomosc-glosowa-w-innym-jezyku", "tlumaczenie-wiadomosci-glosowej-whatsapp"],
  },
  {
    slug: "powitanie-poczty-glosowej-w-wielu-jezykach",
    enPath: "/multilingual-voicemail-greeting",
    navLabel: "Powitanie poczty głosowej w wielu językach",
    title: "Powitanie poczty głosowej w wielu językach — ReplyLingo",
    description:
      "Jak zrobić powitanie poczty głosowej w kilku językach: nagraj po swojemu, wybierz język docelowy i odbierz przetłumaczony dźwięk. Bez znajomości języków.",
    h1: "Jak zrobić powitanie poczty głosowej w wielu językach",
    subtitle:
      "Mówisz tylko w swoim języku. ReplyLingo zamienia Twój komunikat w nagranie w każdym wybranym języku, gotowe do udostępnienia.",
    lastUpdated: U,
    published: "2026-11-06",
    modified: "2026-11-06",
    howTo: {
      name: "Jak zrobić powitanie poczty głosowej w kilku językach",
      steps: [
        "Zapisz powitanie w swoim języku: kim jesteś, kiedy oddzwonisz, inny kontakt.",
        "Otwórz kartę Nagraj w ReplyLingo i wybierz pierwszy język docelowy.",
        "Nagraj powitanie w swoim języku i posłuchaj przetłumaczonego podglądu.",
        "Udostępnij nagranie w miejscu, gdzie je zachowasz, np. w Plikach lub w poczcie.",
        "Powtórz dla każdego języka i sprawdź, jak operator lub centrala przyjmuje powitanie.",
      ],
    },
    sections: [
      {
        title: "Krótka odpowiedź",
        paragraphs: [
          "Aby mieć powitanie poczty głosowej w kilku językach, nagraj tekst w swoim języku na karcie Nagraj w ReplyLingo, wybierz język docelowy i odsłuchaj przetłumaczony dźwięk; potem powtórz to z kolejnym językiem i udostępnij każdy plik. Aplikacja tworzy nagranie, ale to, czy wgrasz je jako powitanie, zależy od operatora lub centrali telefonicznej.",
        ],
      },
      {
        title: "Co można, a czego nie",
        bullets: [
          "Dostajesz powitanie wypowiedziane w językach z odpowiedzią głosową (55), bez mówienia nimi.",
          "Zawsze nagrywasz w swoim języku: jedno nagranie nie jest używane ponownie dla kilku języków. Wybierz język, nagraj i powtórz dla następnego.",
          "ReplyLingo nie zmienia Twojej poczty głosowej. Niektórzy operatorzy i centrale przyjmują plik audio, inni tylko nagranie przez telefon.",
          "Głos jest syntetyczny i nie brzmi jak Ty.",
        ],
      },
      {
        title: "Krok po kroku",
        numbered: true,
        bullets: [
          "Napisz krótkie powitanie: imię lub nazwa firmy, kiedy oddzwonisz i co ma zrobić dzwoniący. Krótki tekst tłumaczy się czyściej.",
          "W ReplyLingo otwórz Nagraj i w selektorze wybierz język pierwszej wersji.",
          "Dotknij, aby zacząć nagrywanie, i przeczytaj powitanie w normalnym tempie w swoim języku.",
          "Poczekaj kilka sekund i odsłuchaj podglądu przetłumaczonego głosu.",
          "Jeśli coś brzmi źle, nagraj ponownie. Liczby i nazwy odsłuchaj dwa razy.",
          "Udostępnij nagranie do Plików, e-maila lub innej aplikacji, by je zachować, i przejdź do następnego języka.",
        ],
      },
      {
        title: "Jak umieścić je na poczcie głosowej",
        paragraphs: [
          "Najpierw sprawdź ustawienia poczty głosowej u operatora lub w centrali. Jeśli przyjmują plik audio, użyj zapisanego nagrania. Jeśli nagrywają wyłącznie przez rozmowę, ReplyLingo nie wgra go za Ciebie; zapytaj dostawcę o opcję przesłania pliku.",
          "Jedno powitanie wypowiadające kilka języków po kolei wymagałoby połączenia nagrań w jeden plik, czego ReplyLingo nie robi. Niektóre centrale oferują osobne powitanie na język lub menu językowe.",
        ],
        links: [
          { href: "/pl/tlumacz-glosowy", label: "Tłumacz głosowy: jak to działa" },
          { href: "/pl/obslugiwane-jezyki", label: "Obsługiwane języki" },
        ],
      },
    ],
    faqs: [
      {
        q: "Czy mogę nagrać powitanie raz i dostać je w innych językach?",
        a: "Za każdym razem nagrywasz w swoim języku. Dla każdego dodatkowego języka wybierasz go w Nagraj, mówisz to samo powitanie i dostajesz przetłumaczone nagranie. Nigdy nie musisz mówić w innych językach.",
      },
      {
        q: "Czy ReplyLingo zmienia moją pocztę głosową?",
        a: "Nie. Tworzy nagranie. To, czy możesz użyć go jako powitania, zależy od tego, co przyjmuje Twój operator lub centrala.",
      },
      {
        q: "W jakich językach może zabrzmieć powitanie?",
        a: "ReplyLingo tłumaczy na ponad 100 języków, a głos jest dostępny w 55. W pozostałych dostajesz tylko przetłumaczony tekst.",
      },
      {
        q: "Czy to jest darmowe?",
        a: "Możesz spróbować z 3 darmowymi tłumaczeniami odnawianymi co tydzień. Subskrypcja Pro znosi limit, a nowi subskrybenci mają 3 dni bezpłatnego okresu próbnego.",
      },
    ],
    related: ["tlumacz-glosowy", "odpowiedz-na-wiadomosc-glosowa-w-innym-jezyku", "obslugiwane-jezyki"],
  },
  {
    slug: "alternatywa-dla-whatlingo",
    enPath: "/whatlingo-alternative",
    navLabel: "Alternatywa dla WhatLingo",
    title: "Alternatywa dla WhatLingo: ReplyLingo do głosówek",
    description:
      "Szukasz alternatywy dla WhatLingo? Rzetelne porównanie: co każda aplikacja robi z głosówkami, jak się odpowiada i jak długi jest okres próbny.",
    h1: "Alternatywa dla WhatLingo: kiedy lepszy jest ReplyLingo",
    subtitle:
      "Obie aplikacje pomagają w WhatsAppie w obcym języku. Różni je sposób odpowiadania i to rozstrzyga wybór.",
    lastUpdated: U,
    note: "Dane o konkurencie pochodzą z naszego porównania z października 2026 i mogły się zmienić. Sprawdź w App Store.",
    published: "2026-11-06",
    modified: "2026-11-06",
    sections: [
      {
        title: "Krótka odpowiedź",
        paragraphs: [
          "ReplyLingo jest alternatywą dla WhatLingo, jeśli chcesz odpowiedzieć na głosówkę głosówką: nagrywasz w swoim języku, a aplikacja mówi to w języku rozmówcy. WhatLingo to aplikacja do tłumaczenia czatów, w której według naszego porównania z października 2026 odpowiedzi się wpisuje; jeśli głównie czytasz i piszesz, może pasować lepiej.",
        ],
      },
      {
        title: "Obok siebie",
        table: {
          headers: ["", "ReplyLingo", "WhatLingo"],
          minWidth: "36rem",
          rows: [
            ["Najlepsza do", "Głosówek w obie strony", "Tłumaczenia czatów przez pisanie"],
            ["Tłumaczy otrzymane głosówki", "Tak", "Tak"],
            ["Odpowiedź głosowa w jego języku", "Tak (głos w 55 językach)", "Nie, odpowiedzi się wpisuje"],
            ["Języki", "Tłumaczy na ponad 100", "Zobacz stronę w App Store"],
            ["Okres próbny", "3 dni dla nowych subskrybentów, plus 3 darmowe tłumaczenia odnawiane co tydzień", "7 dni (październik 2026)"],
          ],
        },
      },
      {
        title: "Kto powinien wybrać co",
        bullets: [
          "ReplyLingo, jeśli rodzina, partner lub współpracownicy wysyłają głosówki, a Ty chcesz odpowiadać głosem w ich języku.",
          "WhatLingo, jeśli głównie czytasz i piszesz i chcesz tłumaczyć wiadomości z czatu.",
          "Gdy się wahasz, wypróbuj obie: każda ma darmowy sposób na start.",
        ],
      },
      {
        title: "Gdzie ReplyLingo ma ograniczenia",
        bullets: [
          "Obsługuje nagrane głosówki, a nie rozmowy na żywo.",
          "Głosowa odpowiedź używa syntetycznego głosu, nie Twojego.",
          "Pro jest płatne po okresie próbnym; aktualną cenę widać w aplikacji.",
        ],
        links: [
          { href: "/replylingo-vs-whatlingo-vs-transcriber-for-whatsapp", label: "Pełne porównanie: ReplyLingo, WhatLingo, Transcriber i Owll (po angielsku)" },
          { href: "/pl/najlepsza-aplikacja-tlumacz-glosowek-whatsapp", label: "Najlepsza aplikacja do tłumaczenia głosówek z WhatsAppa" },
        ],
      },
    ],
    faqs: [
      {
        q: "Jaka jest dobra alternatywa dla WhatLingo?",
        a: "Do odpowiadania głosówką: ReplyLingo. Nagrywasz w swoim języku, a aplikacja mówi to w języku rozmówcy. Do tłumaczenia czatów przez pisanie WhatLingo może być lepszym wyborem.",
      },
      {
        q: "Czy WhatLingo odpowiada głosówką?",
        a: "W naszym porównaniu z października 2026 odpowiedzi w WhatLingo były wpisywane. Aktualne funkcje znajdziesz na jego stronie w App Store.",
      },
      {
        q: "Czy ReplyLingo jest tańszy niż WhatLingo?",
        a: "Nie podajemy tu cen, bo zależą od kraju i planu. Każda aplikacja pokazuje swoją w App Store przed subskrypcją.",
      },
      {
        q: "Czy działa z WhatsAppem?",
        a: "Tak. Przytrzymaj głosówkę w WhatsAppie, dotknij Udostępnij i wybierz ReplyLingo. Działa też z Telegramem i każdą aplikacją, która udostępnia plik audio.",
      },
    ],
    related: ["tlumacz-glosowy", "odpowiedz-na-wiadomosc-glosowa-w-innym-jezyku", "najlepsza-aplikacja-tlumacz-glosowek-whatsapp"],
  },
];
