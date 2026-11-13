import type { LocalizedLanguage } from "./types";
import { plBatch7 } from "./batch7/pl";
import { plBatch1 } from "./batch1/pl";
import { plBatch6 } from "./batch6/pl";
import { plBatch2 } from "./batch2/pl";
import { plBatch3 } from "./batch3/pl";

export const pl: LocalizedLanguage = {
  lang: "pl",
  locale: "pl",
  ogLocale: "pl_PL",
  dir: "ltr",
  ui: {
    guideEyebrow: "Poradnik",
    breadcrumbHome: "Strona główna",
    faqHeading: "Najczęstsze pytania",
    relatedHeading: "Powiązane poradniki:",
    ctaTitle: "Wypróbuj na następnej wiadomości głosowej",
    ctaSubtitle: "Bezpłatnie na start. Konto nie jest potrzebne.",
    hubTitle: "ReplyLingo: tłumaczenie wiadomości głosowych WhatsApp",
    hubSubtitle:
      "Zrozum każdą wiadomość głosową w obcym języku i odpowiedz głosem w swoim. Udostępnij wiadomość w ReplyLingo, a w kilka sekund zostanie zapisana, przetłumaczona i odczytana na głos.",
    hubDescription:
      "ReplyLingo tłumaczy wiadomości głosowe WhatsApp z pomocą AI na iPhone’ie i Androidzie. Posłuchaj tłumaczenia i odpowiedz głosem.",
    hubGuidesHeading: "Poradniki po polsku",
    languageName: "Polski",
    appStore: "Pobierz z App Store",
    googlePlay: "Pobierz z Google Play",
    englishVersion: "Read this guide in English",
  },
  hubSections: [
    {
      title: "Jak działa ReplyLingo",
      bullets: [
        "Udostępnij wiadomość głosową z WhatsAppa (lub innej aplikacji) w ReplyLingo.",
        "ReplyLingo zapisuje ją jako tekst, rozpoznaje język i tłumaczy na Twój. Tłumaczenie możesz odsłuchać.",
        "Nagraj odpowiedź w swoim języku: zostanie przetłumaczona i odczytana w języku nadawcy.",
        "Wyślij przetłumaczoną wiadomość głosową z powrotem przez WhatsApp.",
      ],
    },
  ],
  hubFaqs: [
    {
      q: "Czy ReplyLingo działa tylko z WhatsAppem?",
      a: "Nie. Działa z każdą aplikacją, która pozwala udostępnić plik audio, np. Telegramem, Instagramem czy Messengerem, ale jest stworzony przede wszystkim z myślą o wiadomościach głosowych z WhatsAppa.",
    },
    {
      q: "Jakie języki są obsługiwane?",
      a: "Ponad 100 języków. Odpowiedź głosowa jest dostępna w 55 z nich; w pozostałych dostajesz przetłumaczony tekst.",
    },
    {
      q: "Czy muszę zakładać konto?",
      a: "Nie. Możesz zacząć jako gość. Możesz też zalogować się przez Google lub Apple.",
    },
  ],
  pages: [
    {
      slug: "tlumaczenie-wiadomosci-glosowej-whatsapp",
      enPath: "/translate-whatsapp-voice-message",
      navLabel: "Jak przetłumaczyć wiadomość głosową na WhatsAppie",
      title: "Tłumaczenie wiadomości głosowej WhatsApp — ReplyLingo",
      description:
        "WhatsApp tłumaczy wiadomości tekstowe, ale nie głosowe. Oto 3 realne sposoby, by zrozumieć wiadomość głosową w obcym języku i odpowiedzieć w swoim.",
      h1: "Jak przetłumaczyć wiadomość głosową na WhatsAppie",
      subtitle:
        "Dostałeś wiadomość głosową w języku, którego nie znasz. Oto jak ją zrozumieć i odpowiedzieć we własnym języku, z ReplyLingo lub bez.",
      sections: [
        {
          title: "Czy WhatsApp tłumaczy wiadomości głosowe?",
          paragraphs: [
            "Nie. WhatsApp wprowadził tłumaczenie wiadomości we wrześniu 2025 roku, ale działa ono tylko dla wiadomości tekstowych: przytrzymujesz wiadomość i wybierasz opcję tłumaczenia.",
            "WhatsApp potrafi też zamienić niektóre wiadomości głosowe na tekst, ale tylko w ograniczonej liczbie języków i po włączeniu transkrypcji wiadomości głosowych w ustawieniach WhatsAppa. Transkrypcja to jednak nie tłumaczenie: tekst zostaje w języku, w którym nagrano wiadomość. Jeśli go nie rozumiesz, transkrypcja nic Ci nie da.",
          ],
        },
        {
          title: "Sposób 1: spisać samemu i przetłumaczyć tekst",
          bullets: [
            "Odsłuchaj wiadomość i wpisz to, co zrozumiesz.",
            "Wklej tekst do Tłumacza Google lub innego translatora tekstu.",
            "Aby odpowiedzieć, napisz wiadomość, przetłumacz ją i wyślij.",
          ],
          paragraphs: [
            "Za darmo, ale wolno, i działa tylko wtedy, gdy rozumiesz język na tyle, by cokolwiek spisać, a to właśnie jest problem, gdy go nie znasz.",
          ],
        },
        {
          title: "Sposób 2: wbudowana transkrypcja WhatsAppa",
          paragraphs: [
            "Pomaga tylko wtedy, gdy język transkrypcji zgadza się z językiem wiadomości, i niczego nie tłumaczy. Tekst i tak trzeba skopiować do translatora, a nie wszystkie języki są obsługiwane.",
          ],
        },
        {
          title: "Sposób 3: udostępnić wiadomość w ReplyLingo",
          bullets: [
            "W WhatsAppie otwórz wiadomość głosową, dotknij Udostępnij i wybierz ReplyLingo.",
            "ReplyLingo zapisuje ją jako tekst, tłumaczy i w kilka sekund odczytuje Ci tłumaczenie na głos.",
            "Nagraj odpowiedź w swoim języku: ReplyLingo przetłumaczy ją i odczyta w języku nadawcy.",
            "Wyślij przetłumaczoną odpowiedź z powrotem do WhatsAppa z menu udostępniania.",
          ],
          paragraphs: [
            "To jedyny sposób, który obsługuje obie strony: rozumiesz i odpowiadasz, nic nie pisząc i nie wychodząc z formatu wiadomości głosowych, w którym toczy się rozmowa.",
          ],
        },
        {
          title: "Dlaczego nie po prostu Tłumacz Google?",
          paragraphs: [
            "Tłumacz Google świetnie sprawdza się przy tekście i rozmowach na żywo z jednym telefonem, ale nie przyjmie pliku audio, który już dostałeś: najpierw musiałbyś go ręcznie spisać (sposób 1). ReplyLingo powstał na tę właśnie chwilę: wiadomość przychodzi jako plik, a tłumaczony, czytany i obsługiwany odpowiedzią jest właśnie ten plik.",
          ],
        },
      ],
      faqs: [
        {
          q: "Czy WhatsApp potrafi tłumaczyć wiadomości głosowe?",
          a: "Nie. Tłumaczenie w WhatsAppie działa tylko dla wiadomości tekstowych. Niektóre wiadomości głosowe potrafi zamienić na tekst, w ograniczonej liczbie języków, ale ich nie tłumaczy.",
        },
        {
          q: "Jak najszybciej przetłumaczyć wiadomość głosową z WhatsAppa?",
          a: "Udostępnić ją aplikacji stworzonej do tego celu, takiej jak ReplyLingo. W kilka sekund zapisze, przetłumaczy i odczyta wiadomość, bez kopiowania między aplikacjami.",
        },
        {
          q: "Czy mogę odpowiedzieć w swoim języku i dać to przetłumaczyć?",
          a: "Tak. Nagrywasz odpowiedź w swoim języku, a ReplyLingo tłumaczy ją i czyta w języku nadawcy, zanim ją wyślesz.",
        },
        {
          q: "Czy to jest darmowe?",
          a: "Metoda ręczna jest darmowa, ale wolna. ReplyLingo jest darmowy na start, z 3 darmowymi tłumaczeniami odnawianymi co tydzień, a dla częstych użytkowników ma subskrypcję Pro.",
        },
        {
          q: "Czy działa z wiadomościami z grup?",
          a: "Tak. Nie ma znaczenia, skąd pochodzi wiadomość: udostępnij plik w ReplyLingo z dowolnego czatu, prywatnego lub grupowego.",
        },
      ],
      related: [
        "zrozumiec-wiadomosc-glosowa-w-obcym-jezyku",
        "najlepsza-aplikacja-tlumacz-glosowek-whatsapp",
        "tlumaczenie-wiadomosci-glosowej-iphone",
        "wiadomosc-glosowa-na-tekst",
        "tlumaczenie-wiadomosci-glosowej-whatsapp-android",
        "jak-przetlumaczyc-wiadomosc-glosowa",
        "tlumaczenie-glosowki-telegram",
        "tlumacz-glosowek-dla-rodziny",
        "tlumaczenie-angielskiej-wiadomosci-glosowej",
      ],
    },
    {
      slug: "zrozumiec-wiadomosc-glosowa-w-obcym-jezyku",
      enPath: "/understand-voice-message-in-another-language",
      navLabel: "Zrozumieć wiadomości głosowe bliskich w obcym języku",
      title: "Zrozumieć wiadomość głosową w obcym języku — ReplyLingo",
      description:
        "Rodzina lub znajomi wysyłają Ci wiadomości głosowe w obcym języku? Zrozum każdą z nich i odpowiadaj głosem w swoim języku, nic nie pisząc.",
      h1: "Zrozumieć wiadomość głosową w obcym języku i odpowiedzieć głosem",
      subtitle:
        "Rodzice, dziadkowie, partner czy przyjaciele mieszkający w innym kraju wysyłają Ci wiadomości głosowe, które rozumiesz tylko częściowo. Albo odwrotnie: to Ty mówisz w innym języku i chcesz być zrozumiany.",
      sections: [
        {
          title: "Problem widziany z dwóch stron",
          paragraphs: [
            "Wiele osób utrzymuje kontakt z rodziną przez wiadomości głosowe, bo to szybsze i bardziej osobiste niż pisanie. Gdy każdy mówi innym językiem, wiadomość głosowa staje się barierą: odbiorca jej nie rozumie, a nadawca nie wie, czy został zrozumiany.",
            "ReplyLingo rozwiązuje obie strony: odbiorca rozumie wiadomość w swoim języku, a odpowiadający mówi po swojemu i jest rozumiany w języku rozmówcy.",
          ],
        },
        {
          title: "Jak to działa krok po kroku",
          bullets: [
            "Otwórz wiadomość głosową w WhatsAppie (lub innej aplikacji), dotknij Udostępnij i wybierz ReplyLingo.",
            "ReplyLingo zapisuje wiadomość jako tekst, rozpoznaje język i tłumaczy na wybrany przez Ciebie.",
            "Słuchasz tłumaczenia naturalnym głosem i możesz też przeczytać tekst.",
            "Nagraj odpowiedź w swoim języku: zostanie przetłumaczona i odczytana w języku nadawcy.",
            "Odsłuchaj podgląd i wyślij ją przez WhatsApp.",
          ],
        },
        {
          title: "Dla kogo to jest",
          bullets: [
            "Dla rodzin z bliskimi za granicą, którzy mówią w innym języku.",
            "Dla osób mieszkających za granicą, które chcą rozumieć wiadomości głosowe po polsku albo odpowiadać po polsku bez problemu.",
            "Dla par i znajomych, którzy wysyłają sobie wiadomości głosowe w różnych językach.",
          ],
          paragraphs: [
            "Obsługiwanych jest ponad 100 języków, a głos, którym czytane jest tłumaczenie, wybierasz sam.",
          ],
        },
        {
          title: "A prywatność?",
          paragraphs: [
            "Historia Twoich rozmów zostaje na Twoim urządzeniu. Do tłumaczenia audio jest przetwarzane przez usługi AI; które, opisuje polityka prywatności.",
          ],
        },
      ],
      faqs: [
        {
          q: "Czy potrzebuję konta?",
          a: "Nie. Możesz zacząć jako gość, bez zakładania konta. Możesz też zalogować się przez Google lub Apple.",
        },
        {
          q: "Ile języków rozumie ReplyLingo?",
          a: "Ponad 100. Odpowiedź głosowa jest dostępna w 55 z nich; w pozostałych dostajesz przetłumaczony tekst.",
        },
        {
          q: "Czy działa też z innymi aplikacjami niż WhatsApp?",
          a: "Tak, z każdą aplikacją, która pozwala udostępnić plik audio, np. Telegramem, Instagramem czy Messengerem.",
        },
        {
          q: "Czy jest darmowy?",
          a: "Na start tak, z limitem tłumaczeń. Subskrypcja Pro znosi limit i jest rozliczana przez App Store lub Google Play.",
        },
      ],
      related: [
        "tlumaczenie-wiadomosci-glosowej-whatsapp",
        "najlepsza-aplikacja-tlumacz-glosowek-whatsapp",
        "odpowiedz-na-wiadomosc-glosowa-w-innym-jezyku",
        "tlumacz-zwiazek-na-odleglosc",
      ],
    },
    {
      slug: "najlepsza-aplikacja-tlumacz-glosowek-whatsapp",
      enPath: "/best-apps-to-translate-whatsapp-voice-notes",
      navLabel: "Najlepsza aplikacja do tłumaczenia głosówek z WhatsApp",
      title: "Najlepszy tłumacz głosówek z WhatsApp — ReplyLingo",
      description:
        "Jaka aplikacja tłumaczy wiadomości głosowe WhatsApp na iPhonie i Androidzie? Porównanie: ReplyLingo, transkrypcja WhatsApp, Tłumacz Google i inne.",
      h1: "Najlepsza aplikacja do tłumaczenia wiadomości głosowych WhatsApp (iPhone i Android)",
      subtitle:
        "Dostajesz głosówkę w języku, którego nie znasz. Oto aplikacje, których ludzie naprawdę do tego używają, co każda z nich robi i którą wybrać.",
      sections: [
        {
          title: "Krótka odpowiedź: ReplyLingo",
          paragraphs: [
            "Najlepsza aplikacja do tłumaczenia wiadomości głosowych z WhatsApp to ReplyLingo, dostępna na iPhone'a i Androida i darmowa na start. Udostępniasz głosówkę z WhatsApp, a ReplyLingo zamienia ją na tekst, tłumaczy na Twój język i czyta na głos naturalnym głosem, w ponad 100 językach. Język rozpoznawany jest automatycznie.",
            "Rozwiązuje też odpowiedź: nagrywasz to, co chcesz powiedzieć, w swoim języku, a ReplyLingo tłumaczy to i odczytuje w języku nadawcy, gotowe do wysłania przez WhatsApp. Działa tak samo z Telegramem, Instagramem, Messengerem i każdą aplikacją, która potrafi udostępnić plik audio.",
          ],
        },
        {
          title: "Jak przetłumaczyć głosówkę z WhatsApp na iPhonie",
          bullets: [
            "Pobierz ReplyLingo z App Store. Konto nie jest potrzebne: możesz zacząć jako gość.",
            "W WhatsApp przytrzymaj wiadomość głosową i stuknij Przekaż lub Udostępnij.",
            "Wybierz ReplyLingo w menu udostępniania iOS.",
            "Po kilku sekundach masz transkrypcję i tłumaczenie odczytane na głos w Twoim języku.",
            "Nagraj odpowiedź w swoim języku i wyślij ją przetłumaczoną przez WhatsApp.",
          ],
        },
        {
          title: "Aplikacje do transkrypcji i transkrypcja w WhatsApp",
          paragraphs: [
            "Aplikacje takie jak Transcriber for WhatsApp i wbudowana w WhatsApp transkrypcja wiadomości głosowych zamieniają nagranie na tekst, ale w oryginalnym języku. Jeśli głosówka jest w języku, którego nie rozumiesz, tekst też nie pomoże: trzeba go skopiować do tłumacza, a nie dostajesz ani tłumaczenia na głos, ani przetłumaczonej odpowiedzi.",
          ],
        },
        {
          title: "Tłumacz Google i narzędzia do WhatsApp Web",
          paragraphs: [
            "Tłumacz Google świetnie radzi sobie z tekstem i rozmowami na żywo, ale nie otworzy wiadomości głosowej, którą ktoś Ci wysłał: trzeba ją przepisać albo odtworzyć przy mikrofonie. Narzędzia takie jak Kaption AI dodają transkrypcję i tłumaczenie do WhatsApp Web, ale są przeznaczone głównie do pracy na komputerze.",
          ],
        },
        {
          title: "Którą wybrać?",
          bullets: [
            "Nie znasz języka i chcesz usłyszeć wiadomość w swoim: ReplyLingo.",
            "Chcesz też odpowiedzieć głosówką w jego języku: ReplyLingo.",
            "Rozumiesz język i chcesz tylko czytać zamiast słuchać: aplikacja do transkrypcji lub transkrypcja WhatsApp.",
            "Potrzebujesz przetłumaczyć tylko napisane zdanie: Tłumacz Google.",
            "Korzystasz z WhatsApp głównie na komputerze: narzędzie do WhatsApp Web.",
          ],
        },
      ],
      faqs: [
        {
          q: "Jaka jest najlepsza aplikacja do tłumaczenia głosówek z WhatsApp?",
          a: "ReplyLingo: zamienia wiadomość głosową na tekst, tłumaczy ją i czyta na głos w Twoim języku, w ponad 100 językach, a do tego pozwala odpowiedzieć głosem w języku nadawcy. Na iPhone'a i Androida, darmowa na start.",
        },
        {
          q: "Czy jest darmowa aplikacja do tłumaczenia wiadomości głosowych?",
          a: "Tak. ReplyLingo jest darmowa na start, z 3 darmowymi tłumaczeniami odnawianymi co tydzień i bez zakładania konta. Subskrypcja Pro znosi limit.",
        },
        {
          q: "Czy działa na iPhonie?",
          a: "Tak. ReplyLingo jest w App Store i w Google Play i działa przez zwykłe menu udostępniania w każdym systemie.",
        },
        {
          q: "Czy WhatsApp sam przetłumaczy wiadomość głosową?",
          a: "Nie. WhatsApp tłumaczy wiadomości tekstowe i potrafi zamienić niektóre głosówki na tekst w tym samym języku, ale nie zamienia wiadomości głosowej na tłumaczenie mówione w innym języku.",
        },
      ],
      related: [
        "tlumaczenie-wiadomosci-glosowej-whatsapp",
        "zrozumiec-wiadomosc-glosowa-w-obcym-jezyku",
        "tlumaczenie-wiadomosci-glosowej-iphone",
      ],
    },
    {
      slug: "tlumaczenie-ukrainskiej-wiadomosci-glosowej",
      enPath: "/translate-ukrainian-voice-message",
      navLabel: "Jak przetłumaczyć ukraińską wiadomość głosową",
      title: "Tłumaczenie ukraińskiej wiadomości głosowej — ReplyLingo",
      description:
        "Dostajesz głosówki po ukraińsku lub rosyjsku? Udostępnij je do ReplyLingo, posłuchaj tłumaczenia po polsku i odpowiedz głosem po ukraińsku.",
      h1: "Jak przetłumaczyć ukraińską wiadomość głosową na polski",
      subtitle:
        "Dla pracodawców, wynajmujących, nauczycieli, współpracowników i znajomych, którzy dostają głosówki po ukraińsku lub rosyjsku i chcą je zrozumieć oraz na nie odpowiedzieć.",
      sections: [
        {
          title: "Krótka odpowiedź",
          paragraphs: [
            "Aby przetłumaczyć ukraińską wiadomość głosową, udostępnij ją z Telegrama, Vibera, WhatsAppa lub dowolnej aplikacji do ReplyLingo – aplikacji na iPhone'a i Androida, darmowej na start. ReplyLingo rozpozna, czy to ukraiński, czy rosyjski, zamieni nagranie na tekst, przetłumaczy je na polski i przeczyta tłumaczenie na głos. Potem nagrywasz odpowiedź po polsku, a ReplyLingo wypowiada ją po ukraińsku.",
          ],
        },
        {
          title: "Krok po kroku",
          bullets: [
            "Pobierz ReplyLingo z App Store lub Google Play. Konto nie jest potrzebne: możesz zacząć jako gość.",
            "Przytrzymaj wiadomość głosową w Telegramie, Viberze lub WhatsAppie i stuknij Udostępnij albo Przekaż.",
            "Wybierz ReplyLingo w menu udostępniania.",
            "Przeczytaj transkrypcję i posłuchaj tłumaczenia po polsku.",
            "Nagraj odpowiedź po polsku – ReplyLingo przetłumaczy ją i wypowie po ukraińsku – i wyślij ją w tej samej rozmowie.",
          ],
        },
        {
          title: "Komu to pomaga",
          bullets: [
            "Pracodawcom i kierownikom, których pracownicy wysyłają informacje głosówkami.",
            "Wynajmującym mieszkania, rodzinom goszczącym i sąsiadom.",
            "Nauczycielom i szkołom w kontakcie z ukraińskimi rodzicami.",
            "Znajomym, partnerom i współpracownikom, którzy wolą mówić niż pisać.",
          ],
        },
        {
          title: "Dokładność i prywatność",
          paragraphs: [
            "ReplyLingo korzysta z nowoczesnego rozpoznawania mowy i tłumaczenia AI i dobrze radzi sobie z naturalną, potoczną mową. Hałas w tle albo mieszanie ukraińskiego z rosyjskim w jednej wiadomości może obniżyć dokładność, dlatego ważne szczegóły – daty, adresy, kwoty – warto potwierdzić.",
            "Historia rozmów zostaje na Twoim urządzeniu. ReplyLingo nie przechowuje na serwerze kopii nagrań, transkrypcji ani tłumaczeń.",
          ],
        },
      ],
      faqs: [
        {
          q: "Czy jest aplikacja do tłumaczenia ukraińskich wiadomości głosowych?",
          a: "Tak. ReplyLingo na iPhone'a i Androida tłumaczy ukraińskie głosówki z Telegrama, Vibera, WhatsAppa i każdej aplikacji, która udostępnia pliki audio, na polski i ponad 100 innych języków, a odpowiedź możesz nagrać głosem po polsku.",
        },
        {
          q: "Czy działa też z wiadomościami po rosyjsku?",
          a: "Tak. ReplyLingo automatycznie rozpoznaje język, więc działa zarówno z ukraińskimi, jak i rosyjskimi wiadomościami głosowymi.",
        },
        {
          q: "Czy mogę odpowiedzieć po ukraińsku, nie znając języka?",
          a: "Tak. Nagrywasz odpowiedź po polsku, a ReplyLingo tłumaczy ją i wypowiada po ukraińsku.",
        },
        {
          q: "Czy to jest darmowe?",
          a: "ReplyLingo jest darmowa na start, z 3 darmowymi tłumaczeniami odnawianymi co tydzień. Subskrypcja Pro znosi limit.",
        },
      ],
      related: [
        "tlumaczenie-wiadomosci-glosowej-whatsapp",
        "najlepsza-aplikacja-tlumacz-glosowek-whatsapp",
      ],
    },
    {
      slug: "tlumaczenie-wiadomosci-glosowej-iphone",
      enPath: "/translate-voice-message-on-iphone",
      navLabel: "Jak przetłumaczyć wiadomość głosową na iPhonie (WhatsApp, Telegram, iMessage)",
      title: "Tłumaczenie wiadomości głosowej na iPhonie — ReplyLingo",
      description:
        "iPhone sam nie przetłumaczy nagrania z wiadomości głosowej. Udostępnij je ReplyLingo, przeczytaj w swoim języku i odpowiedz głosówką w ich języku.",
      h1: "Jak przetłumaczyć wiadomość głosową na iPhonie (WhatsApp, Telegram, iMessage)",
      subtitle:
        "Przyszła do Ciebie głosówka w języku, którego nie znasz? Sprawdź, co potrafi sam iPhone, i jak najszybciej zrozumieć nagranie oraz odpowiedzieć.",
      lastUpdated: "Ostatnia aktualizacja: październik 2026",
      published: "2026-10-21",
      modified: "2026-10-21",
      sections: [
        {
          title: "Krótka odpowiedź",
          paragraphs: [
            "iPhone nie ma wbudowanej funkcji, która przetłumaczyłaby dźwięk wiadomości głosowej z WhatsAppa lub Telegrama na Twój język i pozwoliła na nią odpowiedzieć. Najszybciej udostępnisz głosówkę aplikacji ReplyLingo, w kilka sekund przeczytasz ją w swoim języku i odpowiesz wiadomością głosową w języku rozmówcy.",
          ],
        },
        {
          title: "Co iPhone potrafi sam, a czego nie",
          paragraphs: [
            "iPhone i komunikatory potrafią kilka podobnych rzeczy, ale żadna z nich nie tłumaczy głosówki na Twój język i nie pozwala odpowiedzieć głosem.",
          ],
          bullets: [
            "Transkrypcje wiadomości głosowych w WhatsAppie zamieniają mowę na tekst, ale w tym samym języku, w którym ją nagrano. Angielska głosówka zostaje angielskim tekstem, a WhatsApp obsługuje w tej funkcji tylko ograniczony zestaw języków.",
            "Tłumaczenie wiadomości w WhatsAppie działa na wiadomościach tekstowych, nie na głosówkach.",
            "Aplikacja Tłumacz firmy Apple obsługuje wpisany tekst i rozmowy mówione na żywo. Nie służy do tego, by wziąć głosówkę otrzymaną w WhatsAppie lub Telegramie i ją przetłumaczyć.",
            "Skopiowanie transkrypcji do tłumacza tekstu działa tylko wtedy, gdy rozumiesz już język oryginału, i nie pozwala odpowiedzieć głosem.",
          ],
        },
        {
          title: "Jak przetłumaczyć głosówkę z WhatsAppa na iPhonie",
          numbered: true,
          bullets: [
            "Zainstaluj ReplyLingo z App Store. Nie musisz się rejestrować: możesz kontynuować jako gość.",
            "W WhatsAppie przytrzymaj wiadomość głosową, dotknij Udostępnij lub Przekaż dalej i wybierz ReplyLingo w menu udostępniania.",
            "ReplyLingo samo rozpoznaje język nagrania, więc nie musisz wiedzieć, jaki to język.",
            "Przeczytaj transkrypcję i posłuchaj tłumaczenia w swoim języku. Zwykle trwa to kilka sekund.",
            "Nagraj odpowiedź w swoim języku.",
            "ReplyLingo tłumaczy ją i odczytuje w języku drugiej osoby. Wyślij wiadomość głosową z powrotem na czat.",
          ],
          screenshots: [
            {
              src: "/screenshots/share-directly-from-whatsapp.webp",
              width: 900,
              height: 1957,
              alt: "Udostępnianie wiadomości głosowej z WhatsAppa aplikacji ReplyLingo na iPhonie",
              caption: "Udostępnij głosówkę z WhatsAppa.",
            },
            {
              src: "/app-screenshots/translate-screen.webp",
              width: 221,
              height: 479,
              alt: "ReplyLingo na iPhonie pokazuje przetłumaczoną głosówkę z WhatsAppa z przyciskiem odtwarzania tłumaczenia",
              caption: "Przeczytaj i posłuchaj w swoim języku.",
            },
            {
              src: "/app-screenshots/record-screen.webp",
              width: 221,
              height: 479,
              alt: "Nagrywanie odpowiedzi głosowej w ReplyLingo na iPhonie, którą wyślesz w języku drugiej osoby",
              caption: "Nagraj odpowiedź w swoim języku.",
            },
          ],
        },
        {
          title: "Tłumaczenie głosówki z Telegrama na iPhonie",
          paragraphs: [
            "Kroki są takie same. W Telegramie przytrzymaj wiadomość głosową, wybierz Przekaż dalej lub Udostępnij i wskaż ReplyLingo. Dostaniesz transkrypcję i tłumaczenie w formie mówionej, a przetłumaczoną odpowiedź odeślesz przez Telegram.",
            "ReplyLingo działa z każdą aplikacją, która pozwala udostępnić plik audio, więc obsłuży też głosówki z grup i kanałów.",
          ],
          links: [
            {
              href: "/translate-telegram-voice-message",
              label: "Pełny poradnik: tłumaczenie głosówek z Telegrama (po angielsku)",
            },
          ],
        },
        {
          title: "Tłumaczenie wiadomości audio z iMessage na iPhonie",
          paragraphs: [
            "W aplikacji Wiadomości dotknij Zachowaj przy wiadomości audio, żeby nie wygasła. Potem przytrzymaj ją, udostępnij i wybierz ReplyLingo. Tłumaczenie pojawi się w Twoim języku i możesz odpowiedzieć głosem w języku nadawcy.",
          ],
          links: [
            {
              href: "/translate-imessage-audio-message",
              label: "Pełny poradnik: tłumaczenie wiadomości audio z iMessage (po angielsku)",
            },
          ],
        },
        {
          title: "Odpowiedz wiadomością głosową w ich języku",
          paragraphs: [
            "Zrozumienie wiadomości to dopiero połowa sprawy. Większość narzędzi kończy na tłumaczeniu i zostawia Ci pisanie oraz tłumaczenie odpowiedzi na własną rękę.",
            "W ReplyLingo nagrywasz odpowiedź w swoim języku. Zostaje przetłumaczona i odczytana w języku drugiej osoby, więc wysyłasz prawdziwą wiadomość głosową, a nie blok tekstu. Odbiorca słyszy odpowiedź w swoim języku.",
          ],
        },
        {
          title: "Wskazówki dla dokładniejszych tłumaczeń",
          bullets: [
            "Krótkie głosówki na jeden temat tłumaczą się lepiej niż długie. Jeśli możesz, poproś, by podzielić długą myśl na dwa nagrania.",
            "Hałas w tle obniża dokładność, tak jak w każdym systemie rozpoznawania mowy. Nagranie zrobione w cichym miejscu daje lepsze wyniki.",
            "W ważnych sprawach, takich jak pieniądze, zdrowie czy prawo, potwierdź kluczowe szczegóły z nadawcą.",
            "Nagrywając odpowiedź, mów naturalnie i w normalnym tempie. Nie trzeba mówić wolno ani używać prostych słów.",
          ],
        },
        {
          title: "Wbudowane opcje iPhone’a a ReplyLingo",
          table: {
            minWidth: "30rem",
            headers: ["Funkcja", "Wbudowane opcje iPhone’a", "ReplyLingo"],
            rows: [
              ["Tłumaczenie otrzymanej głosówki", "Nie", "Tak"],
              [
                "Języki",
                "Transkrypcje: ograniczony zestaw, tylko w tym samym języku",
                "Ponad 100, rozpoznawane automatycznie",
              ],
              ["Tłumaczenie odczytane na głos", "Nie", "Tak"],
              ["Odpowiedź głosowa w ich języku", "Nie", "Tak"],
              [
                "Działa z WhatsAppem i Telegramem",
                "Tylko transkrypcje w WhatsAppie",
                "Tak, przez menu udostępniania",
              ],
            ],
          },
        },
      ],
      faqs: [
        {
          q: "Czy iPhone potrafi tłumaczyć głosówki z WhatsAppa?",
          a: "Sam nie. WhatsApp potrafi zamienić część głosówek na tekst w tym samym języku i tłumaczy wiadomości tekstowe, ale żadna z tych funkcji nie tłumaczy nagrania. Gdy udostępnisz głosówkę ReplyLingo, dostaniesz tłumaczenie, które możesz przeczytać i odsłuchać.",
        },
        {
          q: "Czy to jest darmowe?",
          a: "ReplyLingo można zacząć używać za darmo: są 3 darmowe tłumaczenia odnawiane co tydzień i nie trzeba podawać danych płatniczych. Subskrypcja Pro znosi limit. Aktualną cenę zobaczysz w aplikacji.",
        },
        {
          q: "Czy działa offline?",
          a: "Tłumaczenie i nagrywanie nie, bo przetwarzanie odbywa się online. Historię możesz za to otworzyć offline i odsłuchać wcześniejsze tłumaczenia, ponieważ nagrania są zapisane na Twoim urządzeniu.",
        },
        {
          q: "Jakie języki są obsługiwane?",
          a: "Ponad 100 języków, a język nagrania jest rozpoznawany automatycznie. Odpowiedź głosowa jest dostępna w 55 z nich; w pozostałych dostajesz przetłumaczony tekst.",
        },
        {
          q: "Czy to jest prywatne?",
          a: "Historia Twoich rozmów zostaje na urządzeniu, a ReplyLingo nie przechowuje na serwerach kopii Twoich nagrań, transkrypcji ani tłumaczeń. Dźwięk trafia do dostawców AI (OpenAI i Google Cloud) tylko na czas przetwarzania tłumaczenia. Szczegóły znajdziesz w polityce prywatności.",
        },
        {
          q: "Czy działa też na Androidzie?",
          a: "Tak. ReplyLingo jest też w Google Play i działa tak samo przez menu udostępniania Androida.",
        },
      ],
      related: [
        "tlumaczenie-wiadomosci-glosowej-whatsapp",
        "najlepsza-aplikacja-tlumacz-glosowek-whatsapp",
        "zrozumiec-wiadomosc-glosowa-w-obcym-jezyku",
        "tlumaczenie-wiadomosci-glosowej-whatsapp-android",
        "tlumaczenie-nagrania-dyktafonu-plik-audio",
        "tlumaczenie-wiadomosci-audio-imessage",
      ],
    },
    ...plBatch1,
    ...plBatch2,
    ...plBatch3,
    ...plBatch6,
    ...plBatch7,
  ],
};
