import type { LocalizedPage } from "../types";

// Batch 7 (Italian): voice translator, multilingual voicemail greeting, WhatLingo alternative.
// In-app labels ("Registra", "Mostra originale") come from ReplyLingo-Mobile/src/locales/it/common.json.

const U = "Aggiornato: novembre 2026";

export const itBatch7: LocalizedPage[] = [
  {
    slug: "traduttore-vocale",
    enPath: "/voice-translator-app",
    navLabel: "Traduttore vocale: traduci i vocali e rispondi a voce",
    title: "Traduttore vocale: app per vocali in 100+ lingue",
    description:
      "Traduttore vocale per iPhone e Android: traduce un vocale nella tua lingua e risponde a voce nella sua. 100+ lingue, 3 traduzioni gratuite a settimana.",
    h1: "Traduttore vocale: capisci un vocale e rispondi nella sua lingua",
    subtitle:
      "Un traduttore vocale che lavora sui vocali che ricevi già: ascolta, traduce, legge il risultato ad alta voce e pronuncia la tua risposta nella lingua dell’altro.",
    lastUpdated: U,
    published: "2026-11-06",
    modified: "2026-11-06",
    howTo: {
      name: "Come usare un traduttore vocale con un messaggio vocale",
      steps: [
        "Installa ReplyLingo da App Store o Google Play e continua come ospite.",
        "Nella chat, tieni premuto il vocale, tocca Condividi e scegli ReplyLingo.",
        "Leggi la trascrizione e ascolta la traduzione nella tua lingua.",
        "Registra la risposta nella tua lingua e ascolta l’anteprima tradotta.",
        "Invia il vocale tradotto nella stessa chat dal menu di condivisione.",
      ],
    },
    sections: [
      {
        title: "La risposta in breve",
        paragraphs: [
          "ReplyLingo è un traduttore vocale per iPhone e Android: condividi un vocale con l’app e in pochi secondi lo leggi e lo ascolti nella tua lingua. Poi registri la risposta nella tua lingua e l’app la pronuncia in quella dell’altro; traduce in oltre 100 lingue e la risposta parlata è disponibile in 55.",
        ],
      },
      {
        title: "Come si usa, passo dopo passo",
        numbered: true,
        bullets: [
          "Installa ReplyLingo da App Store o Google Play. Puoi continuare come ospite.",
          "In WhatsApp o in un’altra chat, tieni premuto il vocale, tocca Condividi e scegli ReplyLingo.",
          "L’app riconosce la lingua parlata. Leggi la trascrizione e ascolta la traduzione; con Mostra originale vedi il testo com’è stato detto.",
          "Registra la risposta in modo naturale, senza parlare piano né semplificare.",
          "Ascolta l’anteprima della voce tradotta e mandala in chat da Condividi.",
          "Per iniziare tu la conversazione, apri la scheda Registra, scegli la lingua del destinatario e parla.",
        ],
      },
      {
        title: "Cosa copre e cosa no",
        table: {
          headers: ["Vuoi…", "ReplyLingo", "Alternativa comune"],
          minWidth: "34rem",
          rows: [
            ["Capire un vocale ricevuto", "Sì, lo condividi con l’app", "Trascriverlo a mano e usare un traduttore di testo"],
            ["Rispondere con un vocale", "Sì, nella lingua del mittente (voce in 55 lingue)", "Rispondere per iscritto"],
            ["Interpretare una conversazione dal vivo", "Non è il suo scopo", "La modalità conversazione di un traduttore generico"],
            ["Tradurre una telefonata in tempo reale", "No", "Non supportato da ReplyLingo"],
          ],
        },
      },
      {
        title: "Limiti da conoscere",
        bullets: [
          "La voce della traduzione è sintetica: non è una registrazione della tua voce.",
          "Funziona meglio con vocali fino a circa tre minuti; se sono più lunghi si traducono i primi tre.",
          "Il rumore di fondo riduce la precisione. Controlla nomi, numeri e indirizzi.",
          "Per tradurre e registrare serve la connessione; la Cronologia si riascolta anche offline.",
        ],
        links: [
          { href: "/it/prezzi", label: "Prezzi e prova gratuita" },
          { href: "/it/lingue-supportate", label: "Lingue supportate" },
        ],
      },
    ],
    faqs: [
      {
        q: "Qual è il miglior traduttore vocale per i vocali di WhatsApp?",
        a: "Dipende da ciò che ti serve. Per capire un vocale ricevuto e rispondere con un vocale nella lingua del mittente, ReplyLingo è pensato proprio per questo. Per interpretare una conversazione dal vivo è meglio un traduttore generico con modalità conversazione.",
      },
      {
        q: "Può tradurre la mia voce mentre parlo?",
        a: "Traduce un messaggio registrato: parli, ti fermi e ricevi il vocale tradotto da ascoltare e inviare. Non è un interprete per una conversazione che sta avvenendo in quel momento.",
      },
      {
        q: "L’altra persona deve avere l’app?",
        a: "No. Riceve un normale vocale nella sua lingua nella chat che già usa. Solo tu hai bisogno di ReplyLingo.",
      },
      {
        q: "È gratis?",
        a: "Puoi iniziare gratis con 3 traduzioni gratuite che si rinnovano ogni settimana. L’abbonamento Pro toglie il limite e i nuovi abbonati hanno 3 giorni di prova gratuita; il prezzo attuale è mostrato nell’app.",
      },
    ],
    related: ["come-tradurre-un-messaggio-vocale", "rispondere-a-un-vocale-in-un-altra-lingua", "tradurre-messaggio-vocale-whatsapp"],
  },
  {
    slug: "messaggio-segreteria-telefonica-multilingue",
    enPath: "/multilingual-voicemail-greeting",
    navLabel: "Messaggio di segreteria telefonica multilingue",
    title: "Messaggio di segreteria multilingue — ReplyLingo",
    description:
      "Come creare un messaggio di segreteria telefonica in più lingue: lo registri nella tua, scegli la lingua e ottieni l’audio tradotto.",
    h1: "Come creare un messaggio di segreteria telefonica multilingue",
    subtitle:
      "Tu parli solo la tua lingua. ReplyLingo trasforma il messaggio in un audio in ogni lingua scelta, pronto da condividere.",
    lastUpdated: U,
    published: "2026-11-06",
    modified: "2026-11-06",
    howTo: {
      name: "Come creare un messaggio di segreteria in più lingue",
      steps: [
        "Scrivi il messaggio nella tua lingua: chi sei, quando richiami, un altro contatto.",
        "Apri la scheda Registra di ReplyLingo e scegli la prima lingua di destinazione.",
        "Registra il messaggio nella tua lingua e ascolta l’anteprima tradotta.",
        "Condividi l’audio in un posto dove conservarlo, come File o la posta.",
        "Ripeti per ogni lingua, poi verifica come il tuo operatore o centralino accetta un messaggio di benvenuto.",
      ],
    },
    sections: [
      {
        title: "La risposta in breve",
        paragraphs: [
          "Per avere un messaggio di segreteria in più lingue, registra il testo nella tua lingua nella scheda Registra di ReplyLingo, scegli la lingua di destinazione e ascolta l’audio tradotto; poi ripeti con la lingua successiva e condividi ogni file. L’app crea l’audio, ma poterlo caricare come messaggio di segreteria dipende dal tuo operatore o dal tuo centralino.",
        ],
      },
      {
        title: "Cosa si può fare e cosa no",
        bullets: [
          "Ottieni il messaggio parlato nelle lingue con risposta vocale (55), senza doverle parlare.",
          "Registri sempre nella tua lingua: una registrazione non viene riusata per più lingue. Scegli la lingua, registra e ripeti per la successiva.",
          "ReplyLingo non modifica la tua segreteria. Alcuni operatori e centralini accettano un file audio, altri solo la registrazione via telefono.",
          "La voce è sintetica, non è la tua.",
        ],
      },
      {
        title: "Passo dopo passo",
        numbered: true,
        bullets: [
          "Scrivi un messaggio breve: nome o attività, quando richiami, cosa fare dopo. Un testo corto si traduce più pulito.",
          "In ReplyLingo apri Registra e scegli nel selettore la lingua della prima versione.",
          "Tocca per iniziare a registrare e leggi il messaggio a ritmo normale nella tua lingua.",
          "Attendi qualche secondo e ascolta l’anteprima della voce tradotta.",
          "Se qualcosa suona male, registra di nuovo. Riascolta numeri e nomi.",
          "Condividi l’audio su File, per e-mail o in un’altra app per conservarlo, e passa alla lingua successiva.",
        ],
      },
      {
        title: "Metterlo sulla segreteria",
        paragraphs: [
          "Controlla prima le impostazioni della segreteria del tuo operatore o del centralino. Se accettano un file audio, usa quello salvato. Se registrano solo da telefono, ReplyLingo non può caricarlo al posto tuo: chiedi al fornitore se esiste l’opzione file.",
          "Un solo messaggio che dica più lingue di seguito richiederebbe di unire gli audio in un unico file, cosa che ReplyLingo non fa. Alcuni centralini offrono un messaggio per lingua o un menu delle lingue.",
        ],
        links: [
          { href: "/it/traduttore-vocale", label: "Traduttore vocale: come funziona" },
          { href: "/it/lingue-supportate", label: "Lingue supportate" },
        ],
      },
    ],
    faqs: [
      {
        q: "Posso registrare il messaggio una volta e averlo in altre lingue?",
        a: "Registri nella tua lingua ogni volta. Per ogni lingua in più la scegli in Registra, dici lo stesso messaggio e ricevi l’audio tradotto. Non devi mai parlare le altre lingue.",
      },
      {
        q: "ReplyLingo modifica la mia segreteria?",
        a: "No. Genera l’audio. Poterlo usare come messaggio di benvenuto dipende da ciò che accetta il tuo operatore o centralino.",
      },
      {
        q: "In quali lingue può parlare il messaggio?",
        a: "ReplyLingo traduce in oltre 100 lingue e la voce è disponibile in 55. Per le altre ottieni solo il testo tradotto.",
      },
      {
        q: "È gratis?",
        a: "Puoi provarlo con 3 traduzioni gratuite che si rinnovano ogni settimana. L’abbonamento Pro toglie il limite e i nuovi abbonati hanno 3 giorni di prova gratuita.",
      },
    ],
    related: ["traduttore-vocale", "rispondere-a-un-vocale-in-un-altra-lingua", "lingue-supportate"],
  },
  {
    slug: "alternativa-a-whatlingo",
    enPath: "/whatlingo-alternative",
    navLabel: "Alternativa a WhatLingo",
    title: "Alternativa a WhatLingo: ReplyLingo per i vocali",
    description:
      "Cerchi un’alternativa a WhatLingo? Confronto onesto: cosa fa ciascuna app con i vocali, come si risponde e quanto dura la prova gratuita.",
    h1: "Alternativa a WhatLingo: quando conviene ReplyLingo",
    subtitle:
      "Entrambe le app aiutano con WhatsApp in un’altra lingua. Cambia il modo di rispondere, ed è questo che decide la scelta.",
    lastUpdated: U,
    note: "I dati sul concorrente vengono dal nostro confronto di ottobre 2026 e potrebbero essere cambiati. Controlla su App Store.",
    published: "2026-11-06",
    modified: "2026-11-06",
    sections: [
      {
        title: "La risposta in breve",
        paragraphs: [
          "ReplyLingo è un’alternativa a WhatLingo se vuoi rispondere a un vocale con un vocale: registri nella tua lingua e l’app lo dice nella sua. WhatLingo è un’app di traduzione per chat e, secondo il nostro confronto di ottobre 2026, le risposte si scrivono; se leggi e scrivi soprattutto, potrebbe andarti meglio.",
        ],
      },
      {
        title: "Uno accanto all’altro",
        table: {
          headers: ["", "ReplyLingo", "WhatLingo"],
          minWidth: "36rem",
          rows: [
            ["Ideale per", "Vocali in entrambe le direzioni", "Tradurre chat scrivendo"],
            ["Traduce i vocali ricevuti", "Sì", "Sì"],
            ["Risposta vocale nella sua lingua", "Sì (voce in 55 lingue)", "No, le risposte si scrivono"],
            ["Lingue", "Traduce in oltre 100", "Vedi la scheda su App Store"],
            ["Prova gratuita", "3 giorni per i nuovi abbonati, più 3 traduzioni gratuite che si rinnovano ogni settimana", "7 giorni (ottobre 2026)"],
          ],
        },
      },
      {
        title: "Chi dovrebbe scegliere cosa",
        bullets: [
          "ReplyLingo, se famiglia, partner o colleghi ti mandano vocali e vuoi rispondere a voce nella loro lingua.",
          "WhatLingo, se leggi e scrivi soprattutto e vuoi tradurre i messaggi della chat.",
          "Nel dubbio, prova entrambe: hanno tutte e due un modo gratuito per iniziare.",
        ],
      },
      {
        title: "I limiti di ReplyLingo",
        bullets: [
          "Gestisce messaggi vocali registrati, non telefonate in diretta.",
          "La risposta parlata usa una voce sintetica, non la tua.",
          "Pro è a pagamento dopo la prova; il prezzo attuale è mostrato nell’app.",
        ],
        links: [
          { href: "/replylingo-vs-whatlingo-vs-transcriber-for-whatsapp", label: "Confronto completo: ReplyLingo, WhatLingo, Transcriber e Owll (in inglese)" },
          { href: "/it/migliore-app-tradurre-vocali-whatsapp", label: "La migliore app per tradurre i vocali WhatsApp" },
        ],
      },
    ],
    faqs: [
      {
        q: "Qual è una buona alternativa a WhatLingo?",
        a: "Per rispondere con un vocale, ReplyLingo: registri nella tua lingua e l’app lo dice nella sua. Per tradurre chat scrivendo, WhatLingo può restare la scelta migliore.",
      },
      {
        q: "WhatLingo risponde con un vocale?",
        a: "Nel nostro confronto di ottobre 2026 le risposte di WhatLingo erano scritte. Controlla la sua scheda su App Store per le funzioni attuali.",
      },
      {
        q: "ReplyLingo costa meno di WhatLingo?",
        a: "Qui non indichiamo prezzi perché cambiano per paese e piano. Ogni app mostra il proprio su App Store prima dell’abbonamento.",
      },
      {
        q: "Funziona con WhatsApp?",
        a: "Sì. Tieni premuto un vocale di WhatsApp, tocca Condividi e scegli ReplyLingo. Va bene anche con Telegram e con qualsiasi app che condivida un file audio.",
      },
    ],
    related: ["traduttore-vocale", "rispondere-a-un-vocale-in-un-altra-lingua", "migliore-app-tradurre-vocali-whatsapp"],
  },
];
