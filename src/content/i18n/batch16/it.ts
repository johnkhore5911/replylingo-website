import { pairs12, type Pair12, type Ui12 } from "../batch12/build";
import { B16_DATE } from "./free";

// Batch 16 (italiano). Etichette dell'app: ReplyLingo-Mobile/src/locales/it/common.json
const ui: Ui12 = {
  updated: "Ultimo aggiornamento: 26 novembre 2026",
  shortTitle: "La risposta breve",
  stepsTitle: "Passo dopo passo",
  replyTitle: "Rispondere senza conoscere la lingua",
  whoTitle: "A chi serve",
  tipsTitle: "Consigli per una traduzione più chiara",
  short: (p) =>
    `Per tradurre un messaggio vocale in ${p.l} in italiano, condividilo da WhatsApp o Telegram con ReplyLingo, un'app per iPhone e Android gratis per iniziare. L'app riconosce ${p.lThe}, scrive ciò che viene detto, lo traduce in italiano e lo legge ad alta voce. Poi registri la risposta in italiano e ReplyLingo la pronuncia in ${p.l}, pronta da rimandare nella stessa chat.`,
  steps: (p) => [
    "Installa ReplyLingo dall'App Store o da Google Play e tocca Continua come Ospite.",
    "In Impostazioni apri Lingua di traduzione preferita e scegli l'italiano.",
    `In WhatsApp o Telegram tieni premuto il vocale in ${p.l} e tocca Condividi.`,
    "Scegli ReplyLingo nel menu di condivisione.",
    "Leggi e ascolta la traduzione. Con Mostra originale vedi il testo nella lingua parlata.",
    "Registra la risposta in italiano, controlla l'anteprima e condividi l'audio tradotto nella chat.",
  ],
  howTo: (p) => `Tradurre un vocale in ${p.l} in italiano con ReplyLingo`,
  reply: (p) =>
    `Per rispondere non serve parlare ${p.lThe}: parli in italiano, ReplyLingo traduce e pronuncia la risposta in ${p.l} con una voce sintetica (non la tua). Puoi ascoltarla prima di inviarla. Se contiene cifre, date o indirizzi, ricontrollali.`,
  tips: [
    "I vocali molto lunghi vanno divisi: ReplyLingo traduce i primi 3 minuti e te lo segnala.",
    "Una registrazione in un posto tranquillo si capisce meglio di una con musica o traffico.",
    "Per soldi, salute o documenti conferma le cose importanti con chi ha mandato il messaggio.",
  ],
  faqs: (p) => [
    {
      q: `WhatsApp traduce i vocali in ${p.l}?`,
      a: "Non da solo. WhatsApp può trascrivere alcuni vocali nella stessa lingua, per un elenco limitato di lingue, ma non li traduce. ReplyLingo ti dà trascrizione e traduzione in un solo passaggio.",
    },
    {
      q: "Quanto costa?",
      a: "Iniziare è gratis: 3 traduzioni a settimana senza dati di pagamento. Pro toglie il limite e il prezzo attuale è indicato nell'app.",
    },
    {
      q: "Che fine fa il mio audio?",
      a: "La cronologia resta sul telefono e ReplyLingo non conserva sul server copie di audio, trascrizioni o traduzioni. L'audio va ai fornitori di IA (OpenAI e Google Cloud) solo per il tempo dell'elaborazione.",
    },
  ],
  baseRelated: [
    "tradurre-messaggio-vocale-whatsapp",
    "rispondere-a-un-vocale-in-un-altra-lingua",
    "app-gratis-per-tradurre-messaggi-vocali",
  ],
  relatedEn: ["/how-to-translate-a-voice-message", "/pricing", "/languages"],
};

const pairs: Pair12[] = [
  {
    slug: "tradurre-vocale-francese-in-italiano",
    l: "francese",
    lThe: "il francese",
    navLabel: "Tradurre un vocale francese in italiano",
    title: "Traduttore vocale francese italiano per WhatsApp",
    description:
      "Traduci un vocale dal francese all'italiano: condividilo da WhatsApp con ReplyLingo, leggi e ascolta, poi rispondi a voce in francese.",
    h1: "Traduttore vocale dal francese all'italiano per i messaggi di WhatsApp",
    subtitle:
      "Un vocale in francese da un cliente, un collega o un parente. Capiscilo in italiano e rispondi in francese senza scrivere nulla.",
    whyTitle: "Il francese parlato inganna",
    why: [
      "Scritto, il francese somiglia molto all'italiano. Parlato, molte lettere non si pronunciano, le parole si legano tra loro e il parlato quotidiano accorcia le frasi: ciò che leggeresti senza problemi all'ascolto sfugge.",
      "ReplyLingo riconosce il francese da solo, che venga dalla Francia, dal Belgio, dalla Svizzera o dall'Africa francofona. Con gergo, forte accento o rumore la precisione può calare.",
    ],
    who: [
      "Chi lavora con clienti, fornitori o colleghi francofoni.",
      "Famiglie e coppie italo-francesi.",
      "Host e affittacamere con ospiti di lingua francese.",
      "Chi studia francese e vuole controllare di aver capito.",
    ],
    faqs: [
      {
        q: "C'è un'app che traduce i vocali dal francese all'italiano?",
        a: "Sì. ReplyLingo, per iPhone e Android, traduce i vocali francesi ricevuti su WhatsApp, Telegram o altre app che condividono audio, e ti fa rispondere a voce in francese.",
      },
      {
        q: "Funziona anche dall'italiano al francese?",
        a: "Sì. La risposta registrata in italiano viene tradotta e pronunciata in francese.",
      },
    ],
  },
  {
    slug: "tradurre-vocale-spagnolo-in-italiano",
    l: "spagnolo",
    lThe: "lo spagnolo",
    navLabel: "Tradurre un vocale spagnolo in italiano",
    title: "Traduttore vocale spagnolo italiano per WhatsApp",
    description:
      "Traduci un vocale dallo spagnolo all'italiano: condividilo da WhatsApp con ReplyLingo, leggi e ascolta, poi rispondi a voce in spagnolo.",
    h1: "Traduttore vocale dallo spagnolo all'italiano per i messaggi di WhatsApp",
    subtitle:
      "Audio in spagnolo veloci da Spagna o America Latina. Capiscili in italiano e rispondi nella lingua di chi scrive.",
    whyTitle: "Simile, ma non abbastanza",
    why: [
      "Italiano e spagnolo si somigliano, e proprio per questo si fraintende: i falsi amici cambiano il senso di una frase e il ritmo rapido, soprattutto di alcune varietà caraibiche o andaluse, fa perdere pezzi interi.",
      "ReplyLingo riconosce lo spagnolo automaticamente e traduce tutto il messaggio. Con Mostra originale confronti il testo spagnolo. Rumore e gergo locale riducono la precisione.",
    ],
    who: [
      "Famiglie con parenti in Spagna o in America Latina.",
      "Datori di lavoro e famiglie che comunicano con collaboratori domestici o badanti.",
      "Professionisti con clienti ispanofoni.",
      "Studenti in Erasmus e viaggiatori.",
    ],
    faqs: [
      {
        q: "Come traduco un audio spagnolo di WhatsApp in italiano?",
        a: "Tieni premuto il messaggio, tocca Condividi e scegli ReplyLingo. In pochi secondi hai testo e traduzione in italiano, anche da ascoltare.",
      },
      {
        q: "Capisce lo spagnolo dell'America Latina?",
        a: "Riconosce lo spagnolo senza che tu scelga la variante. La precisione dipende da accento, velocità e qualità dell'audio.",
      },
    ],
  },
  {
    slug: "tradurre-vocale-arabo-in-italiano",
    l: "arabo",
    lThe: "l'arabo",
    navLabel: "Tradurre un vocale arabo in italiano",
    title: "Tradurre un messaggio vocale arabo in italiano",
    description:
      "Traduci un vocale dall'arabo all'italiano: condividilo da WhatsApp con ReplyLingo, leggi e ascolta, poi rispondi a voce in arabo.",
    h1: "Come tradurre un messaggio vocale dall'arabo all'italiano",
    subtitle:
      "Un vocale in arabo, un alfabeto che non leggi e nessun testo da incollare. Ecco come averlo in italiano, da leggere e ascoltare.",
    whyTitle: "Dialetti arabi e testo che non c'è",
    why: [
      "Nella vita quotidiana si parla in dialetto, per esempio egiziano, marocchino, tunisino o siriano, molto diverso dall'arabo standard dei corsi. E un vocale non si può copiare in un traduttore di testo.",
      "ReplyLingo riconosce l'arabo automaticamente e lavora sull'audio. I dialetti del Maghreb, il parlato veloce e il rumore possono ridurre la precisione: conferma nomi, orari e importi.",
    ],
    who: [
      "Datori di lavoro, cantieri e aziende agricole con collaboratori arabofoni.",
      "Insegnanti, mediatori e sportelli che parlano con le famiglie.",
      "Coppie e famiglie miste.",
      "Vicini e volontari.",
    ],
    faqs: [
      {
        q: "C'è un'app per tradurre i vocali arabi in italiano?",
        a: "Sì. ReplyLingo, su iPhone e Android, traduce i vocali arabi in italiano e pronuncia la tua risposta in arabo.",
      },
      {
        q: "Devo saper leggere l'arabo?",
        a: "No. Ricevi la traduzione in italiano come testo e come voce, senza leggere né scrivere in arabo.",
      },
    ],
  },
];

export const itB16 = pairs12(ui, pairs, B16_DATE);
