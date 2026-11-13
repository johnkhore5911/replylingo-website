import type { LocalizedPage } from "../types";

// SEO batch 2 (ottobre 2026): pagine per piattaforma e versioni locali di tre guide inglesi.
// Scritte in modo nativo, non tradotte parola per parola.
const WA = "/it/tradurre-messaggio-vocale-whatsapp";
const REPLY = "/it/rispondere-a-un-vocale-in-un-altra-lingua";
const links = (...extra: { href: string; label: string }[]) => [
  { href: WA, label: "Come tradurre un messaggio vocale di WhatsApp" },
  { href: REPLY, label: "Come rispondere a un vocale in un'altra lingua" },
  ...extra,
];

export const itBatch2: LocalizedPage[] = [
  {
    slug: "tradurre-vocale-instagram",
    enPath: "/translate-instagram-voice-message",
    navLabel: "Come tradurre un vocale di Instagram",
    title: "Tradurre un vocale di Instagram (DM) — ReplyLingo",
    description:
      "Instagram trascrive il vocale ma non lo traduce. Cosa funziona davvero e come tradurre un messaggio vocale di Instagram con ReplyLingo.",
    h1: "Come tradurre un vocale di Instagram",
    subtitle:
      "Instagram può mostrare il testo di un vocale nei messaggi diretti, ma solo nella lingua parlata. Ecco cosa offre l'app e come ottenere una traduzione.",
    lastUpdated: "Ultimo aggiornamento: ottobre 2026",
    note: "Dal Centro assistenza di Instagram, consultato a ottobre 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Come tradurre un vocale di Instagram con ReplyLingo",
      steps: [
        "Installa ReplyLingo dall'App Store o da Google Play e continua come ospite.",
        "Chiedi a chi te l'ha mandato di reinviare il vocale su WhatsApp o Telegram, oppure riproducilo su Instagram a volume alto.",
        "Se lo riproduci, registralo in una stanza silenziosa con Memo Vocali su iPhone o con il registratore di Android.",
        "Apri il messaggio o la registrazione, tocca Condividi e scegli ReplyLingo.",
        "Leggi la traduzione, ascoltala nella tua lingua e, se vuoi, registra la risposta.",
      ],
    },
    sections: [
      {
        title: "Risposta breve",
        paragraphs: [
          "Sì, con un giro in più. Instagram non traduce i vocali e nel suo Centro assistenza non c'è un pulsante per salvare o condividere un vocale ricevuto, quindi ReplyLingo deve ricevere l'audio come file. Fatti rimandare il vocale su WhatsApp o Telegram, oppure registralo con il registratore del telefono mentre viene riprodotto e condividi quella registrazione.",
        ],
      },
      {
        title: "Cosa fa Instagram con i vocali",
        bullets: [
          "Trascrizione: sotto il vocale c'è un pulsante di trascrizione (nella versione inglese «View transcription»). Mostra il testo nella stessa lingua parlata.",
          "Traduzione: l'opzione di traduzione (tieni premuto un messaggio) è descritta da Instagram per i messaggi di testo, su iPhone e Android. Dei vocali non si dice nulla.",
          "Salvare o condividere: nel Centro assistenza non abbiamo trovato un modo per salvare un vocale ricevuto o inviarlo a un'altra app. Le estensioni del browser e i «downloader» trovati online non sono funzioni di Instagram, quindi non li consigliamo.",
        ],
      },
      {
        title: "Su iPhone: registra il vocale mentre viene riprodotto",
        numbered: true,
        bullets: [
          "Apri la chat di Instagram e riproduci il vocale a volume alto.",
          "Registralo con l'app Memo Vocali (Voice Memos), in una stanza silenziosa, con l'iPhone vicino all'altoparlante.",
          "In Memo Vocali tocca la registrazione, poi il pulsante Altro e Condividi.",
          "Scegli ReplyLingo e attendi qualche secondo: vedrai testo e traduzione.",
        ],
      },
      {
        title: "Su Android: registra il vocale mentre viene riprodotto",
        numbered: true,
        bullets: [
          "Riproduci il vocale in Instagram a volume alto.",
          "Registralo in un posto tranquillo con il registratore del telefono, come Google Recorder o Samsung Voice Recorder, oppure con un secondo telefono.",
          "Tieni premuta la registrazione e tocca Condividi (in Google Recorder: Condividi file, poi Audio).",
          "Scegli ReplyLingo: la traduzione arriva in pochi secondi.",
        ],
      },
      {
        title: "La via più semplice: fatti rimandare il vocale",
        paragraphs: [
          "Se la persona usa anche WhatsApp o Telegram, chiedile lo stesso messaggio lì. Basta tenere premuto il vocale, toccare Condividi e scegliere ReplyLingo, e la qualità è migliore di una registrazione fatta dall'altoparlante.",
        ],
      },
      {
        title: "Cosa non risolve",
        bullets: [
          "Una registrazione dall'altoparlante cattura i rumori della stanza, quindi nomi, numeri e indirizzi possono venire storpiati. Conferma i dettagli importanti con chi ha inviato il vocale.",
          "ReplyLingo funziona meglio con vocali di circa tre minuti. Un file più lungo viene tagliato a tre minuti o rifiutato, a seconda del formato.",
          "La trascrizione di Instagram, senza traduzione, non ti aiuta se non leggi quella lingua.",
          "Registra solo conversazioni a cui partecipi e non diffondere i vocali di altri.",
        ],
      },
      {
        title: "Dopo la traduzione",
        paragraphs: [
          "Quando hai capito il messaggio, rispondi a voce nella tua lingua e rimanda la traduzione.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Instagram può tradurre un messaggio vocale?",
        a: "Non abbiamo trovato una funzione del genere. L'opzione di traduzione è descritta per i messaggi di testo; per i vocali Instagram offre una trascrizione nella lingua originale.",
      },
      {
        q: "Instagram trascrive i vocali?",
        a: "Sì. Sotto il vocale compare un pulsante di trascrizione. Il testo è nella stessa lingua dell'audio e il Centro assistenza non elenca le lingue supportate.",
      },
      {
        q: "Posso scaricare o salvare un vocale di Instagram?",
        a: "Il Centro assistenza di Instagram non descrive questa opzione per i messaggi ricevuti. La strada più sicura è chiedere al mittente di inviarlo su WhatsApp o Telegram.",
      },
      {
        q: "Basta registrare il vocale dall'altoparlante?",
        a: "Di solito sì, se sei in un luogo silenzioso e vicino alla fonte. La precisione è inferiore rispetto a un file condiviso direttamente.",
      },
      {
        q: "Funziona su iPhone e Android?",
        a: "Sì. ReplyLingo è su App Store e Google Play e riceve l'audio dal normale menu di condivisione.",
      },
    ],
    related: [
      "come-tradurre-un-messaggio-vocale",
      "tradurre-messaggio-vocale-whatsapp",
      "tradurre-vocale-messenger",
      "tradurre-memo-vocale-o-file-audio",
    ],
  },
  {
    slug: "tradurre-vocale-messenger",
    enPath: "/translate-messenger-voice-message",
    navLabel: "Come tradurre un vocale di Messenger",
    title: "Tradurre un vocale di Messenger — ReplyLingo",
    description:
      "Messenger trascrive i vocali solo nella lingua originale. Cosa offre e come tradurre un messaggio vocale di Messenger con ReplyLingo.",
    h1: "Come tradurre un vocale di Messenger",
    subtitle:
      "Messenger ha una funzione di trascrizione, ma non traduce. Ecco cosa copre e come capire un vocale in una lingua che non conosci.",
    lastUpdated: "Ultimo aggiornamento: ottobre 2026",
    note: "Dal Centro assistenza di Messenger, consultato a ottobre 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Come tradurre un vocale di Messenger con ReplyLingo",
      steps: [
        "Installa ReplyLingo dall'App Store o da Google Play e continua come ospite.",
        "Chiedi al mittente di rimandare il vocale su WhatsApp o Telegram, oppure come file audio.",
        "Se non è possibile, riproduci il vocale in Messenger e registralo con il registratore del telefono in un posto tranquillo.",
        "Tocca Condividi sul messaggio o sulla registrazione e scegli ReplyLingo.",
        "Leggi la traduzione, ascoltala e, se vuoi, registra una risposta.",
      ],
    },
    sections: [
      {
        title: "Risposta breve",
        paragraphs: [
          "Sì, con un giro in più. Messenger può trascrivere un vocale ricevuto (tieni premuto il messaggio e scegli la trascrizione) ma non lo traduce, e la sua guida non descrive un modo per salvarlo o condividerlo con altre app. Per tradurlo con ReplyLingo serve l'audio come file: chiedilo su WhatsApp o Telegram oppure registralo con il registratore mentre viene riprodotto.",
        ],
      },
      {
        title: "Cosa fa Messenger con i vocali",
        bullets: [
          "Trascrizione: tieni premuto un vocale ricevuto e scegli l'opzione di trascrizione (in inglese «Transcribe»). Il testo compare sotto il messaggio e lo vedi solo tu. La funzione arriva in modo graduale, quindi potrebbe non esserci ancora.",
          "Lingue: l'elenco nella guida di Messenger comprende, tra le altre, italiano, inglese, francese, tedesco, spagnolo, portoghese, polacco, turco, olandese e russo. L'ucraino non c'era quando abbiamo controllato.",
          "Privacy: Meta indica che il vocale che trascrivi viene condiviso con Meta, anche nelle chat con crittografia end-to-end.",
          "Inoltrare: tieni premuto il messaggio, scegli More e poi Forward (inoltra). Così lo mandi solo a un'altra chat di Messenger e non ottieni un file audio.",
          "Salvare sul telefono: non abbiamo trovato un articolo della guida di Messenger sul salvataggio di un vocale ricevuto.",
        ],
      },
      {
        title: "Su iPhone",
        numbered: true,
        bullets: [
          "Riproduci il vocale in Messenger a volume alto.",
          "Registralo con l'app Memo Vocali (Voice Memos) in una stanza silenziosa.",
          "In Memo Vocali tocca la registrazione, il pulsante Altro e Condividi.",
          "Scegli ReplyLingo. In pochi secondi vedrai testo e traduzione.",
        ],
      },
      {
        title: "Su Android",
        numbered: true,
        bullets: [
          "Riproduci il vocale in Messenger a volume alto.",
          "Registralo con un'app di registrazione, per esempio Google Recorder o Samsung Voice Recorder.",
          "Tieni premuta la registrazione e tocca Condividi (in Google Recorder: Condividi file, poi Audio).",
          "Scegli ReplyLingo per ottenere trascrizione e traduzione.",
        ],
      },
      {
        title: "Limiti",
        bullets: [
          "Registrare dall'altoparlante aggiunge rumore; conferma numeri, nomi e indirizzi con il mittente.",
          "I file più lunghi di circa tre minuti vengono tagliati a tre minuti o rifiutati, a seconda del formato.",
          "Su iPhone, ReplyLingo riceve un solo file alla volta.",
          "I messaggi audio di Messenger non sono disponibili per tutti gli account, quindi i passaggi possono cambiare sul tuo telefono.",
        ],
      },
      {
        title: "Trascrizione o traduzione?",
        paragraphs: [
          "Se leggi la lingua dell'altra persona, la trascrizione di Messenger può bastare. Se no, un testo nella stessa lingua cambia poco. ReplyLingo scrive quello che è stato detto, lo traduce nella tua lingua e lo legge ad alta voce, e trasforma anche la tua risposta in un vocale nella lingua del mittente.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Messenger traduce i messaggi vocali?",
        a: "No. Messenger trascrive i vocali in alcune lingue, ma la sua guida non descrive una traduzione. Il testo è nella lingua dell'audio.",
      },
      {
        q: "Dov'è il pulsante di trascrizione in Messenger?",
        a: "Tieni premuto un vocale ricevuto e scegli l'opzione di trascrizione. Meta scrive che la funzione arriva gradualmente e non copre tutte le lingue.",
      },
      {
        q: "Posso salvare un vocale di Messenger?",
        a: "Non abbiamo trovato un articolo di aiuto in merito. Inoltrare lascia il messaggio dentro Messenger. Il modo più sicuro è chiederlo tramite un'altra app o registrare la riproduzione.",
      },
      {
        q: "La trascrizione di Messenger capisce l'italiano?",
        a: "Sì, l'italiano è nell'elenco delle lingue della guida di Messenger, anche se la funzione non è disponibile per tutti.",
      },
      {
        q: "È privato?",
        a: "La cronologia resta sul tuo dispositivo e ReplyLingo non conserva copie sui server. L'audio va a OpenAI e Google Cloud solo per il tempo dell'elaborazione.",
      },
    ],
    related: [
      "come-tradurre-un-messaggio-vocale",
      "tradurre-messaggio-vocale-whatsapp",
      "tradurre-vocale-instagram",
      "tradurre-vocale-viber",
    ],
  },
  {
    slug: "tradurre-vocale-viber",
    enPath: "/translate-viber-voice-message",
    navLabel: "Come tradurre un vocale di Viber",
    title: "Tradurre un vocale di Viber — ReplyLingo",
    description:
      "Viber traduce il testo ma non i vocali. Come portare fuori un messaggio vocale da Viber e tradurlo con ReplyLingo, ad esempio dal rumeno.",
    h1: "Come tradurre un vocale di Viber",
    subtitle:
      "Viber è molto usato in Europa orientale, ma non ha un pulsante per tradurre i vocali. Ecco cosa offre e come cavartela.",
    lastUpdated: "Ultimo aggiornamento: ottobre 2026",
    note: "Dal Centro assistenza di Viber, consultato a ottobre 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Come tradurre un vocale di Viber con ReplyLingo",
      steps: [
        "Installa ReplyLingo dall'App Store o da Google Play e continua come ospite.",
        "Porta fuori l'audio da Viber: chiedi che lo reinviino su WhatsApp o Telegram, oppure cerca il file nella cartella dei media di Viber sul computer.",
        "Sposta il file sul telefono, per esempio via e-mail o cloud.",
        "Apri il file, tocca Condividi e scegli ReplyLingo.",
        "Leggi la trascrizione, ascolta la traduzione e, se vuoi, registra una risposta.",
      ],
    },
    sections: [
      {
        title: "Risposta breve",
        paragraphs: [
          "Sì, con un giro in più. Viber traduce i messaggi di testo, non i vocali, e il suo Centro assistenza non prevede un'opzione per salvare o condividere un messaggio vocale dal telefono. La strada più sicura è farselo rimandare su WhatsApp o Telegram, oppure copiare il file dalla cartella dei media di Viber sul computer e condividerlo con ReplyLingo.",
        ],
      },
      {
        title: "Cosa fa Viber con i vocali",
        bullets: [
          "Traduzione: tieni premuto un messaggio e scegli l'opzione di traduzione. Viber dice che la traduzione la vedi solo tu, ma non cita i messaggi vocali.",
          "Voce in testo: gli abbonati a Viber Plus possono trascrivere un vocale ricevuto con l'icona nel fumetto. Secondo Viber, per ora solo su iOS, con connessione a internet, fino a 7.000 caratteri e nelle lingue del dettato di iOS. Il testo resta nella lingua originale.",
          "Menu sul telefono: la guida di Viber elenca opzioni come rispondi, copia, inoltra, traduci, fissa ed elimina. Scarica e salva come (Download, Save as) sono descritte per Viber sul computer.",
          "Sul computer: Viber indica che foto, video e messaggi vocali ricevuti vengono salvati in una cartella visibile nelle impostazioni. I file che non apri vengono eliminati dopo 14 giorni.",
        ],
      },
      {
        title: "Opzione 1: il file da Viber sul computer",
        numbered: true,
        bullets: [
          "Sul computer apri Viber e riproduci il vocale, così si scarica.",
          "Nelle impostazioni di Viber guarda quale cartella dei media è indicata e cerca il file nuovo.",
          "Manda il file al telefono via e-mail o cloud e aprilo.",
          "Tocca Condividi e scegli ReplyLingo.",
        ],
      },
      {
        title: "Opzione 2: chiedilo tramite un'altra app",
        numbered: true,
        bullets: [
          "Chiedi alla persona di mandare lo stesso vocale su WhatsApp o Telegram, oppure come file audio.",
          "Tieni premuto il messaggio, tocca Condividi e scegli ReplyLingo.",
        ],
      },
      {
        title: "Opzione 3: registra la riproduzione",
        numbered: true,
        bullets: [
          "Riproduci il vocale in Viber a volume alto.",
          "Registralo con Memo Vocali (Voice Memos) su iPhone, oppure con Google Recorder o Samsung Voice Recorder su Android.",
          "Apri la registrazione, tocca Condividi (in Memo Vocali prima Altro) e scegli ReplyLingo.",
        ],
      },
      {
        title: "Un caso tipico: una collega rumena o ucraina",
        paragraphs: [
          "Lavori in Italia e una collega rumena o ucraina ti manda vocali su Viber nella sua lingua. La trascrizione di Viber Plus darebbe solo testo in rumeno o ucraino. Con l'audio in ReplyLingo ottieni il testo, la traduzione in italiano e una risposta che dici in italiano e che a lei arriva nella sua lingua.",
        ],
      },
      {
        title: "Cosa non risolve",
        bullets: [
          "Viber non documenta il formato audio dei suoi vocali. Se ReplyLingo non apre il file preso dal computer, usa l'opzione 2 o la 3.",
          "La registrazione dall'altoparlante cattura rumore: conferma nomi, importi e date con il mittente.",
          "ReplyLingo funziona con clip di circa tre minuti; quelle più lunghe vengono tagliate o rifiutate.",
          "La funzione voce in testo di Viber Plus è a pagamento, non è in tutti i paesi e non traduce.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Viber può tradurre i messaggi vocali?",
        a: "Viber ha un'opzione per tradurre i messaggi, ma la guida non dice che funzioni sui vocali. Viber Plus offre su iOS una trascrizione nella lingua originale.",
      },
      {
        q: "Viber trascrive i vocali?",
        a: "Sì, come funzione di Viber Plus e, secondo la guida, per ora solo su iOS. Si tocca l'icona nel fumetto. Serve internet e il limite è di 7.000 caratteri.",
      },
      {
        q: "Posso salvare un vocale di Viber?",
        a: "Sul telefono la guida di Viber non mostra un'opzione di salvataggio per i vocali. Sul computer i messaggi vocali ricevuti vanno in una cartella indicata nelle impostazioni.",
      },
      {
        q: "ReplyLingo capisce il rumeno o l'ucraino?",
        a: "ReplyLingo supporta oltre 100 lingue e riconosce da solo la lingua dell'audio. La risposta parlata è disponibile in 55 di esse; per le altre ricevi il testo tradotto.",
      },
      {
        q: "È privato?",
        a: "La cronologia resta sul tuo dispositivo e ReplyLingo non conserva copie sui server. L'audio va a OpenAI e Google Cloud solo per l'elaborazione. Una copia del vocale su telefono o computer è fuori da Viber.",
      },
    ],
    related: [
      "come-tradurre-un-messaggio-vocale",
      "tradurre-messaggio-vocale-whatsapp",
      "tradurre-vocale-signal",
      "tradurre-vocale-telegram",
    ],
  },
  {
    slug: "tradurre-vocale-signal",
    enPath: "/translate-signal-voice-message",
    navLabel: "Come tradurre un vocale di Signal",
    title: "Tradurre un vocale di Signal — ReplyLingo",
    description:
      "Signal permette di salvare un vocale ma non lo traduce. Salvalo e condividilo con ReplyLingo per leggerlo e ascoltarlo nella tua lingua.",
    h1: "Come tradurre un vocale di Signal",
    subtitle:
      "Signal non ha un pulsante di traduzione, ma permette di salvare l'audio. Ecco i passaggi esatti su iPhone e Android e una nota sulla privacy.",
    lastUpdated: "Ultimo aggiornamento: ottobre 2026",
    note: "Dal centro assistenza di Signal, consultato a ottobre 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Come tradurre un vocale di Signal con ReplyLingo",
      steps: [
        "Installa ReplyLingo dall'App Store o da Google Play e continua come ospite.",
        "In Signal apri la chat, tocca il nome del contatto e vai all'elenco dei media, nella scheda audio.",
        "Seleziona il vocale e salvalo: su iPhone con l'icona di condivisione e Save Audio, su Android con i tre puntini e Save.",
        "Apri il file salvato nell'app File, tocca Condividi e scegli ReplyLingo.",
        "Leggi la trascrizione, ascolta la traduzione e, se vuoi, registra una risposta.",
      ],
    },
    sections: [
      {
        title: "Risposta breve",
        paragraphs: [
          "Sì. Signal non traduce i messaggi vocali, ma dall'elenco dei media della chat puoi salvare l'audio e poi condividere il file con ReplyLingo. Su iPhone si usa l'icona di condivisione e Save Audio; su Android il menu dei tre puntini e Save.",
        ],
      },
      {
        title: "Cosa offre Signal per i vocali",
        paragraphs: [
          "Il centro assistenza di Signal spiega come visualizzare e salvare media e file, compresi i messaggi vocali. Non cita trascrizione né traduzione dei vocali, quindi prima bisogna portare fuori l'audio dall'app.",
        ],
      },
      {
        title: "Su iPhone",
        numbered: true,
        bullets: [
          "Apri la chat e tocca il nome del contatto per entrare nelle impostazioni della chat.",
          "Scegli All Media e poi la scheda Audio.",
          "Seleziona il vocale, tocca l'icona di condivisione e scegli Save Audio. Più veloce: tieni premuto il messaggio nella chat, tocca l'icona di condivisione e scegli Save Items.",
          "Apri l'audio salvato nell'app File, tocca Condividi e scegli ReplyLingo.",
        ],
      },
      {
        title: "Su Android",
        numbered: true,
        bullets: [
          "Apri la chat, tocca il nome del contatto e poi Shared media.",
          "Vai su Audio e apri il messaggio vocale.",
          "Tocca il pulsante dei tre puntini e poi Save.",
          "Apri il file salvato nella tua app di gestione file, tocca Condividi e scegli ReplyLingo.",
        ],
      },
      {
        title: "Una nota sulla privacy",
        paragraphs: [
          "Le chat di Signal sono cifrate end-to-end. Un vocale salvato è un normale file sul telefono, fuori da Signal, e quando lo condividi con ReplyLingo l'audio va a OpenAI e Google Cloud per il tempo della trascrizione e della traduzione. ReplyLingo poi non conserva copie sui server e la cronologia resta sul dispositivo, ma se il contenuto è molto delicato, rifletti prima di condividerlo.",
        ],
      },
      {
        title: "Cosa non risolve",
        bullets: [
          "Signal non indica in che formato salva l'audio. Se il file non si apre, chiedi il messaggio su WhatsApp o Telegram.",
          "ReplyLingo funziona con clip di circa tre minuti; quelle più lunghe vengono tagliate o rifiutate.",
          "Su iPhone l'app riceve un solo file alla volta.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Signal traduce i messaggi vocali?",
        a: "No. Il centro assistenza di Signal non descrive né traduzione né trascrizione dei vocali. Salva l'audio e traducilo con ReplyLingo.",
      },
      {
        q: "Come salvo un vocale in Signal?",
        a: "iPhone: impostazioni della chat, All Media, Audio, seleziona, icona di condivisione e Save Audio. Android: nome del contatto, Shared media, Audio, apri, tre puntini e Save.",
      },
      {
        q: "È sicuro tradurre chat private di Signal?",
        a: "Un vocale salvato è fuori dalla crittografia di Signal e l'audio va a OpenAI e Google Cloud durante la traduzione. Non condividere nulla che non debba essere elaborato così.",
      },
      {
        q: "Posso rispondere a voce nella lingua dell'altra persona?",
        a: "Sì. Registra la risposta in ReplyLingo, ascolta l'anteprima tradotta e condividi l'audio nella chat di Signal.",
      },
    ],
    related: [
      "come-tradurre-un-messaggio-vocale",
      "tradurre-messaggio-vocale-whatsapp",
      "tradurre-vocale-telegram",
      "tradurre-memo-vocale-o-file-audio",
    ],
  },
  {
    slug: "tradurre-memo-vocale-o-file-audio",
    enPath: "/translate-audio-file-or-voice-memo",
    navLabel: "Come tradurre un memo vocale o un file audio",
    title: "Tradurre un memo vocale o un file audio",
    description:
      "Traduci una breve registrazione da Memo Vocali, dal registratore o un file audio ricevuto via e-mail su iPhone e Android. Formati e limiti.",
    h1: "Come tradurre un memo vocale o un file audio",
    subtitle:
      "Una registrazione di Memo Vocali, del registratore di Android, un allegato e-mail o un file del telefono si può condividere direttamente con ReplyLingo. Ecco come e quali sono i limiti.",
    lastUpdated: "Ultimo aggiornamento: ottobre 2026",
    note: "Dalle pagine di assistenza di Apple, Google e Samsung, consultate a ottobre 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Come tradurre una registrazione o un file audio con ReplyLingo",
      steps: [
        "Installa ReplyLingo dall'App Store o da Google Play e continua come ospite.",
        "Trova la registrazione: in Memo Vocali o File su iPhone, nella tua app di registrazione o in File su Android.",
        "Tocca Condividi e scegli ReplyLingo. Su iPhone un file alla volta.",
        "Attendi qualche secondo per il riconoscimento della lingua, la trascrizione e la traduzione.",
        "Leggi il testo, ascolta la traduzione e, se vuoi, registra una risposta.",
      ],
    },
    sections: [
      {
        title: "Risposta breve",
        paragraphs: [
          "Sì. Apri la registrazione in Memo Vocali, File o nella tua app di registrazione, tocca Condividi e scegli ReplyLingo: in pochi secondi hai trascrizione e traduzione nella tua lingua. L'app è pensata per clip brevi di circa tre minuti, e una registrazione di Memo Vocali più lunga va prima accorciata.",
        ],
      },
      {
        title: "Su iPhone",
        numbered: true,
        bullets: [
          "Apri Memo Vocali e tocca la registrazione da tradurre.",
          "Tocca il pulsante Altro e poi Condividi.",
          "Tocca Opzioni e scegli la variante che crea un solo file .m4a (in inglese Rendered).",
          "Scegli ReplyLingo nel foglio di condivisione.",
          "Per un file dell'app File o un allegato e-mail: aprilo, tocca Condividi e scegli ReplyLingo.",
        ],
      },
      {
        title: "Su Android",
        numbered: true,
        bullets: [
          "Google Recorder: tieni premuta la registrazione, tocca Condividi file, scegli Audio e poi ReplyLingo.",
          "Samsung Voice Recorder: tieni premuta la registrazione, tocca Condividi, scegli il file vocale (Voice file) e ReplyLingo. I nomi del menu cambiano a seconda del modello.",
          "File dall'app di gestione file o da un'e-mail: aprilo, tocca Condividi e scegli ReplyLingo.",
        ],
      },
      {
        title: "Formati e limiti",
        bullets: [
          "ReplyLingo riceve file audio condivisi da altre app: su Android da qualsiasi app che condivida audio, su iPhone un file alla volta.",
          "Durata: circa tre minuti. I file WAV, MP3 e Ogg più lunghi vengono tradotti fino ai primi tre minuti. Un .m4a più lungo, il formato di Memo Vocali, viene rifiutato con l'invito a restare sotto i tre minuti, quindi accorcialo prima.",
          "Per accorciare su iPhone, apri la registrazione in Memo Vocali e usa la modifica.",
          "Dimensione: i file oltre circa 15 MB non vengono accettati.",
          "Non è uno strumento per riunioni o lezioni. ReplyLingo è fatto per i messaggi vocali e le registrazioni brevi.",
        ],
      },
      {
        title: "Cosa fa già il tuo telefono",
        paragraphs: [
          "Memo Vocali su iPhone 12 o successivo può trascrivere una registrazione in un elenco limitato di lingue e non in tutti i paesi, e Google Recorder offre la trascrizione sui Pixel compatibili. Entrambi danno testo nella lingua originale e non traducono, ed è proprio quello che aggiunge ReplyLingo.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Posso tradurre un memo vocale dell'iPhone?",
        a: "Sì. Apri la registrazione, tocca Altro, Condividi e scegli ReplyLingo. Se dura più di tre minuti, accorciala prima.",
      },
      {
        q: "Quali formati audio funzionano?",
        a: "ReplyLingo accetta file audio condivisi da altre app, come il .m4a di Memo Vocali, MP3, WAV e l'Ogg di WhatsApp. Un formato illeggibile può essere rifiutato.",
      },
      {
        q: "Quanto può durare la registrazione?",
        a: "Circa tre minuti. Per WAV, MP3 e Ogg vengono tradotti i primi tre minuti; un .m4a più lungo va accorciato.",
      },
      {
        q: "Posso tradurre un file audio arrivato via e-mail o salvato in File?",
        a: "Sì. Apri il file, tocca Condividi e scegli ReplyLingo. Su iPhone un file alla volta.",
      },
      {
        q: "Memo Vocali traduce le registrazioni?",
        a: "No. Sugli iPhone compatibili mostra una trascrizione nella lingua della registrazione. Traduzione e versione parlata le aggiunge ReplyLingo.",
      },
    ],
    related: [
      "come-tradurre-un-messaggio-vocale",
      "tradurre-messaggio-vocale-iphone",
      "tradurre-messaggio-vocale-whatsapp",
      "tradurre-vocale-signal",
    ],
  },
  {
    slug: "tradurre-vocale-telegram",
    enPath: "/translate-telegram-voice-message",
    navLabel: "Come tradurre un vocale di Telegram",
    title: "Tradurre un vocale di Telegram — ReplyLingo",
    description:
      "Telegram traduce il testo, non i vocali. Condividi il messaggio vocale di Telegram con ReplyLingo e rispondi a voce nella tua lingua.",
    h1: "Come tradurre un vocale di Telegram",
    subtitle:
      "Hai ricevuto su Telegram un vocale in russo, cinese o in un'altra lingua che non parli? Ecco il modo più rapido per capirlo e rispondere.",
    lastUpdated: "Ultimo aggiornamento: ottobre 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Come tradurre un vocale di Telegram",
      steps: [
        "Installa ReplyLingo dall'App Store o da Google Play.",
        "Apri la chat di Telegram con il vocale.",
        "Tieni premuto il messaggio vocale e scegli inoltra o condividi.",
        "Scegli ReplyLingo nel menu di condivisione.",
        "Leggi la trascrizione e ascolta la traduzione nella tua lingua.",
        "Registra la risposta nella tua lingua e rimanda l'audio tradotto su Telegram.",
      ],
    },
    sections: [
      {
        title: "Risposta breve",
        paragraphs: [
          "Per tradurre un vocale di Telegram, condividilo con ReplyLingo su iPhone o Android. ReplyLingo trascrive la voce, la traduce nella tua lingua e legge la traduzione ad alta voce in pochi secondi, poi ti lascia registrare una risposta da rimandare.",
        ],
      },
      {
        title: "Perché i vocali di Telegram sono scomodi da tradurre",
        paragraphs: [
          "Telegram sa tradurre i messaggi scritti, ma un vocale è un file audio: prima di tradurre qualcosa, qualcuno deve trasformare la voce in testo. A mano significa scrivere ciò che senti e incollarlo in un traduttore, cosa che funziona solo se capisci già quasi tutto.",
          "Nemmeno la sola trascrizione basta: un testo in russo resta un testo in russo. Ti serve la voce trascritta, tradotta e letta in un solo passaggio.",
        ],
      },
      {
        title: "Passo dopo passo",
        numbered: true,
        bullets: [
          "Installa ReplyLingo dall'App Store o da Google Play e continua come ospite.",
          "In Telegram tieni premuto il vocale e scegli inoltra o condividi.",
          "Scegli ReplyLingo nel menu di condivisione del telefono.",
          "ReplyLingo riconosce la lingua da solo, quindi non devi sapere quale sia.",
          "Leggi il testo e ascolta la traduzione.",
          "Registra la risposta in italiano: l'app la traduce e la pronuncia nella lingua dell'altra persona. Rimandala su Telegram.",
        ],
      },
      {
        title: "Gruppi e canali",
        paragraphs: [
          "A ReplyLingo serve solo il file audio, quindi un vocale di una chat privata, di un gruppo o di un canale funziona allo stesso modo, purché Telegram permetta di inoltrarlo o condividerlo. In un gruppo molto attivo traduci solo quelli che ti riguardano: ognuno conta nel limite del piano gratuito.",
        ],
      },
      {
        title: "Consigli",
        bullets: [
          "I vocali brevi su un solo argomento si traducono meglio. Chiedi di dividere un pensiero lungo in due messaggi.",
          "I vocali fino a circa tre minuti funzionano meglio; quelli più lunghi vengono tagliati a tre minuti.",
          "Il rumore di fondo riduce la precisione di qualsiasi riconoscimento vocale.",
          "Per questioni importanti, come soldi, salute o contratti, conferma i dettagli con il mittente.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Esiste un'app per tradurre i vocali di Telegram?",
        a: "Sì. ReplyLingo per iPhone e Android traduce i vocali di Telegram e di qualsiasi app da cui si possa condividere un file audio.",
      },
      {
        q: "Telegram traduce da solo i messaggi vocali?",
        a: "Gli strumenti di traduzione di Telegram riguardano il testo. Un vocale va prima trasformato in testo. ReplyLingo fa trascrizione, traduzione e lettura in un solo passaggio.",
      },
      {
        q: "Quali lingue sono supportate?",
        a: "Oltre 100, con riconoscimento automatico della lingua parlata. La risposta parlata è disponibile in 55 di esse; per le altre ricevi il testo tradotto.",
      },
      {
        q: "È gratis?",
        a: "Puoi iniziare gratis, con 3 traduzioni gratuite che si rinnovano ogni settimana. L'abbonamento Pro toglie il limite.",
      },
      {
        q: "Funziona offline?",
        a: "Tradurre e registrare no, perché l'elaborazione avviene online. Le traduzioni passate puoi riascoltarle offline dalla Cronologia.",
      },
    ],
    related: [
      "come-tradurre-un-messaggio-vocale",
      "tradurre-messaggio-vocale-whatsapp",
      "tradurre-vocale-signal",
      "tradurre-vocale-messenger",
    ],
  },
  {
    slug: "tradurre-messaggio-audio-imessage",
    enPath: "/translate-imessage-audio-message",
    navLabel: "Come tradurre un messaggio audio di iMessage",
    title: "Tradurre un messaggio audio di iMessage su iPhone",
    description:
      "Traduci un messaggio audio dell'app Messaggi su iPhone: condividilo con ReplyLingo, leggilo nella tua lingua e rispondi a voce nella sua.",
    h1: "Come tradurre un messaggio audio di iMessage su iPhone",
    subtitle:
      "Ti hanno mandato un messaggio audio in Messaggi, in una lingua che non conosci? Ecco come capirlo e rispondere, direttamente dal tuo iPhone.",
    lastUpdated: "Ultimo aggiornamento: ottobre 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Come tradurre un messaggio audio di iMessage",
      steps: [
        "Scarica ReplyLingo dall'App Store e continua come ospite.",
        "In Messaggi, tocca il pulsante per conservare il messaggio audio (in inglese Keep) così non scade.",
        "Tieni premuto il messaggio audio e condividilo.",
        "Scegli ReplyLingo nel foglio di condivisione di iOS.",
        "Leggi la trascrizione e ascolta la traduzione nella tua lingua.",
        "Registra la risposta nella tua lingua e condividi l'audio tradotto nella conversazione.",
      ],
    },
    sections: [
      {
        title: "Risposta breve",
        paragraphs: [
          "Per tradurre un messaggio audio di iMessage, condividilo dall'app Messaggi con ReplyLingo sul tuo iPhone. ReplyLingo lo trascrive, lo traduce nella tua lingua e lo legge ad alta voce in pochi secondi, e la tua risposta la registri nella tua lingua e arriva all'altra persona nella sua.",
        ],
      },
      {
        title: "Perché l'iPhone non lo fa da solo",
        paragraphs: [
          "Un messaggio audio di iMessage è un file sonoro: il primo passo è trasformare la voce in testo, il secondo tradurla. Senza un'app apposita dovresti scrivere ciò che senti e incollarlo in un traduttore, e comunque non potresti rispondere a voce nella sua lingua.",
        ],
      },
      {
        title: "Passo dopo passo",
        numbered: true,
        bullets: [
          "Scarica ReplyLingo dall'App Store. Non serve un account: continua come ospite.",
          "In Messaggi, se vicino all'audio vedi il pulsante per conservarlo (Keep), toccalo perché il messaggio non sparisca.",
          "Tieni premuto il messaggio audio e condividilo.",
          "Scegli ReplyLingo nel foglio di condivisione di iOS.",
          "Leggi il testo e ascolta la traduzione.",
          "Registra la risposta in italiano. ReplyLingo la traduce e la pronuncia nella lingua dell'altra persona, e tu condividi l'audio nella conversazione.",
        ],
      },
      {
        title: "Perché i messaggi audio non spariscano",
        paragraphs: [
          "Per impostazione predefinita, l'iPhone può eliminare i messaggi audio poco dopo l'ascolto se non li conservi. Per tenerli automaticamente vai in Impostazioni, poi Messaggi, e nella sezione dei messaggi audio imposta la scadenza su Mai. Così puoi tradurre un audio anche più tardi, non solo appena arriva.",
        ],
      },
      {
        title: "Un esempio",
        paragraphs: [
          "Hai un iPhone e un'amica a Londra ti manda messaggi audio iMessage in inglese. Li condividi con ReplyLingo e li leggi in italiano; quando rispondi, il tuo messaggio in italiano arriva a lei in inglese.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Esiste un'app per tradurre i messaggi audio di iMessage?",
        a: "Sì. ReplyLingo per iPhone traduce i messaggi audio dell'app Messaggi quando li condividi dal foglio di iOS, e ti lascia rispondere a voce nella lingua del mittente.",
      },
      {
        q: "Perché il mio messaggio audio è sparito?",
        a: "L'iPhone può eliminare i messaggi audio poco dopo l'ascolto se non li conservi. Imposta la scadenza su Mai in Impostazioni, alla voce Messaggi.",
      },
      {
        q: "Quali lingue sono supportate?",
        a: "Oltre 100, riconosciute automaticamente.",
      },
      {
        q: "È gratis?",
        a: "Puoi iniziare gratis, con 3 traduzioni gratuite che si rinnovano ogni settimana. L'abbonamento Pro toglie il limite.",
      },
    ],
    related: [
      "tradurre-messaggio-vocale-iphone",
      "come-tradurre-un-messaggio-vocale",
      "tradurre-memo-vocale-o-file-audio",
      "tradurre-vocale-telegram",
    ],
  },
  {
    slug: "traduttore-vocali-famiglia",
    enPath: "/voice-message-translator-for-family",
    navLabel: "Traduttore di vocali per la famiglia",
    title: "Traduttore di vocali per la famiglia — ReplyLingo",
    description:
      "Nonni, genitori o cugini ti mandano vocali in una lingua che parli poco? Traducili con ReplyLingo e rispondi a voce nella loro.",
    h1: "Traduttore di vocali per la famiglia: vicini nonostante la lingua",
    subtitle:
      "Genitori, nonni o parenti all'estero che mandano vocali in una lingua che non parli bene. Ecco come restare in contatto, ciascuno nella propria lingua.",
    lastUpdated: "Ultimo aggiornamento: ottobre 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Come capire i vocali dei tuoi familiari in un'altra lingua",
      steps: [
        "Chiedi ai tuoi familiari di continuare a mandare vocali come sempre. Non devono installare nulla.",
        "Installa ReplyLingo dall'App Store o da Google Play e continua come ospite.",
        "In WhatsApp tieni premuto il vocale, tocca Condividi e scegli ReplyLingo.",
        "Leggi il testo e ascolta la traduzione.",
        "Registra la risposta nella tua lingua e manda l'audio tradotto su WhatsApp.",
      ],
    },
    sections: [
      {
        title: "Risposta breve",
        paragraphs: [
          "Sì, puoi capire i vocali dei tuoi familiari in un'altra lingua senza cambiare nulla del loro modo di comunicare. Loro mandano i messaggi come sempre; tu li condividi con ReplyLingo, leggi e ascolti la traduzione e registri una risposta che a loro arriva nella loro lingua.",
        ],
      },
      {
        title: "Una situazione comune nelle famiglie con radici all'estero",
        paragraphs: [
          "La nonna in Albania o in Sud America registra vocali nella sua lingua, e i nipoti nati o cresciuti in Italia ne capiscono solo una parte. O il contrario: i tuoi genitori si sono trasferiti e tu parli poco la lingua del loro nuovo paese. Tutti mandano comunque vocali, perché è così che ci si parla ogni giorno.",
          "Scrivere in un traduttore va bene per le cose brevi, ma perde la parte più importante di un vocale di famiglia: la voce di tua madre o di tuo nonno, il tono e l'affetto.",
        ],
      },
      {
        title: "Come entra nella routine",
        bullets: [
          "La famiglia manda il vocale come sempre, senza nuove app e senza cambiare nulla dalla loro parte.",
          "Tu lo condividi con ReplyLingo e in pochi secondi hai testo e traduzione a voce.",
          "Rispondi parlando nella tua lingua, come faresti con loro.",
          "ReplyLingo traduce la risposta e la pronuncia nella loro lingua, e tu la mandi su WhatsApp.",
        ],
      },
      {
        title: "Da sapere",
        bullets: [
          "ReplyLingo funziona con vocali di circa tre minuti; quelli più lunghi vengono tagliati a tre minuti.",
          "Per cose importanti, come visite mediche, soldi o documenti, conferma i dettagli con il tuo familiare.",
          "È asincrono, come i vocali stessi: non serve trovarsi alla stessa ora.",
          "La cronologia resta sul tuo telefono, nella scheda Cronologia, se vuoi ritrovare un messaggio speciale.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "I miei genitori o nonni devono installare qualcosa?",
        a: "No. Solo tu hai bisogno di ReplyLingo. Loro continuano a mandare vocali su WhatsApp come prima.",
      },
      {
        q: "Funziona se mia nonna parla con un forte accento o dialetto?",
        a: "ReplyLingo riconosce la lingua da solo e ne supporta oltre 100, ma un accento molto marcato o il rumore possono ridurre la precisione. Conferma i dettagli importanti con il mittente.",
      },
      {
        q: "È privato? Sono conversazioni di famiglia.",
        a: "La cronologia resta sul tuo dispositivo e ReplyLingo non conserva copie sui server. L'audio va a OpenAI e Google Cloud solo per l'elaborazione.",
      },
      {
        q: "Quanto può durare un vocale?",
        a: "Meglio fino a circa tre minuti. Uno più lungo viene tradotto dall'inizio, fino a tre minuti, e l'app te lo segnala.",
      },
      {
        q: "È gratis?",
        a: "Puoi iniziare gratis, con 3 traduzioni gratuite che si rinnovano ogni settimana. L'abbonamento Pro toglie il limite.",
      },
    ],
    related: [
      "tradurre-messaggio-vocale-whatsapp",
      "rispondere-a-un-vocale-in-un-altra-lingua",
      "capire-messaggio-vocale-in-altra-lingua",
      "traduttore-relazione-a-distanza",
    ],
  },
];
