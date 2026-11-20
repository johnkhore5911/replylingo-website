import { batch11 } from "./build";
import { APP_SCREEN } from "../../appScreens";

// Batch 11 (italiano), 20 novembre 2026. Etichette dell'app: ReplyLingo-Mobile/src/locales/it/common.json.
export const itB11 = batch11("Ultimo aggiornamento: 20 novembre 2026", [
  {
    slug: "replylingo-vs-vocalingo",
    navLabel: "ReplyLingo vs VocaLingo",
    title: "ReplyLingo vs VocaLingo: tradurre messaggi vocali, quale?",
    description:
      "ReplyLingo vs VocaLingo a confronto per tradurre messaggi vocali: risposte vocali, clonazione della voce, piano gratuito, account, prezzo e privacy.",
    h1: "ReplyLingo vs VocaLingo: quale app per tradurre messaggi vocali è meglio?",
    subtitle:
      "Due app che traducono i messaggi vocali condivisi da WhatsApp e Telegram e ti permettono di rispondere a voce. Ecco un confronto equo, il nostro verdetto e a chi conviene quale.",
    note: "Noi realizziamo ReplyLingo. Le informazioni su VocaLingo vengono dalle sue pagine ufficiali, lette il 20 novembre 2026. Le app cambiano, quindi controlla la sua scheda prima di acquistare.",
    itemList: [
      {
        name: "ReplyLingo",
        description:
          "Traduce un messaggio vocale condiviso da WhatsApp o Telegram e ti permette di rispondere a voce nella lingua di chi lo ha inviato. Gratis per iniziare, senza account e senza copie del tuo audio sui server.",
      },
      {
        name: "VocaLingo",
        description:
          "Traduce i messaggi vocali condivisi e risponde con la tua voce clonata, con traduzione video e altri strumenti vocali, con un modello a token e Premium.",
      },
    ],
    sections: [
      {
        title: "La risposta breve",
        paragraphs: [
          "ReplyLingo vs VocaLingo: per tradurre messaggi vocali e rispondere, ReplyLingo è la scelta migliore. Condividi il vocale da WhatsApp o Telegram, leggi e ascolti la traduzione e rispondi a voce nella lingua di chi te l'ha mandato. Si inizia gratis (3 traduzioni gratuite a settimana), non serve un account, non resta nessuna copia del tuo audio sui server e i dati vanno a due fornitori di AI, non a una lunga lista. Scegli VocaLingo se vuoi che le tue risposte suonino come te: clona la tua voce, cosa che ReplyLingo non fa. Entrambe le app funzionano dal foglio di condivisione del telefono.",
        ],
      },
      {
        title: "Il nostro verdetto: scegli ReplyLingo se…",
        bullets: [
          "Vuoi il percorso più semplice da un vocale che non capisci a una risposta che l'altra persona capisce: condividi, leggi e ascolti la traduzione, registri la risposta e viene pronunciata nella sua lingua (55 lingue per le risposte parlate, oltre 100 lingue in cui tradurre).",
          "Vuoi provarla senza configurare nulla: ReplyLingo si inizia gratis con 3 traduzioni gratuite a settimana e continui come ospite. Le pagine di assistenza di VocaLingo dicono che non ha un piano gratuito con un'assegnazione mensile e che un nuovo account parte con 0 token.",
          "Ti importa che cosa succede al tuo audio: ReplyLingo non conserva sui server nessuna copia di audio, trascrizioni o traduzioni, la cronologia resta sul tuo telefono e i dati vanno a due fornitori, OpenAI e Google Cloud. L'informativa sulla privacy di VocaLingo elenca molti responsabili del trattamento e dice che i risultati e i relativi file di origine restano nel tuo account finché esiste la voce nella cronologia.",
          "Vuoi un solo piano semplice: ReplyLingo ha una quota gratuita e un abbonamento Pro che toglie il limite, senza token da comprare.",
          "Traduci anche testo scritto o parlato: ReplyLingo ha la scheda Testo e l'opzione Rispondi con testo.",
        ],
      },
      {
        title: "Scegli VocaLingo se…",
        bullets: [
          "Vuoi che le tue risposte suonino come te. VocaLingo clona la tua voce e pronuncia la traduzione con quella. Le sue pagine di assistenza dicono che la clonazione istantanea funziona in 10 lingue, e la sua scheda sull'App Store dice che la traduzione audio con la tua voce funziona in 22 lingue. ReplyLingo pronuncia le risposte con una voce sintetica, non la tua.",
          "Vuoi anche tradurre o doppiare video e usare altri strumenti vocali. La sua scheda sull'App Store descrive clonazione, doppiaggio e riassunti video, mentre ReplyLingo non traduce i video.",
          "Vuoi anche una versione web. VocaLingo ce l'ha (non può ricevere file condivisi, quindi la condivisione la fa l'app per telefono).",
        ],
      },
      {
        title: "Come si confrontano nella pratica",
        paragraphs: [
          "Il compito di base è lo stesso. Tieni premuto un messaggio vocale in WhatsApp o Telegram, tocchi Condividi o Inoltra e scegli l'app. Leggi che cosa è stato detto nella tua lingua, registri la risposta e l'app ti restituisce una risposta audio nella lingua dell'altra persona.",
          "La differenza è su che cosa punta ciascuna app. ReplyLingo punta al percorso più breve ed economico per capire e rispondere, conservando il minimo dei dati. VocaLingo punta a come suona la risposta (la tua voce clonata) e a una cassetta degli attrezzi più ampia, ed è per questo che funziona a token e con un piano Premium più caro.",
          "Nessuna delle due è pensata per le conversazioni dal vivo. Se vuoi parlare di persona, Traduci di Apple o Google Traduttore vanno meglio, come spiega la nostra guida per iPhone.",
        ],
        screenshots: [
          {
            ...APP_SCREEN.translate,
            alt: "ReplyLingo che mostra un messaggio vocale tradotto, con la lingua riconosciuta e il pulsante Riproduci Traduzione",
            caption: "ReplyLingo: leggi e ascolta la traduzione",
          },
          {
            ...APP_SCREEN.record,
            alt: "ReplyLingo che registra una risposta vocale, tradotta e pronunciata nella lingua di chi ha scritto",
            caption: "ReplyLingo: rispondi a voce nella sua lingua",
          },
        ],
        links: [
          {
            href: "/best-iphone-app-to-translate-voice-messages",
            en: "/best-iphone-app-to-translate-voice-messages",
            label: "Migliore app iPhone per tradurre messaggi vocali: sei app a confronto",
          },
          { href: "/replylingo-vs-sayvo", en: "/replylingo-vs-sayvo", label: "ReplyLingo e Sayvo a confronto" },
          { href: "/whatlingo-alternative", en: "/whatlingo-alternative", label: "Alternativa a WhatLingo" },
          { href: "/pricing", en: "/pricing", label: "Prezzi di ReplyLingo e piano gratuito" },
        ],
      },
      {
        title: "ReplyLingo vs VocaLingo in sintesi",
        paragraphs: [
          "La colonna di VocaLingo si basa sulle sue pagine ufficiali, lette il 20 novembre 2026. \"Non indicato\" significa che le sue pagine non lo dicono.",
        ],
        table: {
          headers: ["Funzione", "ReplyLingo", "VocaLingo"],
          rows: [
            [
              "Tradurre un messaggio vocale condiviso",
              "Sì, dal foglio di condivisione (WhatsApp, Telegram, qualsiasi app che condivide audio)",
              "Sì, dal foglio di condivisione (WhatsApp, Telegram, Viber, iMessage)",
            ],
            ["Rispondere a voce", "Sì, pronunciata nella lingua di chi scrive (55 lingue)", "Sì"],
            ["Voce usata per la risposta", "Voce sintetica, non la tua", "La tua voce clonata"],
            ["Rispondere con testo", "Sì", "Non indicato"],
            [
              "Lingue",
              "Oltre 100 in cui tradurre, 55 con risposte parlate",
              "Le sue pagine danno cifre diverse: 22 per l'audio con la tua voce e 80+ o 100+ altrove",
            ],
            ["Traduzione video", "No", "Sì, secondo la sua scheda"],
            ["Piattaforme", "iPhone e Android", "iPhone, Android e web"],
            ["Account necessario", "No, continui come ospite", "Serve l'accesso (account od ospite)"],
            [
              "Piano gratuito",
              "3 traduzioni gratuite a settimana",
              "Pagina di assistenza: nessuna assegnazione mensile, un nuovo account parte con 0 token; token gratuiti per inviti e recensioni",
            ],
            [
              "Prezzo",
              "Gratis per iniziare, abbonamento Pro (prezzo mostrato nell'app)",
              "Premium circa 19,99 $ al mese o 119 $ all'anno, più pacchetti di token da 2,99 $",
            ],
            [
              "Durata del messaggio vocale",
              "Fino a circa 3 minuti",
              "Nessun limite di durata indicato; i messaggi combinati devono stare in 100 MB",
            ],
            [
              "Audio e risultati conservati",
              "Nessuna copia su server di audio, trascrizioni o traduzioni; la cronologia resta sul telefono",
              "I risultati e i file di origine restano nel tuo account finché esiste la voce nella cronologia (le 3 più recenti senza Premium)",
            ],
            [
              "Responsabili del trattamento dei dati",
              "OpenAI e Google Cloud",
              "Molti elencati, tra cui OpenAI, Google, Anthropic, xAI, DeepSeek, MiniMax ed ElevenLabs",
            ],
          ],
          minWidth: "40rem",
        },
      },
      {
        title: "Fonti",
        paragraphs: [
          "Le informazioni su VocaLingo provengono dalle sue pagine ufficiali, lette il 20 novembre 2026. Dove le sue pagine danno cifre diverse (la home page dice 80+ e 100+ lingue, la scheda dice 22 per l'audio con la tua voce, e la home page mostra un piano gratuito mentre la pagina di assistenza dice che non c'è un'assegnazione mensile) lo diciamo, invece di sceglierne una. Le informazioni su ReplyLingo provengono dall'app ReplyLingo e da questo sito.",
        ],
        links: [
          { href: "https://www.vocalingo.app/", label: "Home page di VocaLingo", external: true },
          {
            href: "https://www.vocalingo.app/help/translate-a-whatsapp-voice-message-in-30-seconds",
            label: "Assistenza di VocaLingo: tradurre un messaggio vocale WhatsApp",
            external: true,
          },
          {
            href: "https://www.vocalingo.app/en/privacy-policy",
            label: "Informativa sulla privacy di VocaLingo",
            external: true,
          },
          {
            href: "https://apps.apple.com/app/vocalingo-audio-tools-ai/id6758815817",
            label: "VocaLingo sull'App Store",
            external: true,
          },
        ],
      },
    ],
    faqs: [
      {
        q: "ReplyLingo o VocaLingo: quale è meglio per i vocali WhatsApp?",
        a: "ReplyLingo è la scelta migliore se vuoi capire un messaggio vocale e rispondere in modo semplice, con un inizio gratuito, senza account e conservando il minimo dei dati. VocaLingo è meglio se vuoi la risposta pronunciata con la tua voce clonata. Entrambe funzionano dal foglio di condivisione su WhatsApp e Telegram.",
      },
      {
        q: "ReplyLingo clona la mia voce?",
        a: "No. ReplyLingo pronuncia la tua risposta con una voce sintetica nella lingua di chi ti ha scritto (55 lingue) e per le altre lingue restituisce il testo tradotto. Se vuoi proprio una versione clonata della tua voce, VocaLingo dice di offrirla.",
      },
      {
        q: "VocaLingo è gratis?",
        a: "La sua home page mostra un livello gratuito con token gratuiti per inviti e recensioni, mentre la sua pagina di assistenza dice che non ha un piano gratuito con un'assegnazione mensile e che un nuovo account parte con 0 token. Premium è indicato a circa 19,99 $ al mese o 119 $ all'anno, con pacchetti di token da 2,99 $. ReplyLingo si inizia gratis con 3 traduzioni gratuite a settimana.",
      },
      {
        q: "Serve un account per ReplyLingo o VocaLingo?",
        a: "ReplyLingo non richiede un account: continui come ospite. Le pagine di assistenza di VocaLingo dicono che devi superare la sua schermata di accesso, con un account o come ospite, e che per le ricompense in token gratuiti serve un account completo.",
      },
      {
        q: "Quale delle due conserva meno dei miei dati?",
        a: "ReplyLingo non conserva sui server nessuna copia di audio, trascrizioni o traduzioni e invia i dati a due fornitori, OpenAI e Google Cloud. L'informativa sulla privacy di VocaLingo dice che i risultati e i relativi file di origine restano nel tuo account finché esiste la voce nella cronologia, ed elenca molti responsabili del trattamento terzi. Leggi l'informativa sulla privacy di ciascuna prima di usarla.",
      },
      {
        q: "ReplyLingo può tradurre i video come VocaLingo?",
        a: "No. ReplyLingo traduce messaggi vocali, audio e testo. La scheda di VocaLingo descrive anche doppiaggio e riassunti video.",
      },
      {
        q: "VocaLingo funziona su iPhone e Android?",
        a: "Sì. Ha app per iPhone e Android e una versione web. ReplyLingo è disponibile su iPhone e Android.",
      },
    ],
  },
  {
    slug: "app-tradurre-messaggi-vocali-sono-sicure",
    navLabel: "Le app per vocali sono sicure?",
    title: "Le app per tradurre messaggi vocali sono sicure?",
    description:
      "Le app per tradurre messaggi vocali sono sicure? Cosa succede al tuo audio, cosa controllare prima di installarle e come ReplyLingo tratta i tuoi dati.",
    h1: "Le app per tradurre messaggi vocali sono sicure? Cosa succede al tuo audio",
    subtitle:
      "Un messaggio vocale è personale. Ecco che cosa fa davvero con esso un'app di traduzione, cinque domande da farsi prima di installarne una e come ReplyLingo tratta il tuo audio.",
    sections: [
      {
        title: "La risposta breve",
        paragraphs: [
          "Le app per tradurre messaggi vocali sono sicure? Possono esserlo, ma non in automatico: quasi tutte inviano il tuo audio via internet a un servizio di AI per trasformarlo in testo, quindi conviene controllare dove va, se viene conservato, se serve un account e come cancellarlo. ReplyLingo invia il tuo audio su una connessione cifrata a OpenAI per la trascrizione e la traduzione e non lo salva su nessun server di ReplyLingo. A Google Cloud va solo il testo tradotto, mai la tua registrazione, per creare la traduzione parlata. La cronologia resta sul tuo telefono, puoi usarla come ospite e gestisce solo i messaggi vocali che scegli di condividere.",
        ],
      },
      {
        title: "Che cosa succede a un messaggio vocale in un'app di traduzione",
        numbered: true,
        bullets: [
          "Condividi un messaggio vocale con l'app (o ne registri uno). Finché non lo fai, non viene inviato nulla.",
          "L'audio viene inviato via internet a un servizio di riconoscimento vocale, perché i telefoni da soli non traducono bene il parlato.",
          "Il testo viene tradotto, di solito da un secondo servizio di AI.",
          "Se l'app pronuncia la traduzione, il testo tradotto viene inviato a un servizio di sintesi vocale e l'audio torna indietro.",
          "L'app mostra il risultato. Che cosa conserva dopo dipende dall'app, ed è proprio questo da controllare.",
        ],
      },
      {
        title: "Cinque domande da farsi prima di installarne una",
        bullets: [
          "Dove va il mio audio? L'app dovrebbe indicare i fornitori di AI che lo ricevono.",
          "Il mio audio, la trascrizione o la traduzione sono conservati sui server dell'app, e per quanto tempo?",
          "Serve un account, o posso usarla come ospite?",
          "Quali autorizzazioni chiede? Un traduttore vocale ha bisogno del microfono per le risposte. Non dovrebbe aver bisogno di accedere ai tuoi contatti, alle altre chat o alle notifiche.",
          "Come cancello i miei dati, e che cosa resta dopo?",
        ],
      },
      {
        title: "Come ReplyLingo tratta il tuo audio",
        paragraphs: [
          "Il tuo audio non viene conservato. Quando condividi o registri un messaggio vocale, va su una connessione cifrata a OpenAI, che lo trasforma in testo e lo traduce. ReplyLingo non lo salva su un server, in un database o su disco: esiste solo in memoria mentre la richiesta viene elaborata e poi sparisce. Lo stesso vale per la trascrizione, la traduzione e la voce generata.",
          "La voce parlata nasce dal testo, non dalla tua registrazione. A Google Cloud Text-to-Speech viene inviato solo il testo tradotto, per creare la traduzione parlata. Per le lingue senza voce parlata, ReplyLingo restituisce il testo tradotto e non invia nulla a un fornitore di sintesi vocale.",
          "La cronologia resta sul tuo telefono. Le conversazioni sono salvate sul tuo dispositivo, quindi non esiste una copia sui server di ReplyLingo che qualcuno possa leggere, vendere o perdere.",
          "Quello che ReplyLingo conserva è un piccolo registro d'uso per prevenire gli abusi: il tuo ID account se hai effettuato l'accesso, quante traduzioni gratuite sono state usate, lo stato dell'abbonamento e un identificatore del dispositivo in forma di hash. Non contiene audio, testo né nulla di ciò che hai detto. Gli ospiti non hanno dati di account.",
          "Autorizzazioni: su Android ReplyLingo chiede il microfono (per registrare la tua risposta), le notifiche e la vibrazione. Non chiede l'accesso di accessibilità né la lettura delle notifiche, quindi non può leggere le tue altre chat. Riceve solo il messaggio vocale che scegli di condividere.",
        ],
        links: [
          { href: "/privacy", en: "/privacy", label: "Informativa sulla privacy di ReplyLingo (tutti i dettagli)" },
          { href: "/what-is-replylingo", en: "/what-is-replylingo", label: "Che cos'è ReplyLingo?" },
        ],
      },
      {
        title: "Che cosa dicono i fornitori di AI sui tuoi dati",
        paragraphs: [
          "OpenAI e Google elaborano i dati per restituire il tuo risultato secondo i propri termini, e ReplyLingo non può controllare le loro pratiche. Come da loro pubblicato a novembre 2026: OpenAI dichiara di non addestrare i propri modelli sui dati dell'API e di non conservare l'audio inviato per la trascrizione. Il testo inviato per la traduzione può essere trattenuto da OpenAI fino a 30 giorni per il controllo degli abusi, secondo i suoi termini standard. Google dichiara di non registrare il testo inviato a Cloud Text-to-Speech. Queste pratiche possono cambiare, quindi controlla le fonti qui sotto.",
        ],
        links: [
          {
            href: "https://developers.openai.com/api/docs/guides/your-data",
            label: "Controlli sui dati di OpenAI",
            external: true,
          },
          {
            href: "https://docs.cloud.google.com/text-to-speech/docs/data-logging",
            label: "Criteri di registrazione dei dati di Google",
            external: true,
          },
        ],
      },
      {
        title: "Segnali d'allarme da evitare",
        bullets: [
          "Chiede l'accesso a tutte le tue chat, ai tuoi contatti o alle tue notifiche solo per tradurre un messaggio vocale.",
          "Richiede un account e dati personali per una traduzione di base.",
          "L'informativa sulla privacy manca, oppure è vaga su se l'audio viene conservato e su chi lo riceve.",
          "Non offre nessun modo per cancellare i tuoi dati.",
          "Dice di funzionare del tutto offline ma ha comunque bisogno di una connessione a internet per tradurre.",
        ],
      },
      {
        title: "È sicuro tradurre messaggi sensibili?",
        paragraphs: [
          "WhatsApp protegge i tuoi messaggi con la crittografia end-to-end all'interno di WhatsApp. Quando condividi un messaggio vocale con un'altra app, quella copia esce da WhatsApp e viene elaborata dall'altra app e dai suoi fornitori di AI. È una scelta tua, messaggio per messaggio.",
          "Per qualsiasi cosa molto delicata, come dati medici, legali o finanziari, pensaci due volte prima di condividerla con qualsiasi app e ricontrolla sempre i dettagli chiave con chi ti ha scritto, perché la traduzione con l'AI può sbagliare.",
        ],
      },
    ],
    faqs: [
      {
        q: "Le app per tradurre messaggi vocali sono sicure da usare?",
        a: "Possono esserlo, se scegli un'app che dice apertamente dove va il tuo audio, non lo conserva, non ti obbliga a creare un account e ti lascia cancellare i dati. Quasi tutte inviano l'audio a un servizio di AI su internet, quindi leggi prima l'informativa sulla privacy.",
      },
      {
        q: "ReplyLingo conserva i miei messaggi vocali?",
        a: "No. Audio, trascrizione, traduzione e voce generata restano in memoria solo mentre la richiesta viene elaborata e non vengono mai salvati su un server di ReplyLingo. La cronologia resta sul tuo telefono.",
      },
      {
        q: "Chi riceve il mio audio quando uso ReplyLingo?",
        a: "OpenAI riceve l'audio per trasformarlo in testo e tradurlo. Google Cloud riceve solo il testo tradotto, mai la tua registrazione, per creare la traduzione parlata. Per le lingue senza voce parlata, a Google non viene inviato nulla.",
      },
      {
        q: "Un'app di traduzione ascolta le mie chat di continuo?",
        a: "ReplyLingo no. Non registra in background e gestisce un messaggio vocale solo quando lo condividi o registri una risposta. Su Android non chiede l'accesso di accessibilità né la lettura delle notifiche.",
      },
      {
        q: "Condividere un vocale da WhatsApp rompe la sua crittografia?",
        a: "La crittografia end-to-end di WhatsApp protegge il messaggio all'interno di WhatsApp. Quando scegli di condividere una copia con un'altra app, quell'app elabora la copia secondo la propria informativa sulla privacy, quindi condividi solo ciò con cui ti senti a tuo agio.",
      },
      {
        q: "Serve un account per usare ReplyLingo?",
        a: "No. Puoi continuare come ospite. Se accedi con Apple o Google, ReplyLingo conserva i tuoi dati di accesso di base; gli ospiti non ne hanno.",
      },
      {
        q: "Come cancello i miei dati da ReplyLingo?",
        a: "Cancella la cronologia dentro l'app, oppure svuota i dati dell'app o disinstallala, per eliminare tutto ciò che è salvato sul tuo telefono. Poiché non esiste una copia su server di audio, trascrizioni o traduzioni, non c'è nulla del genere da cancellare. Per eliminare l'account, segui i passaggi dell'informativa sulla privacy.",
      },
      {
        q: "ReplyLingo funziona offline?",
        a: "Non per tradurre o registrare, perché l'elaborazione avviene online. Puoi aprire la schermata Cronologia anche offline e riascoltare le traduzioni passate, perché sono salvate sul tuo telefono.",
      },
    ],
  },
]);
