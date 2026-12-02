import type { PrivacyDoc } from "./types";

export const nl: PrivacyDoc = {
  "title": "ReplyLingo privacy: we bewaren je stem nooit",
  "description": "ReplyLingo bewaart je spraakberichten nooit en niemand luistert ze af. Wat wordt verwerkt, wie het ontvangt en het weinige dat we bewaren.",
  "h1": "Privacybeleid",
  "subtitle": "Kort gezegd: ReplyLingo bewaart je audio, transcripties en vertalingen nooit, en niemand luistert naar je spraakberichten. Hier staat precies wat er wordt verwerkt, wie het ontvangt, waarom, en het weinige dat we bewaren.",
  "updated": "Laatst bijgewerkt: december 2026",
  "languageLabel": "Taal",
  "notice": "Deze vertaling is voor je gemak. Bij verschillen geldt de Engelse versie.",
  "englishLinkLabel": "Lees de Engelse versie",
  "summary": {
    "heading": "Kort gezegd: we bewaren je stem nooit",
    "points": [
      {
        "lead": "Je audio wordt alleen gebruikt om te vertalen en daarna verwijderd. Niemand luistert ernaar.",
        "body": "Als je een spraakbericht deelt of opneemt, gaat de audio via een versleutelde verbinding naar Groq, dat er tekst van maakt (is Groq niet beschikbaar, dan doet OpenAI dit). Daarna vertaalt OpenAI de tekst. Niemand bij ReplyLingo luistert naar je audio of leest je berichten. De meeste spraakberichten worden alleen in het geheugen verwerkt en nooit opgeslagen. Bestanden groter dan 2 MB worden alleen naar een privé, versleutelde Cloudflare R2-opslag geüpload omdat ze te groot zijn om direct te versturen; ze worden verwijderd zodra de verwerking klaar is, gelukt of niet, en een automatische opschoning verwijdert eventuele restanten binnen 1 dag. De transcriptie, vertaling en gegenereerde stem worden nooit op onze servers opgeslagen."
      },
      {
        "lead": "De stem wordt gemaakt van tekst, niet van je opname.",
        "body": "Alleen de vertaalde tekst (nooit je audio) gaat naar Google Cloud Text-to-Speech, of voor een paar talen zoals Perzisch, Zoeloe en Iers naar ElevenLabs, om de gesproken vertaling te maken, die direct terug naar je telefoon gaat."
      },
      {
        "lead": "Je geschiedenis blijft op je telefoon.",
        "body": "Gesprekken worden alleen op je eigen toestel bewaard. Er is geen kopie op onze servers, dus er is niets wat wij kunnen lezen, verkopen of kwijtraken."
      },
      {
        "lead": "Naast de basisgegevens van het inloggen bewaren we alleen het gebruik, om misbruik te voorkomen.",
        "body": "Als je inlogt met Apple of Google bewaren we je basisinloggegevens; gasten hebben die niet. Daarnaast houden we alleen een teller bij: je account-ID, hoeveel gratis vertalingen zijn gebruikt, je abonnementsstatus en een gehashte apparaat-ID, zodat het gratis tegoed niet kan worden misbruikt. Dat is alles. Niets daarvan bevat audio, tekst of wat je hebt gezegd. Als je je account verwijdert, verwijderen we die samen met alles wat eraan gekoppeld is. We bewaren alleen de gehashte apparaat-ID en de teller voor gratis gebruik, zonder koppeling aan jou of je account, en verwijderen die na 12 maanden zonder gebruik. Als je ons schrijft via «Hulp en feedback», bewaren we de tekst van dat gesprek (en je account-ID) ook 12 maanden zodat we kunnen antwoorden, en verwijderen we die daarna automatisch."
      }
    ],
    "transparency": {
      "before": "Voor volledige transparantie: Groq, OpenAI, Google en ElevenLabs verwerken de gegevens om je het resultaat te geven, onder hun eigen voorwaarden. ReplyLingo heeft Zero Data Retention bij Groq ingeschakeld, dus Groq bewaart je audio en het transcript daarvan niet. OpenAI geeft aan zijn modellen niet te trainen met API-gegevens en audio voor transcriptie niet te bewaren; tekst die voor vertaling wordt verstuurd, kan volgens de standaardvoorwaarden tot 30 dagen worden bewaard voor misbruikdetectie. Google geeft aan de tekst die naar Cloud Text-to-Speech wordt gestuurd niet te loggen. Zie ",
      "openaiLink": "de gegevenscontroles van OpenAI",
      "between": " en ",
      "googleLink": "het logbeleid van Google",
      "after": ". Hun werkwijze is zoals zij die in december 2026 publiceren en kan veranderen."
    }
  },
  "sections": [
    {
      "title": "Wat ReplyLingo verwerkt",
      "paragraphs": [
        "Alleen wanneer je een vertaling start, verwerkt ReplyLingo de onderstaande zaken. Het neemt nooit op de achtergrond op en nooit zonder dat jij iets doet. Toegang tot de microfoon wordt gevraagd via je besturingssysteem en je kunt die op elk moment intrekken in de instellingen."
      ],
      "bullets": [
        "Spraakopnamen die je in ReplyLingo maakt en audio die je vanuit een andere app deelt",
        "De transcriptie (tekst) van die audio",
        "De vertaalde tekst",
        "De gesproken vertaling (gegenereerde stem)"
      ]
    },
    {
      "title": "Wie het ontvangt",
      "bullets": [
        "Groq: spraak naar tekst, wordt als eerste gebruikt. Ontvangt je audio.",
        "OpenAI: taalherkenning en vertaling. Ontvangt de transcriptie; ontvangt je audio alleen als Groq niet beschikbaar is.",
        "Google Cloud: tekst naar spraak. Ontvangt alleen de vertaalde tekst om de gesproken audio te maken. Bij talen zonder stem wordt niets verstuurd.",
        "ElevenLabs: tekst naar spraak voor een paar talen (zoals Perzisch, Zoeloe en Iers). Ontvangt alleen de vertaalde tekst.",
        "Cloudflare R2: tijdelijke opslag voor spraakberichten groter dan 2 MB. Bewaart het audiobestand alleen tot de verwerking klaar is, daarna wordt het verwijderd (automatische opschoning binnen 1 dag)."
      ],
      "paragraphs": [
        "Elke aanbieder verwerkt de gegevens alleen om het resultaat van je verzoek terug te geven, onder zijn eigen voorwaarden. Geen enkele andere dienst ontvangt je opnamen, transcripties of vertalingen."
      ]
    },
    {
      "title": "Wat we bewaren en hoe lang",
      "bullets": [
        "Transcripties, vertalingen en gegenereerde stem: ReplyLingo slaat ze niet op. Ze bestaan alleen in het geheugen terwijl je verzoek wordt verwerkt en worden nooit in een database geschreven. Niemand bij ReplyLingo luistert naar je audio of leest je berichten.",
        "Spraakberichten groter dan 2 MB: staan alleen tijdens de verwerking in een privé Cloudflare R2-opslag en worden daarna direct verwijderd, gelukt of niet. Een automatische regel verwijdert restanten na 1 dag. Kleinere spraakberichten worden nooit opgeslagen.",
        "Gespreksgeschiedenis: wordt alleen op je eigen toestel bewaard tot je die verwijdert, de app-gegevens wist of de app verwijdert. Ze wordt niet naar ReplyLingo geüpload.",
        "Gebruiksgegevens (account-ID, vertaaltellers, abonnementsstatus, een gehashte apparaat-ID en technische logs met alleen de naam van de aanbieder, de duur en of het gelukt is): bewaard om gratis limieten af te dwingen en misbruik te voorkomen. Ze bevatten geen audio en geen tekst.",
        "Apparaatrecord tegen misbruik (een eenrichtingshash van een apparaat-ID, een teller van de gratis vertalingen die op dat apparaat zijn gebruikt en of een eenmalige promotiebonus al is gebruikt): alleen gebruikt om gratis limieten af te dwingen en misbruik te voorkomen. Wanneer je je account verwijdert, wordt het losgekoppeld van het account en niet langer aan jou gekoppeld; het wordt niet gebruikt voor reclame of tracking en niet gedeeld. Het wordt automatisch verwijderd na 12 maanden zonder gebruik.",
        "Accountgegevens (naam en e-mail van inloggen met Apple of Google, als je dat gebruikt): bewaard zolang je account bestaat en verwijderd wanneer je het verwijdert.",
        "De enige audio op ReplyLingo-servers zijn onze vooraf gemaakte voorbeeldstemmen en de korte melding “Sent with ReplyLingo”, nooit opnamen van wie dan ook.",
        "Berichten uit «Hulp en feedback» (de tekst die je ons vanuit Instellingen stuurt, onze antwoorden, je account-ID, app-versie en app-taal): alleen gebruikt om je te antwoorden en problemen op te lossen, nooit voor advertenties. Elk bericht wordt 12 maanden na het schrijven automatisch verwijderd, en alle berichten worden meteen verwijderd als je je account verwijdert."
      ]
    },
    {
      "title": "Account en gebruik",
      "paragraphs": [
        "Je kunt ReplyLingo als gast gebruiken of inloggen met Apple of Google. Een account is niet verplicht.",
        "Gratis vertalingen worden per account en per toestel geteld, zodat het gratis tegoed niet kan worden misbruikt. Die teller is alles wat over je gebruik wordt bewaard."
      ]
    },
    {
      "title": "Hoe je gegevens worden gebruikt",
      "bullets": [
        "Spraak omzetten in tekst",
        "Berichten tussen talen vertalen",
        "Gesproken vertalingen en antwoorden genereren",
        "Je gespreksgeschiedenis op je toestel bewaren"
      ],
      "paragraphs": [
        "Je gesprekken worden nooit gebruikt voor reclame, profilering of andere niet-gerelateerde doelen."
      ]
    },
    {
      "title": "Jouw keuzes en toestemming",
      "paragraphs": [
        "ReplyLingo kan niet vertalen zonder AI-verwerking. Door opnemen, delen of vertalen te gebruiken, word je geïnformeerd dat je stem en tekst zoals hierboven beschreven naar Groq, OpenAI, Google Cloud en ElevenLabs worden gestuurd, alleen om de vertaling of stem te maken waarom je vroeg.",
        "Jij hebt de controle: er wordt niets naar een AI-aanbieder gestuurd tenzij je een vertaling start. Je kunt de microfoontoestemming op elk moment intrekken in de toestelinstellingen, of stoppen met de AI-functies.",
        "Als je je toestemming intrekt, stuurt ReplyLingo geen gegevens meer naar de AI-aanbieders en zijn de functies die ervan afhangen (transcriptie, vertaling, stem) niet beschikbaar tot je opnieuw akkoord gaat. Geschiedenis die al op je toestel staat blijft ongemoeid."
      ]
    },
    {
      "title": "Je gegevens verwijderen",
      "bullets": [
        "Gespreksgeschiedenis, audio, transcripties en vertalingen: verwijder je geschiedenis in de app, of wis de app-gegevens of verwijder de app om alles op je toestel te verwijderen.",
        "Account: verwijder je account in de app, of mail ons op onderstaand adres om verwijdering van je account en inloggegevens te vragen."
      ],
      "paragraphs": [
        "Omdat ReplyLingo geen kopie van je gesprekken op een server bewaart, zijn er geen gespreksgegevens die wij kunnen verwijderen. Gegevens die Groq, OpenAI, Google Cloud of ElevenLabs verwerken om een verzoek uit te voeren, vallen onder hun eigen beleid. Grote spraakberichten die tijdelijk in Cloudflare R2 staan, worden al direct na de verwerking verwijderd (uiterlijk binnen 1 dag). Wanneer je account wordt verwijderd, worden het accountrecord, de inlogidentificaties, naam, e-mail en alle feedback die je hebt ingediend verwijderd. We bewaren alleen het hierboven beschreven apparaatrecord tegen misbruik (een eenrichtingshash van een apparaat-ID en een teller voor gratis gebruik, zonder koppeling aan jou of je account), zodat het verwijderen en opnieuw aanmaken van een account niet kan worden gebruikt om opnieuw gratis gebruik te krijgen; het wordt automatisch verwijderd na 12 maanden zonder gebruik."
      ]
    },
    {
      "title": "Statistieken",
      "paragraphs": [
        "We verzamelen anonieme statistieken. Ze bevatten geen audio, tekst of gespreksinhoud en worden nooit voor reclame gebruikt. Daaronder vallen:"
      ],
      "bullets": [
        "App-versie",
        "Toestelmodel",
        "Crashlogs",
        "Gebruik van functies"
      ]
    },
    {
      "title": "Abonnementen",
      "paragraphs": [
        "Abonnementen worden beheerd via RevenueCat en afgerekend door de App Store of Google Play.",
        "RevenueCat verwerkt de abonnementsstatus die nodig is om aankopen te beheren. ReplyLingo ontvangt je betaalkaartgegevens niet."
      ]
    },
    {
      "title": "Beveiliging",
      "paragraphs": [
        "We gebruiken gangbare beveiligingsmaatregelen. Gegevens naar AI-aanbieders gaan via versleutelde verbindingen. De meeste audio wordt alleen in het geheugen verwerkt. Spraakberichten groter dan 2 MB staan kort in een privé, versleutelde Cloudflare R2-opslag waar alleen onze server bij kan, en worden verwijderd zodra de verwerking klaar is (uiterlijk binnen 1 dag). Er wordt niets in een database geschreven, dus er is geen opgeslagen opname die kan uitlekken."
      ]
    },
    {
      "title": "Kinderen",
      "paragraphs": [
        "ReplyLingo is niet bedoeld voor kinderen onder de 13 jaar."
      ]
    }
  ],
  "contact": {
    "heading": "Contact",
    "email": "E-mail:",
    "phone": "Telefoon:"
  }
};
