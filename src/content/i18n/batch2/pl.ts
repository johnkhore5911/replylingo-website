import type { LocalizedPage } from "../types";

// SEO batch 2 (October 2026): platform pages and the localized versions of three English guides.
// Written natively, not translated word for word.
const WA = "/pl/tlumaczenie-wiadomosci-glosowej-whatsapp";
const REPLY = "/pl/odpowiedz-na-wiadomosc-glosowa-w-innym-jezyku";
const links = (...extra: { href: string; label: string }[]) => [
  { href: WA, label: "Jak przetłumaczyć wiadomość głosową na WhatsAppie" },
  { href: REPLY, label: "Jak odpowiedzieć na głosówkę w innym języku" },
  ...extra,
];

export const plBatch2: LocalizedPage[] = [
  {
    slug: "tlumaczenie-glosowki-instagram",
    enPath: "/translate-instagram-voice-message",
    navLabel: "Jak przetłumaczyć głosówkę z Instagrama",
    title: "Tłumaczenie głosówki z Instagrama (DM) — ReplyLingo",
    description:
      "Instagram zamienia głosówkę na tekst, ale jej nie tłumaczy. Co naprawdę działa i jak przetłumaczyć głosówkę z Instagrama w ReplyLingo.",
    h1: "Jak przetłumaczyć głosówkę z Instagrama",
    subtitle:
      "Instagram potrafi pokazać tekst głosówki z wiadomości prywatnych, ale tylko w języku nagrania. Sprawdzamy, co aplikacja oferuje i jak dostać tłumaczenie.",
    lastUpdated: "Ostatnia aktualizacja: październik 2026",
    note: "Na podstawie Centrum pomocy Instagrama, stan z października 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Jak przetłumaczyć głosówkę z Instagrama w ReplyLingo",
      steps: [
        "Zainstaluj ReplyLingo z App Store lub Google Play i kontynuuj jako gość.",
        "Poproś nadawcę, by wysłał głosówkę jeszcze raz przez WhatsApp lub Telegram, albo odtwórz ją na Instagramie na pełnej głośności.",
        "Jeśli odtwarzasz, nagraj ją w cichym pokoju aplikacją Dyktafon na iPhonie albo dyktafonem na Androidzie.",
        "Otwórz wiadomość lub nagranie, stuknij Udostępnij i wybierz ReplyLingo.",
        "Przeczytaj tłumaczenie, odsłuchaj je w swoim języku i w razie potrzeby nagraj odpowiedź.",
      ],
    },
    sections: [
      {
        title: "Krótka odpowiedź",
        paragraphs: [
          "Tak, ale z obejściem. Instagram sam nie tłumaczy wiadomości głosowych, a w jego Centrum pomocy nie ma przycisku zapisu ani udostępniania dla otrzymanej głosówki, więc ReplyLingo musi dostać nagranie jako plik. Poproś nadawcę o ponowne wysłanie przez WhatsApp lub Telegram albo nagraj odtwarzaną głosówkę dyktafonem i udostępnij nagranie aplikacji.",
        ],
      },
      {
        title: "Co Instagram robi z głosówkami",
        bullets: [
          "Transkrypcja: pod wiadomością głosową jest przycisk transkrypcji (w angielskiej wersji „View transcription”). Pokazuje tekst w tym samym języku, w którym mówiono.",
          "Tłumaczenie: opcja tłumaczenia (przytrzymaj wiadomość) jest w pomocy Instagrama opisana dla wiadomości tekstowych na iPhonie i Androidzie. Nie ma tam słowa o głosówkach.",
          "Zapis i udostępnianie: nie znaleźliśmy w Centrum pomocy sposobu, by zapisać otrzymaną głosówkę albo wysłać ją do innej aplikacji. Rozszerzenia do przeglądarki i „pobieraczki” z internetu nie są funkcją Instagrama, więc ich nie polecamy.",
        ],
      },
      {
        title: "Na iPhonie: nagraj odtwarzaną głosówkę",
        numbered: true,
        bullets: [
          "Otwórz rozmowę na Instagramie i włącz głosówkę na pełnej głośności.",
          "Nagraj ją aplikacją Dyktafon (Voice Memos), w cichym pomieszczeniu, z telefonem blisko głośnika.",
          "W Dyktafonie stuknij nagranie, potem przycisk Więcej i Udostępnij.",
          "Wybierz ReplyLingo i poczekaj kilka sekund na transkrypcję i tłumaczenie.",
        ],
      },
      {
        title: "Na Androidzie: nagraj odtwarzaną głosówkę",
        numbered: true,
        bullets: [
          "Odtwórz głosówkę na Instagramie na pełnej głośności.",
          "Nagraj ją w cichym pokoju dyktafonem telefonu, np. Google Recorder albo Samsung Voice Recorder, albo drugim telefonem.",
          "Przytrzymaj nagranie i stuknij Udostępnij (w Google Recorder: Udostępnij plik, potem Audio).",
          "Wybierz ReplyLingo. Tłumaczenie pojawi się po kilku sekundach.",
        ],
      },
      {
        title: "Najprostszy sposób: poproś o ponowne wysłanie",
        paragraphs: [
          "Jeśli rozmówca korzysta też z WhatsAppa albo Telegrama, poproś go o to samo nagranie tam. Wtedy wystarczy przytrzymać wiadomość, stuknąć Udostępnij i wybrać ReplyLingo, a jakość jest lepsza niż przy nagrywaniu z głośnika.",
        ],
      },
      {
        title: "Czego to nie rozwiąże",
        bullets: [
          "Nagranie z głośnika łapie szum pokoju, więc imiona, liczby i adresy mogą być przekręcone. Ważne szczegóły potwierdź z nadawcą.",
          "ReplyLingo działa najlepiej z nagraniami do około trzech minut. Dłuższy plik jest ucinany do trzech minut albo odrzucany, zależnie od formatu.",
          "Transkrypcja Instagrama bez tłumaczenia nic nie da, jeśli nie czytasz tego języka.",
          "Nagrywaj tylko rozmowy, w których sam bierzesz udział, i nie rozsyłaj cudzych głosówek.",
        ],
      },
      {
        title: "Dalsze kroki",
        paragraphs: [
          "Po zrozumieniu wiadomości odpowiedz głosem we własnym języku i wyślij tłumaczenie z powrotem.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Czy Instagram potrafi przetłumaczyć wiadomość głosową?",
        a: "Nie znaleźliśmy takiej funkcji. Opcja Tłumacz jest opisana dla wiadomości tekstowych, a przy głosówkach Instagram pokazuje transkrypcję w języku nagrania.",
      },
      {
        q: "Czy Instagram zamienia głosówkę na tekst?",
        a: "Tak. Pod wiadomością głosową jest przycisk transkrypcji. Tekst jest w tym samym języku co nagranie, a Centrum pomocy nie podaje listy języków.",
      },
      {
        q: "Czy mogę pobrać albo zapisać głosówkę z Instagrama?",
        a: "Centrum pomocy Instagrama nie opisuje takiej opcji dla otrzymanych wiadomości. Najpewniej poproś nadawcę o wysłanie nagrania przez WhatsApp lub Telegram.",
      },
      {
        q: "Czy nagrywanie z głośnika wystarczy do tłumaczenia?",
        a: "Zwykle tak, jeśli nagrasz w ciszy i blisko źródła dźwięku. Dokładność jest niższa niż przy pliku udostępnionym wprost.",
      },
      {
        q: "Czy to działa na iPhonie i Androidzie?",
        a: "Tak. ReplyLingo jest w App Store i Google Play, a nagranie przekazujesz przez zwykłe menu udostępniania.",
      },
    ],
    related: [
      "jak-przetlumaczyc-wiadomosc-glosowa",
      "tlumaczenie-wiadomosci-glosowej-whatsapp",
      "tlumaczenie-glosowki-messenger",
      "tlumaczenie-nagrania-dyktafonu-plik-audio",
    ],
  },
  {
    slug: "tlumaczenie-glosowki-messenger",
    enPath: "/translate-messenger-voice-message",
    navLabel: "Jak przetłumaczyć głosówkę z Messengera",
    title: "Tłumaczenie głosówki z Messengera — ReplyLingo",
    description:
      "Messenger zamienia głosówkę na tekst tylko w języku nagrania. Co oferuje i jak przetłumaczyć wiadomość głosową z Messengera w ReplyLingo.",
    h1: "Jak przetłumaczyć głosówkę z Messengera",
    subtitle:
      "Messenger ma opcję transkrypcji, ale nie tłumaczy. Sprawdź, co obejmuje, i jak zrozumieć głosówkę w języku, którego nie znasz.",
    lastUpdated: "Ostatnia aktualizacja: październik 2026",
    note: "Na podstawie Centrum pomocy Messengera, stan z października 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Jak przetłumaczyć głosówkę z Messengera w ReplyLingo",
      steps: [
        "Zainstaluj ReplyLingo z App Store lub Google Play i kontynuuj jako gość.",
        "Poproś nadawcę o wysłanie głosówki jeszcze raz przez WhatsApp lub Telegram albo jako plik audio.",
        "Jeśli to niemożliwe, odtwórz głosówkę w Messengerze i nagraj ją dyktafonem telefonu w cichym miejscu.",
        "Stuknij Udostępnij przy wiadomości lub nagraniu i wybierz ReplyLingo.",
        "Przeczytaj tłumaczenie, odsłuchaj je i w razie potrzeby nagraj odpowiedź.",
      ],
    },
    sections: [
      {
        title: "Krótka odpowiedź",
        paragraphs: [
          "Tak, ale z obejściem. Messenger potrafi zapisać otrzymaną głosówkę jako tekst (przytrzymaj ją i wybierz transkrypcję), lecz jej nie tłumaczy, a w pomocy nie opisano zapisu ani udostępniania głosówki do innych aplikacji. Żeby przetłumaczyć ją w ReplyLingo, potrzebujesz nagrania jako pliku: poproś o nie przez WhatsApp lub Telegram albo nagraj je dyktafonem w trakcie odtwarzania.",
        ],
      },
      {
        title: "Co Messenger robi z głosówkami",
        bullets: [
          "Transkrypcja: przytrzymaj otrzymaną głosówkę i wybierz opcję transkrypcji (po angielsku „Transcribe”). Tekst pojawia się pod wiadomością i widzisz go tylko ty. Funkcja jest wprowadzana stopniowo, więc może się nie pokazać.",
          "Języki: lista w pomocy Messengera obejmuje m.in. polski, angielski, niemiecki, francuski, włoski, hiszpański, portugalski, turecki, niderlandzki i rosyjski. Ukraińskiego na liście nie było.",
          "Prywatność: Meta podaje, że transkrybowana głosówka jest przekazywana Mecie, także w czatach szyfrowanych end-to-end.",
          "Przekazywanie dalej: przytrzymaj wiadomość, wybierz More, potem Forward (opcję przekazywania). To wysyła ją tylko do innego czatu w Messengerze i nie daje pliku audio.",
          "Zapis na telefon: nie znaleźliśmy w pomocy Messengera artykułu o zapisywaniu otrzymanej głosówki.",
        ],
      },
      {
        title: "Na iPhonie",
        numbered: true,
        bullets: [
          "Włącz głosówkę w Messengerze na pełnej głośności.",
          "Nagraj ją aplikacją Dyktafon (Voice Memos) w cichym pokoju.",
          "W Dyktafonie stuknij nagranie, przycisk Więcej i Udostępnij.",
          "Wybierz ReplyLingo. Po kilku sekundach zobaczysz tekst i tłumaczenie.",
        ],
      },
      {
        title: "Na Androidzie",
        numbered: true,
        bullets: [
          "Odtwórz głosówkę w Messengerze na pełnej głośności.",
          "Nagraj ją aplikacją do nagrywania, np. Google Recorder albo Samsung Voice Recorder.",
          "Przytrzymaj nagranie i stuknij Udostępnij (w Google Recorder: Udostępnij plik, potem Audio).",
          "Wybierz ReplyLingo, żeby dostać transkrypcję i tłumaczenie.",
        ],
      },
      {
        title: "Ograniczenia",
        bullets: [
          "Nagrywanie z głośnika dodaje szum, więc liczby, nazwy i adresy sprawdź z nadawcą.",
          "Pliki dłuższe niż około trzech minut są ucinane do trzech minut albo odrzucane, zależnie od formatu.",
          "Na iPhonie ReplyLingo przyjmuje jeden plik naraz.",
          "Wiadomości audio w Messengerze nie są dostępne dla każdego konta, więc kroki mogą się nieco różnić na Twoim telefonie.",
        ],
      },
      {
        title: "Transkrypcja czy tłumaczenie?",
        paragraphs: [
          "Jeśli czytasz język rozmówcy, transkrypcja Messengera może wystarczyć. Jeśli nie, tekst w tym samym języku niewiele zmienia. ReplyLingo zapisuje mowę, tłumaczy ją na Twój język i odczytuje, a także zamienia Twoją odpowiedź w wiadomość głosową w języku nadawcy.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Czy Messenger tłumaczy wiadomości głosowe?",
        a: "Nie. Messenger zamienia głosówki na tekst w wybranych językach, ale pomoc nie opisuje tłumaczenia. Tekst jest w języku nagrania.",
      },
      {
        q: "Gdzie jest przycisk transkrypcji w Messengerze?",
        a: "Przytrzymaj otrzymaną wiadomość głosową i wybierz opcję transkrypcji. Meta pisze, że funkcja jest wprowadzana stopniowo i nie działa we wszystkich językach.",
      },
      {
        q: "Czy da się zapisać głosówkę z Messengera?",
        a: "Nie znaleźliśmy takiego artykułu w pomocy. Przekazanie dalej zostawia wiadomość w Messengerze. Pewniej poprosić nadawcę o nagranie przez inną aplikację albo nagrać odtwarzanie.",
      },
      {
        q: "Czy transkrypcja Messengera obsługuje polski?",
        a: "Polski jest na liście języków w pomocy Messengera. Ukraiński nie był wymieniony w momencie sprawdzania w październiku 2026.",
      },
      {
        q: "Czy moje nagrania są prywatne?",
        a: "Historia zostaje na Twoim urządzeniu, a ReplyLingo nie trzyma na serwerze kopii nagrań ani tłumaczeń. Dźwięk trafia do OpenAI i Google Cloud tylko na czas przetwarzania.",
      },
    ],
    related: [
      "jak-przetlumaczyc-wiadomosc-glosowa",
      "tlumaczenie-wiadomosci-glosowej-whatsapp",
      "tlumaczenie-glosowki-instagram",
      "tlumaczenie-glosowki-viber",
    ],
  },
  {
    slug: "tlumaczenie-glosowki-viber",
    enPath: "/translate-viber-voice-message",
    navLabel: "Jak przetłumaczyć głosówkę z Vibera",
    title: "Tłumaczenie głosówki z Vibera — ReplyLingo",
    description:
      "Viber tłumaczy tekst, ale nie głosówki. Jak wyciągnąć wiadomość głosową z Vibera i przetłumaczyć ją w ReplyLingo, np. z ukraińskiego na polski.",
    h1: "Jak przetłumaczyć głosówkę z Vibera",
    subtitle:
      "Viber jest popularny w Polsce i na Ukrainie, ale nie ma przycisku do tłumaczenia głosówek. Oto co potrafi i jak sobie z tym poradzić.",
    lastUpdated: "Ostatnia aktualizacja: październik 2026",
    note: "Na podstawie Centrum pomocy Vibera, stan z października 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Jak przetłumaczyć głosówkę z Vibera w ReplyLingo",
      steps: [
        "Zainstaluj ReplyLingo z App Store lub Google Play i kontynuuj jako gość.",
        "Wyciągnij nagranie z Vibera: poproś nadawcę o ponowne wysłanie przez WhatsApp lub Telegram albo znajdź plik w folderze mediów Vibera na komputerze.",
        "Prześlij plik na telefon, np. mailem lub przez chmurę.",
        "Otwórz plik, stuknij Udostępnij i wybierz ReplyLingo.",
        "Przeczytaj transkrypcję, odsłuchaj tłumaczenie i w razie potrzeby nagraj odpowiedź.",
      ],
    },
    sections: [
      {
        title: "Krótka odpowiedź",
        paragraphs: [
          "Tak, ale z obejściem. Viber tłumaczy wiadomości tekstowe, nie głosówki, a w jego Centrum pomocy nie ma opcji zapisu ani udostępnienia wiadomości głosowej na telefonie. Najpewniej poproś nadawcę o ponowne wysłanie przez WhatsApp lub Telegram albo skopiuj plik z folderu mediów Vibera na komputerze i udostępnij go aplikacji ReplyLingo.",
        ],
      },
      {
        title: "Co Viber robi z głosówkami",
        bullets: [
          "Tłumaczenie: przytrzymaj wiadomość i wybierz opcję tłumaczenia. Viber pisze, że tłumaczenie widzisz tylko ty, ale nie wspomina o wiadomościach głosowych.",
          "Głosówka na tekst: subskrybenci Viber Plus mogą zamienić otrzymaną głosówkę na tekst ikoną w dymku. Według Vibera działa to na razie tylko na iOS, wymaga internetu, ma limit 7000 znaków i używa języków dyktowania iOS. Tekst zostaje w języku nagrania.",
          "Menu na telefonie: w pomocy Vibera przy wiadomości są m.in. opcje odpowiedzi, kopiowania, przekazywania dalej, tłumaczenia, przypinania i usuwania. Pobieranie i zapis jako (Download, Save as) są opisane dla Vibera na komputerze.",
          "Na komputerze: Viber podaje, że odebrane zdjęcia, filmy i wiadomości głosowe trafiają do folderu pokazanego w ustawieniach. Pliki, których nie otworzysz, są usuwane po 14 dniach.",
        ],
      },
      {
        title: "Sposób 1: plik z Vibera na komputerze",
        numbered: true,
        bullets: [
          "Na komputerze otwórz Viber i odtwórz głosówkę, żeby się pobrała.",
          "W ustawieniach Vibera sprawdź, jaki folder mediów jest wskazany, i znajdź w nim nowy plik.",
          "Wyślij plik na telefon mailem albo przez chmurę i otwórz go.",
          "Stuknij Udostępnij i wybierz ReplyLingo.",
        ],
      },
      {
        title: "Sposób 2: poproś o nagranie przez inną aplikację",
        numbered: true,
        bullets: [
          "Poproś rozmówcę, by wysłał tę samą głosówkę przez WhatsApp albo Telegram, albo jako plik audio.",
          "Przytrzymaj wiadomość, stuknij Udostępnij i wybierz ReplyLingo.",
        ],
      },
      {
        title: "Sposób 3: nagraj odtwarzanie",
        numbered: true,
        bullets: [
          "Odtwórz głosówkę w Viberze na pełnej głośności.",
          "Nagraj ją aplikacją Dyktafon (Voice Memos) na iPhonie albo dyktafonem na Androidzie, np. Google Recorder lub Samsung Voice Recorder.",
          "Otwórz nagranie, stuknij Udostępnij (w Dyktafonie najpierw Więcej) i wybierz ReplyLingo.",
        ],
      },
      {
        title: "Przykład: Ukrainka pisze do Polaka",
        paragraphs: [
          "Mieszkasz w Polsce, a znajoma z Ukrainy wysyła Ci w Viberze głosówkę po ukraińsku. Transkrypcja Viber Plus dałaby tylko ukraiński tekst. Po udostępnieniu nagrania ReplyLingo pokazuje tekst, tłumaczenie po polsku i pozwala odpowiedzieć głosem po polsku, a Twoja odpowiedź wraca po ukraińsku.",
        ],
      },
      {
        title: "Czego to nie rozwiąże",
        bullets: [
          "Viber nie opisuje formatu audio swoich głosówek. Jeśli ReplyLingo nie otworzy pliku z komputera, użyj sposobu 2 albo 3.",
          "Nagranie z głośnika łapie szum, więc imiona, kwoty i daty sprawdź z nadawcą.",
          "ReplyLingo działa z nagraniami do około trzech minut, dłuższe są ucinane albo odrzucane.",
          "Głosówka na tekst w Viber Plus jest płatna, nie we wszystkich krajach i niczego nie tłumaczy.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Czy Viber potrafi przetłumaczyć wiadomość głosową?",
        a: "Viber ma opcję tłumaczenia wiadomości, ale pomoc nie mówi, że działa dla głosówek. Subskrybenci Viber Plus na iOS dostają za to tekst w języku nagrania.",
      },
      {
        q: "Czy Viber zamienia głosówkę na tekst?",
        a: "Tak, w ramach Viber Plus i według pomocy na razie tylko na iOS. Stukasz ikonę w dymku wiadomości. Wymaga internetu i ma limit 7000 znaków.",
      },
      {
        q: "Czy mogę zapisać głosówkę z Vibera?",
        a: "Na telefonie pomoc Vibera nie pokazuje zapisu głosówki. Na komputerze odebrane wiadomości głosowe trafiają do folderu pokazanego w ustawieniach.",
      },
      {
        q: "Czy ReplyLingo rozumie ukraiński?",
        a: "ReplyLingo obsługuje ponad 100 języków i sam rozpoznaje język nagrania. Odpowiedź głosowa jest dostępna w 55 z nich; w pozostałych dostajesz przetłumaczony tekst.",
      },
      {
        q: "Czy to jest prywatne?",
        a: "Historia zostaje na Twoim urządzeniu, ReplyLingo nie trzyma na serwerze kopii nagrań. Dźwięk trafia do OpenAI i Google Cloud tylko na czas przetwarzania. Kopia głosówki na telefonie lub komputerze jest poza Viberem.",
      },
    ],
    related: [
      "jak-przetlumaczyc-wiadomosc-glosowa",
      "tlumaczenie-ukrainskiej-wiadomosci-glosowej",
      "tlumaczenie-wiadomosci-glosowej-whatsapp",
      "tlumaczenie-glosowki-signal",
    ],
  },
  {
    slug: "tlumaczenie-glosowki-signal",
    enPath: "/translate-signal-voice-message",
    navLabel: "Jak przetłumaczyć głosówkę z Signala",
    title: "Tłumaczenie głosówki z Signala — ReplyLingo",
    description:
      "Signal pozwala zapisać głosówkę, ale jej nie tłumaczy. Zapisz nagranie i udostępnij je ReplyLingo, by przeczytać i usłyszeć tłumaczenie.",
    h1: "Jak przetłumaczyć głosówkę z Signala",
    subtitle:
      "Signal nie ma przycisku tłumaczenia, ale pozwala zapisać dźwięk. Oto dokładne kroki na iPhonie i Androidzie oraz uwaga o prywatności.",
    lastUpdated: "Ostatnia aktualizacja: październik 2026",
    note: "Na podstawie centrum pomocy Signala, stan z października 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Jak przetłumaczyć głosówkę z Signala w ReplyLingo",
      steps: [
        "Zainstaluj ReplyLingo z App Store lub Google Play i kontynuuj jako gość.",
        "W Signalu otwórz czat, stuknij nazwę kontaktu i przejdź do listy multimediów, do zakładki z audio.",
        "Wybierz głosówkę i zapisz ją: na iPhonie ikoną udostępniania i opcją Save Audio, na Androidzie trzema kropkami i opcją Save.",
        "Otwórz zapisany plik w aplikacji Pliki, stuknij Udostępnij i wybierz ReplyLingo.",
        "Przeczytaj transkrypcję, odsłuchaj tłumaczenie i w razie potrzeby nagraj odpowiedź.",
      ],
    },
    sections: [
      {
        title: "Krótka odpowiedź",
        paragraphs: [
          "Tak. Signal sam nie tłumaczy wiadomości głosowych, ale z listy multimediów w czacie możesz zapisać dźwięk, a potem udostępnić plik aplikacji ReplyLingo. Na iPhonie służy do tego ikona udostępniania i opcja Save Audio, na Androidzie menu z trzema kropkami i Save.",
        ],
      },
      {
        title: "Co Signal oferuje przy głosówkach",
        paragraphs: [
          "Centrum pomocy Signala opisuje, jak przeglądać i zapisywać multimedia oraz pliki, w tym wiadomości głosowe. Nie wymienia wbudowanej transkrypcji ani tłumaczenia głosówek, więc najpierw trzeba wydobyć sam dźwięk.",
        ],
      },
      {
        title: "Na iPhonie",
        numbered: true,
        bullets: [
          "Otwórz czat i stuknij nazwę kontaktu, żeby wejść w ustawienia czatu.",
          "Wybierz All Media i zakładkę Audio.",
          "Zaznacz głosówkę, stuknij ikonę udostępniania i wybierz Save Audio. Szybciej: przytrzymaj wiadomość w czacie, stuknij ikonę udostępniania i wybierz Save Items.",
          "Otwórz zapisany dźwięk w aplikacji Pliki, stuknij Udostępnij i wybierz ReplyLingo.",
        ],
      },
      {
        title: "Na Androidzie",
        numbered: true,
        bullets: [
          "Otwórz czat, stuknij nazwę kontaktu i wybierz Shared media.",
          "Przejdź do Audio i otwórz głosówkę.",
          "Stuknij przycisk z trzema kropkami, potem Save.",
          "Otwórz zapisany plik w aplikacji Pliki, stuknij Udostępnij i wybierz ReplyLingo.",
        ],
      },
      {
        title: "Uwaga o prywatności",
        paragraphs: [
          "Czaty w Signalu są szyfrowane end-to-end. Zapisana głosówka to zwykły plik na telefonie, poza Signalem, a po udostępnieniu aplikacji ReplyLingo dźwięk trafia na czas transkrypcji i tłumaczenia do OpenAI i Google Cloud. ReplyLingo nie trzyma później kopii na serwerze, a historia zostaje na urządzeniu. Jeśli treść jest bardzo wrażliwa, zastanów się przed udostępnieniem.",
        ],
      },
      {
        title: "Czego to nie rozwiąże",
        bullets: [
          "Signal nie podaje, w jakim formacie zapisuje dźwięk. Jeśli plik się nie otworzy, poproś nadawcę o głosówkę przez WhatsApp lub Telegram.",
          "ReplyLingo działa z nagraniami do około trzech minut, dłuższe są ucinane albo odrzucane.",
          "Na iPhonie aplikacja przyjmuje jeden plik naraz.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Czy Signal tłumaczy wiadomości głosowe?",
        a: "Nie. Centrum pomocy Signala nie opisuje tłumaczenia ani transkrypcji głosówek. Zapisz dźwięk i przetłumacz go w ReplyLingo.",
      },
      {
        q: "Jak zapisać głosówkę w Signalu?",
        a: "iPhone: ustawienia czatu, All Media, Audio, zaznacz, ikona udostępniania i Save Audio. Android: nazwa kontaktu, Shared media, Audio, otwórz, trzy kropki i Save.",
      },
      {
        q: "Czy bezpiecznie tłumaczyć prywatne rozmowy z Signala?",
        a: "Zapisana głosówka jest poza szyfrowaniem Signala, a dźwięk idzie do OpenAI i Google Cloud na czas tłumaczenia. Nie udostępniaj niczego, co nie powinno być tak przetwarzane.",
      },
      {
        q: "Czy da się odpowiedzieć głosem w języku rozmówcy?",
        a: "Tak. Nagraj odpowiedź w ReplyLingo, odsłuchaj przetłumaczony podgląd i udostępnij nagranie w czacie Signala.",
      },
    ],
    related: [
      "jak-przetlumaczyc-wiadomosc-glosowa",
      "tlumaczenie-wiadomosci-glosowej-whatsapp",
      "tlumaczenie-glosowki-telegram",
      "tlumaczenie-nagrania-dyktafonu-plik-audio",
    ],
  },
  {
    slug: "tlumaczenie-nagrania-dyktafonu-plik-audio",
    enPath: "/translate-audio-file-or-voice-memo",
    navLabel: "Jak przetłumaczyć nagranie z Dyktafonu lub plik audio",
    title: "Tłumaczenie nagrania z dyktafonu lub pliku audio",
    description:
      "Przetłumacz krótkie nagranie z Dyktafonu, aplikacji nagrywającej lub plik audio z maila na iPhonie i Androidzie. Formaty i limity.",
    h1: "Jak przetłumaczyć nagranie z Dyktafonu lub plik audio",
    subtitle:
      "Nagranie z Dyktafonu, dyktafonu na Androidzie, załącznik z maila czy plik z telefonu możesz od razu udostępnić ReplyLingo. Oto jak i jakie są limity.",
    lastUpdated: "Ostatnia aktualizacja: październik 2026",
    note: "Na podstawie stron pomocy Apple, Google i Samsunga, stan z października 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Jak przetłumaczyć nagranie lub plik audio w ReplyLingo",
      steps: [
        "Zainstaluj ReplyLingo z App Store lub Google Play i kontynuuj jako gość.",
        "Znajdź nagranie: w Dyktafonie lub Plikach na iPhonie albo w aplikacji nagrywającej lub Plikach na Androidzie.",
        "Stuknij Udostępnij i wybierz ReplyLingo. Na iPhonie udostępniaj jeden plik naraz.",
        "Poczekaj kilka sekund na rozpoznanie języka, transkrypcję i tłumaczenie.",
        "Przeczytaj tekst, odsłuchaj tłumaczenie i w razie potrzeby nagraj odpowiedź.",
      ],
    },
    sections: [
      {
        title: "Krótka odpowiedź",
        paragraphs: [
          "Tak. Otwórz nagranie w Dyktafonie, Plikach albo w aplikacji nagrywającej, stuknij Udostępnij i wybierz ReplyLingo, a po kilku sekundach dostaniesz transkrypcję i tłumaczenie na swój język. Aplikacja jest stworzona do krótkich nagrań do około trzech minut, a dłuższe nagranie z Dyktafonu trzeba najpierw przyciąć.",
        ],
      },
      {
        title: "Na iPhonie",
        numbered: true,
        bullets: [
          "Otwórz Dyktafon i stuknij nagranie, które chcesz przetłumaczyć.",
          "Stuknij przycisk Więcej, potem Udostępnij.",
          "Stuknij Opcje i wybierz wariant, który tworzy jeden plik .m4a (po angielsku Rendered).",
          "Wybierz ReplyLingo w arkuszu udostępniania.",
          "Plik z aplikacji Pliki albo z załącznika maila: otwórz go, stuknij Udostępnij i wybierz ReplyLingo.",
        ],
      },
      {
        title: "Na Androidzie",
        numbered: true,
        bullets: [
          "Google Recorder: przytrzymaj nagranie, stuknij Udostępnij plik, wybierz Audio, potem ReplyLingo.",
          "Samsung Voice Recorder: przytrzymaj nagranie, stuknij Udostępnij, wybierz plik głosowy (Voice file) i ReplyLingo. Nazwy w menu zależą od modelu.",
          "Plik z aplikacji Pliki lub z maila: otwórz go, stuknij Udostępnij i wybierz ReplyLingo.",
        ],
      },
      {
        title: "Formaty i limity",
        bullets: [
          "ReplyLingo przyjmuje pliki audio udostępnione z innych aplikacji: na Androidzie z każdej, która udostępnia dźwięk, na iPhonie jeden plik naraz.",
          "Długość: około trzech minut. WAV, MP3 i Ogg dłuższe niż to są tłumaczone do pierwszych trzech minut. Dłuższy plik .m4a, czyli format Dyktafonu, jest odrzucany z prośbą o krótszą wiadomość, więc przytnij go wcześniej.",
          "Przycinanie na iPhonie: otwórz nagranie w Dyktafonie i użyj edycji.",
          "Rozmiar: plik większy niż około 15 MB nie jest przyjmowany.",
          "To nie jest narzędzie do spotkań ani wykładów. ReplyLingo jest zrobiony do wiadomości głosowych i krótkich nagrań.",
        ],
      },
      {
        title: "Co telefon robi sam",
        paragraphs: [
          "Dyktafon na iPhonie 12 i nowszych potrafi zapisać nagranie jako tekst w ograniczonej liście języków i nie we wszystkich krajach, a Google Recorder oferuje transkrypcję na obsługiwanych Pixelach. Oba dają tekst w języku nagrania i nie tłumaczą, a to właśnie dodaje ReplyLingo.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Czy mogę przetłumaczyć nagranie z Dyktafonu na iPhonie?",
        a: "Tak. Otwórz nagranie, stuknij Więcej, Udostępnij i wybierz ReplyLingo. Jeśli ma więcej niż trzy minuty, najpierw je przytnij.",
      },
      {
        q: "Jakie formaty audio działają?",
        a: "ReplyLingo przyjmuje pliki audio udostępnione z innych aplikacji, np. .m4a z Dyktafonu, MP3, WAV i Ogg z WhatsAppa. Format, którego nie da się odczytać, może zostać odrzucony.",
      },
      {
        q: "Jak długie może być nagranie?",
        a: "Około trzech minut. Dla WAV, MP3 i Ogg tłumaczone są pierwsze trzy minuty, dłuższy .m4a trzeba przyciąć.",
      },
      {
        q: "Czy przetłumaczę plik audio z maila lub z aplikacji Pliki?",
        a: "Tak. Otwórz plik, stuknij Udostępnij i wybierz ReplyLingo. Na iPhonie jeden plik naraz.",
      },
      {
        q: "Czy Dyktafon tłumaczy nagrania?",
        a: "Nie. Na obsługiwanych iPhone'ach pokazuje transkrypcję w języku nagrania. Tłumaczenie i wersję mówioną dodaje ReplyLingo.",
      },
    ],
    related: [
      "jak-przetlumaczyc-wiadomosc-glosowa",
      "tlumaczenie-wiadomosci-glosowej-iphone",
      "tlumaczenie-wiadomosci-glosowej-whatsapp",
      "tlumaczenie-glosowki-signal",
    ],
  },
  {
    slug: "tlumaczenie-glosowki-telegram",
    enPath: "/translate-telegram-voice-message",
    navLabel: "Jak przetłumaczyć głosówkę z Telegrama",
    title: "Tłumaczenie głosówki z Telegrama — ReplyLingo",
    description:
      "Telegram tłumaczy tekst, ale nie głosówki. Udostępnij wiadomość głosową z Telegrama aplikacji ReplyLingo i odpowiedz głosem po swojemu.",
    h1: "Jak przetłumaczyć głosówkę z Telegrama",
    subtitle:
      "Dostałeś głosówkę na Telegramie po rosyjsku, ukraińsku albo w innym języku, którego nie znasz? Oto najszybszy sposób, żeby ją zrozumieć i odpowiedzieć.",
    lastUpdated: "Ostatnia aktualizacja: październik 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Jak przetłumaczyć głosówkę z Telegrama",
      steps: [
        "Zainstaluj ReplyLingo z App Store lub Google Play.",
        "Otwórz czat z głosówką w Telegramie.",
        "Przytrzymaj wiadomość głosową i wybierz opcję przekazywania albo udostępniania.",
        "Wybierz ReplyLingo w menu udostępniania.",
        "Przeczytaj transkrypcję i odsłuchaj tłumaczenie na swój język.",
        "Nagraj odpowiedź w swoim języku i wyślij przetłumaczone nagranie z powrotem w Telegramie.",
      ],
    },
    sections: [
      {
        title: "Krótka odpowiedź",
        paragraphs: [
          "Żeby przetłumaczyć głosówkę z Telegrama, udostępnij ją aplikacji ReplyLingo na iPhonie lub Androidzie. ReplyLingo zapisze mowę jako tekst, przetłumaczy na Twój język i odczyta tłumaczenie na głos w kilka sekund, a potem pozwoli nagrać odpowiedź, którą wyślesz z powrotem.",
        ],
      },
      {
        title: "Dlaczego głosówki z Telegrama są kłopotliwe",
        paragraphs: [
          "Telegram potrafi tłumaczyć wiadomości pisane, ale głosówka jest plikiem dźwiękowym: zanim cokolwiek przetłumaczysz, ktoś musi zamienić mowę na tekst. Ręcznie oznacza to przepisywanie ze słuchu i wklejanie do translatora, co ma sens tylko wtedy, gdy rozumiesz większość słów.",
          "Sama transkrypcja też nie wystarcza: tekst po rosyjsku jest dalej tekstem po rosyjsku. Potrzebujesz mowy zapisanej, przetłumaczonej i odczytanej w jednym kroku.",
        ],
      },
      {
        title: "Krok po kroku",
        numbered: true,
        bullets: [
          "Zainstaluj ReplyLingo z App Store lub Google Play i kontynuuj jako gość.",
          "W Telegramie przytrzymaj głosówkę i wybierz opcję przekazania albo udostępnienia.",
          "Wybierz ReplyLingo w menu udostępniania telefonu.",
          "ReplyLingo sam rozpozna język, więc nie musisz wiedzieć, czy to rosyjski, czy ukraiński.",
          "Przeczytaj tekst i odsłuchaj tłumaczenie.",
          "Nagraj odpowiedź po polsku, a aplikacja przetłumaczy ją i odczyta w języku rozmówcy. Wyślij nagranie z powrotem w Telegramie.",
        ],
      },
      {
        title: "Grupy i kanały",
        paragraphs: [
          "ReplyLingo potrzebuje tylko pliku audio, więc głosówka z czatu prywatnego, grupy albo kanału działa tak samo, o ile Telegram pozwala ją przekazać lub udostępnić. W ruchliwej grupie tłumacz tylko te wiadomości, które naprawdę Cię dotyczą: każda liczy się do limitu w darmowym planie.",
        ],
      },
      {
        title: "Wskazówki",
        bullets: [
          "Krótkie nagrania z jednym tematem tłumaczą się czyściej. Poproś rozmówcę, by długą myśl podzielił na dwie wiadomości.",
          "Nagrania do około trzech minut działają najlepiej, dłuższe są ucinane do trzech minut.",
          "Szum w tle obniża dokładność każdego rozpoznawania mowy.",
          "Przy sprawach ważnych, jak pieniądze, zdrowie czy umowy, potwierdź szczegóły z nadawcą.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Czy jest aplikacja do tłumaczenia głosówek z Telegrama?",
        a: "Tak. ReplyLingo na iPhone'a i Androida tłumaczy głosówki z Telegrama i każdej aplikacji, z której można udostępnić plik audio.",
      },
      {
        q: "Czy Telegram sam tłumaczy wiadomości głosowe?",
        a: "Narzędzia tłumaczenia w Telegramie dotyczą tekstu. Głosówkę trzeba najpierw zamienić na tekst. ReplyLingo robi transkrypcję, tłumaczenie i odczyt w jednym kroku.",
      },
      {
        q: "Jakie języki są obsługiwane?",
        a: "Ponad 100 języków, a język nagrania jest rozpoznawany automatycznie. Odpowiedź głosowa jest dostępna w 55 z nich; w pozostałych dostajesz przetłumaczony tekst.",
      },
      {
        q: "Czy to jest darmowe?",
        a: "Można zacząć za darmo, z 3 darmowymi tłumaczeniami odnawianymi co tydzień. Subskrypcja Pro znosi limit.",
      },
      {
        q: "Czy działa offline?",
        a: "Tłumaczenie i nagrywanie nie, bo przetwarzanie jest online. Wcześniejsze tłumaczenia odsłuchasz offline w zakładce Historia.",
      },
    ],
    related: [
      "jak-przetlumaczyc-wiadomosc-glosowa",
      "tlumaczenie-wiadomosci-glosowej-whatsapp",
      "tlumaczenie-ukrainskiej-wiadomosci-glosowej",
      "tlumaczenie-glosowki-signal",
    ],
  },
  {
    slug: "tlumaczenie-wiadomosci-audio-imessage",
    enPath: "/translate-imessage-audio-message",
    navLabel: "Jak przetłumaczyć wiadomość audio z iMessage",
    title: "Tłumaczenie wiadomości audio z iMessage na iPhonie",
    description:
      "Przetłumacz wiadomość audio z aplikacji Wiadomości na iPhonie: udostępnij ją ReplyLingo, przeczytaj po swojemu i odpowiedz głosem w jego języku.",
    h1: "Jak przetłumaczyć wiadomość audio z iMessage na iPhonie",
    subtitle:
      "Ktoś wysłał Ci wiadomość audio w aplikacji Wiadomości, w języku, którego nie znasz? Oto jak ją zrozumieć i odpowiedzieć, wprost na iPhonie.",
    lastUpdated: "Ostatnia aktualizacja: październik 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Jak przetłumaczyć wiadomość audio z iMessage",
      steps: [
        "Pobierz ReplyLingo z App Store i kontynuuj jako gość.",
        "W aplikacji Wiadomości stuknij Zachowaj przy wiadomości audio, żeby nie wygasła.",
        "Przytrzymaj wiadomość audio i udostępnij ją.",
        "Wybierz ReplyLingo w arkuszu udostępniania iOS.",
        "Przeczytaj transkrypcję i odsłuchaj tłumaczenie w swoim języku.",
        "Nagraj odpowiedź we własnym języku i udostępnij przetłumaczone nagranie w rozmowie.",
      ],
    },
    sections: [
      {
        title: "Krótka odpowiedź",
        paragraphs: [
          "Żeby przetłumaczyć wiadomość audio z iMessage, udostępnij ją z aplikacji Wiadomości aplikacji ReplyLingo na iPhonie. ReplyLingo zapisze ją jako tekst, przetłumaczy na Twój język i odczyta w kilka sekund, a odpowiedź nagrasz po swojemu i wyślesz z powrotem w języku rozmówcy.",
        ],
      },
      {
        title: "Dlaczego iPhone sam tego nie zrobi",
        paragraphs: [
          "Wiadomość audio w iMessage to plik dźwiękowy, więc pierwszy krok to zamiana mowy na tekst, a drugi tłumaczenie. Bez pomocnej aplikacji musiałbyś przepisać to, co słyszysz, i wkleić do translatora, a odpowiedzi głosem w jego języku i tak by nie było.",
        ],
      },
      {
        title: "Krok po kroku",
        numbered: true,
        bullets: [
          "Pobierz ReplyLingo z App Store. Konto nie jest potrzebne: kontynuuj jako gość.",
          "W Wiadomościach, jeśli przy audio widzisz Zachowaj, stuknij to, żeby wiadomość nie zniknęła.",
          "Przytrzymaj wiadomość audio i udostępnij ją.",
          "Wybierz ReplyLingo z arkusza udostępniania iOS.",
          "Przeczytaj tekst i odsłuchaj tłumaczenie.",
          "Nagraj odpowiedź po polsku. ReplyLingo przetłumaczy ją i odczyta w języku rozmówcy, a Ty udostępnisz nagranie w rozmowie.",
        ],
      },
      {
        title: "Żeby wiadomości audio nie znikały",
        paragraphs: [
          "Domyślnie iPhone może usuwać wiadomości audio kilka minut po odsłuchaniu, jeśli nie stukniesz Zachowaj. Aby zachowywać je automatycznie, wejdź w Ustawienia, potem Wiadomości, a w sekcji wiadomości audio ustaw wygasanie na Nigdy. Dzięki temu przetłumaczysz nagranie także później, a nie tylko tuż po jego otrzymaniu.",
        ],
      },
      {
        title: "Przykład z życia",
        paragraphs: [
          "Masz iPhone'a i kolegę z Hiszpanii, który wysyła Ci wiadomości audio w iMessage po hiszpańsku. Po udostępnieniu ReplyLingo czytasz je po polsku, a gdy odpowiadasz, Twoja polska wypowiedź wraca do niego po hiszpańsku.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Czy jest aplikacja do tłumaczenia wiadomości audio z iMessage?",
        a: "Tak. ReplyLingo na iPhone'a tłumaczy wiadomości audio z aplikacji Wiadomości po udostępnieniu ich w arkuszu iOS i pozwala odpowiedzieć głosem w języku nadawcy.",
      },
      {
        q: "Dlaczego moja wiadomość audio zniknęła?",
        a: "iPhone może usuwać wiadomości audio krótko po odsłuchaniu, jeśli nie stukniesz Zachowaj. Ustaw wygasanie na Nigdy w Ustawieniach, w sekcji Wiadomości.",
      },
      {
        q: "Jakie języki są obsługiwane?",
        a: "Ponad 100 języków, rozpoznawanych automatycznie.",
      },
      {
        q: "Czy to jest darmowe?",
        a: "Można zacząć za darmo, z 3 darmowymi tłumaczeniami odnawianymi co tydzień. Subskrypcja Pro znosi limit.",
      },
    ],
    related: [
      "tlumaczenie-wiadomosci-glosowej-iphone",
      "jak-przetlumaczyc-wiadomosc-glosowa",
      "tlumaczenie-nagrania-dyktafonu-plik-audio",
      "tlumaczenie-glosowki-telegram",
    ],
  },
  {
    slug: "tlumacz-glosowek-dla-rodziny",
    enPath: "/voice-message-translator-for-family",
    navLabel: "Tłumacz głosówek dla rodziny",
    title: "Tłumacz głosówek dla rodziny — ReplyLingo",
    description:
      "Babcia, rodzice czy kuzyni wysyłają głosówki w języku, którego nie znasz dość dobrze? Tłumacz je w ReplyLingo i odpowiadaj głosem w ich języku.",
    h1: "Tłumacz głosówek dla rodziny: bądźcie blisko mimo bariery językowej",
    subtitle:
      "Rodzice, dziadkowie albo krewni za granicą wysyłają głosówki w języku, którego nie znasz do końca? Tak utrzymasz kontakt, każdy w swoim języku.",
    lastUpdated: "Ostatnia aktualizacja: październik 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Jak rozumieć głosówki od rodziny w innym języku",
      steps: [
        "Poproś rodzinę, by wysyłała głosówki jak zawsze. Nic nie muszą instalować.",
        "Zainstaluj ReplyLingo z App Store lub Google Play i kontynuuj jako gość.",
        "Przytrzymaj głosówkę w WhatsAppie i stuknij Udostępnij, potem wybierz ReplyLingo.",
        "Przeczytaj tekst i odsłuchaj tłumaczenie.",
        "Nagraj odpowiedź po swojemu i wyślij przetłumaczone nagranie przez WhatsApp.",
      ],
    },
    sections: [
      {
        title: "Krótka odpowiedź",
        paragraphs: [
          "Tak, możesz rozumieć głosówki od rodziny w innym języku bez uczenia ich niczego nowego. Oni wysyłają wiadomości jak zawsze, a Ty udostępniasz je aplikacji ReplyLingo, czytasz i słuchasz tłumaczenia, a potem nagrywasz odpowiedź, która wraca do nich w ich języku.",
        ],
      },
      {
        title: "Znajoma sytuacja w rodzinach za granicą",
        paragraphs: [
          "Babcia w Polsce nagrywa głosówki po polsku, a wnuki, które wychowały się w Anglii czy w Niemczech, rozumieją je tylko częściowo. Albo odwrotnie: rodzice przeprowadzili się, a Ty słabo mówisz ich nowym językiem. Wszyscy i tak wysyłają głosówki, bo tak wygląda codzienny kontakt.",
          "Pisanie do translatora wystarcza przy krótkich sprawach, ale gubi to, co w rodzinnej głosówce najważniejsze: głos mamy albo dziadka, ton i ciepło.",
        ],
      },
      {
        title: "Jak to wygląda na co dzień",
        bullets: [
          "Rodzina wysyła głosówkę tak jak zawsze, bez nowej aplikacji i bez zmian po ich stronie.",
          "Ty udostępniasz ją w ReplyLingo, a po kilku sekundach masz tekst i tłumaczenie na głos.",
          "Odpowiadasz na głos we własnym języku, tak jak mówisz do bliskich.",
          "ReplyLingo tłumaczy i wypowiada odpowiedź w ich języku, a Ty wysyłasz ją przez WhatsApp.",
        ],
      },
      {
        title: "Dobre do wiedzenia",
        bullets: [
          "ReplyLingo działa z nagraniami do około trzech minut, dłuższe są ucinane do trzech minut.",
          "Przy sprawach ważnych, jak lekarz, pieniądze czy dokumenty, potwierdź szczegóły z bliską osobą.",
          "To asynchroniczne, jak same głosówki: nie trzeba się umawiać na rozmowę o jednej porze.",
          "Historia zostaje na Twoim telefonie w zakładce Historia, więc możesz wrócić do ulubionej wiadomości.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Czy moi rodzice lub dziadkowie muszą coś instalować?",
        a: "Nie. Tylko Ty potrzebujesz ReplyLingo. Oni wysyłają głosówki w WhatsAppie jak zawsze.",
      },
      {
        q: "Czy zadziała, gdy babcia mówi dialektem?",
        a: "ReplyLingo rozpoznaje język automatycznie i obsługuje ponad 100 języków, ale silny dialekt lub szum mogą obniżyć dokładność. Ważne szczegóły potwierdź z nadawcą.",
      },
      {
        q: "Czy to jest prywatne? To rodzinne rozmowy.",
        a: "Historia zostaje na Twoim urządzeniu, a ReplyLingo nie trzyma na serwerze kopii nagrań ani tłumaczeń. Dźwięk trafia do OpenAI i Google Cloud tylko na czas przetwarzania.",
      },
      {
        q: "Jak długa może być głosówka?",
        a: "Najlepiej do około trzech minut. Dłuższą ReplyLingo tłumaczy od początku, do trzech minut, i informuje o tym.",
      },
      {
        q: "Czy to jest darmowe?",
        a: "Można zacząć za darmo, z 3 darmowymi tłumaczeniami odnawianymi co tydzień. Subskrypcja Pro znosi limit.",
      },
    ],
    related: [
      "tlumaczenie-wiadomosci-glosowej-whatsapp",
      "odpowiedz-na-wiadomosc-glosowa-w-innym-jezyku",
      "zrozumiec-wiadomosc-glosowa-w-obcym-jezyku",
      "tlumacz-zwiazek-na-odleglosc",
    ],
  },
];
