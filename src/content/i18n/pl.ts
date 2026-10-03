import type { LocalizedLanguage } from "./types";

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
    hubTitle: "ReplyLingo po polsku: tłumaczenie wiadomości głosowych WhatsApp",
    hubSubtitle:
      "Zrozum każdą wiadomość głosową w obcym języku i odpowiedz głosem w swoim. Udostępnij wiadomość w ReplyLingo, a w kilka sekund zostanie zapisana, przetłumaczona i odczytana na głos.",
    hubDescription:
      "ReplyLingo tłumaczy wiadomości głosowe WhatsApp z pomocą AI na iPhone’ie i Androidzie. Odbierz wiadomość, posłuchaj tłumaczenia i odpowiedz głosem w języku rozmówcy.",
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
      a: "Ponad 100 języków. W niektórych dostajesz tylko tekst tłumaczenia, bez głosu.",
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
      title: "Tłumaczenie wiadomości głosowej WhatsApp: 3 sposoby — ReplyLingo",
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
          a: "Metoda ręczna jest darmowa, ale wolna. ReplyLingo jest darmowy na start, z dziennym limitem tłumaczeń, a dla częstych użytkowników ma subskrypcję Pro.",
        },
        {
          q: "Czy działa z wiadomościami z grup?",
          a: "Tak. Nie ma znaczenia, skąd pochodzi wiadomość: udostępnij plik w ReplyLingo z dowolnego czatu, prywatnego lub grupowego.",
        },
      ],
      related: ["zrozumiec-wiadomosc-glosowa-w-obcym-jezyku"],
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
          a: "Ponad 100. W niektórych językach możesz dostać tylko tekst tłumaczenia, bez głosu.",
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
      related: ["tlumaczenie-wiadomosci-glosowej-whatsapp"],
    },
  ],
};
