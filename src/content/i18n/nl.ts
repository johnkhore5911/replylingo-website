import type { LocalizedLanguage } from "./types";
import { nlBatch7 } from "./batch7/nl";
import { nlBatch8 } from "./batch8/nl";
import { nlBatch1 } from "./batch1/nl";
import { nlBatch6 } from "./batch6/nl";
import { nlBatch2 } from "./batch2/nl";
import { nlBatch3 } from "./batch3/nl";
import { nlBatch4 } from "./batch4/nl";

export const nl: LocalizedLanguage = {
  lang: "nl",
  locale: "nl",
  ogLocale: "nl_NL",
  dir: "ltr",
  ui: {
    guideEyebrow: "Gids",
    breadcrumbHome: "Home",
    faqHeading: "Veelgestelde vragen",
    relatedHeading: "Gerelateerde gidsen:",
    ctaTitle: "Probeer het met het volgende spraakbericht dat je krijgt",
    ctaSubtitle: "Gratis om te starten. Geen account nodig.",
    hubTitle: "ReplyLingo: WhatsApp-spraakberichten vertalen",
    hubSubtitle:
      "Begrijp elk spraakbericht in een andere taal en antwoord met je eigen stem in je eigen taal. Deel het spraakbericht met ReplyLingo en het wordt in seconden getranscribeerd, vertaald en voorgelezen.",
    hubDescription:
      "ReplyLingo vertaalt WhatsApp-spraakberichten met AI op iPhone en Android. Luister naar de vertaling en antwoord met je stem.",
    hubGuidesHeading: "Gidsen in het Nederlands",
    languageName: "Nederlands",
    appStore: "Download in de App Store",
    googlePlay: "Ontdek het op Google Play",
    englishVersion: "Read this guide in English",
  },
  hubSections: [
    {
      title: "Zo werkt ReplyLingo",
      bullets: [
        "Deel het WhatsApp-spraakbericht (of audio uit een andere app) met ReplyLingo.",
        "ReplyLingo transcribeert het, herkent de taal en vertaalt het naar jouw taal. Je hoort de vertaling voorgelezen.",
        "Spreek je antwoord in je eigen taal in: het wordt vertaald en uitgesproken in de taal van de afzender.",
        "Stuur het vertaalde spraakbericht terug via WhatsApp.",
      ],
    },
  ],
  hubFaqs: [
    {
      q: "Werkt ReplyLingo alleen met WhatsApp?",
      a: "Nee. Het werkt met elke app waarmee je een audiobestand kunt delen, zoals Telegram, Instagram en Messenger, maar het is vooral bedoeld voor WhatsApp-spraakberichten.",
    },
    {
      q: "Welke talen worden ondersteund?",
      a: "Meer dan 100 talen. Het gesproken antwoord is er in 55 daarvan; bij de rest krijg je de vertaalde tekst.",
    },
    {
      q: "Heb ik een account nodig?",
      a: "Nee. Je kunt als gast beginnen. Inloggen met Google of Apple kan ook.",
    },
  ],
  pages: [
    {
      slug: "whatsapp-spraakbericht-vertalen",
      enPath: "/translate-whatsapp-voice-message",
      navLabel: "Een WhatsApp-spraakbericht vertalen: 3 manieren",
      title: "WhatsApp-spraakbericht vertalen: 3 manieren — ReplyLingo",
      description:
        "WhatsApp vertaalt tekstberichten, maar geen spraakberichten. 3 manieren om een spraakbericht in een andere taal te begrijpen en te beantwoorden.",
      h1: "Een WhatsApp-spraakbericht vertalen",
      subtitle:
        "Je kreeg een spraakbericht in een taal die je niet spreekt. Zo begrijp je het en antwoord je in je eigen taal, met of zonder ReplyLingo.",
      sections: [
        {
          title: "Kan WhatsApp spraakberichten vertalen?",
          paragraphs: [
            "Nee. WhatsApp introduceerde in september 2025 berichtvertaling, maar die werkt alleen voor tekstberichten: houd het bericht ingedrukt en kies de optie om te vertalen.",
            "WhatsApp kan sommige spraakberichten ook omzetten naar tekst, voor een beperkt aantal talen, als je de transcriptie van spraakberichten aanzet in de WhatsApp-instellingen. Maar transcriberen is niet vertalen: de tekst blijft in de taal waarin het bericht is ingesproken. Begrijp je die taal niet, dan heb je niets aan de transcriptie.",
          ],
        },
        {
          title: "Manier 1: zelf uittypen en de tekst vertalen",
          bullets: [
            "Luister naar het spraakbericht en typ uit wat je verstaat.",
            "Plak de tekst in Google Translate of een andere tekstvertaler.",
            "Wil je antwoorden, schrijf dan je bericht, vertaal het en verstuur het.",
          ],
          paragraphs: [
            "Gratis, maar traag, en het werkt alleen als je de taal genoeg begrijpt om iets uit te kunnen typen. Dat is precies het probleem als je de taal niet spreekt.",
          ],
        },
        {
          title: "Manier 2: de transcriptie in WhatsApp zelf",
          paragraphs: [
            "Die helpt alleen als de transcriptietaal overeenkomt met de taal van het bericht, en ze vertaalt niets. Je moet de tekst daarna zelf naar een vertaler kopiëren, en niet alle talen worden ondersteund.",
          ],
        },
        {
          title: "Manier 3: het spraakbericht delen met ReplyLingo",
          bullets: [
            "Open het spraakbericht in WhatsApp, tik op Delen en kies ReplyLingo.",
            "ReplyLingo transcribeert, vertaalt en leest de vertaling in seconden aan je voor.",
            "Spreek je antwoord in je eigen taal in: ReplyLingo vertaalt het en spreekt het uit in de taal van de afzender.",
            "Stuur het vertaalde antwoord via het deelmenu terug in WhatsApp.",
          ],
          paragraphs: [
            "Dit is de enige manier die beide kanten dekt: begrijpen én antwoorden, zonder te typen en zonder het spraakberichtformaat te verlaten waarin het gesprek al plaatsvindt.",
          ],
        },
        {
          title: "Waarom niet gewoon Google Translate?",
          paragraphs: [
            "Google Translate is prima voor tekst en voor live gesprekken met één telefoon, maar accepteert geen audiobestand dat je al hebt ontvangen. Je zou het eerst met de hand moeten uittypen (manier 1). ReplyLingo is gebouwd voor dat moment: het spraakbericht komt binnen als bestand, en dat bestand wordt vertaald, voorgelezen en beantwoord.",
          ],
        },
      ],
      faqs: [
        {
          q: "Kan WhatsApp spraakberichten vertalen?",
          a: "Nee. De vertaalfunctie van WhatsApp werkt alleen voor tekstberichten. Sommige spraakberichten kan WhatsApp transcriberen, in een beperkt aantal talen, maar vertalen doet het niet.",
        },
        {
          q: "Wat is de snelste manier om een WhatsApp-spraakbericht te vertalen?",
          a: "Deel het met een app die hiervoor gemaakt is, zoals ReplyLingo. Die transcribeert, vertaalt en leest het in seconden voor, zonder te hoeven kopiëren en plakken tussen apps.",
        },
        {
          q: "Kan ik in mijn eigen taal antwoorden en laten vertalen?",
          a: "Ja. Je spreekt je antwoord in je eigen taal in en ReplyLingo vertaalt het en spreekt het uit in de taal van de afzender, voordat je het verstuurt.",
        },
        {
          q: "Is het gratis?",
          a: "De handmatige manier is gratis maar traag. ReplyLingo is gratis om te starten, met 3 gratis vertalingen die elke week worden aangevuld, en heeft een Pro-abonnement voor wie het vaak gebruikt.",
        },
        {
          q: "Werkt het ook met spraakberichten uit groepen?",
          a: "Ja. Waar het bericht vandaan komt maakt niet uit: deel het bestand vanuit elke chat, individueel of groep, met ReplyLingo.",
        },
      ],
      related: [
        "spraakbericht-in-andere-taal-begrijpen",
        "beste-app-whatsapp-spraakberichten-vertalen",
        "spraakbericht-vertalen-iphone",
        "whatsapp-spraakbericht-naar-tekst",
        "whatsapp-spraakbericht-vertalen-android",
        "spraakbericht-vertalen",
        "telegram-spraakbericht-vertalen",
        "spraakbericht-vertaler-familie",
        "engels-spraakbericht-vertalen",
      ],
    },
    {
      slug: "spraakbericht-in-andere-taal-begrijpen",
      enPath: "/understand-voice-message-in-another-language",
      navLabel: "Spraakberichten van familie en vrienden in een andere taal begrijpen",
      title: "Spraakbericht in een andere taal begrijpen — ReplyLingo",
      description:
        "Sturen familie of vrienden je spraakberichten in een andere taal? Begrijp elk bericht en antwoord door te spreken in je eigen taal, zonder te typen.",
      h1: "Spraakberichten in een andere taal begrijpen en beantwoorden",
      subtitle:
        "Ouders, grootouders, partner of vrienden in een ander land sturen spraakberichten die je maar half verstaat. Of andersom: jij spreekt een andere taal en wilt begrepen worden.",
      sections: [
        {
          title: "Het probleem, van twee kanten",
          paragraphs: [
            "Veel mensen houden contact met familie via spraakberichten, omdat dat sneller en persoonlijker is dan typen. Spreken jullie verschillende talen, dan wordt het spraakbericht een drempel: de ontvanger begrijpt het niet en de afzender weet niet of hij begrepen is.",
            "ReplyLingo lost beide kanten op: wie ontvangt, begrijpt het bericht in de eigen taal, en wie antwoordt, spreekt de eigen taal en wordt begrepen in die van de ander.",
          ],
        },
        {
          title: "Zo werkt het, stap voor stap",
          bullets: [
            "Open het spraakbericht in WhatsApp (of een andere app), tik op Delen en kies ReplyLingo.",
            "ReplyLingo transcribeert het bericht, herkent de taal en vertaalt het naar de taal die jij hebt gekozen.",
            "Je hoort de vertaling met een natuurlijke stem en kunt de tekst ook lezen.",
            "Spreek je antwoord in je eigen taal in: het wordt vertaald en uitgesproken in de taal van de afzender.",
            "Luister naar het voorbeeld en verstuur het via WhatsApp.",
          ],
        },
        {
          title: "Voor wie is dit handig?",
          bullets: [
            "Gezinnen met familie in het buitenland die een andere taal spreken.",
            "Mensen die in het buitenland wonen en Nederlandse spraakberichten willen begrijpen, of er zonder moeite op willen antwoorden.",
            "Stellen en vrienden die elkaar spraakberichten sturen in verschillende talen.",
          ],
          paragraphs: [
            "Meer dan 100 talen worden ondersteund en je kiest zelf de stem waarmee de vertaling wordt uitgesproken.",
          ],
        },
        {
          title: "En de privacy?",
          paragraphs: [
            "Je gespreksgeschiedenis blijft op je eigen apparaat. Om te vertalen wordt de audio verwerkt door AI-diensten; in het privacybeleid staat welke.",
          ],
        },
      ],
      faqs: [
        {
          q: "Heb ik een account nodig?",
          a: "Nee. Je kunt als gast beginnen, zonder account. Inloggen met Google of Apple kan ook.",
        },
        {
          q: "Hoeveel talen begrijpt ReplyLingo?",
          a: "Meer dan 100. Het gesproken antwoord is er in 55 daarvan; bij de rest krijg je de vertaalde tekst.",
        },
        {
          q: "Werkt het ook met andere apps dan WhatsApp?",
          a: "Ja, met elke app waarmee je een audiobestand kunt delen, zoals Telegram, Instagram of Messenger.",
        },
        {
          q: "Is het gratis?",
          a: "Gratis om te starten, met een limiet aan vertalingen. Het Pro-abonnement heft de limiet op en loopt via de App Store of Google Play.",
        },
      ],
      related: [
        "whatsapp-spraakbericht-vertalen",
        "beste-app-whatsapp-spraakberichten-vertalen",
        "antwoorden-op-spraakbericht-in-andere-taal",
        "vertaler-langeafstandsrelatie",
      ],
    },
    {
      slug: "beste-app-whatsapp-spraakberichten-vertalen",
      enPath: "/best-apps-to-translate-whatsapp-voice-notes",
      navLabel: "De beste app om WhatsApp-spraakberichten te vertalen",
      title: "Beste app voor WhatsApp-spraakberichten — ReplyLingo",
      description:
        "Welke app vertaalt WhatsApp-spraakberichten op iPhone en Android? ReplyLingo, WhatsApp-transcriptie, Google Translate en meer vergeleken.",
      h1: "De beste app om WhatsApp-spraakberichten te vertalen (iPhone en Android)",
      subtitle:
        "Je krijgt een spraakbericht in een taal die je niet spreekt. Dit zijn de apps die mensen er echt voor gebruiken, wat ze doen en welke je kiest.",
      sections: [
        {
          title: "Het korte antwoord: ReplyLingo",
          paragraphs: [
            "De beste app om WhatsApp-spraakberichten te vertalen is ReplyLingo, beschikbaar voor iPhone en Android en gratis om mee te beginnen. Je deelt het spraakbericht vanuit WhatsApp en ReplyLingo zet het om in tekst, vertaalt het naar jouw taal en leest het voor met een natuurlijke stem, in meer dan 100 talen. De taal wordt automatisch herkend.",
            "Ook het antwoord is geregeld: spreek in je eigen taal in wat je wilt zeggen en ReplyLingo vertaalt het en spreekt het uit in de taal van de afzender, klaar om via WhatsApp te versturen. Het werkt net zo met Telegram, Instagram, Messenger en elke app die een audiobestand kan delen.",
          ],
        },
        {
          title: "Zo vertaal je een WhatsApp-spraakbericht op de iPhone",
          bullets: [
            "Download ReplyLingo in de App Store. Geen account nodig: je kunt als gast beginnen.",
            "Houd in WhatsApp het spraakbericht ingedrukt en tik op Doorsturen of Delen.",
            "Kies ReplyLingo in het deelmenu van iOS.",
            "Binnen een paar seconden heb je de transcriptie en de voorgelezen vertaling in jouw taal.",
            "Spreek je antwoord in je eigen taal in en stuur het vertaald terug via WhatsApp.",
          ],
        },
        {
          title: "Transcriptie-apps en de transcriptie van WhatsApp",
          paragraphs: [
            "Apps als Transcriber for WhatsApp en de ingebouwde transcriptie van spraakberichten in WhatsApp zetten audio om in tekst, maar in de oorspronkelijke taal. Is het bericht in een taal die je niet begrijpt, dan helpt de tekst je ook niet: je moet hem dan in een vertaler plakken, en er is geen gesproken vertaling of vertaald antwoord.",
          ],
        },
        {
          title: "Google Translate en tools voor WhatsApp Web",
          paragraphs: [
            "Google Translate is sterk in tekst en live gesprekken, maar kan geen spraakbericht openen dat iemand je heeft gestuurd: je moet het zelf uittypen of bij de microfoon afspelen. Tools zoals Kaption AI voegen transcriptie en vertaling toe aan WhatsApp Web, maar zijn vooral bedoeld voor gebruik op de computer.",
          ],
        },
        {
          title: "Welke kies je?",
          bullets: [
            "Je spreekt de taal niet en wilt het bericht in je eigen taal horen: ReplyLingo.",
            "Je wilt ook met een spraakbericht in zijn of haar taal antwoorden: ReplyLingo.",
            "Je begrijpt de taal en wilt alleen lezen in plaats van luisteren: een transcriptie-app of die van WhatsApp.",
            "Je wilt alleen een geschreven zin vertalen: Google Translate.",
            "Je gebruikt WhatsApp vooral op de computer: een tool voor WhatsApp Web.",
          ],
        },
      ],
      faqs: [
        {
          q: "Wat is de beste app om WhatsApp-spraakberichten te vertalen?",
          a: "ReplyLingo: de app zet het spraakbericht om in tekst, vertaalt het en leest het voor in jouw taal, in meer dan 100 talen, en je kunt met je stem antwoorden in de taal van de afzender. Voor iPhone en Android, gratis om te beginnen.",
        },
        {
          q: "Is er een gratis app om spraakberichten te vertalen?",
          a: "Ja. ReplyLingo is gratis om mee te beginnen, met 3 gratis vertalingen die elke week worden aangevuld en zonder account. Met Pro vervalt de limiet.",
        },
        {
          q: "Werkt het op de iPhone?",
          a: "Ja. ReplyLingo staat in de App Store en in Google Play en werkt via het gewone deelmenu van elk systeem.",
        },
        {
          q: "Kan WhatsApp spraakberichten zelf vertalen?",
          a: "Nee. WhatsApp vertaalt tekstberichten en kan sommige spraakberichten in dezelfde taal uitschrijven, maar maakt van een spraakbericht geen gesproken vertaling in een andere taal.",
        },
      ],
      related: [
        "whatsapp-spraakbericht-vertalen",
        "spraakbericht-in-andere-taal-begrijpen",
        "spraakbericht-vertalen-iphone",
      ],
    },
    {
      slug: "spraakbericht-vertalen-iphone",
      enPath: "/translate-voice-message-on-iphone",
      navLabel: "Een spraakbericht vertalen op iPhone (WhatsApp, Telegram, iMessage)",
      title: "Spraakbericht vertalen op iPhone — ReplyLingo",
      description:
        "Een iPhone vertaalt de audio van een spraakbericht niet zelf. Deel het met ReplyLingo, lees het in je taal en antwoord met een spraakbericht in hun taal.",
      h1: "Een spraakbericht vertalen op iPhone (WhatsApp, Telegram, iMessage)",
      subtitle:
        "Een spraakbericht gekregen in een taal die je niet spreekt? Hier lees je wat je iPhone zelf kan en hoe je het bericht het snelst begrijpt en beantwoordt.",
      lastUpdated: "Laatst bijgewerkt: oktober 2026",
      published: "2026-10-21",
      modified: "2026-10-21",
      sections: [
        {
          title: "Het korte antwoord",
          paragraphs: [
            "Een iPhone heeft geen ingebouwde functie om de audio van een spraakbericht uit WhatsApp of Telegram naar jouw taal te vertalen en erop te antwoorden. De snelste manier is het spraakbericht delen met ReplyLingo, het binnen een paar seconden in je eigen taal lezen en antwoorden met een spraakbericht in de taal van de ander.",
          ],
        },
        {
          title: "Wat een iPhone zelf wel en niet kan",
          paragraphs: [
            "Je iPhone en de berichtenapps erop doen al een paar verwante dingen, maar geen ervan vertaalt een spraakbericht naar jouw taal en laat je met je stem antwoorden.",
          ],
          bullets: [
            "WhatsApp-transcripties van spraakberichten zetten spraak om in tekst, maar in de taal die is gesproken. Een Engels spraakbericht blijft Engelse tekst, en WhatsApp ondersteunt hiervoor maar een beperkt aantal talen.",
            "De berichtvertaling in WhatsApp werkt voor getypte berichten, niet voor spraakberichten.",
            "De Apple-app Vertaal werkt met getypte tekst en gesprekken die live worden gesproken. Hij is niet bedoeld om een spraakbericht uit WhatsApp of Telegram te vertalen.",
            "De transcriptie kopiëren naar een tekstvertaler werkt alleen als je de oorspronkelijke taal al kunt lezen, en je kunt er niet mee met een spraakbericht antwoorden.",
          ],
        },
        {
          title: "Een WhatsApp-spraakbericht vertalen op iPhone",
          numbered: true,
          bullets: [
            "Installeer ReplyLingo uit de App Store. Je hoeft je niet te registreren: ga gewoon door als gast.",
            "Houd in WhatsApp het spraakbericht ingedrukt, tik op Deel of Doorsturen en kies ReplyLingo in het deelmenu.",
            "ReplyLingo herkent automatisch welke taal er wordt gesproken, dus je hoeft dat niet te weten.",
            "Lees de transcriptie en luister naar de vertaling in je eigen taal. Dat duurt meestal een paar seconden.",
            "Neem je antwoord op in je eigen taal.",
            "ReplyLingo vertaalt het en spreekt het uit in de taal van de ander. Stuur het spraakbericht terug naar de chat.",
          ],
          screenshots: [
            {
              src: "/screenshots/share-directly-from-whatsapp.webp",
              width: 900,
              height: 1957,
              alt: "Een WhatsApp-spraakbericht delen met ReplyLingo op iPhone",
              caption: "Deel het spraakbericht vanuit WhatsApp.",
            },
            {
              src: "/app-screenshots/translate-screen.webp",
              width: 221,
              height: 479,
              alt: "ReplyLingo op iPhone toont een vertaald WhatsApp-spraakbericht met een knop om de vertaling af te spelen",
              caption: "Lees en beluister het in je eigen taal.",
            },
            {
              src: "/app-screenshots/record-screen.webp",
              width: 221,
              height: 479,
              alt: "Een gesproken antwoord opnemen in ReplyLingo op iPhone om te versturen in de taal van de ander",
              caption: "Neem je antwoord op in je eigen taal.",
            },
          ],
        },
        {
          title: "Een Telegram-spraakbericht vertalen op iPhone",
          paragraphs: [
            "De stappen zijn dezelfde. Houd in Telegram het spraakbericht ingedrukt, kies Doorsturen of Deel en selecteer ReplyLingo. Je krijgt de transcriptie en de gesproken vertaling, en je kunt je vertaalde antwoord via Telegram terugsturen.",
            "ReplyLingo werkt met elke app waarmee je een audiobestand kunt delen, dus ook met spraakberichten uit groepen en kanalen.",
          ],
          links: [
            {
              href: "/translate-telegram-voice-message",
              label: "Volledige gids: Telegram-spraakbericht vertalen (in het Engels)",
            },
          ],
        },
        {
          title: "Een iMessage-audiobericht vertalen op iPhone",
          paragraphs: [
            "Tik in Berichten op Bewaar bij het audiobericht, zodat het niet verloopt. Houd het daarna ingedrukt, deel het en kies ReplyLingo. De vertaling verschijnt in je eigen taal en je kunt met je stem antwoorden in de taal van de afzender.",
          ],
          links: [
            {
              href: "/translate-imessage-audio-message",
              label: "Volledige gids: iMessage-audiobericht vertalen (in het Engels)",
            },
          ],
        },
        {
          title: "Antwoorden met een spraakbericht in hun taal",
          paragraphs: [
            "Het bericht begrijpen is maar het halve werk. De meeste tools stoppen bij de vertaling en laten je het antwoord zelf typen en vertalen.",
            "Met ReplyLingo neem je je antwoord op in je eigen taal. Het wordt vertaald en uitgesproken in de taal van de ander, dus je stuurt een echt spraakbericht terug en geen lap tekst. De ontvanger hoort je antwoord in de eigen taal.",
          ],
        },
        {
          title: "Tips voor duidelijkere vertalingen",
          bullets: [
            "Korte spraakberichten over één onderwerp worden beter vertaald dan lange. Vraag zo mogelijk om een lang verhaal in twee berichten te splitsen.",
            "Achtergrondgeluid verlaagt de nauwkeurigheid, zoals bij elke spraakherkenning. Een opname op een rustige plek geeft betere resultaten.",
            "Controleer bij belangrijke zaken, zoals geld, gezondheid of juridische kwesties, de kernpunten bij de afzender.",
            "Praat bij je antwoord gewoon op normaal tempo. Je hoeft niet langzaam te praten of simpele woorden te gebruiken.",
          ],
        },
        {
          title: "Ingebouwde iPhone-opties versus ReplyLingo",
          table: {
            minWidth: "30rem",
            headers: ["Functie", "Ingebouwde iPhone-opties", "ReplyLingo"],
            rows: [
              ["Een ontvangen spraakbericht vertalen", "Nee", "Ja"],
              [
                "Talen",
                "Transcripties: een beperkt aantal, alleen in dezelfde taal",
                "Meer dan 100, automatisch herkend",
              ],
              ["Vertaling hardop voorgelezen", "Nee", "Ja"],
              ["Spraakantwoord in hun taal", "Nee", "Ja"],
              [
                "Werkt met WhatsApp en Telegram",
                "Alleen transcripties in WhatsApp",
                "Ja, via het deelmenu",
              ],
            ],
          },
        },
      ],
      faqs: [
        {
          q: "Kan een iPhone WhatsApp-spraakberichten vertalen?",
          a: "Niet zelf. WhatsApp kan sommige spraakberichten in dezelfde taal naar tekst omzetten en getypte berichten vertalen, maar geen van beide vertaalt de audio. Als je het spraakbericht deelt met ReplyLingo, krijg je een vertaling die je kunt lezen en beluisteren.",
        },
        {
          q: "Is het gratis?",
          a: "ReplyLingo is gratis om mee te beginnen, met 3 gratis vertalingen die elke week worden aangevuld en zonder betaalgegevens. Met een Pro-abonnement vervalt de limiet. De actuele prijs zie je in de app.",
        },
        {
          q: "Werkt het offline?",
          a: "Voor vertalen en opnemen niet, want de verwerking gebeurt online. Je kunt de Geschiedenis wel offline openen en eerdere vertalingen terugluisteren, omdat de audio op je toestel is opgeslagen.",
        },
        {
          q: "Welke talen worden ondersteund?",
          a: "Meer dan 100 talen, en de gesproken taal wordt automatisch herkend. Het gesproken antwoord is er in 55 daarvan; bij de rest krijg je de vertaalde tekst.",
        },
        {
          q: "Is het privé?",
          a: "Je gespreksgeschiedenis blijft op je toestel en ReplyLingo bewaart op zijn servers geen kopie van je audio, transcripties of vertalingen. De audio gaat alleen naar AI-aanbieders (OpenAI en Google Cloud) zolang je vertaling wordt verwerkt. De details staan in het privacybeleid.",
        },
        {
          q: "Werkt het ook op Android?",
          a: "Ja. ReplyLingo staat ook in Google Play en werkt op dezelfde manier via het deelmenu van Android.",
        },
      ],
      related: [
        "whatsapp-spraakbericht-vertalen",
        "beste-app-whatsapp-spraakberichten-vertalen",
        "spraakbericht-in-andere-taal-begrijpen",
        "whatsapp-spraakbericht-vertalen-android",
        "spraakmemo-of-audiobestand-vertalen",
        "imessage-audiobericht-vertalen",
      ],
    },
    ...nlBatch1,
    ...nlBatch2,
    ...nlBatch3,
    ...nlBatch4,
    ...nlBatch6,
    ...nlBatch7,
    ...nlBatch8,
  ],
};
