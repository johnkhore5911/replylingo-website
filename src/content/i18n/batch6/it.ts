import type { LocalizedPage } from "../types";
import { languagesPage, N, V } from "./build";

const G1 = "tradurre-messaggio-vocale-whatsapp";

export const itBatch6: LocalizedPage[] = [
  {
    slug: "prezzi",
    enPath: "/pricing",
    navLabel: "Prezzi e prova gratuita",
    title: "Prezzi ReplyLingo: crediti gratis e prova di 3 giorni",
    description:
      "ReplyLingo è gratis per iniziare, con 3 crediti. Pro parte con 3 giorni di prova, poi piano mensile o annuale. Il prezzo varia da paese a paese.",
    h1: "Prezzi di ReplyLingo: crediti gratis, prova gratuita e piani",
    subtitle:
      "Cosa è gratis, cosa aggiunge Pro, come funziona la prova di 3 giorni e come disdire. Senza sorprese.",
    lastUpdated: "Ultimo aggiornamento: novembre 2026",
    note: "Qui non indichiamo cifre di proposito: il prezzo varia da paese a paese e l'app lo mostra sempre prima dell'abbonamento.",
    published: "2026-11-02",
    modified: "2026-11-02",
    sections: [
      {
        title: "La risposta breve",
        paragraphs: [
          "ReplyLingo è gratis per iniziare: appena lo installi hai 3 crediti gratuiti e non serve inserire una carta. Per continuare a tradurre senza limiti c'è ReplyLingo Pro, un abbonamento mensile o annuale che parte con 3 giorni di prova gratuita se ne hai diritto. Il prezzo varia da paese a paese ed è mostrato nell'app prima di abbonarti.",
        ],
      },
      {
        title: "Cosa è gratis",
        paragraphs: [
          "Tutti iniziano con 3 crediti gratuiti. Sono una dotazione una tantum, non si rinnovano ogni mese, e puoi usarli come ospite o con il tuo account Google o Apple.",
        ],
        bullets: [
          "Un vocale che condividi con ReplyLingo costa mezzo credito, quindi con i crediti gratuiti traduci fino a 6 vocali.",
          "Una risposta che registri costa un credito, perché viene tradotta e letta nella lingua dell'altra persona.",
          "I crediti gratuiti includono tutto: riconoscimento della lingua, trascrizione, traduzione, traduzione a voce e risposta vocale.",
        ],
      },
      {
        title: "ReplyLingo Pro: prova gratuita, piano mensile e annuale",
        paragraphs: [
          "Pro toglie il limite di crediti, così traduci e rispondi quanto vuoi. I piani sono due e li addebitano App Store o Google Play:",
        ],
        bullets: [
          "Mensile: addebito ogni mese. È la scelta più flessibile se ti serve solo per un periodo.",
          "Annuale: addebito una volta l'anno. L'app mostra l'equivalente mensile e il risparmio rispetto al pagamento mese per mese.",
          "Prova gratuita di 3 giorni: quando avvii Pro, i nuovi abbonati idonei hanno 3 giorni di accesso completo prima del primo addebito. L'app mostra la data esatta di fine prova e il prezzo che si applica dopo.",
        ],
      },
      {
        title: "Perché il prezzo cambia da paese a paese",
        paragraphs: [
          "Apple e Google fissano il prezzo di ogni abbonamento nella valuta di ciascun paese, imposte locali comprese. Per questo qui non c'è una cifra: il prezzo sulla schermata di abbonamento dell'app è quello che ti verrà addebitato, con il periodo di fatturazione, prima che tu confermi qualsiasi cosa.",
        ],
      },
      {
        title: "Come disdire e cosa succede dopo",
        numbered: true,
        bullets: [
          "iPhone: apri Impostazioni, tocca il tuo nome, poi Abbonamenti, scegli ReplyLingo e tocca Annulla abbonamento.",
          "Android: apri Google Play, tocca la foto del profilo, poi Pagamenti e abbonamenti > Abbonamenti, scegli ReplyLingo e tocca Annulla abbonamento.",
          "Per non essere addebitato dopo la prova, disdici prima della data di fine mostrata nell'app. Se disdici durante la prova, mantieni Pro fino alla scadenza.",
        ],
        paragraphs: [
          "Pagamenti e rimborsi sono gestiti da Apple o Google, non direttamente da ReplyLingo: la richiesta di rimborso va fatta allo store in cui hai acquistato. Eliminare l'app non annulla l'abbonamento.",
        ],
      },
      {
        title: "Gratis e Pro in breve",
        paragraphs: [
          "Gratis: 3 crediti in tutto, nessun dato di pagamento, tutte le funzioni. Pro: nessun limite di crediti, 3 giorni di prova se idoneo, poi piano mensile o annuale, disdicibile in qualsiasi momento dalle impostazioni dello store. Nel piano gratuito, la risposta che registri termina con una breve firma parlata di ReplyLingo; Pro la toglie.",
        ],
      },
    ],
    faqs: [
      {
        q: "ReplyLingo è gratis?",
        a: "Per iniziare sì: 3 crediti gratuiti senza dati di pagamento, abbastanza per provarlo con vocali veri. Pro toglie il limite.",
      },
      {
        q: "Quanto costa ReplyLingo Pro?",
        a: "Dipende dal paese. Apple e Google fissano il prezzo nella valuta locale e l'app mostra il prezzo esatto del piano mensile e di quello annuale prima che tu ti abboni.",
      },
      {
        q: "C'è una prova gratuita?",
        a: "Sì. I nuovi abbonati idonei hanno 3 giorni di prova gratuita di Pro. L'app indica quando finisce e quale prezzo si applica dopo; se disdici dalle impostazioni dello store prima della fine, non paghi nulla.",
      },
      {
        q: "Meglio il piano mensile o quello annuale?",
        a: "Il mensile va bene per un periodo breve o per provare. L'annuale conviene se lo usi spesso, perché l'app mostra un equivalente mensile più basso e il risparmio.",
      },
      {
        q: "I crediti gratuiti scadono o si rinnovano?",
        a: "Sono una dotazione una tantum e non si rinnovano. Quando finiscono, l'app ti propone Pro.",
      },
      {
        q: "Come annullo la prova o l'abbonamento?",
        a: "Dalle impostazioni del telefono: Impostazioni > il tuo nome > Abbonamenti su iPhone, oppure Google Play > Pagamenti e abbonamenti > Abbonamenti su Android. Annulla prima della fine della prova per evitare il primo addebito.",
      },
      {
        q: "Posso avere un rimborso?",
        a: "I pagamenti sono gestiti da Apple o Google, quindi il rimborso si chiede a loro. ReplyLingo non può rimborsare direttamente un acquisto fatto nello store.",
      },
    ],
    related: ["domande-frequenti", "lingue-supportate", G1],
  },
  languagesPage({
    slug: "lingue-supportate",
    navLabel: "Lingue supportate",
    title: "Lingue di ReplyLingo: elenco completo per area",
    description: `L'elenco completo delle ${N} lingue di ReplyLingo per area geografica: dallo spagnolo e l'arabo all'hindi, al punjabi, all'ucraino e allo swahili.`,
    h1: "Le lingue supportate da ReplyLingo",
    subtitle: `Tutte le ${N} lingue che puoi scegliere nell'app, divise per area geografica.`,
    lastUpdated: "Ultimo aggiornamento: novembre 2026",
    howTitle: "Come funzionano le lingue in ReplyLingo",
    howBullets: [
      `L'elenco di ReplyLingo conta ${N} lingue e puoi sceglierne una qualsiasi come tua lingua o come lingua della risposta. La lingua di un vocale ricevuto viene riconosciuta da sola, non devi mai indicarla.`,
      "Scegli la lingua in cui leggere e ascoltare le traduzioni: nelle impostazioni dell'app, nella versione italiana, si chiama «Lingua di traduzione preferita».",
      "Quando rispondi, parli nella tua lingua e ReplyLingo la traduce e la pronuncia nella lingua di chi ti ha scritto, già riconosciuta.",
      `La risposta parlata è disponibile in ${V} lingue; per le altre ${N - V} ricevi la traduzione scritta («Solo risposta testuale» nell'app).`,
      "Le lingue con poche risorse hanno una piccola etichetta «Beta» nell'app: trascrizione e traduzione possono essere meno precise.",
      "La precisione è migliore per le lingue molto parlate e con audio chiaro, e varia per le lingue meno comuni e per accenti o dialetti molto marcati.",
    ],
    textOnlyLabel: "Solo testo:",
    regionTitles: {
      europe: "Europa",
      middleEast: "Medio Oriente",
      southAsia: "Asia meridionale",
      eastAsia: "Asia orientale",
      southeastAsia: "Sud-est asiatico",
      africa: "Africa",
      centralAsia: "Asia centrale",
      americasOceania: "Americhe e Oceania",
    },
    otherTitle: "E le lingue che non sono nell'elenco?",
    otherParagraphs: [
      "L'elenco qui sopra è quello che puoi selezionare nell'app. I vocali ricevuti vengono riconosciuti automaticamente e a volte possono essere in altre lingue o varianti regionali, ma non è garantito: prova con un vocale vero usando i tuoi 3 crediti gratuiti prima di fidarti.",
      "I menu e i pulsanti dell'app sono tradotti in 20 lingue, un insieme più piccolo di quello delle lingue vocali qui sopra.",
    ],
    faqs: [
      {
        q: "Quante lingue supporta ReplyLingo?",
        a: `Il selettore delle lingue dell'app ne elenca ${N}. I vocali ricevuti vengono riconosciuti in automatico e anche alcune lingue fuori elenco potrebbero funzionare.`,
      },
      {
        q: "Devo scegliere la lingua del messaggio vocale?",
        a: "No. ReplyLingo riconosce da solo la lingua parlata. Scegli solo la lingua in cui vuoi leggere e ascoltare.",
      },
      {
        q: "Sono supportati hindi e punjabi?",
        a: "Sì. Hindi, punjabi, bengalese, gujarati, marathi, tamil, telugu, kannada, malayalam e urdu sono nell'elenco.",
      },
      {
        q: "Tutte le lingue vengono lette ad alta voce?",
        a: `Non tutte. La risposta parlata è disponibile in ${V} lingue; per le altre ${N - V} ricevi la traduzione scritta.`,
      },
      {
        q: "L'arabo è supportato, anche nei dialetti?",
        a: "L'arabo è nell'elenco. I dialetti sono più difficili per qualsiasi sistema di riconoscimento vocale, quindi i risultati variano e conviene ricontrollare nomi e numeri.",
      },
    ],
    related: ["prezzi", "domande-frequenti", G1],
  }),
  {
    slug: "domande-frequenti",
    enPath: "/faq",
    navLabel: "Domande frequenti",
    title: "FAQ ReplyLingo: prezzo, privacy, app, precisione",
    description:
      "20 risposte su ReplyLingo: è gratis, privacy, app compatibili, precisione, uso offline, rimborsi e come condividere un vocale su iPhone o Android.",
    h1: "Domande frequenti su ReplyLingo: 20 risposte",
    subtitle: "Prezzo, privacy, app compatibili, precisione e come condividere un vocale.",
    lastUpdated: "Ultimo aggiornamento: novembre 2026",
    published: "2026-11-02",
    modified: "2026-11-02",
    sections: [
      {
        title: "La risposta breve",
        paragraphs: [
          "ReplyLingo è un'app per iPhone e Android che traduce i messaggi vocali: condividi il vocale da WhatsApp, Telegram o un'altra app, e lei lo trascrive, lo traduce e lo legge ad alta voce nella tua lingua, poi traduce la tua risposta registrata nella lingua di chi ti ha scritto. È gratis per iniziare, con 3 crediti e senza dati di pagamento.",
        ],
      },
      {
        title: "Come condividere un vocale con ReplyLingo",
        numbered: true,
        bullets: [
          "Installa ReplyLingo da App Store o Google Play e continua come ospite.",
          "In WhatsApp o Telegram, tieni premuto il messaggio vocale.",
          "Tocca Condividi (su iPhone può comparire prima Inoltra, poi l'icona di condivisione).",
          "Scegli ReplyLingo nel menu di condivisione. Su Android l'app compare nel menu di condivisione per l'audio.",
          "Aspetta qualche secondo, poi leggi e ascolta la traduzione. Con «Mostra originale» vedi il testo nella lingua parlata.",
        ],
      },
      {
        title: "Per approfondire",
        paragraphs: [
          "I costi sono spiegati nella pagina dei prezzi, l'elenco completo delle lingue in quella delle lingue, e la guida passo passo include gli screenshot.",
        ],
      },
    ],
    faqs: [
      {
        q: "Cos'è ReplyLingo?",
        a: "ReplyLingo è un'app per iPhone e Android che traduce i messaggi vocali. Trascrive un vocale, lo traduce nella tua lingua, lo legge ad alta voce e ti lascia rispondere a voce nella lingua di chi lo ha inviato.",
      },
      {
        q: "ReplyLingo è gratis?",
        a: "Per iniziare sì: 3 crediti gratuiti senza dati di pagamento. Un vocale condiviso costa mezzo credito, una risposta registrata un credito. Pro toglie il limite.",
      },
      {
        q: "C'è una prova gratuita?",
        a: "Sì. I nuovi abbonati Pro idonei hanno 3 giorni di prova gratuita. L'app mostra quando finisce e quale prezzo si applica dopo.",
      },
      {
        q: "Quanto costa Pro?",
        a: "Il prezzo varia da paese a paese ed è mostrato nell'app, per il piano mensile e per quello annuale, prima di abbonarti.",
      },
      {
        q: "Come annullo la prova gratuita o l'abbonamento?",
        a: "Dalle impostazioni dello store: Impostazioni > il tuo nome > Abbonamenti su iPhone, oppure Google Play > Pagamenti e abbonamenti > Abbonamenti su Android. Annulla prima della fine della prova per non essere addebitato.",
      },
      {
        q: "Posso chiedere un rimborso?",
        a: "I pagamenti passano da Apple o Google, quindi il rimborso si chiede allo store in cui hai acquistato. ReplyLingo non può rimborsare direttamente un acquisto dello store.",
      },
      {
        q: "Con quali app funziona ReplyLingo?",
        a: "Con qualsiasi app che permetta di condividere un file audio: WhatsApp, Telegram, Signal, Messenger, Instagram, iMessage, Viber e altre. È pensata soprattutto per i vocali di WhatsApp.",
      },
      {
        q: "Come condivido un vocale su iPhone?",
        a: "Tieni premuto il messaggio vocale in WhatsApp o Telegram, tocca Condividi o Inoltra e scegli ReplyLingo nel menu di condivisione. Per un messaggio audio di iMessage, tocca prima Conserva così non scade.",
      },
      {
        q: "Come condivido un vocale su Android?",
        a: "Tieni premuto il messaggio vocale, tocca Condividi e scegli ReplyLingo nel menu di condivisione di Android. ReplyLingo accetta i file audio condivisi da altre app.",
      },
      {
        q: "Quali lingue sono supportate?",
        a: `L'elenco delle lingue dell'app ne conta ${N}, tra cui spagnolo, arabo, hindi, punjabi, russo, ucraino, cinese e swahili. L'elenco completo è nella pagina delle lingue.`,
      },
      {
        q: "Devo sapere in che lingua è il vocale?",
        a: "No. ReplyLingo riconosce automaticamente la lingua parlata.",
      },
      {
        q: "Quanto è precisa la traduzione?",
        a: "È buona con voce chiara nelle lingue più parlate. Rumore, musica, più persone che parlano insieme e dialetti marcati riducono la precisione, e gli errori più frequenti riguardano nomi, numeri e indirizzi. Ricontrolla le cose importanti, come soldi, salute o questioni legali.",
      },
      {
        q: "Funziona offline?",
        a: "No. Tradurre e registrare richiedono una connessione, perché l'elaborazione avviene online. Puoi però aprire la Cronologia offline e riascoltare le traduzioni salvate sul dispositivo.",
      },
      {
        q: "I miei dati sono privati?",
        a: "Audio e testo vengono inviati tramite connessione sicura a fornitori di IA (OpenAI e, per la voce, Google Cloud) solo per eseguire la traduzione richiesta. ReplyLingo non conserva su un server una copia della cronologia delle tue conversazioni: resta sul tuo dispositivo. I dettagli sono nell'informativa sulla privacy.",
      },
      {
        q: "Serve un account?",
        a: "No. Puoi continuare come ospite oppure accedere con Google o Apple. Puoi eliminare l'account dall'app o dalla pagina dedicata all'eliminazione dell'account.",
      },
      {
        q: "Quanto può durare un messaggio vocale?",
        a: "Fino a circa 3 minuti funziona meglio. Per i messaggi più lunghi vengono tradotti i primi 3 minuti e l'app te lo segnala.",
      },
      {
        q: "Posso rispondere a voce nella lingua dell'altra persona?",
        a: "Sì. Registri la risposta nella tua lingua, ascolti l'anteprima e ReplyLingo la rimanda come vocale nella lingua di chi ti ha scritto. La voce è sintetica, non la tua.",
      },
      {
        q: "Posso leggere il testo di un vocale?",
        a: "Sì. Ricevi la traduzione scritta, «Mostra originale» mostra la trascrizione nella lingua parlata e dalla Cronologia puoi copiare la trascrizione.",
      },
      {
        q: "Traduce le chiamate in tempo reale?",
        a: "No. ReplyLingo è pensata per messaggi vocali e file audio che condividi o registri, uno alla volta, non per le chiamate dal vivo.",
      },
      {
        q: "WhatsApp può tradurre i vocali da solo?",
        a: "No. WhatsApp traduce i messaggi di testo e può trascrivere alcuni vocali nella stessa lingua, ma non traduce l'audio. Condividere il vocale con ReplyLingo colma questa lacuna.",
      },
    ],
    related: ["prezzi", "lingue-supportate", G1],
  },
];
