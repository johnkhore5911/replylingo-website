import type { LocalizedPage } from "../types";
import { appPages, type AppsBundle } from "./apps";

// Batch 8 (Nederlands): Snapchat, Discord, LINE en WeChat. Native geschreven, niet woord voor woord vertaald.
// App-labels ("Delen", "Origineel tonen", "Opnemen") uit ReplyLingo-Mobile/src/locales/nl/common.json.

const B: AppsBundle = {
  lang: "nl",
  updated: "Bijgewerkt in november 2026",
  note: "Op basis van openbare helppagina's en gidsen, gelezen in november 2026. Menu's verschillen per appversie, dus controleer het in je eigen app.",
  howToName: (n) => `Zo vertaal je een ${n}-spraakbericht met ReplyLingo`,
  howToSteps: (n) => [
    "Installeer ReplyLingo uit de App Store of Google Play en ga verder als gast.",
    `Vraag de ander het bericht opnieuw te sturen als WhatsApp- of Telegram-spraakbericht, of speel het in ${n} luid af en neem het op met de voicerecorder van je telefoon.`,
    "Open het bericht of de opname, tik op Delen en kies ReplyLingo.",
    "Lees het transcript, tik op Origineel tonen voor de tekst in de gesproken taal en luister naar de vertaling in jouw taal.",
    "Tik op Opnemen, spreek je antwoord in je eigen taal in, luister naar de vertaalde preview en verstuur hem via het deelmenu.",
  ],
  shortTitle: "Kort antwoord",
  ownTitle: (n) => `Wat ${n} met spraakberichten doet`,
  stepsTitle: "Stappen",
  routeA: {
    heading: "Het makkelijkst: laat het opnieuw sturen",
    items: [
      "Vraag de ander hetzelfde bericht te sturen als WhatsApp- of Telegram-spraakbericht, of als audiobestand.",
      "Houd het spraakbericht daar ingedrukt, tik op Delen en kies ReplyLingo.",
      "ReplyLingo herkent de taal, zet het bericht om in tekst en speelt de vertaling af.",
    ],
  },
  routeB: (n) => ({
    heading: "Anders: neem het op terwijl het speelt",
    items: [
      `Open de ${n}-chat en speel het spraakbericht luid af, in een rustige kamer.`,
      "Neem het op met Spraakmemo's op de iPhone, of met de recorder-app op je Android (bijvoorbeeld Google Recorder of Samsung Voicerecorder).",
      "Open de opname, tik op Delen en kies ReplyLingo.",
      "Lees het transcript, tik op Origineel tonen voor de tekst in de gesproken taal en luister naar de vertaling.",
    ],
  }),
  limitsTitle: "Wat minder goed werkt",
  limits: [
    "Een opname via de speaker neemt ook omgevingsgeluid mee en wordt daardoor minder nauwkeurig. Namen, cijfers en adressen gaan het eerst mis, dus controleer ze bij de afzender.",
    "ReplyLingo werkt het best bij berichten van ongeveer drie minuten. Bij langere berichten worden de eerste drie minuten vertaald.",
    "De gesproken vertaling is een synthetische stem, niet die van de afzender en niet de jouwe.",
    "Neem alleen gesprekken op waar je zelf aan meedoet en deel spraakberichten van anderen niet verder.",
  ],
  replyTitle: "Antwoord in hun taal",
  reply: (n) =>
    `Tik in ReplyLingo op Opnemen, kies de taal van de ander en spreek je antwoord in je eigen taal in. ReplyLingo vertaalt het en spreekt het uit in hun taal (gesproken antwoorden in 55 talen, tekst in de rest). Luister naar de preview en stuur de audio via het deelmenu naar de app waarin je met die persoon praat; WhatsApp en Telegram accepteren het, ${n} misschien niet, dus controleer dat eerst.`,
  shortTail:
    "ReplyLingo herkent daarna de taal, zet de audio om in tekst en leest de vertaling binnen een paar seconden voor, in meer dan 100 talen, en je kunt in 55 daarvan met een gesproken antwoord reageren.",
  faqsGeneric: [
    {
      q: "Werkt dit op iPhone en Android?",
      a: "Ja. ReplyLingo staat in de App Store en op Google Play, en zowel opnieuw laten sturen als opnemen werkt op allebei.",
    },
    {
      q: "Welke talen worden ondersteund?",
      a: "ReplyLingo vertaalt tussen meer dan 100 talen en herkent zelf de taal van het bericht. Gesproken antwoorden zijn er in 55 daarvan; voor de andere krijg je de vertaalde tekst.",
    },
    {
      q: "Is beginnen gratis?",
      a: "Ja. Je begint met 3 gratis credits, zonder creditcard. Een gedeeld spraakbericht kost een half credit en een opgenomen antwoord één; met Pro vervalt de limiet.",
    },
  ],
  waLabel: "Een WhatsApp-spraakbericht vertalen",
  replyLabel: "Antwoorden op een spraakbericht in een andere taal",
  howLabel: "Een spraakbericht vertalen",
  waSlug: "whatsapp-spraakbericht-vertalen",
  replySlug: "antwoorden-op-spraakbericht-in-andere-taal",
  howSlug: "spraakbericht-vertalen",
  apps: {
    snapchat: {
      name: "Snapchat",
      slug: "snapchat-spraakbericht-vertalen",
      navLabel: "Een Snapchat-spraakbericht vertalen",
      title: "Snapchat-spraakbericht vertalen — ReplyLingo",
      description:
        "Snapchat vertaalt spraaknotities in de chat niet. Wat de app wel biedt en hoe je een Snapchat-spraakbericht vertaalt met ReplyLingo.",
      h1: "Zo vertaal je een Snapchat-spraakbericht",
      subtitle:
        "In Snapchat kun je spraaknotities in een chat sturen, maar we vonden geen manier om ze in de app te vertalen. Dit werkt nu.",
      short:
        "Ja, met een omweg. Snapchat vertaalt spraaknotities niet zelf en we konden geen knop voor opslaan of delen van een ontvangen notitie bevestigen, dus de audio moet als bestand bij ReplyLingo komen: laat het opnieuw sturen als WhatsApp- of Telegram-spraakbericht, of neem het op met de voicerecorder van je telefoon terwijl het speelt en deel die opname met ReplyLingo.",
      own: [
        "Versturen: je kunt in een Snapchat-chat een spraaknotitie opnemen en sturen, en de ander speelt hem daar af.",
        "Vertaling en transcriptie: in de bronnen die we raadpleegden is er geen optie om spraaknotities in de chat te vertalen of uit te schrijven.",
        "Opslaan of delen: een optie om een ontvangen notitie op te slaan, te downloaden of te delen konden we niet bevestigen. Tools op internet die Snapchat-audio zouden kunnen halen, zijn geen functie van de app en we raden ze niet aan.",
      ],
      faqs: [
        {
          q: "Kan Snapchat een spraaknotitie vertalen?",
          a: "Voor zover wij konden vinden niet. Spraaknotities in de chat worden als audio afgespeeld en we vonden geen ingebouwde vertaling of transcript. ReplyLingo vertaalt hem zodra de audio als bestand binnenkomt.",
        },
        {
          q: "Kan ik een Snapchat-spraaknotitie opslaan om te delen?",
          a: "Een ingebouwde manier om op te slaan of te delen konden we niet bevestigen. Laat hem opnieuw sturen via WhatsApp of Telegram, of neem hem op terwijl hij speelt.",
        },
      ],
    },
    discord: {
      name: "Discord",
      slug: "discord-spraakbericht-vertalen",
      navLabel: "Een Discord-spraakbericht vertalen",
      title: "Discord-spraakbericht vertalen — ReplyLingo",
      description:
        "Discord-spraakberichten hebben geen vertaalknop. Wat Discord biedt en hoe je een Discord-spraakbericht vertaalt met ReplyLingo.",
      h1: "Zo vertaal je een Discord-spraakbericht",
      subtitle:
        "Discord-spraakberichten worden afgespeeld in het kanaal of de privébericht-chat, maar er is geen vertaalknop. Dit doet Discord zelf en zo kom je aan een vertaling.",
      short:
        "Ja, met een omweg. Discord vertaalt spraakberichten niet zelf en voor zover we konden bevestigen heeft de mobiele app er geen ingebouwde downloadknop voor, dus laat het bericht opnieuw sturen als WhatsApp- of Telegram-spraakbericht of als audiobestand, of neem het op met de voicerecorder van je telefoon terwijl het speelt en deel die opname met ReplyLingo.",
      own: [
        "Versturen: Discord heeft spraakberichten die je opneemt met de microfoonknop naast het tekstvak en die anderen in de chat afspelen.",
        "Vertaling: een functie om Discord-spraakberichten te vertalen of uit te schrijven vonden we niet.",
        "Opslaan: op het Discord-supportforum vragen gebruikers om een downloadoptie, en gidsen op internet halen het bestand uit de ontwikkelaarstools van de browser. Dat is geen officiële functie en we raden het niet aan. Een audiobestand dat als bijlage is meegestuurd is iets anders: dat download en deel je zoals elke bijlage.",
      ],
      faqs: [
        {
          q: "Kan Discord spraakberichten vertalen?",
          a: "Voor zover wij konden vinden niet. Discord speelt de audio af, maar biedt geen vertaling of tekst voor spraakberichten. ReplyLingo vertaalt het zodra de audio als bestand binnenkomt.",
        },
        {
          q: "Hoe krijg ik een Discord-spraakbericht in ReplyLingo?",
          a: "Laat het opnieuw sturen als WhatsApp- of Telegram-spraakbericht of als bijgevoegd audiobestand, of neem het op terwijl het speelt. Deel het daarna met ReplyLingo.",
        },
      ],
    },
    line: {
      name: "LINE",
      slug: "line-spraakbericht-vertalen",
      navLabel: "Een LINE-spraakbericht vertalen",
      title: "LINE-spraakbericht vertalen — ReplyLingo",
      description:
        "LINE heeft geen knop om spraakberichten te vertalen. Wat LINE biedt en hoe je een LINE-spraakbericht vertaalt met ReplyLingo op iPhone of Android.",
      h1: "Zo vertaal je een LINE-spraakbericht",
      subtitle:
        "LINE-spraakberichten worden veel gebruikt in Japan, Taiwan en Thailand, maar we vonden geen ingebouwde vertaling. Zo krijg je er toch een.",
      short:
        "Ja. LINE vertaalt spraakberichten niet zelf; sommige gidsen beschrijven opslaan via Keep (houd het bericht ingedrukt, kies Keep en sla het op het toestel op), en toont jouw versie die optie, dan kun je het opgeslagen bestand delen met ReplyLingo. Zo niet, laat het bericht dan opnieuw sturen als WhatsApp- of Telegram-spraakbericht, of neem het op met de voicerecorder van je telefoon terwijl het speelt.",
      own: [
        "Versturen: je neemt in een LINE-chat een spraakbericht op met de microfoonknop en de ander speelt het daar af.",
        "Vertaling en transcriptie: in de hulp van LINE vonden we geen optie om ontvangen spraakberichten te vertalen of uit te schrijven.",
        "Opslaan: gidsen beschrijven het bericht ingedrukt houden, Keep kiezen en dan op het toestel opslaan, of opslaan via LINE op een computer. Dat konden we niet bevestigen in de hulp van LINE en menu's verschillen per versie, dus probeer het in je eigen app voordat je erop rekent.",
      ],
      faqs: [
        {
          q: "Kan LINE spraakberichten vertalen?",
          a: "Voor zover wij konden vinden niet. LINE speelt spraakberichten af, maar voor ontvangen berichten vonden we geen vertaling of tekst. Deel de audio met ReplyLingo om hem in je eigen taal te lezen en te horen.",
        },
        {
          q: "Kan ik een LINE-spraakbericht op mijn telefoon opslaan?",
          a: "Gidsen noemen Keep en dan opslaan op het toestel, maar we konden het niet bevestigen in de hulp van LINE. Zie je de optie niet, laat het bericht dan opnieuw sturen of neem het op terwijl het speelt.",
        },
      ],
    },
    wechat: {
      name: "WeChat",
      slug: "wechat-spraakbericht-vertalen",
      navLabel: "Een WeChat-spraakbericht vertalen",
      title: "WeChat-spraakbericht vertalen — ReplyLingo",
      description:
        "WeChat zet spraakberichten om in tekst maar vertaalt ze niet. Wat WeChat biedt en hoe je een WeChat-spraakbericht vertaalt met ReplyLingo.",
      h1: "Zo vertaal je een WeChat-spraakbericht",
      subtitle:
        "WeChat kan een spraakbericht omzetten in tekst, maar in één taal en zonder te vertalen. Dit biedt de app en zo kom je aan een vertaling.",
      short:
        "Ja, met een omweg. WeChat vertaalt spraakberichten niet zelf en een officiële manier om een ontvangen bericht als audiobestand op te slaan konden we niet bevestigen, dus laat het opnieuw sturen als WhatsApp- of Telegram-spraakbericht, of neem het op met de voicerecorder van je telefoon terwijl het speelt en deel die opname met ReplyLingo.",
      own: [
        "Spraak naar tekst: het WeChat Help Center beschrijft hoe je een spraakbericht al tijdens het opnemen in tekst omzet, in de taal die voor je account is ingesteld. Dat is spraakherkenning in één taal, geen vertaling.",
        "Ontvangen berichten: gidsen noemen een optie om ontvangen spraakberichten om te zetten in tekst, maar die konden we niet bevestigen in de hulp van WeChat, en de tekst blijft in de gesproken taal.",
        "Opslaan: een officiële manier om een ontvangen spraakbericht als bestand op te slaan konden we niet bevestigen. Gidsen noemen formaten als AMR of SILK die veel apps niet openen, een reden te meer om het opnieuw te laten sturen of op te nemen.",
      ],
      faqs: [
        {
          q: "Kan WeChat een spraakbericht vertalen?",
          a: "Voor zover wij konden vinden niet. De hulp van WeChat beschrijft het omzetten van een spraakbericht in tekst in de taal van je account. ReplyLingo vertaalt het naar jouw taal en leest het voor.",
        },
        {
          q: "Kan ik een WeChat-spraakbericht opslaan?",
          a: "Een officiële manier om een ontvangen bericht op te slaan konden we niet bevestigen. Laat het opnieuw sturen via WhatsApp of Telegram, of neem het op terwijl het speelt.",
        },
      ],
    },
  },
};

export const nlBatch8: LocalizedPage[] = appPages(B);
