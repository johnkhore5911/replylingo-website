import { batch9 } from "./build";

// Batch 9 (Nederlands), november 2026. App-labels: ReplyLingo-Mobile/src/locales/nl/common.json.
export const nlB9 = batch9("Laatst bijgewerkt: november 2026", [
  {
    slug: "voicemail-vertalen",
    navLabel: "Voicemail vertalen",
    title: "Voicemail vertalen op iPhone en Android | ReplyLingo",
    description:
      "Zo vertaal je een voicemail op iPhone en Android: deel hem met ReplyLingo, lees en luister in je eigen taal en antwoord met je stem.",
    h1: "Hoe vertaal je een voicemail op iPhone en Android",
    subtitle:
      "Een voicemail in een taal die je niet spreekt is alleen een opname. Zo begrijp je hem snel en antwoord je in de taal van de beller.",
    howToName: "Een voicemail vertalen op iPhone met ReplyLingo",
    steps: [
      "Installeer ReplyLingo uit de App Store of Google Play.",
      "Open op de iPhone de app Telefoon en tik op Voicemail.",
      "Tik op het bericht en dan op de deelknop.",
      "Kies ReplyLingo in het deelmenu.",
      "Lees de transcriptie en luister naar de vertaling in je eigen taal.",
      "Neem je antwoord op in je eigen taal en stuur de vertaalde audio terug.",
    ],
    sections: [
      {
        title: "Kort antwoord",
        paragraphs: [
          "Om een voicemail te vertalen deel je het voicemailbericht vanaf je telefoon met ReplyLingo, een app voor iPhone en Android die werkt als voicemailvertaler. ReplyLingo herkent de taal, schrijft op wat er gezegd is, vertaalt het naar jouw taal en leest het in een paar seconden voor; daarna kun je met je stem antwoorden in de taal van de beller.",
        ],
      },
      {
        title: "Voicemail vertalen op iPhone, stap voor stap",
        numbered: true,
        bullets: [
          "Installeer ReplyLingo uit de App Store en open de app één keer.",
          "Open de app Telefoon, tik op Voicemail en kies het bericht dat je wilt vertalen.",
          "Tik bij dat bericht op Deel (een vierkant met een pijl).",
          "Kies ReplyLingo. Staat de app niet in de eerste rij, veeg dan door de rij of tik op Meer en zoek hem in de lijst.",
          "ReplyLingo herkent de taal zelf. Lees transcriptie en vertaling en tik op Vertaling afspelen om te luisteren.",
          "Tik op Origineel tonen om de tekst in de gesproken taal te zien.",
        ],
      },
      {
        title: "Voicemail vertalen op Android",
        paragraphs: [
          "Op Android hangt het af van je provider en van de voicemail-app op je telefoon (Google Telefoon, Samsung of de app van de provider), dus niet elke telefoon biedt hetzelfde.",
        ],
        bullets: [
          "Heeft het bericht de optie Delen, Verzenden of Downloaden, deel de audio dan via het Android-menu met ReplyLingo, of sla hem op en gebruik Audiobestand uploaden in ReplyLingo.",
          "Staat de app geen export toe, speel het bericht dan op de speaker af in een rustige ruimte, neem het op met de voicerecorder van je telefoon en deel die opname met ReplyLingo.",
          "Stuurt je provider de voicemail per e-mail of sms met een audiobijlage, open dan de bijlage en deel hem op dezelfde manier.",
        ],
      },
      {
        title: "Als je het bericht niet kunt delen",
        bullets: [
          "Speel het op de speaker af en neem het op met Dictafoon (iPhone) of je recorder-app (Android), en deel de opname.",
          "Vraag de beller hetzelfde bericht als WhatsApp- of Telegram-spraakbericht te sturen; dat kun je direct delen.",
        ],
      },
      {
        title: "Met je stem antwoorden in hun taal",
        paragraphs: [
          "Tik in ReplyLingo op Opnemen, kies de taal van de ander en spreek je antwoord in je eigen taal in. ReplyLingo vertaalt het, laat je een voorbeeld horen en geeft je een audiobestand om te versturen via WhatsApp, Telegram, iMessage of een andere app die audio accepteert. Zo kun je geen audio in iemands voicemail achterlaten: stuur het via een berichten-app of gebruik de vertaalde tekst om je terugbelgesprek voor te bereiden.",
        ],
        links: [
          {
            href: "/reply-to-voice-message-in-another-language",
            en: "/reply-to-voice-message-in-another-language",
            label: "Antwoorden op een spraakbericht in een andere taal",
          },
        ],
      },
      {
        title: "Goed om te weten",
        bullets: [
          "ReplyLingo leest de transcriptie van je provider niet en vertaalt je voicemail niet vanzelf: jij kiest welk bericht je deelt.",
          "Berichten van meer dan 3 minuten worden ingekort: alleen de eerste 3 minuten worden vertaald.",
          "Een opname via de speaker pikt kamergeluid op; namen, nummers en adressen gaan het eerst fout. Controleer ze bij de beller.",
          "Welke formaten je kunt exporteren hangt af van provider en telefoon. Berichten gedeeld vanuit de iPhone-app Telefoon werkten bij onze tests, maar we kunnen het niet voor elke provider beloven.",
          "De stem van de vertaling is synthetisch, niet die van de beller of van jou. ReplyLingo is geen live tolk en heeft internet nodig.",
          "Vertaal alleen voicemails die voor jou zijn ingesproken en wees voorzichtig met privégegevens van anderen.",
        ],
      },
    ],
    faqs: [
      {
        q: "Hoe vertaal ik een voicemail op de iPhone?",
        a: "Open Telefoon, tik op Voicemail, kies het bericht, tik op Deel en kies ReplyLingo. De app herkent de taal, toont transcriptie en vertaling en leest ze voor.",
      },
      {
        q: "Is er een app om voicemail te vertalen?",
        a: "Ja. ReplyLingo voor iPhone en Android vertaalt voicemails die je ermee deelt, plus spraakberichten uit WhatsApp, Telegram en andere apps. Je voicemail wordt niet automatisch op de achtergrond vertaald.",
      },
      {
        q: "Kan ik een voicemail naar het Nederlands vertalen?",
        a: "Ja. ReplyLingo vertaalt uit meer dan 100 talen naar de taal die jij kiest, ook Nederlands, en herkent de gesproken taal zelf.",
      },
      {
        q: "Werkt het op Android?",
        a: "Meestal wel, maar het hangt af van je provider en voicemail-app. Kun je het bericht delen of downloaden, deel het dan met ReplyLingo; zo niet, neem het op terwijl het speelt en deel de opname.",
      },
      {
        q: "Vertaalt de iPhone voicemail zelf?",
        a: "Visuele voicemail kan in sommige talen en landen een transcriptie tonen, maar die blijft in de gesproken taal en is geen vertaling. ReplyLingo geeft je de vertaling en een gesproken versie.",
      },
    ],
  },
  {
    slug: "whatsapp-transcriptie-taal-spraakbericht",
    navLabel: "Transcriptietaal van WhatsApp-spraakberichten",
    title: "WhatsApp spraak naar tekst: transcriptietaal | ReplyLingo",
    description:
      "Wat een WhatsApp-transcriptie van een spraakbericht is, hoe je de taal wijzigt en hoe je een vertaling krijgt als dat niet genoeg is.",
    h1: "WhatsApp spraak naar tekst: de transcriptietaal wijzigen en vertalen",
    subtitle:
      "WhatsApp kan een spraakbericht als tekst tonen, maar alleen in de gekozen taal en nooit als vertaling. Zo werkt het en dit doe je als je een andere taal moet begrijpen.",
    sections: [
      {
        title: "Kort antwoord",
        paragraphs: [
          "De transcriptie van een WhatsApp-spraakbericht is de tekst die WhatsApp onder het bericht zet, in de gesproken taal, en de transcriptietaal stel je in bij de chatinstellingen van WhatsApp. Het is een transcriptie, geen vertaling: om een spraakbericht in een andere taal te lezen of te horen deel je het met ReplyLingo, een app voor iPhone en Android die transcribeert, vertaalt en voorleest.",
        ],
      },
      {
        title: "Wat is een transcriptie van een spraakbericht in WhatsApp?",
        paragraphs: [
          "Het is de geschreven tekst van wat iemand in het spraakbericht zei, onder het bericht getoond zodat je het kunt lezen zonder af te spelen. WhatsApp maakt het op je toestel voor spraakberichten die je ontvangt nadat je de functie aanzet.",
          "Wie zoekt op 'WhatsApp spraak naar tekst' of 'spraakbericht omzetten naar tekst' bedoelt meestal dit: de inhoud van een spraakbericht als tekst lezen.",
        ],
      },
      {
        title: "De transcriptietaal wijzigen",
        numbered: true,
        bullets: [
          "Open WhatsApp en ga naar Instellingen en dan naar Chats.",
          "Tik op Transcripties van spraakberichten en zet ze aan.",
          "Kies de transcriptietaal: de taal waarin je spraakberichten verwacht.",
          "Wil je later een andere taal, ga dan terug naar hetzelfde scherm en wijzig haar. De functie uitzetten kan je keuze resetten.",
          "De menunamen en beschikbare talen hangen af van je telefoon en de WhatsApp-versie.",
        ],
      },
      {
        title: "Waarom er geen transcriptie is of in de verkeerde taal",
        bullets: [
          "WhatsApp probeert de gekozen taal te herkennen. Is het spraakbericht in een andere taal, dan kan de transcriptie ontbreken of verschijnt een melding dat hij niet beschikbaar is.",
          "Welke talen worden aangeboden hangt af van telefoon, systeem en WhatsApp-versie, en de lijst verandert. We noemen ze hier niet: kijk in je eigen app bij Instellingen, Chats.",
          "Alleen spraakberichten die na het aanzetten binnenkomen worden getranscribeerd, en zeer korte of rumoerige berichten kunnen mislukken.",
          "Staat jouw taal er niet bij, dan kan WhatsApp niet transcriberen, maar ReplyLingo kan wel transcriberen en vertalen.",
        ],
      },
      {
        title: "Een transcriptie is geen vertaling",
        paragraphs: [
          "De WhatsApp-transcriptie blijft in de gesproken taal: een Engels spraakbericht krijgt een Engelse transcriptie, en die helpt niet als je geen Engels leest. De vertaalfunctie van WhatsApp werkt voor getypte tekst, niet voor spraakberichten.",
        ],
      },
      {
        title: "Een WhatsApp-spraakbericht vertalen met ReplyLingo",
        numbered: true,
        bullets: [
          "Installeer ReplyLingo uit de App Store of Google Play.",
          "Houd in WhatsApp het spraakbericht ingedrukt, tik op Deel en kies ReplyLingo.",
          "ReplyLingo herkent de gesproken taal: je hoeft hem niet te kiezen.",
          "Lees transcriptie en vertaling, tik op Origineel tonen voor de tekst in de gesproken taal en luister naar de vertaling.",
          "Om te antwoorden neem je op in je eigen taal, controleer je het vertaalde voorbeeld en stuur je het terug in de chat.",
        ],
        links: [
          {
            href: "/whatsapp-voice-message-transcripts",
            en: "/whatsapp-voice-message-transcripts",
            label: "WhatsApp-transcripties van spraakberichten uitgelegd",
          },
          {
            href: "/can-whatsapp-translate-voice-messages",
            en: "/can-whatsapp-translate-voice-messages",
            label: "Kan WhatsApp spraakberichten vertalen?",
          },
        ],
      },
      {
        title: "Beperkingen",
        bullets: [
          "ReplyLingo wijzigt je WhatsApp-transcriptie-instelling niet en leest de WhatsApp-transcriptie niet: het transcribeert de audio zelf.",
          "Het heeft internet nodig en werkt het best bij spraakberichten tot ongeveer 3 minuten; bij langere worden alleen de eerste 3 minuten vertaald.",
          "Een sterk accent, lawaai en meerdere sprekers tegelijk verlagen de nauwkeurigheid: controleer namen en cijfers bij de afzender.",
          "Gratis uit te proberen; intensief gebruik vraagt een Pro-abonnement.",
        ],
      },
    ],
    faqs: [
      {
        q: "Hoe wijzig ik de transcriptietaal in WhatsApp?",
        a: "Ga naar Instellingen, Chats, Transcripties van spraakberichten en kies daar de taal. De exacte menunamen en aangeboden talen hangen af van je telefoon en de WhatsApp-versie.",
      },
      {
        q: "Wat is de transcriptie van een WhatsApp-spraakbericht?",
        a: "Het is de tekst die WhatsApp onder een spraakbericht zet zodat je het kunt lezen in plaats van afspelen. Hij staat in de gesproken taal en is geen vertaling.",
      },
      {
        q: "Kan WhatsApp de transcriptie van een spraakbericht vertalen?",
        a: "Nee. WhatsApp kan een transcriptie in een ondersteunde taal tonen, maar vertaalt hem niet. Wil je het spraakbericht in je eigen taal lezen of horen, deel het dan met ReplyLingo.",
      },
      {
        q: "Hoe zet ik een spraakbericht om naar tekst in mijn eigen taal?",
        a: "Deel het spraakbericht met ReplyLingo: het transcribeert, vertaalt naar jouw taal, toont de tekst en leest hem voor. De WhatsApp-transcriptie alleen vertaalt niet.",
      },
      {
        q: "Wat als WhatsApp mijn taal niet ondersteunt?",
        a: "WhatsApp maakt geen transcripties in talen die het niet aanbiedt. Deel het spraakbericht met ReplyLingo, dat transcribeert, vertaalt en voorleest.",
      },
    ],
  },
  {
    slug: "spraakbericht-opslaan-messenger-instagram-telegram",
    navLabel: "Spraakbericht opslaan uit Messenger, Instagram of Telegram",
    title: "Spraakbericht opslaan: Messenger, Instagram | ReplyLingo",
    description:
      "Zo sla je een spraakbericht uit Messenger, Instagram, Telegram en WhatsApp op, download of deel je het op iPhone en Android om het te vertalen.",
    h1: "Een spraakbericht opslaan of downloaden uit Messenger, Instagram, Telegram en WhatsApp",
    subtitle:
      "Sommige apps laten je een spraakbericht als bestand delen, andere niet. Dit staat elke app toe, en dit is de eerlijke omweg als het niet kan.",
    howToName: "Een spraakbericht uit een chat naar ReplyLingo brengen",
    steps: [
      "Open de chat met het spraakbericht.",
      "Houd het spraakbericht ingedrukt.",
      "Tik op Delen of Doorsturen en kies ReplyLingo. Heeft de app geen Delen, vraag de afzender het via WhatsApp of Telegram opnieuw te sturen.",
      "Lukt dat niet, speel het bericht af en neem het op met Dictafoon op iPhone of de recorder op Android, en deel de opname met ReplyLingo.",
      "Lees de transcriptie en luister naar de vertaling in je eigen taal.",
    ],
    sections: [
      {
        title: "Kort antwoord",
        paragraphs: [
          "WhatsApp en Telegram laten je een spraakbericht direct uit de chat delen, dus je stuurt het via het deelmenu naar ReplyLingo. Messenger en Instagram beschrijven geen optie om een ontvangen spraakbericht op te slaan of te downloaden; daar vraag je de afzender het via een andere app opnieuw te sturen, of neem je het op terwijl het speelt.",
        ],
      },
      {
        title: "WhatsApp: een spraakbericht delen of exporteren",
        bullets: [
          "iPhone en Android: houd het spraakbericht ingedrukt, tik op Delen (op Android kan het in het menu met drie puntjes staan) en kies ReplyLingo.",
          "Wil je het als bestand bewaren, deel het dan met Bestanden of een andere app. Oudere berichten komen ook mee bij het exporteren van de chat met media, waarin ze als audiobestanden zitten.",
          "WhatsApp-spraakberichten zijn meestal .opus-audio. ReplyLingo accepteert ze via het deelmenu.",
        ],
        links: [
          {
            href: "/translate-whatsapp-voice-message",
            en: "/translate-whatsapp-voice-message",
            label: "Een WhatsApp-spraakbericht vertalen",
          },
        ],
      },
      {
        title: "Telegram: een spraakbericht delen of doorsturen",
        bullets: [
          "Houd het spraakbericht ingedrukt, tik op Doorsturen of Delen en kies ReplyLingo in het deelmenu.",
          "Bij sommige Android-versies biedt hetzelfde menu ook opslaan op het apparaat. Dat hangt af van de appversie.",
          "Spraakberichten in privéchats, groepen en kanalen werken hetzelfde.",
        ],
        links: [
          {
            href: "/translate-telegram-voice-message",
            en: "/translate-telegram-voice-message",
            label: "Een Telegram-spraakbericht vertalen",
          },
        ],
      },
      {
        title: "Messenger: geen gedocumenteerde opslagoptie",
        bullets: [
          "Het Helpcentrum van Messenger beschrijft geen optie om een ontvangen spraakbericht op te slaan of met andere apps te delen. Doorsturen houdt het binnen Messenger en levert geen bestand op.",
          "Het beste: vraag de afzender hetzelfde bericht als WhatsApp- of Telegram-spraakbericht of als audiobestand te sturen.",
          "Anders speel je het hard af in een rustige ruimte en neem je het op met Dictafoon (iPhone) of de Android-recorder; deel dan de opname met ReplyLingo.",
          "De download van je Facebook-gegevens kan berichten met media bevatten, maar betreft je hele account, is traag en is niet met ReplyLingo getest.",
        ],
        links: [
          {
            href: "/translate-messenger-voice-message",
            en: "/translate-messenger-voice-message",
            label: "Een Messenger-spraakbericht vertalen",
          },
        ],
      },
      {
        title: "Instagram: geen gedocumenteerde opslagoptie",
        bullets: [
          "De hulp van Instagram beschrijft geen manier om een in een direct bericht ontvangen spraakbericht op te slaan of als bestand te delen.",
          "Vraag om opnieuw sturen via WhatsApp of Telegram, of neem het afspelen op met je recorder en deel die opname.",
          "Een opname via de speaker heeft lagere kwaliteit: controleer namen, nummers en plaatsen bij de afzender.",
        ],
        links: [
          {
            href: "/translate-instagram-voice-message",
            en: "/translate-instagram-voice-message",
            label: "Een Instagram-spraakbericht vertalen",
          },
        ],
      },
      {
        title: "Daarna vertalen met ReplyLingo",
        numbered: true,
        bullets: [
          "Deel het spraakbericht of je opname met ReplyLingo, of open de app en gebruik Audiobestand uploaden.",
          "ReplyLingo herkent de taal, transcribeert en vertaalt naar de jouwe.",
          "Lees, luister en tik op Origineel tonen voor de tekst in de gesproken taal.",
          "Neem je antwoord op in je eigen taal en stuur de vertaalde audio terug via de app waarin je chat.",
        ],
      },
      {
        title: "Om rekening mee te houden",
        bullets: [
          "Bewaar alleen spraakberichten uit gesprekken waaraan je deelneemt en deel berichten van anderen niet zonder hun toestemming.",
          "Bij meer dan 3 minuten worden alleen de eerste 3 minuten vertaald.",
          "ReplyLingo heeft internet nodig en is gratis uit te proberen; intensief gebruik vraagt een Pro-abonnement.",
        ],
      },
    ],
    faqs: [
      {
        q: "Hoe download ik een spraakbericht uit Messenger?",
        a: "Messenger documenteert geen optie om een ontvangen spraakbericht te downloaden of op te slaan. Vraag om opnieuw sturen via WhatsApp of Telegram, of neem het op terwijl het speelt en deel de opname met ReplyLingo.",
      },
      {
        q: "Hoe sla ik een Instagram-spraakbericht op?",
        a: "De hulp van Instagram beschrijft geen optie om een spraakbericht uit een direct bericht op te slaan. De omwegen zijn opnieuw laten sturen via een andere app of het afspelen opnemen.",
      },
      {
        q: "Hoe sla ik een Telegram-spraakbericht op?",
        a: "Houd het bericht ingedrukt en gebruik Doorsturen of Delen. Je kunt het direct vanuit het deelmenu naar ReplyLingo sturen; sommige Android-versies bieden ook opslaan op het apparaat.",
      },
      {
        q: "Hoe exporteer ik een WhatsApp-spraakbericht?",
        a: "Houd het bericht ingedrukt en tik op Delen, of exporteer de chat met media om oudere spraakberichten als bestanden te krijgen. De menunamen hangen af van je telefoon en de WhatsApp-versie.",
      },
      {
        q: "Kan ik een via de speaker opgenomen spraakbericht vertalen?",
        a: "Ja. ReplyLingo werkt met elke audio die je deelt, ook met de opname van een afspelend spraakbericht, maar met lagere kwaliteit dan het oorspronkelijke bestand.",
      },
    ],
  },
]);
