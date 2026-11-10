import type { LocalizedPage } from "../types";
import { appPages, type AppsBundle } from "./apps";

// Batch 8 (italiano): Snapchat, Discord, LINE e WeChat. Scritte in modo nativo, non tradotte parola per parola.
// Etichette dell'app ("Condividi", "Mostra originale", "Registra") da ReplyLingo-Mobile/src/locales/it/common.json.

const B: AppsBundle = {
  lang: "it",
  updated: "Aggiornato a novembre 2026",
  note: "In base alle pagine di aiuto pubbliche e alle guide lette a novembre 2026. I menu cambiano tra una versione e l'altra, quindi controlla nella tua app.",
  howToName: (n) => `Come tradurre un vocale di ${n} con ReplyLingo`,
  howToSteps: (n) => [
    "Installa ReplyLingo dall'App Store o da Google Play e continua come ospite.",
    `Chiedi all'altra persona di rimandare il messaggio come vocale WhatsApp o Telegram, oppure riproducilo in ${n} a volume alto e registralo con il registratore vocale del telefono.`,
    "Apri il messaggio o la registrazione, tocca Condividi e scegli ReplyLingo.",
    "Leggi la trascrizione, tocca Mostra originale per vedere il testo nella lingua parlata e ascolta la traduzione nella tua lingua.",
    "Tocca Registra, di' la tua risposta nella tua lingua, ascolta l'anteprima tradotta e inviala dal menu di condivisione.",
  ],
  shortTitle: "Risposta breve",
  ownTitle: (n) => `Cosa fa ${n} con i vocali`,
  stepsTitle: "Passaggi",
  routeA: {
    heading: "Il modo più semplice: fatti rimandare il vocale",
    items: [
      "Chiedi all'altra persona di mandare lo stesso messaggio come vocale WhatsApp o Telegram, oppure come file audio.",
      "Tieni premuto il vocale lì, tocca Condividi e scegli ReplyLingo.",
      "ReplyLingo riconosce la lingua, trascrive il messaggio e riproduce la traduzione.",
    ],
  },
  routeB: (n) => ({
    heading: "Altrimenti: registralo mentre viene riprodotto",
    items: [
      `Apri la chat di ${n} e riproduci il vocale a volume alto, in una stanza silenziosa.`,
      "Registralo con Memo vocali su iPhone, oppure con l'app registratore del tuo Android (per esempio Google Recorder o Registratore vocale Samsung).",
      "Apri la registrazione, tocca Condividi e scegli ReplyLingo.",
      "Leggi la trascrizione, tocca Mostra originale per vedere il testo nella lingua parlata e ascolta la traduzione.",
    ],
  }),
  limitsTitle: "Cosa non funziona bene",
  limits: [
    "Una registrazione fatta dall'altoparlante cattura anche i rumori della stanza e perde precisione. Nomi, numeri e indirizzi sono i primi a sbagliarsi, quindi controllali con chi ha scritto.",
    "ReplyLingo funziona meglio con vocali di circa tre minuti. Se il vocale è più lungo, vengono tradotti i primi tre minuti.",
    "La traduzione parlata è una voce sintetica, non quella del mittente né la tua.",
    "Registra solo conversazioni a cui partecipi e non condividere i vocali di altre persone.",
  ],
  replyTitle: "Rispondi nella loro lingua",
  reply: (n) =>
    `Tocca Registra in ReplyLingo, scegli la lingua dell'altra persona e di' la tua risposta nella tua. ReplyLingo la traduce e la pronuncia nella loro lingua (risposta parlata in 55 lingue, testo nelle altre). Ascolta l'anteprima e invia l'audio dal menu di condivisione all'app che usate per parlare; WhatsApp e Telegram lo accettano, ${n} potrebbe non farlo, quindi controlla prima.`,
  shortTail:
    "Poi ReplyLingo riconosce la lingua, trascrive l'audio e ti legge la traduzione ad alta voce in pochi secondi, in oltre 100 lingue, e puoi rispondere a voce in 55 di queste.",
  faqsGeneric: [
    {
      q: "Funziona su iPhone e Android?",
      a: "Sì. ReplyLingo è sull'App Store e su Google Play, e sia il rinvio sia la registrazione funzionano su entrambi.",
    },
    {
      q: "Quali lingue capisce?",
      a: "ReplyLingo traduce tra oltre 100 lingue e riconosce da solo la lingua del messaggio. La risposta parlata è disponibile in 55 di queste; per le altre ricevi il testo tradotto.",
    },
    {
      q: "È gratis per iniziare?",
      a: "Sì. Parti con 3 crediti gratuiti, senza carta. Un vocale condiviso costa mezzo credito e una risposta registrata uno; il piano Pro toglie il limite.",
    },
  ],
  waLabel: "Come tradurre un vocale di WhatsApp",
  replyLabel: "Come rispondere a un vocale in un'altra lingua",
  howLabel: "Come tradurre un messaggio vocale",
  waSlug: "tradurre-messaggio-vocale-whatsapp",
  replySlug: "rispondere-a-un-vocale-in-un-altra-lingua",
  howSlug: "come-tradurre-un-messaggio-vocale",
  apps: {
    snapchat: {
      name: "Snapchat",
      slug: "tradurre-vocale-snapchat",
      navLabel: "Come tradurre un vocale di Snapchat",
      title: "Tradurre un vocale di Snapchat — ReplyLingo",
      description:
        "Snapchat non traduce le note vocali della chat. Cosa offre l'app e come tradurre un vocale di Snapchat con ReplyLingo su iPhone o Android.",
      h1: "Come tradurre un vocale di Snapchat",
      subtitle:
        "Su Snapchat puoi mandare note vocali in chat, ma non abbiamo trovato un modo per tradurle dentro l'app. Ecco cosa funziona oggi.",
      short:
        "Sì, con un giro. Snapchat non traduce le note vocali da solo e non abbiamo potuto confermare un pulsante per salvare o condividere quelle ricevute, quindi ReplyLingo ha bisogno che l'audio arrivi come file: fatti rimandare il vocale come vocale WhatsApp o Telegram, oppure registralo con il registratore del telefono mentre viene riprodotto e condividi la registrazione con ReplyLingo.",
      own: [
        "Invio: puoi registrare e mandare una nota vocale in una chat di Snapchat e l'altra persona la ascolta lì.",
        "Traduzione e trascrizione: nelle fonti che abbiamo consultato non c'è alcuna opzione per tradurre o trascrivere le note vocali della chat.",
        "Salvare o condividere: non abbiamo potuto confermare un'opzione per salvare, scaricare o condividere una nota ricevuta. Gli strumenti online che dicono di estrarre l'audio di Snapchat non sono funzioni dell'app e non li consigliamo.",
      ],
      faqs: [
        {
          q: "Snapchat può tradurre una nota vocale?",
          a: "Per quanto abbiamo trovato, no. Le note vocali della chat si riproducono come audio e non abbiamo trovato traduzione né trascrizione integrate. ReplyLingo può tradurla appena l'audio arriva come file.",
        },
        {
          q: "Posso salvare una nota vocale di Snapchat per condividerla?",
          a: "Non abbiamo potuto confermare un modo integrato per salvarla o condividerla. Fattela rimandare su WhatsApp o Telegram, oppure registrala mentre viene riprodotta.",
        },
      ],
    },
    discord: {
      name: "Discord",
      slug: "tradurre-vocale-discord",
      navLabel: "Come tradurre un vocale di Discord",
      title: "Tradurre un vocale di Discord — ReplyLingo",
      description:
        "I messaggi vocali di Discord non hanno un pulsante Traduci. Cosa offre Discord e come tradurre un vocale di Discord con ReplyLingo.",
      h1: "Come tradurre un messaggio vocale di Discord",
      subtitle:
        "I messaggi vocali di Discord si ascoltano nel canale o nel messaggio diretto, ma non c'è un pulsante Traduci. Ecco cosa fa Discord e come ottenere la traduzione.",
      short:
        "Sì, con un giro. Discord non traduce i messaggi vocali da solo e, per quanto abbiamo potuto confermare, l'app per telefono non ha un pulsante integrato per scaricarli, quindi fatti rimandare il messaggio come vocale WhatsApp o Telegram o come file audio, oppure registralo con il registratore del telefono mentre viene riprodotto e condividi la registrazione con ReplyLingo.",
      own: [
        "Invio: Discord ha i messaggi vocali, che si registrano con il pulsante del microfono accanto alla casella di testo e che gli altri riproducono in chat.",
        "Traduzione: non abbiamo trovato alcuna funzione di traduzione o trascrizione per i messaggi vocali di Discord.",
        "Salvare: sul forum di supporto di Discord alcuni utenti chiedono un'opzione di download e certe guide online estraggono il file con gli strumenti per sviluppatori del browser. Non è una funzione ufficiale e non la consigliamo. Un file audio allegato a un messaggio è un'altra cosa: si scarica e si condivide come qualsiasi allegato.",
      ],
      faqs: [
        {
          q: "Discord può tradurre i messaggi vocali?",
          a: "Per quanto abbiamo trovato, no. Discord riproduce l'audio ma non offre traduzione né testo per i messaggi vocali. ReplyLingo lo traduce appena l'audio arriva come file.",
        },
        {
          q: "Come porto un vocale di Discord dentro ReplyLingo?",
          a: "Fattelo rimandare come vocale WhatsApp o Telegram o come file audio allegato, oppure registralo mentre viene riprodotto. Poi condividilo con ReplyLingo.",
        },
      ],
    },
    line: {
      name: "LINE",
      slug: "tradurre-vocale-line",
      navLabel: "Come tradurre un vocale di LINE",
      title: "Tradurre un vocale di LINE — ReplyLingo",
      description:
        "LINE non ha un pulsante per tradurre i messaggi vocali. Cosa offre LINE e come tradurre un vocale di LINE con ReplyLingo su iPhone o Android.",
      h1: "Come tradurre un messaggio vocale di LINE",
      subtitle:
        "I messaggi vocali di LINE sono molto usati in Giappone, Taiwan e Thailandia, ma non abbiamo trovato una traduzione integrata. Ecco come ottenerne una.",
      short:
        "Sì. LINE non traduce i messaggi vocali da solo; alcune guide descrivono il salvataggio tramite Keep (tieni premuto il messaggio, scegli Keep e salvalo sul dispositivo) e, se la tua versione mostra questa opzione, puoi condividere il file salvato con ReplyLingo. Altrimenti fatti rimandare il vocale come vocale WhatsApp o Telegram, oppure registralo con il registratore del telefono mentre viene riprodotto.",
      own: [
        "Invio: registri un messaggio vocale con il pulsante del microfono in una chat di LINE e l'altra persona lo ascolta lì.",
        "Traduzione e trascrizione: nella guida di LINE non abbiamo trovato alcuna opzione per tradurre o trascrivere i messaggi vocali ricevuti.",
        "Salvare: le guide descrivono di tenere premuto il messaggio, scegliere Keep e poi salvare sul dispositivo, oppure salvarlo da LINE sul computer. Non abbiamo potuto confermarlo nella guida di LINE e i menu cambiano tra le versioni, quindi provalo nella tua app prima di contarci.",
      ],
      faqs: [
        {
          q: "LINE può tradurre i messaggi vocali?",
          a: "Per quanto abbiamo trovato, no. LINE riproduce i messaggi vocali, ma per quelli ricevuti non abbiamo trovato traduzione né testo. Condividi l'audio con ReplyLingo per leggerlo e ascoltarlo nella tua lingua.",
        },
        {
          q: "Posso salvare un vocale di LINE sul telefono?",
          a: "Le guide parlano di Keep e poi di salvare sul dispositivo, ma non abbiamo potuto confermarlo nella guida di LINE. Se l'opzione non compare, fatti rimandare il messaggio o registralo mentre viene riprodotto.",
        },
      ],
    },
    wechat: {
      name: "WeChat",
      slug: "tradurre-vocale-wechat",
      navLabel: "Come tradurre un vocale di WeChat",
      title: "Tradurre un vocale di WeChat — ReplyLingo",
      description:
        "WeChat può trasformare un vocale in testo ma non tradurlo. Cosa offre WeChat e come tradurre un vocale di WeChat con ReplyLingo.",
      h1: "Come tradurre un messaggio vocale di WeChat",
      subtitle:
        "WeChat sa convertire un messaggio vocale in testo, ma in una sola lingua e senza tradurlo. Ecco cosa offre e come ottenere la traduzione.",
      short:
        "Sì, con un giro. WeChat non traduce i messaggi vocali da solo e non abbiamo potuto confermare un modo ufficiale per salvarne uno ricevuto come file audio, quindi fatti rimandare il vocale come vocale WhatsApp o Telegram, oppure registralo con il registratore del telefono mentre viene riprodotto e condividi la registrazione con ReplyLingo.",
      own: [
        "Da voce a testo: il Centro assistenza di WeChat descrive la conversione di un messaggio vocale in testo mentre lo registri, nella lingua impostata sul tuo account. È riconoscimento vocale in una lingua, non una traduzione.",
        "Messaggi ricevuti: alcune guide citano un'opzione per convertire in testo i vocali ricevuti, ma non abbiamo potuto confermarla nella guida di WeChat, e il testo resta nella lingua parlata.",
        "Salvare: non abbiamo potuto confermare un modo ufficiale per salvare come file un vocale ricevuto. Le guide citano formati come AMR o SILK, che molte app non aprono, un motivo in più per usare il rinvio o la registrazione.",
      ],
      faqs: [
        {
          q: "WeChat può tradurre un messaggio vocale?",
          a: "Per quanto abbiamo trovato, no. La guida di WeChat descrive la conversione del vocale in testo nella lingua del tuo account. ReplyLingo lo traduce nella tua lingua e lo legge ad alta voce.",
        },
        {
          q: "Posso salvare un vocale di WeChat?",
          a: "Non abbiamo potuto confermare un modo ufficiale per salvare un messaggio ricevuto. Fattelo rimandare su WhatsApp o Telegram, oppure registralo mentre viene riprodotto.",
        },
      ],
    },
  },
};

export const itBatch8: LocalizedPage[] = appPages(B);
