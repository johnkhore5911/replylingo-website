import type { PrivacyDoc } from "./types";

export const pl: PrivacyDoc = {
  "title": "Prywatność ReplyLingo: nigdy nie zapisujemy twojego głosu",
  "description": "ReplyLingo nigdy nie przechowuje Twoich wiadomości głosowych i nikt ich nie słucha. Co jest przetwarzane, kto to otrzymuje i to niewiele, co zachowujemy.",
  "h1": "Polityka prywatności",
  "subtitle": "W skrócie: ReplyLingo nigdy nie przechowuje Twoich nagrań, transkrypcji ani tłumaczeń, a nikt nie słucha Twoich wiadomości głosowych. Tutaj wyjaśniamy dokładnie, co jest przetwarzane, kto to otrzymuje, dlaczego, i to niewiele, co zachowujemy.",
  "updated": "Ostatnia aktualizacja: grudzień 2026",
  "languageLabel": "Język",
  "notice": "To tłumaczenie jest udostępnione dla wygody. W razie różnic obowiązuje wersja angielska.",
  "englishLinkLabel": "Czytaj wersję angielską",
  "summary": {
    "heading": "W skrócie: nigdy nie zapisujemy twojego głosu",
    "points": [
      {
        "lead": "Twoje nagranie służy tylko do tłumaczenia, a potem jest usuwane. Nikt go nie słucha.",
        "body": "Gdy udostępniasz lub nagrywasz wiadomość głosową, nagranie trafia szyfrowanym połączeniem do Groq, które zamienia je na tekst (jeśli Groq jest niedostępny, robi to OpenAI). Następnie OpenAI tłumaczy tekst. Nikt w ReplyLingo nie słucha Twojego nagrania ani nie czyta Twoich wiadomości. Większość wiadomości głosowych jest przetwarzana wyłącznie w pamięci i nigdy nie jest zapisywana. Pliki większe niż 2 MB trafiają do prywatnego, szyfrowanego magazynu Cloudflare R2 tylko dlatego, że są za duże, by wysłać je bezpośrednio; są usuwane zaraz po zakończeniu przetwarzania, niezależnie od wyniku, a automatyczne czyszczenie usuwa wszelkie pozostałości w ciągu 1 dnia. Transkrypcja, tłumaczenie i wygenerowany głos nigdy nie są przechowywane na naszych serwerach."
      },
      {
        "lead": "Głos powstaje z tekstu, nie z twojego nagrania.",
        "body": "Tylko przetłumaczony tekst (nigdy Twoje nagranie) trafia do Google Cloud Text-to-Speech, a w przypadku kilku języków, takich jak perski, zulu i irlandzki, do ElevenLabs, aby utworzyć mówione tłumaczenie, które wraca prosto na Twój telefon."
      },
      {
        "lead": "Twoja historia zostaje na telefonie.",
        "body": "Rozmowy są przechowywane wyłącznie na twoim urządzeniu. Nie ma kopii na naszych serwerach, więc nie ma nic, co moglibyśmy czytać, sprzedawać lub zgubić."
      },
      {
        "lead": "Poza podstawowymi danymi logowania zachowujemy tylko dane o użyciu, aby zapobiegać nadużyciom.",
        "body": "Jeśli logujesz się przez Apple lub Google, zachowujemy twoje podstawowe dane logowania; goście ich nie mają. Poza tym trzymamy tylko licznik: identyfikator konta, ile darmowych tłumaczeń wykorzystano, status subskrypcji i zahaszowany identyfikator urządzenia, aby darmowych kredytów nie dało się nadużywać. To wszystko. Nic z tego nie zawiera nagrań, tekstu ani tego, co powiedziałeś. Jeśli usuniesz konto, usuniemy je wraz ze wszystkim, co jest z nim powiązane. Zachowujemy tylko zahaszowany identyfikator urządzenia i jego licznik bezpłatnego użycia, bez powiązania z Tobą ani Twoim kontem, i usuwamy go po 12 miesiącach bez użycia. Jeśli napiszesz do nas przez «Pomoc i opinie», przechowujemy również treść tej rozmowy (i ID Twojego konta) przez 12 miesięcy, aby móc odpowiedzieć, a następnie usuwamy ją automatycznie."
      }
    ],
    "transparency": {
      "before": "Dla pełnej przejrzystości: Groq, OpenAI, Google i ElevenLabs przetwarzają dane, aby zwrócić wynik, na własnych warunkach. ReplyLingo włączyło w Groq funkcję Zero Data Retention, więc Groq nie przechowuje Twojego nagrania ani jego transkrypcji. OpenAI deklaruje, że nie trenuje swoich modeli na danych z API i nie przechowuje nagrań wysłanych do transkrypcji; tekst wysłany do tłumaczenia może być przechowywany do 30 dni w celu wykrywania nadużyć zgodnie z jego standardowymi warunkami. Google deklaruje, że nie rejestruje tekstu wysyłanego do Cloud Text-to-Speech. Zobacz ",
      "openaiLink": "kontrolę danych OpenAI",
      "between": " i ",
      "googleLink": "politykę logowania danych Google",
      "after": ". Ich praktyki są takie, jak publikują w grudniu 2026, i mogą się zmienić."
    }
  },
  "sections": [
    {
      "title": "Co przetwarza ReplyLingo",
      "paragraphs": [
        "Tylko gdy uruchamiasz tłumaczenie, ReplyLingo przetwarza poniższe rzeczy. Nigdy nie nagrywa w tle ani bez twojego działania. Dostęp do mikrofonu jest zgłaszany przez system operacyjny i możesz go w każdej chwili cofnąć w ustawieniach urządzenia."
      ],
      "bullets": [
        "Nagrania głosowe wykonane w ReplyLingo oraz dźwięk udostępniony z innej aplikacji",
        "Transkrypcja (tekst) tego dźwięku",
        "Przetłumaczony tekst",
        "Tłumaczenie mówione (wygenerowany głos)"
      ]
    },
    {
      "title": "Kto to otrzymuje",
      "bullets": [
        "Groq: zamiana mowy na tekst, używany w pierwszej kolejności. Otrzymuje Twoje nagranie.",
        "OpenAI: rozpoznawanie języka i tłumaczenie. Otrzymuje transkrypcję; Twoje nagranie tylko wtedy, gdy Groq jest niedostępny.",
        "Google Cloud: zamiana tekstu na mowę. Otrzymuje tylko przetłumaczony tekst, aby utworzyć mówione nagranie. W językach bez głosu nic nie jest wysyłane.",
        "ElevenLabs: zamiana tekstu na mowę dla kilku języków (np. perskiego, zulu i irlandzkiego). Otrzymuje tylko przetłumaczony tekst.",
        "Cloudflare R2: tymczasowy magazyn dla wiadomości głosowych większych niż 2 MB. Przechowuje plik audio tylko do końca przetwarzania, potem jest on usuwany (automatyczne czyszczenie w ciągu 1 dnia)."
      ],
      "paragraphs": [
        "Każdy dostawca przetwarza dane wyłącznie po to, by zwrócić wynik twojego żądania, na własnych warunkach. Żadna inna usługa nie otrzymuje twoich nagrań, transkrypcji ani tłumaczeń."
      ]
    },
    {
      "title": "Co zachowujemy i jak długo",
      "bullets": [
        "Transkrypcje, tłumaczenia i wygenerowany głos: ReplyLingo ich nie przechowuje. Istnieją tylko w pamięci podczas przetwarzania Twojego żądania i nigdy nie są zapisywane w bazie danych. Nikt w ReplyLingo nie słucha Twojego nagrania ani nie czyta Twoich wiadomości.",
        "Wiadomości głosowe większe niż 2 MB: są przechowywane w prywatnym magazynie Cloudflare R2 tylko podczas przetwarzania, a potem natychmiast usuwane, niezależnie od wyniku. Automatyczna reguła usuwa wszelkie pozostałości po 1 dniu. Mniejsze wiadomości głosowe nigdy nie są przechowywane.",
        "Historia rozmów: przechowywana tylko na twoim urządzeniu, dopóki jej nie usuniesz, nie wyczyścisz danych aplikacji lub nie odinstalujesz aplikacji. Nie jest wysyłana do ReplyLingo.",
        "Dane o użyciu (identyfikator konta, liczniki tłumaczeń, status subskrypcji, zahaszowany identyfikator urządzenia i logi techniczne zawierające tylko nazwę dostawcy, czas i powodzenie): zachowywane, by egzekwować darmowe limity i zapobiegać nadużyciom. Nie zawierają nagrań ani tekstu.",
        "Rekord urządzenia chroniący przed nadużyciami (jednokierunkowy skrót identyfikatora urządzenia, licznik bezpłatnych tłumaczeń wykorzystanych na tym urządzeniu oraz informacja, czy jednorazowy bonus promocyjny został już wykorzystany): używany wyłącznie do egzekwowania bezpłatnych limitów i zapobiegania nadużyciom. Po usunięciu konta zostaje odłączony od konta i nie jest już z Tobą powiązany; nie jest używany do reklam ani śledzenia i nie jest udostępniany. Jest automatycznie usuwany po 12 miesiącach bez użycia.",
        "Dane konta (imię i e-mail z logowania przez Apple lub Google, jeśli z niego korzystasz): zachowywane, dopóki istnieje konto, i usuwane po jego usunięciu.",
        "Jedyny dźwięk na serwerach ReplyLingo to nasze wcześniej wygenerowane głosy próbne i krótka zapowiedź „Sent with ReplyLingo”, nigdy czyjeś nagrania.",
        "Wiadomości z «Pomoc i opinie» (tekst, który wysyłasz nam z Ustawień, nasze odpowiedzi, ID konta, wersja i język aplikacji): wykorzystywane wyłącznie do odpowiedzi i naprawy problemów, nigdy do reklam. Każda wiadomość jest usuwana automatycznie 12 miesięcy po napisaniu, a wszystkie są usuwane natychmiast po usunięciu konta."
      ]
    },
    {
      "title": "Konto i użycie",
      "paragraphs": [
        "Możesz korzystać z ReplyLingo jako gość lub zalogować się przez Apple albo Google. Konto nie jest wymagane.",
        "Darmowe tłumaczenia są liczone na konto i na urządzenie, aby darmowych kredytów nie dało się nadużywać. Ten licznik to wszystko, co zachowujemy o twoim użyciu."
      ]
    },
    {
      "title": "Jak używamy twoich danych",
      "bullets": [
        "Zamiana mowy na tekst",
        "Tłumaczenie wiadomości między językami",
        "Generowanie tłumaczeń i odpowiedzi mówionych",
        "Przechowywanie historii rozmów na twoim urządzeniu"
      ],
      "paragraphs": [
        "Twoje rozmowy nigdy nie są używane do reklam, profilowania ani żadnych niezwiązanych celów."
      ]
    },
    {
      "title": "Twoje wybory i zgoda",
      "paragraphs": [
        "ReplyLingo nie może tłumaczyć bez przetwarzania przez AI. Korzystając z nagrywania, udostępniania lub tłumaczenia, przyjmujesz do wiadomości, że Twój głos i tekst są wysyłane do Groq, OpenAI, Google Cloud i ElevenLabs, jak opisano wyżej, wyłącznie w celu utworzenia tłumaczenia lub głosu, o które prosisz.",
        "Ty masz kontrolę: nic nie jest wysyłane do dostawcy AI, dopóki nie uruchomisz tłumaczenia. W każdej chwili możesz cofnąć zgodę na mikrofon w ustawieniach urządzenia lub przestać korzystać z funkcji AI.",
        "Jeśli wycofasz zgodę, ReplyLingo przestaje wysyłać dane do dostawców AI, a funkcje od nich zależne (transkrypcja, tłumaczenie, głos) są niedostępne, dopóki ponownie się nie zgodzisz. Historia już zapisana na twoim urządzeniu pozostaje nietknięta."
      ]
    },
    {
      "title": "Usuwanie twoich danych",
      "bullets": [
        "Historia rozmów, nagrania, transkrypcje i tłumaczenia: usuń historię w aplikacji albo wyczyść dane aplikacji lub ją odinstaluj, aby usunąć wszystko z urządzenia.",
        "Konto: usuń konto w aplikacji albo napisz na poniższy adres, prosząc o usunięcie konta i danych logowania."
      ],
      "paragraphs": [
        "Ponieważ ReplyLingo nie przechowuje żadnej kopii twoich rozmów na serwerze, nie ma danych rozmów, które moglibyśmy usunąć. Dane przetwarzane przez Groq, OpenAI, Google Cloud lub ElevenLabs w celu realizacji żądania podlegają ich własnym politykom. Duże wiadomości głosowe tymczasowo przechowywane w Cloudflare R2 są usuwane już zaraz po przetworzeniu (najpóźniej w ciągu 1 dnia). Po usunięciu konta usuwane są rekord konta, identyfikatory logowania, imię, adres e-mail oraz wszelkie przesłane przez Ciebie opinie. Zachowujemy tylko opisany wyżej rekord urządzenia chroniący przed nadużyciami (jednokierunkowy skrót identyfikatora urządzenia i licznik bezpłatnego użycia, bez powiązania z Tobą ani Twoim kontem), aby usunięcie i ponowne utworzenie konta nie pozwalało ponownie uzyskać bezpłatnego użycia; jest on automatycznie usuwany po 12 miesiącach bez użycia."
      ]
    },
    {
      "title": "Analityka",
      "paragraphs": [
        "Zbieramy anonimowe dane analityczne. Nie zawierają nagrań, tekstu ani treści rozmów i nigdy nie służą reklamie. Obejmują:"
      ],
      "bullets": [
        "Wersję aplikacji",
        "Model urządzenia",
        "Dzienniki awarii",
        "Korzystanie z funkcji"
      ]
    },
    {
      "title": "Subskrypcje",
      "paragraphs": [
        "Subskrypcjami zarządza RevenueCat, a rozlicza je App Store lub Google Play.",
        "RevenueCat przetwarza status subskrypcji potrzebny do obsługi zakupów. ReplyLingo nie otrzymuje danych twojej karty płatniczej."
      ]
    },
    {
      "title": "Bezpieczeństwo",
      "paragraphs": [
        "Stosujemy standardowe w branży zabezpieczenia. Dane wysyłane do dostawców AI są przesyłane szyfrowanymi połączeniami. Większość nagrań jest przetwarzana wyłącznie w pamięci. Wiadomości głosowe większe niż 2 MB trafiają na krótko do prywatnego, szyfrowanego magazynu Cloudflare R2, do którego dostęp ma tylko nasz serwer, i są usuwane zaraz po zakończeniu przetwarzania (najpóźniej w ciągu 1 dnia). Nic nie jest zapisywane w bazie danych, więc nie ma zapisanego nagrania, które mogłoby wyciec."
      ]
    },
    {
      "title": "Dzieci",
      "paragraphs": [
        "ReplyLingo nie jest przeznaczone dla dzieci poniżej 13. roku życia."
      ]
    }
  ],
  "contact": {
    "heading": "Kontakt",
    "email": "E-mail:",
    "phone": "Telefon:"
  }
};
