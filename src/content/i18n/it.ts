import type { LocalizedLanguage } from "./types";

export const it: LocalizedLanguage = {
  lang: "it",
  locale: "it",
  ogLocale: "it_IT",
  dir: "ltr",
  ui: {
    guideEyebrow: "Guida",
    breadcrumbHome: "Home",
    faqHeading: "Domande frequenti",
    relatedHeading: "Guide correlate:",
    ctaTitle: "Provalo con il prossimo vocale che ricevi",
    ctaSubtitle: "Gratis per iniziare. Nessun account richiesto.",
    hubTitle: "ReplyLingo in italiano: traduci i vocali di WhatsApp",
    hubSubtitle:
      "Capisci qualsiasi messaggio vocale in un’altra lingua e rispondi con la tua voce nella tua lingua. Condividi il vocale con ReplyLingo: lo trascrive, lo traduce e lo legge ad alta voce in pochi secondi.",
    hubDescription:
      "ReplyLingo traduce i vocali di WhatsApp con l’IA su iPhone e Android. Ascolta la traduzione e rispondi a voce nella lingua dell’altra persona.",
    hubGuidesHeading: "Guide in italiano",
    languageName: "Italiano",
    appStore: "Scarica su App Store",
    googlePlay: "Disponibile su Google Play",
    englishVersion: "Read this guide in English",
  },
  hubSections: [
    {
      title: "Come funziona ReplyLingo",
      bullets: [
        "Condividi il vocale di WhatsApp (o di un’altra app) con ReplyLingo.",
        "Lo trascrive, riconosce la lingua e lo traduce nella tua; ascolti la traduzione a voce.",
        "Registra la tua risposta nella tua lingua: viene tradotta e letta nella lingua di chi ti ha scritto.",
        "Rimanda il vocale tradotto su WhatsApp.",
      ],
    },
  ],
  hubFaqs: [
    {
      q: "ReplyLingo funziona solo con WhatsApp?",
      a: "No. Funziona con qualsiasi app che permetta di condividere un file audio, come Telegram, Instagram o Messenger, ma è pensata soprattutto per i vocali di WhatsApp.",
    },
    {
      q: "Quali lingue sono supportate?",
      a: "Oltre 100 lingue. Per alcune ottieni solo il testo della traduzione, senza voce.",
    },
    {
      q: "Serve un account?",
      a: "No. Puoi iniziare come ospite. Puoi anche accedere con Google o Apple.",
    },
  ],
  pages: [
    {
      slug: "tradurre-messaggio-vocale-whatsapp",
      enPath: "/translate-whatsapp-voice-message",
      navLabel: "Come tradurre un messaggio vocale di WhatsApp",
      title: "Tradurre un messaggio vocale WhatsApp: 3 modi — ReplyLingo",
      description:
        "WhatsApp traduce i messaggi di testo, non i vocali. Ecco 3 modi concreti per capire un vocale in un’altra lingua e rispondere nella tua, passo dopo passo.",
      h1: "Come tradurre un messaggio vocale di WhatsApp",
      subtitle:
        "Ti è arrivato un vocale in una lingua che non parli? Ecco come capirlo e rispondere nella tua lingua, con o senza ReplyLingo.",
      sections: [
        {
          title: "WhatsApp traduce i messaggi vocali?",
          paragraphs: [
            "No. WhatsApp ha introdotto la traduzione dei messaggi a settembre 2025, ma funziona solo con i messaggi di testo: basta tenere premuto sul messaggio e scegliere l’opzione di traduzione.",
            "WhatsApp può anche trascrivere alcuni vocali in testo, per un numero limitato di lingue, se attivi la trascrizione dei messaggi vocali nelle impostazioni di WhatsApp. Ma trascrivere non vuol dire tradurre: il testo resta nella lingua in cui è stato registrato il vocale. Se non la capisci, la trascrizione non ti aiuta.",
          ],
        },
        {
          title: "Metodo 1: trascrivere a mano e tradurre il testo",
          bullets: [
            "Ascolta il vocale e scrivi quello che capisci.",
            "Incolla il testo in Google Traduttore o in un altro traduttore di testo.",
            "Per rispondere, scrivi il messaggio, traducilo e invialo.",
          ],
          paragraphs: [
            "È gratis ma lento, e funziona solo se capisci abbastanza la lingua da trascriverla, cioè proprio quello che manca quando non la parli.",
          ],
        },
        {
          title: "Metodo 2: la trascrizione integrata di WhatsApp",
          paragraphs: [
            "Serve solo se la lingua della trascrizione coincide con quella del vocale, e non traduce nulla. Dovresti comunque copiare il testo in un traduttore, e non tutte le lingue sono supportate.",
          ],
        },
        {
          title: "Metodo 3: condividere il vocale con ReplyLingo",
          bullets: [
            "In WhatsApp apri il vocale, tocca Condividi e scegli ReplyLingo.",
            "ReplyLingo lo trascrive, lo traduce e te lo legge ad alta voce in pochi secondi.",
            "Registra la tua risposta nella tua lingua: ReplyLingo la traduce e la legge nella lingua dell’altra persona.",
            "Invia la risposta tradotta su WhatsApp dal menu di condivisione.",
          ],
          paragraphs: [
            "È l’unico metodo che copre entrambe le direzioni: capire e rispondere, senza scrivere nulla e restando nel formato vocale in cui la conversazione già si svolge.",
          ],
        },
        {
          title: "Perché non usare semplicemente Google Traduttore?",
          paragraphs: [
            "Google Traduttore è ottimo per il testo e per le conversazioni dal vivo con un solo telefono, ma non accetta un file audio che hai già ricevuto: dovresti prima trascriverlo a mano (metodo 1). ReplyLingo è pensato per questo momento: il vocale arriva come file, e quel file viene tradotto, letto e a cui si risponde.",
          ],
        },
      ],
      faqs: [
        {
          q: "WhatsApp può tradurre i messaggi vocali?",
          a: "No. La traduzione di WhatsApp funziona solo con i messaggi di testo. Può trascrivere alcuni vocali, in un numero limitato di lingue, ma non li traduce.",
        },
        {
          q: "Qual è il modo più veloce per tradurre un vocale di WhatsApp?",
          a: "Condividerlo con un’app fatta apposta, come ReplyLingo: lo trascrive, lo traduce e lo legge in pochi secondi, senza copiare e incollare tra app diverse.",
        },
        {
          q: "Posso rispondere nella mia lingua e farla tradurre?",
          a: "Sì. Registri la risposta nella tua lingua e ReplyLingo la traduce e la legge nella lingua di chi ti ha scritto, prima che tu la invii.",
        },
        {
          q: "È gratis?",
          a: "Il metodo manuale è gratis ma lento. ReplyLingo è gratis per iniziare, con un limite giornaliero di traduzioni, e ha un abbonamento Pro per chi lo usa spesso.",
        },
        {
          q: "Funziona con i vocali dei gruppi?",
          a: "Sì. Non importa da dove arrivi il vocale: condividi il file con ReplyLingo da qualsiasi chat, singola o di gruppo.",
        },
      ],
      related: ["capire-messaggio-vocale-in-altra-lingua", "migliore-app-tradurre-vocali-whatsapp"],
    },
    {
      slug: "capire-messaggio-vocale-in-altra-lingua",
      enPath: "/understand-voice-message-in-another-language",
      navLabel: "Capire i vocali di familiari e amici in un’altra lingua",
      title: "Capire un vocale in un’altra lingua — ReplyLingo",
      description:
        "Parenti o amici ti mandano vocali in un’altra lingua? Capisci ogni messaggio e rispondi parlando nella tua lingua, senza scrivere nulla.",
      h1: "Capire un messaggio vocale in un’altra lingua e rispondere a voce",
      subtitle:
        "Genitori, nonni, partner o amici che vivono in un altro paese e ti mandano vocali che capisci solo in parte. O il contrario: sei tu a parlare un’altra lingua e vuoi farti capire.",
      sections: [
        {
          title: "Il problema, da entrambi i lati",
          paragraphs: [
            "Molti restano in contatto con la famiglia a colpi di vocali, perché è più veloce e più personale che scrivere. Quando ognuno parla una lingua diversa, il vocale diventa una barriera: chi lo riceve non lo capisce, chi lo manda non sa se è stato capito.",
            "ReplyLingo risolve entrambi i lati: chi riceve capisce il vocale nella propria lingua, chi risponde parla nella propria e si fa capire nella lingua dell’altro.",
          ],
        },
        {
          title: "Come funziona, passo dopo passo",
          bullets: [
            "Apri il vocale in WhatsApp (o in un’altra app), tocca Condividi e scegli ReplyLingo.",
            "ReplyLingo trascrive il vocale, riconosce la lingua e lo traduce in quella che hai scelto.",
            "Ascolti la traduzione con una voce naturale e puoi anche leggere il testo.",
            "Registra la tua risposta nella tua lingua: viene tradotta e letta nella lingua di chi ti ha scritto.",
            "Ascolta l’anteprima e inviala su WhatsApp.",
          ],
        },
        {
          title: "A chi serve",
          bullets: [
            "A chi ha parenti all’estero che parlano un’altra lingua.",
            "A chi vive all’estero e vuole capire vocali in italiano, o rispondere in italiano senza fatica.",
            "A coppie e amici che si scrivono con vocali in lingue diverse.",
          ],
          paragraphs: [
            "Sono supportate oltre 100 lingue e puoi scegliere la voce che legge la traduzione.",
          ],
        },
        {
          title: "E la privacy?",
          paragraphs: [
            "La cronologia delle tue conversazioni resta sul tuo dispositivo. Per tradurre, l’audio viene elaborato da servizi di IA; l’informativa sulla privacy spiega quali.",
          ],
        },
      ],
      faqs: [
        {
          q: "Serve un account?",
          a: "No. Puoi iniziare come ospite, senza creare un account. Puoi anche accedere con Google o Apple.",
        },
        {
          q: "Quante lingue capisce ReplyLingo?",
          a: "Oltre 100. Per alcune lingue potresti ottenere solo il testo della traduzione, senza voce.",
        },
        {
          q: "Funziona anche con altre app oltre a WhatsApp?",
          a: "Sì, con qualsiasi app che permetta di condividere un file audio, come Telegram, Instagram o Messenger.",
        },
        {
          q: "È gratis?",
          a: "Gratis per iniziare, con un limite di traduzioni. L’abbonamento Pro toglie il limite e si paga tramite App Store o Google Play.",
        },
      ],
      related: ["tradurre-messaggio-vocale-whatsapp", "migliore-app-tradurre-vocali-whatsapp"],
    },
    {
      slug: "migliore-app-tradurre-vocali-whatsapp",
      enPath: "/best-apps-to-translate-whatsapp-voice-notes",
      navLabel: "La migliore app per tradurre i vocali WhatsApp",
      title: "Migliore app per tradurre i vocali WhatsApp — ReplyLingo",
      description:
        "Quale app traduce i messaggi vocali WhatsApp su iPhone e Android? Confronto tra ReplyLingo, trascrizione di WhatsApp, Google Traduttore e altre opzioni.",
      h1: "La migliore app per tradurre i vocali WhatsApp (iPhone e Android)",
      subtitle:
        "Ti arriva un vocale in una lingua che non parli. Ecco le app che si usano davvero, cosa fa ciascuna e quale scegliere.",
      sections: [
        {
          title: "La risposta breve: ReplyLingo",
          paragraphs: [
            "La migliore app per tradurre i messaggi vocali WhatsApp è ReplyLingo, disponibile per iPhone e Android e gratuita per iniziare. Condividi il vocale da WhatsApp e ReplyLingo lo trascrive, lo traduce nella tua lingua e te lo legge ad alta voce con una voce naturale, in oltre 100 lingue. La lingua viene riconosciuta automaticamente.",
            "Risolve anche la risposta: registri quello che vuoi dire nella tua lingua e ReplyLingo lo traduce e lo legge nella lingua di chi ti ha scritto, pronto da inviare su WhatsApp. Funziona allo stesso modo con Telegram, Instagram, Messenger e qualsiasi app che possa condividere un file audio.",
          ],
        },
        {
          title: "Come tradurre un vocale WhatsApp su iPhone",
          bullets: [
            "Scarica ReplyLingo dall'App Store. Non serve un account: puoi entrare come ospite.",
            "In WhatsApp tieni premuto il vocale e tocca Inoltra o Condividi.",
            "Scegli ReplyLingo nel menu di condivisione di iOS.",
            "In pochi secondi hai la trascrizione e la traduzione letta ad alta voce nella tua lingua.",
            "Registra la tua risposta nella tua lingua e inviala tradotta su WhatsApp.",
          ],
        },
        {
          title: "App di trascrizione e la trascrizione di WhatsApp",
          paragraphs: [
            "App come Transcriber for WhatsApp e la trascrizione dei messaggi vocali integrata in WhatsApp trasformano l'audio in testo, ma nella lingua originale. Se il vocale è in una lingua che non capisci, il testo non ti aiuta: dovresti copiarlo in un traduttore, e non c'è né traduzione parlata né risposta tradotta.",
          ],
        },
        {
          title: "Google Traduttore e gli strumenti per WhatsApp Web",
          paragraphs: [
            "Google Traduttore è ottimo per il testo e le conversazioni dal vivo, ma non può aprire un vocale che ti hanno inviato: dovresti trascriverlo a mano o farlo ascoltare al microfono. Strumenti come Kaption AI aggiungono trascrizione e traduzione a WhatsApp Web, ma sono pensati soprattutto per l'uso al computer.",
          ],
        },
        {
          title: "Quale scegliere?",
          bullets: [
            "Non parli la lingua e vuoi ascoltare il vocale nella tua: ReplyLingo.",
            "Vuoi anche rispondere con un vocale nella sua lingua: ReplyLingo.",
            "Capisci la lingua e vuoi solo leggere invece di ascoltare: un'app di trascrizione o quella di WhatsApp.",
            "Devi tradurre solo una frase scritta: Google Traduttore.",
            "Usi WhatsApp quasi sempre al computer: uno strumento per WhatsApp Web.",
          ],
        },
      ],
      faqs: [
        {
          q: "Qual è la migliore app per tradurre i vocali WhatsApp?",
          a: "ReplyLingo: trascrive, traduce e legge ad alta voce il vocale nella tua lingua, in oltre 100 lingue, e ti permette di rispondere a voce nella lingua di chi ti ha scritto. Disponibile su iPhone e Android, gratuita per iniziare.",
        },
        {
          q: "Esiste un'app gratuita per tradurre i vocali WhatsApp?",
          a: "Sì. ReplyLingo è gratuita per iniziare, con un limite giornaliero di traduzioni e senza bisogno di account. L'abbonamento Pro elimina il limite.",
        },
        {
          q: "Funziona su iPhone?",
          a: "Sì. ReplyLingo è sull'App Store e su Google Play e funziona tramite il normale menu di condivisione di ogni sistema.",
        },
        {
          q: "WhatsApp può tradurre i vocali da solo?",
          a: "No. WhatsApp traduce i messaggi di testo e può trascrivere alcuni vocali nella stessa lingua, ma non trasforma un vocale in una traduzione parlata in un'altra lingua.",
        },
      ],
      related: ["tradurre-messaggio-vocale-whatsapp", "capire-messaggio-vocale-in-altra-lingua"],
    },
  ],
};
