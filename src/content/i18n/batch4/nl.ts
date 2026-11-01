import type { LocalizedPage } from "../types";

// SEO batch 4 (November 2026): pages written natively for one language, with no English twin
// (no enPath), so they carry a self-only hreflang. Evidence: Search Console / Bing queries.

const steps = (lang: string, noun: string) => [
  "Installeer ReplyLingo uit de App Store of Google Play en ga verder als gast.",
  "Open Instellingen, kies bij Voorkeurstaal voor vertaling Nederlands als dat nog niet is ingesteld.",
  `Houd het ${lang} spraakbericht in WhatsApp of Telegram ingedrukt en tik op Delen.`,
  "Kies ReplyLingo in het deelmenu.",
  "Lees de Nederlandse vertaling en luister ernaar. Met Origineel tonen zie je de tekst in de gesproken taal.",
  `Spreek je antwoord in het Nederlands in. ReplyLingo vertaalt het naar het ${noun} en spreekt het uit. Stuur het via het deelmenu terug in dezelfde chat.`,
];

const faqShared = [
  {
    q: "Wat kost het?",
    a: "ReplyLingo is gratis om te starten, met 3 vertalingen inbegrepen en zonder betaalgegevens. Een gedeeld spraakbericht kost een halve vertaling, een opgenomen antwoord een hele. Met een Pro-abonnement vervalt het limiet. De actuele prijs zie je in de app.",
  },
  {
    q: "Hoe lang mag het spraakbericht zijn?",
    a: "ReplyLingo werkt het best met spraakberichten tot ongeveer drie minuten. Bij een langer bericht worden de eerste drie minuten vertaald en dat meldt de app.",
  },
];

export const nlBatch4: LocalizedPage[] = [
  {
    slug: "poolse-spraakbericht-vertalen-naar-nederlands",
    title: "Pools spraakbericht vertalen naar het Nederlands",
    description:
      "Pools spraakbericht uit WhatsApp of Telegram vertalen naar het Nederlands: deel het met ReplyLingo, lees het en antwoord met je stem in het Pools.",
    h1: "Een Pools spraakbericht vertalen naar het Nederlands",
    subtitle:
      "Je Poolse collega, buurman of schoonfamilie stuurt een spraakbericht en je verstaat er niets van? Zo heb je het in een paar seconden in het Nederlands en antwoord je terug.",
    navLabel: "Pools spraakbericht vertalen naar het Nederlands",
    lastUpdated: "Laatst bijgewerkt: november 2026",
    published: "2026-11-01",
    modified: "2026-11-01",
    howTo: { name: "Een Pools spraakbericht vertalen naar het Nederlands", steps: steps("Poolse", "Pools") },
    sections: [
      {
        title: "Het korte antwoord",
        paragraphs: [
          "Een Pools spraakbericht vertaal je naar het Nederlands door het uit WhatsApp of Telegram te delen met ReplyLingo. De app herkent het Pools zelf, schrijft op wat er gezegd wordt, vertaalt het naar het Nederlands en leest de vertaling voor. Jij antwoordt in het Nederlands en ReplyLingo spreekt je antwoord in het Pools uit.",
        ],
      },
      {
        title: "Zo doe je het, stap voor stap",
        numbered: true,
        bullets: steps("Poolse", "Pools"),
      },
      {
        title: "Waarom Pools lastig te verstaan is",
        paragraphs: [
          "Pools heeft veel sisklanken en medeklinkergroepen, zoals sz, cz en rz, waardoor woorden voor Nederlandse oren snel in elkaar overlopen. In een spraakbericht kun je bovendien niet even een woord opzoeken zoals in een tekst.",
          "Veel Polen in Nederland wisselen in een gesprek tussen Pools en Nederlands, dus ook in spraakberichten komen Nederlandse woorden voor. ReplyLingo herkent de taal zelf. Bij gemengde zinnen, snel praten en achtergrondgeluid daalt de nauwkeurigheid, zoals bij elke spraakherkenning, en namen van mensen en plaatsen zijn het belangrijkst om te controleren.",
        ],
      },
      {
        title: "Voor wie dit handig is",
        bullets: [
          "Werkgevers, uitzendbureaus en leidinggevenden met Poolse medewerkers.",
          "Verhuurders, huisbazen en buren die berichten krijgen van Poolse huurders of buren.",
          "Partners en schoonfamilie van Poolse afkomst.",
          "Ouders op school of de sportclub die spraakberichten van Poolse gezinnen krijgen.",
        ],
      },
      {
        title: "Tips voor een duidelijkere vertaling",
        bullets: [
          "Vraag bij heel lange berichten of de afzender ze in stukjes van een of twee minuten kan opsplitsen.",
          "Een opname op een rustige plek geeft een beter resultaat dan eentje met muziek of straatgeluid.",
          "Controleer bij geld, gezondheid of juridische zaken de belangrijkste punten bij de afzender.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is er een app die Poolse spraakberichten naar het Nederlands vertaalt?",
        a: "Ja. ReplyLingo voor iPhone en Android vertaalt Poolse spraakberichten uit WhatsApp, Telegram en elke app waarmee je audio kunt delen naar het Nederlands, leest de vertaling voor en laat je met je stem in het Pools antwoorden.",
      },
      {
        q: "Kan WhatsApp een Pools spraakbericht naar het Nederlands vertalen?",
        a: "Niet zelf. WhatsApp kan sommige spraakberichten transcriberen in dezelfde taal, voor een beperkt aantal talen, maar vertaalt niet. Met ReplyLingo krijg je transcriptie en vertaling in één stap.",
      },
      {
        q: "Moet ik Pools spreken om te antwoorden?",
        a: "Nee. Je spreekt je antwoord in het Nederlands in en ReplyLingo vertaalt het naar het Pools en spreekt het uit. De stem is een computerstem, geen opname van jou.",
      },
      ...faqShared,
    ],
    related: [
      "spraakbericht-vertalen",
      "antwoorden-op-spraakbericht-in-andere-taal",
      "turkse-spraakbericht-vertalen-naar-nederlands",
    ],
  },
  {
    slug: "turkse-spraakbericht-vertalen-naar-nederlands",
    title: "Turks spraakbericht vertalen naar het Nederlands",
    description:
      "Turks spraakbericht uit WhatsApp of Telegram vertalen naar het Nederlands: deel het met ReplyLingo, lees het en antwoord met je stem in het Turks.",
    h1: "Een Turks spraakbericht vertalen naar het Nederlands",
    subtitle:
      "Familie, een collega of een klant stuurt een spraakbericht in het Turks en je volgt het maar half? Zo heb je het in het Nederlands en antwoord je terug.",
    navLabel: "Turks spraakbericht vertalen naar het Nederlands",
    lastUpdated: "Laatst bijgewerkt: november 2026",
    published: "2026-11-01",
    modified: "2026-11-01",
    howTo: { name: "Een Turks spraakbericht vertalen naar het Nederlands", steps: steps("Turkse", "Turks") },
    sections: [
      {
        title: "Het korte antwoord",
        paragraphs: [
          "Een Turks spraakbericht vertaal je naar het Nederlands door het uit WhatsApp of Telegram te delen met ReplyLingo. De app herkent het Turks zelf, schrijft op wat er gezegd wordt, vertaalt het naar het Nederlands en leest de vertaling voor. Jij antwoordt in het Nederlands en ReplyLingo spreekt je antwoord in het Turks uit.",
        ],
      },
      {
        title: "Zo doe je het, stap voor stap",
        numbered: true,
        bullets: steps("Turkse", "Turks"),
      },
      {
        title: "Wat je kunt verwachten bij Turks",
        paragraphs: [
          "Turks plakt veel achter een woordstam: uitgangen geven aan van wie iets is, wanneer het gebeurt en wie het doet. Daardoor lijkt een hele zin voor Nederlandse oren op één lang woord, en dat maakt een spraakbericht lastig te volgen als je de taal niet spreekt.",
          "In veel families in Nederland gaat het gesprek heen en weer tussen Turks en Nederlands. ReplyLingo herkent de gesproken taal automatisch. Bij gemengde zinnen, snel praten, een sterk dialect of achtergrondgeluid daalt de nauwkeurigheid, zoals bij elke spraakherkenning. Namen en plaatsen zijn het belangrijkst om dubbel te controleren.",
        ],
      },
      {
        title: "Voor wie dit handig is",
        bullets: [
          "Partners en schoonfamilie met familie in Turkije.",
          "Werkgevers, collega's en klanten die in het Turks berichten sturen.",
          "Leraren, huisartsen en verhuurders die spraakberichten van Turkstalige gezinnen krijgen.",
          "Mensen die Turks leren en willen controleren of ze een bericht goed hebben begrepen.",
        ],
      },
      {
        title: "Tips voor een duidelijkere vertaling",
        bullets: [
          "Vraag bij heel lange berichten of de afzender ze in stukjes van een of twee minuten kan opsplitsen.",
          "Een rustige opname geeft een beter resultaat dan eentje met muziek of straatgeluid.",
          "Controleer bij geld, gezondheid of juridische zaken de belangrijkste punten bij de afzender.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is er een app die Turkse spraakberichten naar het Nederlands vertaalt?",
        a: "Ja. ReplyLingo voor iPhone en Android vertaalt Turkse spraakberichten uit WhatsApp, Telegram en elke app waarmee je audio kunt delen naar het Nederlands, leest de vertaling voor en laat je met je stem in het Turks antwoorden.",
      },
      {
        q: "Kan WhatsApp een Turks spraakbericht naar het Nederlands vertalen?",
        a: "Niet zelf. WhatsApp kan sommige spraakberichten transcriberen in dezelfde taal, voor een beperkt aantal talen, maar vertaalt niet. Met ReplyLingo krijg je transcriptie en vertaling in één stap.",
      },
      {
        q: "Moet ik Turks spreken om te antwoorden?",
        a: "Nee. Je spreekt je antwoord in het Nederlands in en ReplyLingo vertaalt het naar het Turks en spreekt het uit. De stem is een computerstem, geen opname van jou.",
      },
      ...faqShared,
    ],
    related: [
      "spraakbericht-vertalen",
      "antwoorden-op-spraakbericht-in-andere-taal",
      "poolse-spraakbericht-vertalen-naar-nederlands",
    ],
  },
];
