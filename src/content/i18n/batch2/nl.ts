import type { LocalizedPage } from "../types";

// SEO-batch 2 (oktober 2026): platformpagina's en lokale versies van drie Engelse gidsen.
// Natuurlijk geschreven, niet woord voor woord vertaald.
const WA = "/nl/whatsapp-spraakbericht-vertalen";
const REPLY = "/nl/antwoorden-op-spraakbericht-in-andere-taal";
const links = (...extra: { href: string; label: string }[]) => [
  { href: WA, label: "Een WhatsApp-spraakbericht vertalen" },
  { href: REPLY, label: "Antwoorden op een spraakbericht in een andere taal" },
  ...extra,
];

export const nlBatch2: LocalizedPage[] = [
  {
    slug: "instagram-spraakbericht-vertalen",
    enPath: "/translate-instagram-voice-message",
    navLabel: "Een Instagram-spraakbericht vertalen",
    title: "Instagram-spraakbericht vertalen (DM) — ReplyLingo",
    description:
      "Instagram zet een spraakbericht om in tekst, maar vertaalt het niet. Wat echt werkt en hoe je het met ReplyLingo vertaalt.",
    h1: "Een Instagram-spraakbericht vertalen",
    subtitle:
      "Instagram kan de tekst van een spraakbericht in je DM's tonen, maar alleen in de gesproken taal. Dit biedt de app en zo kom je aan een vertaling.",
    lastUpdated: "Laatst bijgewerkt: oktober 2026",
    note: "Gebaseerd op het Helpcentrum van Instagram, bekeken in oktober 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Een Instagram-spraakbericht vertalen met ReplyLingo",
      steps: [
        "Installeer ReplyLingo uit de App Store of Google Play en ga verder als gast.",
        "Vraag de afzender het spraakbericht opnieuw te sturen via WhatsApp of Telegram, of speel het in Instagram luid af.",
        "Speel je het af, neem het dan op een rustige plek op met Dictafoon op de iPhone of met de voicerecorder van Android.",
        "Open het bericht of de opname, tik op Delen en kies ReplyLingo.",
        "Lees de vertaling, luister ernaar in je eigen taal en neem eventueel een antwoord op.",
      ],
    },
    sections: [
      {
        title: "Kort antwoord",
        paragraphs: [
          "Ja, met een omweg. Instagram vertaalt spraakberichten niet zelf en in het Helpcentrum staat geen knop om een ontvangen spraakbericht op te slaan of te delen, dus ReplyLingo moet de audio als bestand krijgen. Laat het bericht opnieuw sturen via WhatsApp of Telegram, of neem het spraakbericht met de recorder van je telefoon op terwijl het afspeelt en deel die opname.",
        ],
      },
      {
        title: "Wat Instagram met spraakberichten doet",
        bullets: [
          "Transcriptie: onder het spraakbericht staat een knop voor transcriptie (in de Engelse versie 'View transcription'). Die toont de tekst in de gesproken taal.",
          "Vertalen: de vertaaloptie (houd een bericht ingedrukt) wordt door Instagram beschreven voor tekstberichten, op iPhone en Android. Over spraakberichten staat niets.",
          "Opslaan of delen: in het Helpcentrum vonden we geen manier om een ontvangen spraakbericht op te slaan of naar een andere app te sturen. Browserextensies en 'downloaders' van internet zijn geen Instagram-functie, dus die raden we niet aan.",
        ],
      },
      {
        title: "Op de iPhone: neem het spraakbericht op terwijl het afspeelt",
        numbered: true,
        bullets: [
          "Open de Instagram-chat en speel het spraakbericht luid af.",
          "Neem het op met de app Dictafoon (Voice Memos), in een rustige kamer, de iPhone dicht bij de luidspreker.",
          "Tik in Dictafoon op de opname, dan op de knop Meer en op Delen.",
          "Kies ReplyLingo en wacht een paar seconden op tekst en vertaling.",
        ],
      },
      {
        title: "Op Android: neem het spraakbericht op terwijl het afspeelt",
        numbered: true,
        bullets: [
          "Speel het spraakbericht in Instagram luid af.",
          "Neem het op een rustige plek op met de recorder van je telefoon, zoals Google Recorder of Samsung Voice Recorder, of met een tweede telefoon.",
          "Houd de opname ingedrukt en tik op Delen (in Google Recorder: Bestand delen, dan Audio).",
          "Kies ReplyLingo. De vertaling is er na een paar seconden.",
        ],
      },
      {
        title: "Het makkelijkst: laat het opnieuw sturen",
        paragraphs: [
          "Gebruikt de ander ook WhatsApp of Telegram, vraag dan om hetzelfde bericht daar. Dan hoef je het alleen ingedrukt te houden, op Delen te tikken en ReplyLingo te kiezen, en de kwaliteit is beter dan bij een opname via de luidspreker.",
        ],
      },
      {
        title: "Wat dit niet oplost",
        bullets: [
          "Een opname via de luidspreker vangt ook kamergeluid op, waardoor namen, cijfers en adressen mis kunnen gaan. Controleer belangrijke details bij de afzender.",
          "ReplyLingo werkt het best met berichten van ongeveer drie minuten. Een langer bestand wordt tot drie minuten ingekort of geweigerd, afhankelijk van het formaat.",
          "De transcriptie van Instagram zonder vertaling helpt niet als je die taal niet leest.",
          "Neem alleen gesprekken op waar je zelf aan meedoet en verspreid spraakberichten van anderen niet.",
        ],
      },
      {
        title: "Hoe verder",
        paragraphs: [
          "Heb je het bericht begrepen, antwoord dan met je stem in je eigen taal en stuur de vertaling terug.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Kan Instagram een spraakbericht vertalen?",
        a: "Zo'n functie hebben we niet gevonden. De vertaaloptie wordt beschreven voor tekstberichten; bij spraakberichten biedt Instagram een transcriptie in de oorspronkelijke taal.",
      },
      {
        q: "Zet Instagram spraakberichten om in tekst?",
        a: "Ja. Onder het spraakbericht staat een knop voor transcriptie. De tekst is in dezelfde taal als de audio en het Helpcentrum noemt geen lijst met talen.",
      },
      {
        q: "Kan ik een Instagram-spraakbericht downloaden of opslaan?",
        a: "Het Helpcentrum van Instagram beschrijft dat niet voor ontvangen berichten. Het zekerst is de afzender te vragen het via WhatsApp of Telegram te sturen.",
      },
      {
        q: "Is opnemen via de luidspreker genoeg om te vertalen?",
        a: "Meestal wel, als het stil is en je dicht bij de bron zit. De nauwkeurigheid is lager dan bij een rechtstreeks gedeeld bestand.",
      },
      {
        q: "Werkt het op iPhone en Android?",
        a: "Ja. ReplyLingo staat in de App Store en Google Play en ontvangt de audio via het gewone deelmenu.",
      },
    ],
    related: [
      "spraakbericht-vertalen",
      "whatsapp-spraakbericht-vertalen",
      "messenger-spraakbericht-vertalen",
      "spraakmemo-of-audiobestand-vertalen",
    ],
  },
  {
    slug: "messenger-spraakbericht-vertalen",
    enPath: "/translate-messenger-voice-message",
    navLabel: "Een Messenger-spraakbericht vertalen",
    title: "Messenger-spraakbericht vertalen — ReplyLingo",
    description:
      "Messenger zet spraakberichten alleen om in tekst in de oorspronkelijke taal. Wat het biedt en hoe je het met ReplyLingo vertaalt.",
    h1: "Een Facebook Messenger-spraakbericht vertalen",
    subtitle:
      "Messenger heeft een transcriptiefunctie, maar vertaalt niet. Dit dekt ze af en zo begrijp je een spraakbericht in een taal die je niet kent.",
    lastUpdated: "Laatst bijgewerkt: oktober 2026",
    note: "Gebaseerd op het Helpcentrum van Messenger, bekeken in oktober 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Een Messenger-spraakbericht vertalen met ReplyLingo",
      steps: [
        "Installeer ReplyLingo uit de App Store of Google Play en ga verder als gast.",
        "Vraag de afzender het spraakbericht opnieuw te sturen via WhatsApp of Telegram, of als audiobestand.",
        "Lukt dat niet, speel het spraakbericht dan af in Messenger en neem het op een rustige plek op met de recorder van je telefoon.",
        "Tik bij het bericht of de opname op Delen en kies ReplyLingo.",
        "Lees de vertaling, luister ernaar en neem eventueel een antwoord op.",
      ],
    },
    sections: [
      {
        title: "Kort antwoord",
        paragraphs: [
          "Ja, met een omweg. Messenger kan een ontvangen spraakbericht transcriberen (houd het ingedrukt en kies transcriberen), maar vertaalt het niet, en de Help beschrijft geen manier om het op te slaan of met andere apps te delen. Voor vertaling met ReplyLingo heb je de audio als bestand nodig: vraag het via WhatsApp of Telegram, of neem het met de recorder op terwijl het afspeelt.",
        ],
      },
      {
        title: "Wat Messenger met spraakberichten doet",
        bullets: [
          "Transcriptie: houd een ontvangen spraakbericht ingedrukt en kies de transcriptie-optie (Engels 'Transcribe'). De tekst verschijnt onder het bericht en alleen jij ziet hem. De functie wordt geleidelijk uitgerold, dus misschien zie je hem nog niet.",
          "Talen: de lijst in de Messenger-Help noemt onder meer Nederlands, Engels, Frans, Duits, Italiaans, Spaans, Portugees, Pools, Turks en Russisch. Oekraïens stond er niet bij toen we keken.",
          "Privacy: Meta geeft aan dat het spraakbericht dat je laat transcriberen met Meta wordt gedeeld, ook in chats met end-to-endversleuteling.",
          "Doorsturen: houd het bericht ingedrukt, kies More en dan Forward (doorsturen). Zo stuur je het alleen naar een andere Messenger-chat en krijg je geen audiobestand.",
          "Opslaan op je telefoon: een artikel in de Messenger-Help over het opslaan van een ontvangen spraakbericht hebben we niet gevonden.",
        ],
      },
      {
        title: "Op de iPhone",
        numbered: true,
        bullets: [
          "Speel het spraakbericht in Messenger luid af.",
          "Neem het op met de app Dictafoon (Voice Memos) in een rustige kamer.",
          "Tik in Dictafoon op de opname, op Meer en op Delen.",
          "Kies ReplyLingo. Na een paar seconden zie je tekst en vertaling.",
        ],
      },
      {
        title: "Op Android",
        numbered: true,
        bullets: [
          "Speel het spraakbericht in Messenger luid af.",
          "Neem het op met een opname-app, zoals Google Recorder of Samsung Voice Recorder.",
          "Houd de opname ingedrukt en tik op Delen (in Google Recorder: Bestand delen, dan Audio).",
          "Kies ReplyLingo voor transcriptie en vertaling.",
        ],
      },
      {
        title: "Beperkingen",
        bullets: [
          "Opnemen via de luidspreker voegt ruis toe; controleer cijfers, namen en adressen bij de afzender.",
          "Bestanden van meer dan ongeveer drie minuten worden tot drie minuten ingekort of geweigerd, afhankelijk van het formaat.",
          "Op de iPhone ontvangt ReplyLingo steeds één bestand.",
          "Audioberichten in Messenger zijn niet voor elk account beschikbaar, dus de stappen kunnen op jouw telefoon iets afwijken.",
        ],
      },
      {
        title: "Transcriptie of vertaling?",
        paragraphs: [
          "Als je de taal van de ander kunt lezen, is de transcriptie van Messenger misschien genoeg. Zo niet, dan schiet je weinig op met tekst in dezelfde taal. ReplyLingo schrijft op wat er gezegd is, vertaalt het naar jouw taal en leest het voor, en maakt van jouw antwoord een spraakbericht in de taal van de afzender.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Vertaalt Messenger spraakberichten?",
        a: "Nee. Messenger zet spraakberichten in een aantal talen om in tekst, maar de Help beschrijft geen vertaling. De tekst is in de taal van de audio.",
      },
      {
        q: "Waar zit de transcriptieknop in Messenger?",
        a: "Houd een ontvangen spraakbericht ingedrukt en kies de transcriptie-optie. Meta schrijft dat de functie geleidelijk wordt uitgerold en niet alle talen ondersteunt.",
      },
      {
        q: "Kan ik een Messenger-spraakbericht opslaan?",
        a: "Zo'n Help-artikel hebben we niet gevonden. Doorsturen laat het bericht in Messenger. Het zekerst is het via een andere app te laten sturen of het afspelen op te nemen.",
      },
      {
        q: "Ondersteunt de Messenger-transcriptie Nederlands?",
        a: "Ja, Nederlands staat op de talenlijst in de Messenger-Help, ook al is de functie niet voor iedereen beschikbaar.",
      },
      {
        q: "Is het privé?",
        a: "Je geschiedenis blijft op je apparaat en ReplyLingo bewaart geen kopieën op servers. De audio gaat alleen voor de verwerking naar OpenAI en Google Cloud.",
      },
    ],
    related: [
      "spraakbericht-vertalen",
      "whatsapp-spraakbericht-vertalen",
      "instagram-spraakbericht-vertalen",
      "viber-spraakbericht-vertalen",
    ],
  },
  {
    slug: "viber-spraakbericht-vertalen",
    enPath: "/translate-viber-voice-message",
    navLabel: "Een Viber-spraakbericht vertalen",
    title: "Viber-spraakbericht vertalen — ReplyLingo",
    description:
      "Viber vertaalt tekst, maar geen spraakberichten. Zo haal je een spraakbericht uit Viber en vertaal je het met ReplyLingo.",
    h1: "Een Viber-spraakbericht vertalen",
    subtitle:
      "Viber is populair in Oost-Europa, maar heeft geen knop om spraakberichten te vertalen. Dit biedt het en zo kom je er toch.",
    lastUpdated: "Laatst bijgewerkt: oktober 2026",
    note: "Gebaseerd op het Helpcentrum van Viber, bekeken in oktober 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Een Viber-spraakbericht vertalen met ReplyLingo",
      steps: [
        "Installeer ReplyLingo uit de App Store of Google Play en ga verder als gast.",
        "Haal de audio uit Viber: laat het opnieuw sturen via WhatsApp of Telegram, of zoek het bestand in de mediamap van Viber op de computer.",
        "Zet het bestand op je telefoon, bijvoorbeeld via e-mail of de cloud.",
        "Open het bestand, tik op Delen en kies ReplyLingo.",
        "Lees de transcriptie, luister naar de vertaling en neem eventueel een antwoord op.",
      ],
    },
    sections: [
      {
        title: "Kort antwoord",
        paragraphs: [
          "Ja, met een omweg. Viber vertaalt tekstberichten, geen spraakberichten, en het Helpcentrum biedt op de telefoon geen optie om een spraakbericht op te slaan of te delen. Het zekerst is het opnieuw te laten sturen via WhatsApp of Telegram, of het bestand uit de mediamap van Viber op de computer te kopiëren en met ReplyLingo te delen.",
        ],
      },
      {
        title: "Wat Viber met spraakberichten doet",
        bullets: [
          "Vertalen: houd een bericht ingedrukt en kies de vertaaloptie. Viber zegt dat alleen jij de vertaling ziet, maar noemt spraakberichten niet.",
          "Spraak naar tekst: abonnees van Viber Plus kunnen een ontvangen spraakbericht transcriberen met het icoon in de tekstballon. Volgens Viber voorlopig alleen op iOS, met internetverbinding, tot 7.000 tekens en in de talen van de iOS-dicteerfunctie. De tekst blijft in de oorspronkelijke taal.",
          "Menu op de telefoon: de Viber-Help noemt opties zoals beantwoorden, kopiëren, doorsturen, vertalen, vastmaken en verwijderen. Downloaden en opslaan als (Download, Save as) worden beschreven voor Viber op de computer.",
          "Op de computer: Viber geeft aan dat ontvangen foto's, video's en spraakberichten worden opgeslagen in een map die je in de instellingen ziet. Bestanden die je niet opent, worden na 14 dagen verwijderd.",
        ],
      },
      {
        title: "Optie 1: het bestand uit Viber op de computer",
        numbered: true,
        bullets: [
          "Open Viber op de computer en speel het spraakbericht af, zodat het wordt gedownload.",
          "Kijk in de Viber-instellingen welke mediamap wordt getoond en zoek daar het nieuwe bestand.",
          "Stuur het bestand per e-mail of via de cloud naar je telefoon en open het.",
          "Tik op Delen en kies ReplyLingo.",
        ],
      },
      {
        title: "Optie 2: laat het via een andere app sturen",
        numbered: true,
        bullets: [
          "Vraag de ander hetzelfde spraakbericht via WhatsApp of Telegram te sturen, of als audiobestand.",
          "Houd het bericht ingedrukt, tik op Delen en kies ReplyLingo.",
        ],
      },
      {
        title: "Optie 3: neem het afspelen op",
        numbered: true,
        bullets: [
          "Speel het spraakbericht in Viber luid af.",
          "Neem het op met Dictafoon (Voice Memos) op de iPhone, of met Google Recorder of Samsung Voice Recorder op Android.",
          "Open de opname, tik op Delen (in Dictafoon eerst op Meer) en kies ReplyLingo.",
        ],
      },
      {
        title: "Een typisch geval: een Poolse of Oekraïense collega",
        paragraphs: [
          "Je werkt in Nederland en een Poolse of Oekraïense collega stuurt je Viber-spraakberichten in haar eigen taal. De transcriptie van Viber Plus levert alleen Poolse of Oekraïense tekst op. Met de audio in ReplyLingo krijg je de tekst, de vertaling in het Nederlands en een antwoord dat jij in het Nederlands inspreekt en dat bij haar in haar taal aankomt.",
        ],
      },
      {
        title: "Wat niet werkt",
        bullets: [
          "Viber documenteert het audioformaat van zijn spraakberichten niet. Opent ReplyLingo het bestand van de computer niet, gebruik dan optie 2 of 3.",
          "Opnames via de luidspreker vangen ruis op: controleer namen, bedragen en data bij de afzender.",
          "ReplyLingo werkt met clips van ongeveer drie minuten; langere worden ingekort of geweigerd.",
          "Spraak naar tekst in Viber Plus is betaald, niet in elk land beschikbaar en vertaalt niet.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Kan Viber spraakberichten vertalen?",
        a: "Viber heeft een vertaaloptie voor berichten, maar de Help zegt niet dat die bij spraakberichten werkt. Viber Plus biedt op iOS wel een transcriptie in de oorspronkelijke taal.",
      },
      {
        q: "Transcribeert Viber spraakberichten?",
        a: "Ja, als functie van Viber Plus en volgens de Help voorlopig alleen op iOS. Je tikt op het icoon in de tekstballon. Internet is nodig en de limiet is 7.000 tekens.",
      },
      {
        q: "Kan ik een Viber-spraakbericht opslaan?",
        a: "Op de telefoon toont de Viber-Help geen opslaanoptie voor spraakberichten. Op de computer komen ontvangen spraakberichten in een map die je in de instellingen ziet.",
      },
      {
        q: "Begrijpt ReplyLingo Pools of Oekraïens?",
        a: "ReplyLingo ondersteunt meer dan 100 talen en herkent zelf de taal van de audio. Het gesproken antwoord is er in 55 daarvan; bij de rest krijg je de vertaalde tekst.",
      },
      {
        q: "Is het privé?",
        a: "Je geschiedenis blijft op je apparaat en ReplyLingo bewaart geen kopieën op servers. De audio gaat alleen voor de verwerking naar OpenAI en Google Cloud. Een kopie van het spraakbericht op je telefoon of computer staat buiten Viber.",
      },
    ],
    related: [
      "spraakbericht-vertalen",
      "whatsapp-spraakbericht-vertalen",
      "signal-spraakbericht-vertalen",
      "telegram-spraakbericht-vertalen",
    ],
  },
  {
    slug: "signal-spraakbericht-vertalen",
    enPath: "/translate-signal-voice-message",
    navLabel: "Een Signal-spraakbericht vertalen",
    title: "Signal-spraakbericht vertalen — ReplyLingo",
    description:
      "Met Signal kun je een spraakbericht opslaan, maar vertalen doet het niet. Sla het op en deel het met ReplyLingo om het in je taal te horen.",
    h1: "Een Signal-spraakbericht vertalen",
    subtitle:
      "Signal heeft geen vertaalknop, maar laat je het geluid wel opslaan. Hier staan de exacte stappen voor iPhone en Android en een opmerking over privacy.",
    lastUpdated: "Laatst bijgewerkt: oktober 2026",
    note: "Gebaseerd op het Helpcentrum van Signal, bekeken in oktober 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Een Signal-spraakbericht vertalen met ReplyLingo",
      steps: [
        "Installeer ReplyLingo uit de App Store of Google Play en ga verder als gast.",
        "Open in Signal de chat, tik op de naam van het contact en ga naar de medialijst, tabblad audio.",
        "Kies het spraakbericht en sla het op: op de iPhone met het deelicoon en Save Audio, op Android met de drie puntjes en Save.",
        "Open het opgeslagen bestand in de Bestanden-app, tik op Delen en kies ReplyLingo.",
        "Lees de transcriptie, luister naar de vertaling en neem eventueel een antwoord op.",
      ],
    },
    sections: [
      {
        title: "Kort antwoord",
        paragraphs: [
          "Ja. Signal vertaalt spraakberichten niet zelf, maar je kunt het geluid opslaan vanuit de medialijst van de chat en het bestand daarna met ReplyLingo delen. Op de iPhone gaat dat via het deelicoon en Save Audio, op Android via het menu met de drie puntjes en Save.",
        ],
      },
      {
        title: "Wat Signal biedt bij spraakberichten",
        paragraphs: [
          "Het Helpcentrum van Signal legt uit hoe je media en bestanden bekijkt en opslaat, ook spraakberichten. Ingebouwde transcriptie of vertaling van spraakberichten wordt niet genoemd, dus eerst moet je het geluid uit de app halen.",
        ],
      },
      {
        title: "Op de iPhone",
        numbered: true,
        bullets: [
          "Open de chat en tik op de naam van het contact voor de chatinstellingen.",
          "Kies All Media en dan het tabblad Audio.",
          "Selecteer het spraakbericht, tik op het deelicoon en kies Save Audio. Sneller: houd het bericht in de chat ingedrukt, tik op het deelicoon en kies Save Items.",
          "Open de opgeslagen audio in de Bestanden-app, tik op Delen en kies ReplyLingo.",
        ],
      },
      {
        title: "Op Android",
        numbered: true,
        bullets: [
          "Open de chat, tik op de naam van het contact en dan op Shared media.",
          "Ga naar Audio en open het spraakbericht.",
          "Tik op de knop met de drie puntjes en dan op Save.",
          "Open het opgeslagen bestand in je bestanden-app, tik op Delen en kies ReplyLingo.",
        ],
      },
      {
        title: "Een opmerking over privacy",
        paragraphs: [
          "Signal-chats zijn end-to-end versleuteld. Een opgeslagen spraakbericht is een gewoon bestand op je telefoon, buiten Signal, en als je het met ReplyLingo deelt, gaat de audio voor transcriptie en vertaling naar OpenAI en Google Cloud. ReplyLingo bewaart daarna geen kopie op servers en je geschiedenis blijft op je apparaat, maar is de inhoud erg gevoelig, bedenk dan goed of je het deelt.",
        ],
      },
      {
        title: "Wat niet werkt",
        bullets: [
          "Signal vermeldt niet in welk formaat het geluid wordt opgeslagen. Gaat het bestand niet open, vraag het bericht dan via WhatsApp of Telegram.",
          "ReplyLingo werkt met clips van ongeveer drie minuten; langere worden ingekort of geweigerd.",
          "Op de iPhone ontvangt de app steeds één bestand.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Vertaalt Signal spraakberichten?",
        a: "Nee. Het Helpcentrum van Signal beschrijft geen vertaling of transcriptie van spraakberichten. Sla het geluid op en vertaal het met ReplyLingo.",
      },
      {
        q: "Hoe sla ik een spraakbericht op in Signal?",
        a: "iPhone: chatinstellingen, All Media, Audio, selecteren, deelicoon en Save Audio. Android: naam van het contact, Shared media, Audio, openen, drie puntjes en Save.",
      },
      {
        q: "Is het veilig om privéchats uit Signal te vertalen?",
        a: "Een opgeslagen spraakbericht valt buiten de versleuteling van Signal en de audio gaat tijdens de vertaling naar OpenAI en Google Cloud. Deel niets wat niet zo verwerkt mag worden.",
      },
      {
        q: "Kan ik met mijn stem antwoorden in de taal van de ander?",
        a: "Ja. Neem je antwoord op in ReplyLingo, luister naar de vertaalde preview en deel de audio in de Signal-chat.",
      },
    ],
    related: [
      "spraakbericht-vertalen",
      "whatsapp-spraakbericht-vertalen",
      "telegram-spraakbericht-vertalen",
      "spraakmemo-of-audiobestand-vertalen",
    ],
  },
  {
    slug: "spraakmemo-of-audiobestand-vertalen",
    enPath: "/translate-audio-file-or-voice-memo",
    navLabel: "Een spraakmemo of audiobestand vertalen",
    title: "Spraakmemo of audiobestand vertalen — ReplyLingo",
    description:
      "Vertaal een korte opname uit Dictafoon, je recorder of een audiobestand uit je mail op iPhone en Android. Formaten en limieten.",
    h1: "Een spraakmemo of audiobestand vertalen",
    subtitle:
      "Een opname uit Dictafoon, van de recorder van Android, een e-mailbijlage of een bestand op je telefoon deel je rechtstreeks met ReplyLingo. Zo werkt het en dit zijn de limieten.",
    lastUpdated: "Laatst bijgewerkt: oktober 2026",
    note: "Gebaseerd op de helppagina's van Apple, Google en Samsung, bekeken in oktober 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Een opname of audiobestand vertalen met ReplyLingo",
      steps: [
        "Installeer ReplyLingo uit de App Store of Google Play en ga verder als gast.",
        "Zoek de opname: in Dictafoon of Bestanden op de iPhone, of in je opname-app of Bestanden op Android.",
        "Tik op Delen en kies ReplyLingo. Op de iPhone steeds één bestand.",
        "Wacht een paar seconden op taalherkenning, transcriptie en vertaling.",
        "Lees de tekst, luister naar de vertaling en neem eventueel een antwoord op.",
      ],
    },
    sections: [
      {
        title: "Kort antwoord",
        paragraphs: [
          "Ja. Open de opname in Dictafoon, Bestanden of je opname-app, tik op Delen en kies ReplyLingo, en na een paar seconden heb je transcriptie en vertaling in je eigen taal. De app is gemaakt voor korte clips van ongeveer drie minuten, en een langere opname uit Dictafoon moet je eerst inkorten.",
        ],
      },
      {
        title: "Op de iPhone",
        numbered: true,
        bullets: [
          "Open Dictafoon en tik op de opname die je wilt vertalen.",
          "Tik op de knop Meer en dan op Delen.",
          "Tik op Opties en kies de variant die één .m4a-bestand maakt (Engels Rendered).",
          "Kies ReplyLingo in het deelvenster.",
          "Bij een bestand uit de Bestanden-app of een e-mailbijlage: openen, op Delen tikken en ReplyLingo kiezen.",
        ],
      },
      {
        title: "Op Android",
        numbered: true,
        bullets: [
          "Google Recorder: houd de opname ingedrukt, tik op Bestand delen, kies Audio en dan ReplyLingo.",
          "Samsung Voice Recorder: houd de opname ingedrukt, tik op Delen, kies het spraakbestand (Voice file) en ReplyLingo. Menunamen verschillen per model.",
          "Bestand uit je bestanden-app of e-mail: openen, op Delen tikken en ReplyLingo kiezen.",
        ],
      },
      {
        title: "Formaten en limieten",
        bullets: [
          "ReplyLingo ontvangt audiobestanden die vanuit andere apps worden gedeeld: op Android uit elke app die geluid deelt, op de iPhone steeds één bestand.",
          "Duur: ongeveer drie minuten. Langere WAV-, MP3- en Ogg-bestanden worden vertaald tot de eerste drie minuten. Een langere .m4a, het formaat van Dictafoon, wordt geweigerd met het verzoek onder de drie minuten te blijven, dus kort hem eerst in.",
          "Inkorten op de iPhone: open de opname in Dictafoon en gebruik bewerken.",
          "Grootte: bestanden groter dan ongeveer 15 MB worden niet geaccepteerd.",
          "Geen hulpmiddel voor vergaderingen of colleges. ReplyLingo is gemaakt voor spraakberichten en korte opnames.",
        ],
      },
      {
        title: "Wat je telefoon al kan",
        paragraphs: [
          "Dictafoon op de iPhone 12 of nieuwer kan een opname transcriberen in een beperkte lijst talen en niet in elk land, en Google Recorder biedt transcriptie op ondersteunde Pixels. Beide geven tekst in de oorspronkelijke taal en vertalen niet, en dat is precies wat ReplyLingo toevoegt.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Kan ik een spraakmemo van mijn iPhone vertalen?",
        a: "Ja. Open de opname, tik op Meer, Delen en kies ReplyLingo. Duurt ze langer dan drie minuten, kort haar dan eerst in.",
      },
      {
        q: "Welke audioformaten werken?",
        a: "ReplyLingo accepteert audiobestanden die uit andere apps worden gedeeld, zoals .m4a uit Dictafoon, MP3, WAV en het Ogg van WhatsApp. Een onleesbaar formaat kan worden geweigerd.",
      },
      {
        q: "Hoe lang mag de opname zijn?",
        a: "Ongeveer drie minuten. Bij WAV, MP3 en Ogg worden de eerste drie minuten vertaald, een langere .m4a moet je inkorten.",
      },
      {
        q: "Kan ik een audiobestand uit mijn mail of uit Bestanden vertalen?",
        a: "Ja. Open het bestand, tik op Delen en kies ReplyLingo. Op de iPhone steeds één bestand.",
      },
      {
        q: "Vertaalt Dictafoon opnames?",
        a: "Nee. Op ondersteunde iPhones toont het een transcriptie in de taal van de opname. De vertaling en de gesproken versie komen van ReplyLingo.",
      },
    ],
    related: [
      "spraakbericht-vertalen",
      "spraakbericht-vertalen-iphone",
      "whatsapp-spraakbericht-vertalen",
      "signal-spraakbericht-vertalen",
    ],
  },
  {
    slug: "telegram-spraakbericht-vertalen",
    enPath: "/translate-telegram-voice-message",
    navLabel: "Een Telegram-spraakbericht vertalen",
    title: "Telegram-spraakbericht vertalen — ReplyLingo",
    description:
      "Telegram vertaalt tekst, geen spraakberichten. Deel het Telegram-spraakbericht met ReplyLingo en antwoord met je stem in je eigen taal.",
    h1: "Een Telegram-spraakbericht vertalen",
    subtitle:
      "Een Telegram-spraakbericht in het Russisch, Turks of een andere taal die je niet spreekt? Zo begrijp je het het snelst en antwoord je terug.",
    lastUpdated: "Laatst bijgewerkt: oktober 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Een Telegram-spraakbericht vertalen",
      steps: [
        "Installeer ReplyLingo uit de App Store of Google Play.",
        "Open de Telegram-chat met het spraakbericht.",
        "Houd het spraakbericht ingedrukt en kies doorsturen of delen.",
        "Kies ReplyLingo in het deelmenu.",
        "Lees de transcriptie en luister naar de vertaling in je eigen taal.",
        "Neem je antwoord op in je eigen taal en stuur de vertaalde audio via Telegram terug.",
      ],
    },
    sections: [
      {
        title: "Kort antwoord",
        paragraphs: [
          "Om een Telegram-spraakbericht te vertalen, deel je het met ReplyLingo op iPhone of Android. ReplyLingo schrijft de spraak op, vertaalt die naar jouw taal en leest de vertaling in een paar seconden voor, en laat je daarna een antwoord opnemen dat je terugstuurt.",
        ],
      },
      {
        title: "Waarom Telegram-spraakberichten lastig zijn",
        paragraphs: [
          "Telegram kan getypte berichten vertalen, maar een spraakbericht is een audiobestand: voordat er iets vertaald wordt, moet iemand de spraak in tekst omzetten. Met de hand betekent dat uittypen wat je hoort en in een vertaler plakken, wat alleen werkt als je het meeste al verstaat.",
          "Ook een transcriptie alleen is niet genoeg: een Russische tekst blijft een Russische tekst. Je hebt spraak nodig die in één stap wordt opgeschreven, vertaald en voorgelezen.",
        ],
      },
      {
        title: "Stap voor stap",
        numbered: true,
        bullets: [
          "Installeer ReplyLingo uit de App Store of Google Play en ga verder als gast.",
          "Houd in Telegram het spraakbericht ingedrukt en kies doorsturen of delen.",
          "Kies ReplyLingo in het deelmenu van je telefoon.",
          "ReplyLingo herkent de taal zelf, je hoeft niet te weten welke het is.",
          "Lees de tekst en luister naar de vertaling.",
          "Neem je antwoord in het Nederlands op: de app vertaalt het en spreekt het uit in de taal van de ander. Stuur het terug via Telegram.",
        ],
      },
      {
        title: "Groepen en kanalen",
        paragraphs: [
          "ReplyLingo heeft alleen het audiobestand nodig, dus een spraakbericht uit een privéchat, groep of kanaal werkt hetzelfde, zolang Telegram doorsturen of delen toestaat. In een drukke groep vertaal je het best alleen wat jou aangaat: elk bericht telt mee voor de daglimiet in het gratis abonnement.",
        ],
      },
      {
        title: "Tips",
        bullets: [
          "Korte berichten over één onderwerp worden schoner vertaald. Vraag om een lange gedachte in twee berichten te knippen.",
          "Berichten tot ongeveer drie minuten werken het best; langere worden tot drie minuten ingekort.",
          "Achtergrondgeluid verlaagt de nauwkeurigheid van elke spraakherkenning.",
          "Bij belangrijke zaken zoals geld, gezondheid of contracten controleer je de details bij de afzender.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Is er een app om Telegram-spraakberichten te vertalen?",
        a: "Ja. ReplyLingo voor iPhone en Android vertaalt spraakberichten uit Telegram en uit elke app waaruit je een audiobestand kunt delen.",
      },
      {
        q: "Vertaalt Telegram spraakberichten zelf?",
        a: "De vertaaltools van Telegram richten zich op tekst. Een spraakbericht moet eerst in tekst worden omgezet. ReplyLingo doet transcriptie, vertaling en voorlezen in één stap.",
      },
      {
        q: "Welke talen worden ondersteund?",
        a: "Meer dan 100, de gesproken taal wordt automatisch herkend. Het gesproken antwoord is er in 55 daarvan; bij de rest krijg je de vertaalde tekst.",
      },
      {
        q: "Is het gratis?",
        a: "Je kunt gratis beginnen, met een daglimiet voor vertalingen. Het Pro-abonnement heft de limiet op.",
      },
      {
        q: "Werkt het offline?",
        a: "Vertalen en opnemen niet, want de verwerking gebeurt online. Eerdere vertalingen kun je offline terugluisteren in Geschiedenis.",
      },
    ],
    related: [
      "spraakbericht-vertalen",
      "whatsapp-spraakbericht-vertalen",
      "signal-spraakbericht-vertalen",
      "messenger-spraakbericht-vertalen",
    ],
  },
  {
    slug: "imessage-audiobericht-vertalen",
    enPath: "/translate-imessage-audio-message",
    navLabel: "Een iMessage-audiobericht vertalen",
    title: "iMessage-audiobericht vertalen op de iPhone",
    description:
      "Vertaal een audiobericht uit de Berichten-app van de iPhone: deel het met ReplyLingo, lees het in je eigen taal en antwoord met je stem in de zijne.",
    h1: "Een iMessage-audiobericht vertalen op de iPhone",
    subtitle:
      "Heeft iemand je in Berichten een audiobericht gestuurd in een taal die je niet kent? Zo begrijp je het en antwoord je, direct op je iPhone.",
    lastUpdated: "Laatst bijgewerkt: oktober 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Een iMessage-audiobericht vertalen",
      steps: [
        "Download ReplyLingo uit de App Store en ga verder als gast.",
        "Tik in Berichten bij het audiobericht op de knop om het te bewaren (Engels Keep), zodat het niet verloopt.",
        "Houd het audiobericht ingedrukt en deel het.",
        "Kies ReplyLingo in het iOS-deelvenster.",
        "Lees de transcriptie en luister naar de vertaling in je eigen taal.",
        "Neem je antwoord op in je eigen taal en deel de vertaalde audio in het gesprek.",
      ],
    },
    sections: [
      {
        title: "Kort antwoord",
        paragraphs: [
          "Om een iMessage-audiobericht te vertalen, deel je het vanuit de Berichten-app met ReplyLingo op je iPhone. ReplyLingo schrijft het op, vertaalt het naar jouw taal en leest het in een paar seconden voor, en je antwoord neem je in je eigen taal op, zodat het bij de ander in zijn taal aankomt.",
        ],
      },
      {
        title: "Waarom de iPhone dit niet zelf doet",
        paragraphs: [
          "Een iMessage-audiobericht is een geluidsbestand: eerst moet de spraak in tekst worden omgezet, daarna vertaald. Zonder passende app zou je moeten uittypen wat je hoort en in een vertaler plakken, en met je stem in zijn taal antwoorden kan dan nog steeds niet.",
        ],
      },
      {
        title: "Stap voor stap",
        numbered: true,
        bullets: [
          "Download ReplyLingo uit de App Store. Een account is niet nodig: ga verder als gast.",
          "Zie je in Berichten bij het audiobericht de knop om het te bewaren (Keep), tik er dan op zodat het bericht niet verdwijnt.",
          "Houd het audiobericht ingedrukt en deel het.",
          "Kies ReplyLingo in het iOS-deelvenster.",
          "Lees de tekst en luister naar de vertaling.",
          "Neem je antwoord in het Nederlands op. ReplyLingo vertaalt het en spreekt het uit in de taal van de ander, en jij deelt de audio in het gesprek.",
        ],
      },
      {
        title: "Zodat audioberichten niet verdwijnen",
        paragraphs: [
          "Standaard kan de iPhone audioberichten kort na het beluisteren verwijderen als je ze niet bewaart. Om ze automatisch te bewaren ga je naar Instellingen, dan Berichten, en zet je bij audioberichten het verlopen op Nooit. Zo kun je een audiobericht ook later nog vertalen, niet alleen vlak na ontvangst.",
        ],
      },
      {
        title: "Een voorbeeld",
        paragraphs: [
          "Je hebt een iPhone en een vriend in de Verenigde Staten stuurt je iMessage-audioberichten in het Engels. Je deelt ze met ReplyLingo en leest ze in het Nederlands; als je antwoordt, komt jouw Nederlandse bericht bij hem aan in het Engels.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Is er een app om iMessage-audioberichten te vertalen?",
        a: "Ja. ReplyLingo voor de iPhone vertaalt audioberichten uit de Berichten-app als je ze deelt via het iOS-deelvenster en laat je met je stem antwoorden in de taal van de afzender.",
      },
      {
        q: "Waarom is mijn audiobericht verdwenen?",
        a: "De iPhone kan audioberichten kort na het beluisteren verwijderen als je ze niet bewaart. Zet het verlopen op Nooit in Instellingen, onder Berichten.",
      },
      {
        q: "Welke talen worden ondersteund?",
        a: "Meer dan 100, automatisch herkend.",
      },
      {
        q: "Is het gratis?",
        a: "Je kunt gratis beginnen, met een daglimiet voor vertalingen. Het Pro-abonnement heft de limiet op.",
      },
    ],
    related: [
      "spraakbericht-vertalen-iphone",
      "spraakbericht-vertalen",
      "spraakmemo-of-audiobestand-vertalen",
      "telegram-spraakbericht-vertalen",
    ],
  },
  {
    slug: "spraakbericht-vertaler-familie",
    enPath: "/voice-message-translator-for-family",
    navLabel: "Spraakbericht-vertaler voor familie",
    title: "Spraakbericht-vertaler voor familie — ReplyLingo",
    description:
      "Sturen opa, oma of ouders spraakberichten in een taal die je maar half spreekt? Vertaal ze met ReplyLingo en antwoord met je stem in de hunne.",
    h1: "Spraakbericht-vertaler voor familie: dichtbij blijven ondanks de taalkloof",
    subtitle:
      "Ouders, grootouders of familie in het buitenland sturen spraakberichten in een taal die je niet helemaal spreekt. Zo blijf je in contact, ieder in zijn eigen taal.",
    lastUpdated: "Laatst bijgewerkt: oktober 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "De spraakberichten van je familie in een andere taal begrijpen",
      steps: [
        "Vraag je familie spraakberichten te blijven sturen zoals altijd. Ze hoeven niets te installeren.",
        "Installeer ReplyLingo uit de App Store of Google Play en ga verder als gast.",
        "Houd in WhatsApp het spraakbericht ingedrukt, tik op Delen en kies ReplyLingo.",
        "Lees de tekst en luister naar de vertaling.",
        "Neem je antwoord op in je eigen taal en stuur de vertaalde audio via WhatsApp.",
      ],
    },
    sections: [
      {
        title: "Kort antwoord",
        paragraphs: [
          "Ja, je kunt de spraakberichten van je familie in een andere taal begrijpen zonder dat zij iets veranderen. Zij sturen hun berichten zoals altijd; jij deelt ze met ReplyLingo, leest en hoort de vertaling en neemt een antwoord op dat bij hen in hun eigen taal aankomt.",
        ],
      },
      {
        title: "Een bekende situatie in gezinnen met een migratieachtergrond",
        paragraphs: [
          "Opa en oma in Turkije of Marokko spreken spraakberichten in in hun eigen taal, en de kleinkinderen die in Nederland zijn opgegroeid, verstaan maar een deel. Of andersom: je ouders zijn verhuisd en jij spreekt de taal van hun nieuwe land nauwelijks. Iedereen stuurt toch spraakberichten, want zo praat je met elkaar in het dagelijks leven.",
          "Typen in een vertaler volstaat voor korte dingen, maar mist het belangrijkste van een familiebericht: de stem van je moeder of opa, de toon en de warmte.",
        ],
      },
      {
        title: "Hoe het in het dagelijks leven past",
        bullets: [
          "De familie stuurt het spraakbericht zoals altijd, zonder nieuwe app en zonder iets te veranderen.",
          "Jij deelt het met ReplyLingo en hebt na een paar seconden de tekst en de vertaling in spraak.",
          "Je antwoordt hardop in je eigen taal, zoals je ook met hen zou praten.",
          "ReplyLingo vertaalt je antwoord en spreekt het uit in hun taal, en jij stuurt het via WhatsApp.",
        ],
      },
      {
        title: "Goed om te weten",
        bullets: [
          "ReplyLingo werkt met spraakberichten van ongeveer drie minuten; langere worden tot drie minuten ingekort.",
          "Bij belangrijke zaken, zoals een arts, geld of papieren, controleer je de details bij je familielid.",
          "Het is asynchroon, net als de spraakberichten zelf: jullie hoeven niet tegelijk tijd te hebben.",
          "De geschiedenis blijft op je telefoon, in het tabblad Geschiedenis, voor als je een bijzonder bericht wilt terugvinden.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Moeten mijn ouders of grootouders iets installeren?",
        a: "Nee. Alleen jij hebt ReplyLingo nodig. Zij blijven hun spraakberichten in WhatsApp sturen zoals altijd.",
      },
      {
        q: "Werkt het als mijn oma een sterk accent of dialect heeft?",
        a: "ReplyLingo herkent de taal zelf en ondersteunt meer dan 100 talen, maar een sterk accent of ruis kan de nauwkeurigheid verlagen. Controleer belangrijke details bij de afzender.",
      },
      {
        q: "Is het privé? Het zijn gesprekken binnen de familie.",
        a: "Je geschiedenis blijft op je apparaat en ReplyLingo bewaart geen kopieën op servers. De audio gaat alleen voor de verwerking naar OpenAI en Google Cloud.",
      },
      {
        q: "Hoe lang mag een spraakbericht zijn?",
        a: "Het best tot ongeveer drie minuten. Een langer bericht wordt vanaf het begin vertaald, tot drie minuten, en de app meldt dat.",
      },
      {
        q: "Is het gratis?",
        a: "Je kunt gratis beginnen, met een daglimiet voor vertalingen. Het Pro-abonnement heft de limiet op.",
      },
    ],
    related: [
      "whatsapp-spraakbericht-vertalen",
      "antwoorden-op-spraakbericht-in-andere-taal",
      "spraakbericht-in-andere-taal-begrijpen",
      "vertaler-langeafstandsrelatie",
    ],
  },
];
