import type { PrivacyDoc } from "./types";

export const it: PrivacyDoc = {
  title: "Privacy di ReplyLingo: non salviamo mai la tua voce",
  description:
    "ReplyLingo non salva mai i tuoi vocali: né su un server né in un database. Cosa viene elaborato, chi lo riceve, cosa conserviamo e come cancellarlo.",
  h1: "Informativa sulla privacy",
  subtitle:
    "In breve: ReplyLingo non salva mai i tuoi audio, le trascrizioni o le traduzioni su alcun server. Qui spieghiamo cosa viene elaborato, chi lo riceve, perché e il poco che conserviamo.",
  updated: "Ultimo aggiornamento: novembre 2026",
  languageLabel: "Lingua",
  notice: "Questa traduzione è offerta per comodità. In caso di differenze, prevale la versione in inglese.",
  englishLinkLabel: "Leggi la versione in inglese",
  summary: {
    heading: "In breve: non salviamo mai la tua voce",
    points: [
      {
        lead: "Il tuo audio non viene mai salvato.",
        body: "Quando condividi o registri un vocale, l'audio viaggia su una connessione cifrata fino a OpenAI, che lo trascrive e lo traduce. ReplyLingo non lo salva da nessuna parte: né su un server, né in un database, né su disco. Esiste solo in memoria mentre la tua richiesta viene elaborata e poi scompare. Lo stesso vale per la trascrizione, la traduzione e la voce generata.",
      },
      {
        lead: "La voce nasce dal testo, non dalla tua registrazione.",
        body: "A Google Cloud Text-to-Speech viene inviato solo il testo tradotto (mai il tuo audio) per creare la traduzione parlata, che torna direttamente sul tuo telefono.",
      },
      {
        lead: "La cronologia resta sul tuo telefono.",
        body: "Le conversazioni sono conservate solo sul tuo dispositivo. Non esiste una copia sui nostri server, quindi non c'è nulla che possiamo leggere, vendere o perdere.",
      },
      {
        lead: "Oltre ai dati di accesso di base, conserviamo solo l'utilizzo, per prevenire gli abusi.",
        body: "Se accedi con Apple o Google conserviamo i tuoi dati di accesso di base; gli ospiti non ne hanno. In più teniamo solo un contatore: il tuo ID account, quante traduzioni gratuite hai usato, lo stato dell'abbonamento e un identificatore del dispositivo in forma di hash, così i crediti gratuiti non possono essere sfruttati abusivamente. Tutto qui. Niente di questo contiene audio, testo o ciò che hai detto. Se elimini il tuo account, lo rimuoviamo insieme a tutto ciò che vi è collegato. Conserviamo solo l'identificativo del dispositivo in forma di hash e il relativo contatore di uso gratuito, senza alcun collegamento a te o al tuo account, e lo eliminiamo dopo 12 mesi senza utilizzo. Se ci scrivi tramite «Aiuto e feedback», conserviamo anche il testo di quella conversazione (e il tuo ID account) per 12 mesi per poterti rispondere, poi lo eliminiamo automaticamente.",
      },
    ],
    transparency: {
      before:
        "Per massima trasparenza: OpenAI e Google elaborano i dati per restituirti il risultato, secondo i propri termini. OpenAI dichiara di non addestrare i propri modelli con i dati dell'API e di non conservare l'audio inviato per la trascrizione; il testo inviato per la traduzione può essere conservato da OpenAI fino a 30 giorni per il monitoraggio degli abusi, secondo i termini standard, e Google dichiara di non registrare il testo inviato a Cloud Text-to-Speech. Vedi ",
      openaiLink: "i controlli sui dati di OpenAI",
      between: " e ",
      googleLink: "la politica di logging di Google",
      after: ". Le loro pratiche sono quelle da loro pubblicate a novembre 2026 e possono cambiare.",
    },
  },
  sections: [
    {
      title: "Cosa elabora ReplyLingo",
      paragraphs: [
        "Solo quando avvii una traduzione, ReplyLingo elabora gli elementi qui sotto. Non registra mai in background né senza una tua azione. L'accesso al microfono viene richiesto tramite il sistema operativo e puoi revocarlo in qualsiasi momento dalle impostazioni.",
      ],
      bullets: [
        "Le registrazioni vocali fatte in ReplyLingo e l'audio che condividi da un'altra app",
        "La trascrizione (testo) di quell'audio",
        "Il testo tradotto",
        "La traduzione parlata (voce generata)",
      ],
    },
    {
      title: "Chi lo riceve",
      bullets: [
        "OpenAI: da voce a testo e traduzione con IA. Riceve il tuo audio e la sua trascrizione.",
        "Google Cloud: da testo a voce. Riceve solo il testo tradotto per creare l'audio parlato. Per le lingue senza voce non viene inviato nulla a Google.",
      ],
      paragraphs: [
        "Ogni fornitore elabora i dati solo per restituire il risultato della tua richiesta, secondo i propri termini. Nessun altro servizio riceve le tue registrazioni, trascrizioni o traduzioni.",
      ],
    },
    {
      title: "Cosa conserviamo e per quanto tempo",
      bullets: [
        "Audio, trascrizioni, traduzioni e voce generata: ReplyLingo non li conserva. Restano in memoria solo mentre la tua richiesta viene elaborata e non vengono mai scritti su disco né in un database.",
        "Cronologia delle conversazioni: conservata solo sul tuo dispositivo finché non la elimini, non cancelli i dati dell'app o non la disinstalli. Non viene caricata su ReplyLingo.",
        "Dati di utilizzo (ID account, contatori delle traduzioni, stato dell'abbonamento, un identificatore del dispositivo in forma di hash e log tecnici con solo nome del fornitore, durata ed esito): conservati per applicare i limiti gratuiti e prevenire gli abusi. Non contengono audio né testo.",
        "Registro antiabuso del dispositivo (un hash irreversibile di un identificativo del dispositivo, un contatore delle traduzioni gratuite usate su quel dispositivo e se un bonus promozionale una tantum è già stato usato): usato solo per applicare i limiti gratuiti e prevenire abusi. Quando elimini il tuo account viene scollegato dall'account e non è più associato a te; non è usato per pubblicità o tracciamento e non viene condiviso. Viene eliminato automaticamente dopo 12 mesi senza utilizzo.",
        "Dati dell'account (nome ed email dall'accesso con Apple o Google, se lo usi): conservati finché esiste il tuo account e cancellati quando lo elimini.",
        "L'unico audio sui server di ReplyLingo sono le nostre voci di esempio pre-generate e la breve dicitura «Sent with ReplyLingo», mai registrazioni di qualcuno.",
        "Messaggi di «Aiuto e feedback» (il testo che scegli di inviarci dalle Impostazioni, le nostre risposte, il tuo ID account, la versione e la lingua dell'app): usati solo per risponderti e risolvere problemi, mai per la pubblicità. Ogni messaggio viene eliminato automaticamente 12 mesi dopo essere stato scritto e tutti vengono eliminati subito quando elimini il tuo account.",
      ],
    },
    {
      title: "Account e utilizzo",
      paragraphs: [
        "Puoi usare ReplyLingo come ospite oppure accedere con Apple o Google. Un account non è obbligatorio.",
        "Le traduzioni gratuite vengono contate per account e per dispositivo, così i crediti gratuiti non possono essere sfruttati abusivamente. Questo contatore è tutto ciò che viene conservato sul tuo utilizzo.",
      ],
    },
    {
      title: "Come vengono usati i tuoi dati",
      bullets: [
        "Convertire la voce in testo",
        "Tradurre i messaggi da una lingua all'altra",
        "Generare traduzioni e risposte parlate",
        "Mantenere la cronologia delle conversazioni sul tuo dispositivo",
      ],
      paragraphs: ["Le tue conversazioni non vengono mai usate per pubblicità, profilazione o scopi estranei."],
    },
    {
      title: "Le tue scelte e il consenso",
      paragraphs: [
        "ReplyLingo non può tradurre senza elaborazione con IA. Usando le funzioni di registrazione, condivisione o traduzione sei informato che la tua voce e il tuo testo vengono inviati a OpenAI e Google Cloud, come descritto sopra, al solo scopo di produrre la traduzione o l'audio richiesti.",
        "Hai il controllo: non viene inviato nulla a un fornitore di IA finché non avvii una traduzione. Puoi revocare il permesso del microfono nelle impostazioni del dispositivo, o smettere di usare le funzioni di IA, in qualsiasi momento.",
        "Se ritiri il consenso, ReplyLingo smette di inviare dati ai fornitori di IA e le funzioni che ne dipendono (trascrizione, traduzione, voce) non sono disponibili finché non acconsenti di nuovo. La cronologia già presente sul tuo dispositivo non viene toccata.",
      ],
    },
    {
      title: "Cancellare i tuoi dati",
      bullets: [
        "Cronologia, audio, trascrizioni e traduzioni: elimina la cronologia nell'app, oppure cancella i dati dell'app o disinstallala per rimuovere tutto dal dispositivo.",
        "Account: elimina il tuo account nell'app, oppure scrivici all'indirizzo qui sotto per chiedere la cancellazione dell'account e dei dati di accesso.",
      ],
      paragraphs: [
        "Poiché ReplyLingo non tiene alcuna copia delle tue conversazioni su un server, non ci sono dati di conversazione da cancellare. I dati elaborati da OpenAI o Google Cloud per soddisfare una richiesta sono regolati dalle loro politiche. Quando il tuo account viene eliminato, vengono cancellati il record dell'account, gli identificativi di accesso, il nome, l'e-mail e qualsiasi feedback inviato. Conserviamo solo il registro antiabuso del dispositivo descritto sopra (un hash irreversibile di un identificativo del dispositivo e un contatore di uso gratuito, senza collegamento a te o al tuo account), in modo che eliminare e ricreare un account non permetta di ottenere di nuovo uso gratuito; viene rimosso automaticamente dopo 12 mesi senza utilizzo.",
      ],
    },
    {
      title: "Statistiche",
      paragraphs: [
        "Raccogliamo statistiche anonime. Non contengono audio, testo né contenuti delle conversazioni e non sono mai usate per la pubblicità. Includono:",
      ],
      bullets: ["Versione dell'app", "Modello del dispositivo", "Log degli arresti anomali", "Utilizzo delle funzioni"],
    },
    {
      title: "Abbonamenti",
      paragraphs: [
        "Gli abbonamenti sono gestiti tramite RevenueCat e addebitati da App Store o Google Play.",
        "RevenueCat elabora lo stato dell'abbonamento necessario per gestire gli acquisti. ReplyLingo non riceve i dati della tua carta di pagamento.",
      ],
    },
    {
      title: "Sicurezza",
      paragraphs: [
        "Adottiamo misure di sicurezza standard del settore. I dati inviati ai fornitori di IA viaggiano su connessioni cifrate. L'audio viene elaborato in memoria e non viene mai scritto su disco né in un database, quindi non esiste alcuna registrazione salvata che possa essere trafugata.",
      ],
    },
    {
      title: "Minori",
      paragraphs: ["ReplyLingo non è destinato ai minori di 13 anni."],
    },
  ],
  contact: { heading: "Contatti", email: "Email:", phone: "Telefono:" },
};
