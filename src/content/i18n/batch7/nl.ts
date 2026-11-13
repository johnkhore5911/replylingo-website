import type { LocalizedPage } from "../types";

// Batch 7 (Dutch): voice translator, multilingual voicemail greeting, WhatLingo alternative.
// In-app labels ("Opnemen", "Origineel tonen") come from ReplyLingo-Mobile/src/locales/nl/common.json.

const U = "Bijgewerkt: november 2026";

export const nlBatch7: LocalizedPage[] = [
  {
    slug: "spraakvertaler",
    enPath: "/voice-translator-app",
    navLabel: "Spraakvertaler: vertaal spraakberichten en antwoord met je stem",
    title: "Spraakvertaler: app voor spraakberichten in 100+ talen",
    description:
      "Een spraakvertaler voor iPhone en Android: vertaalt een spraakbericht naar jouw taal en antwoordt met je stem in de hunne. 100+ talen, gratis proberen.",
    h1: "Spraakvertaler: begrijp een spraakbericht en antwoord in hun taal",
    subtitle:
      "Een spraakvertaler voor de spraakberichten die je al ontvangt: hij luistert, vertaalt, leest het resultaat voor en spreekt jouw antwoord uit in de taal van de ander.",
    lastUpdated: U,
    published: "2026-11-06",
    modified: "2026-11-06",
    howTo: {
      name: "Een spraakvertaler gebruiken bij een spraakbericht",
      steps: [
        "Installeer ReplyLingo uit de App Store of Google Play en ga verder als gast.",
        "Houd in de chat het spraakbericht ingedrukt, tik op Delen en kies ReplyLingo.",
        "Lees de transcriptie en luister naar de vertaling in jouw taal.",
        "Neem je antwoord op in je eigen taal en luister naar de vertaalde preview.",
        "Verstuur het vertaalde spraakbericht via het deelmenu naar dezelfde chat.",
      ],
    },
    sections: [
      {
        title: "Kort antwoord",
        paragraphs: [
          "ReplyLingo is een spraakvertaler voor iPhone en Android: je deelt een spraakbericht met de app en leest en hoort het binnen een paar seconden in je eigen taal. Daarna neem je je antwoord op in je eigen taal en spreekt de app het uit in de taal van de ander; er wordt naar meer dan 100 talen vertaald en het gesproken antwoord is er in 55.",
        ],
      },
      {
        title: "Zo gebruik je het, stap voor stap",
        numbered: true,
        bullets: [
          "Installeer ReplyLingo uit de App Store of Google Play. Je kunt als gast verdergaan.",
          "Houd in WhatsApp of een andere chat het spraakbericht ingedrukt, tik op Delen en kies ReplyLingo.",
          "De app herkent de gesproken taal. Lees de transcriptie en luister naar de vertaling; met Origineel tonen zie je de tekst zoals die is uitgesproken.",
          "Neem je antwoord natuurlijk op, zonder langzaam te praten of te vereenvoudigen.",
          "Luister naar de preview van de vertaalde stem en stuur hem via Delen naar de chat.",
          "Wil je zelf het gesprek beginnen? Open het tabblad Opnemen, kies de taal van de ontvanger en spreek.",
        ],
      },
      {
        title: "Wat het wel en niet doet",
        table: {
          headers: ["Je wilt…", "ReplyLingo", "Gebruikelijk alternatief"],
          minWidth: "34rem",
          rows: [
            ["Een ontvangen spraakbericht begrijpen", "Ja, je deelt het met de app", "Het uittypen en een tekstvertaler gebruiken"],
            ["Met een spraakbericht antwoorden", "Ja, in de taal van de afzender (stem in 55 talen)", "Schriftelijk antwoorden"],
            ["Een live gesprek tolken", "Daar is hij niet voor bedoeld", "De gespreksmodus van een algemene vertaler"],
            ["Een telefoongesprek realtime vertalen", "Nee", "Wordt door ReplyLingo niet ondersteund"],
          ],
        },
      },
      {
        title: "Beperkingen om te kennen",
        bullets: [
          "De stem van de vertaling is synthetisch: geen opname van je eigen stem.",
          "Het werkt het best bij spraakberichten tot ongeveer drie minuten; langere worden tot de eerste drie minuten vertaald.",
          "Achtergrondgeluid verlaagt de nauwkeurigheid. Controleer namen, cijfers en adressen.",
          "Voor vertalen en opnemen is internet nodig; de Geschiedenis kun je offline terugluisteren.",
        ],
        links: [
          { href: "/nl/prijzen", label: "Prijzen en gratis proefperiode" },
          { href: "/nl/ondersteunde-talen", label: "Ondersteunde talen" },
        ],
      },
    ],
    faqs: [
      {
        q: "Wat is de beste spraakvertaler voor WhatsApp-spraakberichten?",
        a: "Dat hangt af van wat je nodig hebt. Om een ontvangen spraakbericht te begrijpen en met een spraakbericht in de taal van de afzender te antwoorden, is ReplyLingo precies daarvoor gemaakt. Voor het tolken van een live gesprek past een algemene vertaler met gespreksmodus beter.",
      },
      {
        q: "Kan hij mijn stem vertalen terwijl ik praat?",
        a: "Hij vertaalt een opgenomen bericht: je praat, stopt en krijgt het vertaalde spraakbericht om te beluisteren en te versturen. Het is geen tolk voor een gesprek dat op dat moment gaande is.",
      },
      {
        q: "Heeft de ander de app nodig?",
        a: "Nee. Die ontvangt een gewoon spraakbericht in zijn of haar taal in de chat die al gebruikt wordt. Alleen jij hebt ReplyLingo nodig.",
      },
      {
        q: "Is het gratis?",
        a: "Je kunt gratis beginnen met 3 gratis vertalingen die elke week worden aangevuld. Het Pro-abonnement heft de limiet op en nieuwe abonnees krijgen 3 dagen gratis proef; de actuele prijs staat in de app.",
      },
    ],
    related: ["spraakbericht-vertalen", "antwoorden-op-spraakbericht-in-andere-taal", "whatsapp-spraakbericht-vertalen"],
  },
  {
    slug: "voicemailbericht-in-meerdere-talen",
    enPath: "/multilingual-voicemail-greeting",
    navLabel: "Voicemailbericht in meerdere talen",
    title: "Voicemailbericht in meerdere talen maken — ReplyLingo",
    description:
      "Een voicemailbegroeting in meerdere talen maken: spreek hem in je eigen taal in, kies de doeltaal en krijg de vertaalde audio.",
    h1: "Zo maak je een voicemailbericht in meerdere talen",
    subtitle:
      "Jij spreekt alleen je eigen taal. ReplyLingo maakt van je bericht een audiobestand in elke gekozen taal, klaar om te delen.",
    lastUpdated: U,
    published: "2026-11-06",
    modified: "2026-11-06",
    howTo: {
      name: "Een voicemailbegroeting in meerdere talen maken",
      steps: [
        "Schrijf de begroeting in je eigen taal: wie je bent, wanneer je terugbelt, een ander nummer.",
        "Open het tabblad Opnemen in ReplyLingo en kies de eerste doeltaal.",
        "Neem de begroeting op in je eigen taal en luister naar de vertaalde preview.",
        "Deel de audio naar een plek waar je hem kunt bewaren, zoals Bestanden of e-mail.",
        "Herhaal dit voor elke taal en controleer hoe je provider of telefooncentrale een begroeting accepteert.",
      ],
    },
    sections: [
      {
        title: "Kort antwoord",
        paragraphs: [
          "Voor een voicemailbericht in meerdere talen neem je de tekst in je eigen taal op in het tabblad Opnemen van ReplyLingo, kies je de doeltaal en luister je naar de vertaalde audio; daarna herhaal je dat met de volgende taal en deel je elk bestand. De app maakt de audio, maar of je die als begroeting kunt uploaden hangt af van je provider of telefooncentrale.",
        ],
      },
      {
        title: "Wat wel en niet kan",
        bullets: [
          "Je krijgt je begroeting uitgesproken in de talen met spraakantwoord (55), zonder ze zelf te spreken.",
          "Je neemt altijd op in je eigen taal: één opname wordt niet voor meerdere talen hergebruikt. Taal kiezen, opnemen en voor de volgende herhalen.",
          "ReplyLingo past je voicemail niet aan. Sommige providers en centrales accepteren een audiobestand, andere nemen alleen via een telefoontje op.",
          "De stem is synthetisch en klinkt niet als jij.",
        ],
      },
      {
        title: "Stap voor stap",
        numbered: true,
        bullets: [
          "Schrijf een korte begroeting: je naam of bedrijf, wanneer je terugbelt en wat de beller moet doen. Een korte tekst vertaalt schoner.",
          "Open in ReplyLingo Opnemen en kies in de taalkiezer de taal van de eerste versie.",
          "Tik om de opname te starten en lees de begroeting in normaal tempo voor in je eigen taal.",
          "Wacht een paar seconden en luister naar de preview van de vertaalde stem.",
          "Klinkt iets niet goed, neem dan opnieuw op. Luister cijfers en namen twee keer na.",
          "Deel de audio naar Bestanden, e-mail of een andere app om hem te bewaren en ga door met de volgende taal.",
        ],
      },
      {
        title: "De begroeting op je voicemail krijgen",
        paragraphs: [
          "Kijk eerst naar de voicemailinstellingen van je provider of telefooncentrale. Accepteren ze een audiobestand, gebruik dan het bewaarde bestand. Nemen ze alleen via een gesprek op, dan kan ReplyLingo de audio niet voor je invoeren; vraag je aanbieder naar een bestandsupload.",
          "Eén begroeting die meerdere talen achter elkaar uitspreekt vraagt om de audio samen te voegen tot één bestand, wat ReplyLingo niet doet. Sommige centrales bieden per taal een begroeting of een taalmenu.",
        ],
        links: [
          { href: "/nl/spraakvertaler", label: "Spraakvertaler: zo werkt het" },
          { href: "/nl/ondersteunde-talen", label: "Ondersteunde talen" },
        ],
      },
    ],
    faqs: [
      {
        q: "Kan ik de begroeting één keer opnemen en in andere talen krijgen?",
        a: "Je neemt telkens op in je eigen taal. Voor elke extra taal kies je die onder Opnemen, spreek je dezelfde begroeting in en krijg je de vertaalde audio. De andere talen hoef je nooit te spreken.",
      },
      {
        q: "Past ReplyLingo mijn voicemail aan?",
        a: "Nee. Het maakt de audio. Of je die als begroeting kunt gebruiken, hangt af van wat je provider of telefooncentrale accepteert.",
      },
      {
        q: "In welke talen kan de begroeting klinken?",
        a: "ReplyLingo vertaalt naar meer dan 100 talen en de stem is er in 55. Voor de overige krijg je alleen de vertaalde tekst.",
      },
      {
        q: "Is het gratis?",
        a: "Je kunt het proberen met 3 gratis vertalingen die elke week worden aangevuld. Het Pro-abonnement heft de limiet op en nieuwe abonnees krijgen 3 dagen gratis proef.",
      },
    ],
    related: ["spraakvertaler", "antwoorden-op-spraakbericht-in-andere-taal", "ondersteunde-talen"],
  },
  {
    slug: "whatlingo-alternatief",
    enPath: "/whatlingo-alternative",
    navLabel: "WhatLingo-alternatief",
    title: "WhatLingo-alternatief: ReplyLingo voor spraakberichten",
    description:
      "Op zoek naar een WhatLingo-alternatief? Een eerlijke vergelijking: wat elke app met spraakberichten doet, hoe je antwoordt en hoe lang de proef duurt.",
    h1: "WhatLingo-alternatief: wanneer ReplyLingo beter past",
    subtitle:
      "Beide apps helpen met WhatsApp in een andere taal. Ze verschillen in hoe je antwoordt, en daar hangt de keuze van af.",
    lastUpdated: U,
    note: "Gegevens over de concurrent komen uit onze vergelijking van oktober 2026 en kunnen veranderd zijn. Controleer de App Store.",
    published: "2026-11-06",
    modified: "2026-11-06",
    sections: [
      {
        title: "Kort antwoord",
        paragraphs: [
          "ReplyLingo is een alternatief voor WhatLingo als je een spraakbericht met een spraakbericht wilt beantwoorden: je spreekt in je eigen taal in en de app zegt het in die van de ander. WhatLingo is een app voor chatvertaling en volgens onze vergelijking van oktober 2026 typ je daar je antwoorden; wie vooral leest en typt, zit daar misschien beter.",
        ],
      },
      {
        title: "Naast elkaar",
        table: {
          headers: ["", "ReplyLingo", "WhatLingo"],
          minWidth: "36rem",
          rows: [
            ["Het best voor", "Spraakberichten in beide richtingen", "Chats vertalen door te typen"],
            ["Vertaalt ontvangen spraakberichten", "Ja", "Ja"],
            ["Spraakantwoord in hun taal", "Ja (stem in 55 talen)", "Nee, antwoorden worden getypt"],
            ["Talen", "Vertaalt naar meer dan 100", "Zie de App Store-pagina"],
            ["Gratis proef", "3 dagen voor nieuwe abonnees, plus 3 gratis vertalingen die elke week worden aangevuld", "7 dagen (oktober 2026)"],
          ],
        },
      },
      {
        title: "Wie moet wat kiezen",
        bullets: [
          "ReplyLingo, als familie, partner of collega’s spraakberichten sturen en je sprekend in hun taal wilt antwoorden.",
          "WhatLingo, als je vooral leest en typt en chatberichten vertaald wilt hebben.",
          "Twijfel je? Probeer ze allebei: beide hebben een gratis manier om te beginnen.",
        ],
      },
      {
        title: "Waar ReplyLingo tekortschiet",
        bullets: [
          "Het werkt met opgenomen spraakberichten, niet met live gesprekken.",
          "Het gesproken antwoord gebruikt een synthetische stem, niet de jouwe.",
          "Pro is na de proefperiode betaald; de actuele prijs staat in de app.",
        ],
        links: [
          { href: "/replylingo-vs-whatlingo-vs-transcriber-for-whatsapp", label: "Volledige vergelijking: ReplyLingo, WhatLingo, Transcriber en Owll (in het Engels)" },
          { href: "/nl/beste-app-whatsapp-spraakberichten-vertalen", label: "De beste app om WhatsApp-spraakberichten te vertalen" },
        ],
      },
    ],
    faqs: [
      {
        q: "Wat is een goed alternatief voor WhatLingo?",
        a: "Om met een spraakbericht te antwoorden: ReplyLingo. Je spreekt in je eigen taal in en de app zegt het in die van de ander. Om chats te vertalen door te typen blijft WhatLingo misschien de betere keuze.",
      },
      {
        q: "Antwoordt WhatLingo met een spraakbericht?",
        a: "In onze vergelijking van oktober 2026 werden antwoorden bij WhatLingo getypt. Bekijk de App Store-pagina voor de huidige functies.",
      },
      {
        q: "Is ReplyLingo goedkoper dan WhatLingo?",
        a: "We noemen hier geen prijzen, omdat ze per land en abonnement verschillen. Elke app toont de prijs in de App Store vóór je abonneert.",
      },
      {
        q: "Werkt het met WhatsApp?",
        a: "Ja. Houd een WhatsApp-spraakbericht ingedrukt, tik op Delen en kies ReplyLingo. Het werkt ook met Telegram en elke app die een audiobestand kan delen.",
      },
    ],
    related: ["spraakvertaler", "antwoorden-op-spraakbericht-in-andere-taal", "beste-app-whatsapp-spraakberichten-vertalen"],
  },
];
