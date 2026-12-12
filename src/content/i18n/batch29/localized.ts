import type { LocalizedPage } from "../types";
import { page19, type Page19 } from "../batch19/build";

// Batch 29 (12 Dec 2026): 5 native localized pages, `unlisted`, no `enPath`, so no existing page changes.
// Search Console, last 3 months: es "traductor de inglés a español audio" 48 impressions (pos 84.8), "traducir audio
// ingles español" 38 (76.0), "traductor de audio de inglés a español" 22 (68.8), "traductor inglés español audio" 22
// (73.8); pt "tradutor de audio" 17 (51.1); pl "tłumaczenie wiadomości głosowych" 52 (24.7); it "traduzione vocale" 20
// (37.2), "traduttore vocale" 37 (45.1), "traduttore voce" 17 (42.7). Bing, last 3 months: pt "traduza e responda" (3.2).
// Same facts as batch 28: iPhone and Android, share from any app, 100+ languages, free to start, no account, synthetic
// reply voice, not a live call interpreter, history on the device. Groq (OpenAI backup), OpenAI, Google Cloud.
export const B29_DATE = "2026-12-12";
const page = (p: Page19): LocalizedPage => ({ ...page19(p), published: B29_DATE, modified: B29_DATE });

// ---------------- Spanish ----------------
export const esB29 = [
  page({
    slug: "traductor-de-audio-ingles-espanol",
    navLabel: "Traductor de audio inglés español",
    title: "Traductor de audio inglés español para audios de WhatsApp",
    description: "Traduce audios de inglés a español: comparte el audio, léelo y escúchalo en español y responde con un audio en inglés. iPhone y Android, gratis.",
    h1: "Traductor de audio de inglés a español",
    subtitle: "Para los audios en inglés que te llegan por WhatsApp, Telegram o Instagram: entiéndelos en español y contesta con tu voz en inglés.",
    updated: "Última actualización: 12 de diciembre de 2026",
    short: [
      "La respuesta corta",
      "Para traducir un audio de inglés a español, compártelo con ReplyLingo (iPhone y Android, gratis para empezar). La app escribe lo que se dice en inglés, lo traduce al español y te lo lee en voz alta. Después grabas tu respuesta en español y ReplyLingo la convierte en un audio en inglés para enviarlo en el mismo chat. No hace falta crear cuenta. Si lo que necesitas es traducir una conversación en vivo, cara a cara, usa el modo conversación de Google Traductor. ReplyLingo es nuestra app.",
    ],
    compare: {
      title: "Opciones para traducir audio de inglés a español",
      note: "Según las páginas de cada herramienta, consultadas el 12 de diciembre de 2026.",
      headers: ["Herramienta", "Audio que ya recibiste", "Respuesta en audio en inglés", "Mejor para"],
      rows: [
        ["ReplyLingo (nuestra app)", "Sí, desde Compartir", "Sí, con voz sintética", "Audios de WhatsApp y otras apps"],
        ["Google Traductor", "No: hay que reproducir el audio cerca del micrófono", "No, lees la traducción", "Conversaciones en vivo y textos"],
        ["Transcripción de WhatsApp", "Solo lo pasa a texto en inglés, no traduce", "No", "Leer un audio en su idioma"],
        ["ChatGPT", "Sí, subiendo el archivo", "No da un audio listo para enviar", "Preguntas sobre el contenido"],
      ],
    },
    extra: [
      [
        "Lo que conviene saber del inglés hablado",
        [
          "Los audios en inglés suelen ir rápido y con contracciones (gonna, wanna, y'all). ReplyLingo traduce el sentido completo, no palabra por palabra.",
          "Acentos de EE. UU., Reino Unido, India o Australia funcionan; el ruido de fondo es lo que más baja la precisión.",
          "Revisa nombres, cifras, fechas y direcciones con quien te lo envió.",
        ],
      ],
    ],
    steps: [
      "Cómo traducir un audio de inglés a español con ReplyLingo",
      [
        "Instala ReplyLingo desde App Store o Google Play y toca Continuar como invitado.",
        "En WhatsApp, mantén pulsado el audio en inglés y toca Compartir (en iPhone: Reenviar y luego Compartir).",
        "Elige ReplyLingo. Detecta el idioma solo.",
        "Lee la transcripción en inglés y la traducción al español, o tócala para escucharla.",
        "Graba tu respuesta en español y comparte el audio en inglés en el chat.",
      ],
    ],
    checks: [
      "Antes de confiar en la traducción",
      [
        "El ruido, los acentos fuertes y el habla muy rápida bajan la precisión.",
        "Groq pasa el audio a texto (OpenAI como respaldo), OpenAI traduce y la voz la genera Google Cloud. ReplyLingo no guarda una copia del audio.",
        "Confirma nombres, cifras, fechas y direcciones con quien envió el audio.",
      ],
    ],
    links: [
      { href: "/es/traducir-audio-de-ingles-a-espanol", label: "Traducir un audio de inglés a español" },
      { href: "/es/traductor-de-voz-ingles-espanol", label: "Traductor de voz inglés español" },
    ],
    faqs: [
      { q: "¿Cuál es el mejor traductor de audio de inglés a español?", a: "Para audios que recibes en WhatsApp u otras apps, ReplyLingo: compartes el audio, lo lees y escuchas en español y respondes con un audio en inglés. Para hablar en vivo, el modo conversación de Google Traductor." },
      { q: "¿Puedo responder en inglés si no lo hablo?", a: "Sí. Grabas en español y ReplyLingo lo dice en inglés con una voz sintética natural. Escucha la vista previa antes de enviarlo." },
      { q: "¿Funciona con audios largos?", a: "Sí, con audios de hasta 15 minutos." },
      { q: "¿Es gratis?", a: "Puedes empezar gratis y sin crear cuenta. Hay un plan de pago para usarlo más." },
    ],
    related: ["traducir-audio-de-ingles-a-espanol", "traductor-de-voz-ingles-espanol", "traducir-audio-whatsapp", "responder-audio-en-otro-idioma"],
    relatedEn: [],
  }),
];

// ---------------- Portuguese ----------------
const PT_CHECKS: [string, string[]] = [
  "Antes de confiar na tradução",
  [
    "Barulho, sotaque forte e fala rápida diminuem a precisão.",
    "A Groq transforma o áudio em texto (OpenAI como reserva), a OpenAI traduz e a voz é gerada pelo Google Cloud. O ReplyLingo não guarda uma cópia do áudio.",
    "Confirme nomes, valores, datas e endereços com quem enviou.",
  ],
];
const PT_UPDATED = "Última atualização: 12 de dezembro de 2026";

export const ptB29 = [
  page({
    slug: "tradutor-de-audio",
    navLabel: "Tradutor de áudio",
    title: "Tradutor de áudio: traduza áudios do WhatsApp em segundos",
    description: "Tradutor de áudio para iPhone e Android: compartilhe o áudio, leia e ouça em português e responda com um áudio no idioma da pessoa. Grátis para começar.",
    h1: "Tradutor de áudio para áudios do WhatsApp e outros apps",
    subtitle: "Recebeu um áudio em inglês, espanhol ou outro idioma? Veja como entender em português e responder falando, sem copiar nada.",
    updated: PT_UPDATED,
    short: [
      "A resposta curta",
      "O jeito mais simples de traduzir um áudio que você recebeu é compartilhá-lo com o ReplyLingo (iPhone e Android, grátis para começar). O app detecta o idioma, escreve o que foi dito, traduz para o português e lê em voz alta. Para responder, você grava em português e o ReplyLingo transforma em um áudio no idioma da pessoa. Funciona com WhatsApp, Telegram, Instagram, Messenger e qualquer app que compartilhe áudio, em mais de 100 idiomas e sem criar conta. Para uma conversa ao vivo, use o modo conversa do Google Tradutor. O ReplyLingo é o nosso app.",
    ],
    picks: [
      "Que tipo de tradutor de áudio você precisa?",
      [
        "Áudio que já chegou no WhatsApp ou outro app: ReplyLingo, que abre o arquivo e te dá uma resposta em áudio.",
        "Conversa ao vivo, pessoalmente: modo conversa do Google Tradutor ou do Microsoft Translator.",
        "Arquivo de áudio ou gravação do celular: também dá para compartilhar com o ReplyLingo.",
      ],
    ],
    steps: [
      "Como traduzir um áudio com o ReplyLingo",
      [
        "Instale o ReplyLingo pela App Store ou Google Play e toque em Continuar como Convidado.",
        "No WhatsApp, segure o áudio e toque em Compartilhar (no iPhone: Encaminhar e depois Compartilhar).",
        "Escolha o ReplyLingo. Ele detecta o idioma sozinho.",
        "Leia a transcrição e a tradução em português, ou toque para ouvir.",
        "Grave sua resposta em português e compartilhe o áudio traduzido na conversa.",
      ],
    ],
    checks: PT_CHECKS,
    links: [
      { href: "/pt/traduzir-audio-whatsapp", label: "Traduzir áudio do WhatsApp" },
      { href: "/pt/tradutor-de-voz", label: "Tradutor de voz" },
    ],
    faqs: [
      { q: "Qual é o melhor tradutor de áudio?", a: "Para áudios recebidos no WhatsApp e outros apps, o ReplyLingo: você compartilha o áudio, lê e ouve em português e responde com um áudio no idioma da pessoa. Para conversa ao vivo, o modo conversa do Google Tradutor." },
      { q: "O WhatsApp traduz áudio?", a: "Não. O WhatsApp pode transcrever alguns áudios no idioma original, mas não traduz. Para traduzir, compartilhe o áudio com um app como o ReplyLingo." },
      { q: "Traduz áudios longos?", a: "Sim, áudios de até 15 minutos." },
      { q: "É grátis?", a: "Dá para começar grátis e sem conta. Há um plano pago para usar mais." },
    ],
    related: ["traduzir-audio-whatsapp", "tradutor-de-voz", "aplicativo-gratis-para-traduzir-audio", "traduzir-gravacao-ou-arquivo-de-audio"],
    relatedEn: [],
  }),
  page({
    slug: "traduzir-e-responder-audio",
    navLabel: "Traduzir e responder áudio",
    title: "Traduza e responda áudios em outro idioma (WhatsApp)",
    description: "Traduza um áudio recebido e responda com um áudio no idioma da pessoa, falando em português. Passo a passo no WhatsApp, iPhone e Android.",
    h1: "Traduza e responda áudios em outro idioma",
    subtitle: "Entender o áudio é metade do caminho. Veja como responder com a sua voz traduzida, no idioma de quem mandou.",
    updated: PT_UPDATED,
    short: [
      "A resposta curta",
      "Para traduzir e responder um áudio em outro idioma, compartilhe o áudio com o ReplyLingo (iPhone e Android, grátis para começar). Você lê e ouve a mensagem em português e, na mesma tela, grava sua resposta falando em português. O ReplyLingo traduz e transforma em um áudio no idioma da pessoa, com voz sintética natural, para você enviar na conversa. Assim, a conversa continua por áudio dos dois lados. O ReplyLingo é o nosso app.",
    ],
    extra: [
      [
        "Dicas para uma resposta que soa natural",
        [
          "Fale frases curtas e claras: a tradução fica mais natural.",
          "Ouça a prévia antes de enviar e grave de novo se quiser mudar algo.",
          "A voz da resposta é sintética, não é um clone da sua voz.",
          "Nomes próprios e apelidos costumam passar bem; confira números e datas.",
        ],
      ],
      [
        "Quando isso ajuda",
        [
          "Família ou sogros que mandam áudio em espanhol, inglês, italiano ou outro idioma.",
          "Clientes e fornecedores estrangeiros no WhatsApp Business.",
          "Relacionamento à distância com alguém que fala outra língua.",
        ],
      ],
    ],
    steps: [
      "Como traduzir e responder um áudio com o ReplyLingo",
      [
        "Instale o ReplyLingo pela App Store ou Google Play e toque em Continuar como Convidado.",
        "No WhatsApp, segure o áudio e toque em Compartilhar (no iPhone: Encaminhar e depois Compartilhar).",
        "Escolha o ReplyLingo e leia ou ouça a tradução em português.",
        "Toque para responder e grave sua mensagem em português.",
        "Ouça a prévia no idioma da pessoa e compartilhe o áudio na conversa.",
      ],
    ],
    checks: PT_CHECKS,
    links: [
      { href: "/pt/responder-audio-em-outro-idioma", label: "Responder áudio em outro idioma" },
      { href: "/pt/traduzir-audio-whatsapp", label: "Traduzir áudio do WhatsApp" },
    ],
    faqs: [
      { q: "Existe um app que traduz e responde áudio?", a: "Sim. O ReplyLingo traduz o áudio que você recebeu e transforma a sua resposta, gravada em português, em um áudio no idioma da pessoa." },
      { q: "A pessoa vai ouvir a minha voz?", a: "Não. A resposta usa uma voz sintética natural, não um clone da sua voz." },
      { q: "Funciona no Telegram e no Instagram?", a: "Sim, com qualquer app que consiga compartilhar áudio." },
      { q: "Preciso saber o idioma da pessoa?", a: "Não. O ReplyLingo detecta o idioma do áudio sozinho e responde nele." },
    ],
    related: ["responder-audio-em-outro-idioma", "traduzir-audio-whatsapp", "tradutor-relacionamento-a-distancia", "tradutor-de-audios-para-a-familia"],
    relatedEn: [],
  }),
];

// ---------------- Polish ----------------
export const plB29 = [
  page({
    slug: "tlumaczenie-wiadomosci-glosowych",
    navLabel: "Tłumaczenie wiadomości głosowych",
    title: "Tłumaczenie wiadomości głosowych z WhatsAppa i Messengera",
    description: "Tłumaczenie wiadomości głosowych z dowolnego języka na polski i odpowiedź głosem w języku nadawcy. iPhone i Android, za darmo na start.",
    h1: "Tłumaczenie wiadomości głosowych",
    subtitle: "Dostajesz głosówki po angielsku, niemiecku, ukraińsku albo w innym języku? Tak je zrozumiesz po polsku i odpowiesz głosem.",
    updated: "Ostatnia aktualizacja: 12 grudnia 2026",
    short: [
      "Krótka odpowiedź",
      "Najprościej przetłumaczyć wiadomość głosową, udostępniając ją do ReplyLingo (iPhone i Android, za darmo na start). Aplikacja sama rozpoznaje język, zapisuje, co zostało powiedziane, tłumaczy na polski i czyta tłumaczenie na głos. Potem nagrywasz odpowiedź po polsku, a ReplyLingo zamienia ją na wiadomość głosową w języku nadawcy. Działa z WhatsAppem, Messengerem, Telegramem, Instagramem i każdą aplikacją, która udostępnia audio, w ponad 100 językach i bez zakładania konta. ReplyLingo to nasza aplikacja.",
    ],
    picks: [
      "Skąd najczęściej przychodzą głosówki do tłumaczenia",
      [
        "Praca za granicą: wiadomości od szefa, klientów lub współpracowników po niemiecku, holendersku albo angielsku.",
        "Opieka i rodzina: głosówki od rodziny podopiecznego lub krewnych za granicą.",
        "Wiadomości po ukraińsku i rosyjsku od współpracowników i znajomych.",
      ],
    ],
    steps: [
      "Jak przetłumaczyć wiadomość głosową w ReplyLingo",
      [
        "Zainstaluj ReplyLingo z App Store lub Google Play i wybierz Kontynuuj jako gość.",
        "W WhatsAppie przytrzymaj wiadomość głosową i wybierz Udostępnij (na iPhonie: Przekaż, potem Udostępnij).",
        "Wybierz ReplyLingo. Język zostanie rozpoznany automatycznie.",
        "Przeczytaj transkrypcję i tłumaczenie na polski albo odsłuchaj je.",
        "Nagraj odpowiedź po polsku i udostępnij przetłumaczoną głosówkę w czacie.",
      ],
    ],
    checks: [
      "Zanim zaufasz tłumaczeniu",
      [
        "Hałas, mocny akcent i szybka mowa obniżają dokładność.",
        "Groq zamienia mowę na tekst (OpenAI jako zapas), OpenAI tłumaczy, a głos generuje Google Cloud. ReplyLingo nie przechowuje kopii nagrania.",
        "Imiona, kwoty, daty i adresy sprawdź u nadawcy.",
      ],
    ],
    links: [
      { href: "/pl/jak-przetlumaczyc-wiadomosc-glosowa", label: "Jak przetłumaczyć wiadomość głosową" },
      { href: "/pl/tlumaczenie-wiadomosci-glosowej-whatsapp", label: "Tłumaczenie wiadomości głosowej z WhatsAppa" },
    ],
    faqs: [
      { q: "Jaka aplikacja tłumaczy wiadomości głosowe?", a: "ReplyLingo tłumaczy wiadomości głosowe z WhatsAppa, Messengera, Telegrama i innych aplikacji na polski i pozwala odpowiedzieć głosem w języku nadawcy. Działa na iPhonie i Androidzie." },
      { q: "Czy WhatsApp sam tłumaczy głosówki?", a: "Nie. WhatsApp może pokazać transkrypcję niektórych wiadomości w oryginalnym języku, ale ich nie tłumaczy." },
      { q: "Czy mogę odpowiedzieć po niemiecku, jeśli go nie znam?", a: "Tak. Nagrywasz po polsku, a ReplyLingo wypowiada odpowiedź po niemiecku syntetycznym głosem. Odsłuchaj podgląd przed wysłaniem." },
      { q: "Czy to jest darmowe?", a: "Możesz zacząć za darmo i bez konta. Do częstszego używania jest plan płatny." },
    ],
    related: ["jak-przetlumaczyc-wiadomosc-glosowa", "tlumaczenie-wiadomosci-glosowej-whatsapp", "darmowa-aplikacja-do-tlumaczenia-wiadomosci-glosowych", "odpowiedz-na-wiadomosc-glosowa-w-innym-jezyku"],
    relatedEn: [],
  }),
];

// ---------------- Italian ----------------
export const itB29 = [
  page({
    slug: "traduzione-vocale",
    navLabel: "Traduzione vocale",
    title: "Traduzione vocale dei messaggi vocali: come funziona",
    description: "Traduzione vocale per i vocali di WhatsApp, Telegram e Instagram: ascolta il messaggio in italiano e rispondi con un vocale nella lingua di chi scrive.",
    h1: "Traduzione vocale dei messaggi vocali",
    subtitle: "Che tipo di traduzione vocale ti serve, cosa può fare il telefono da solo e come tradurre e rispondere ai vocali in un'altra lingua.",
    updated: "Ultimo aggiornamento: 12 dicembre 2026",
    short: [
      "La risposta breve",
      "Per la traduzione vocale dei messaggi vocali che ricevi, condividi il vocale con ReplyLingo (iPhone e Android, gratis per iniziare). L'app riconosce la lingua, trascrive il messaggio, lo traduce in italiano e lo legge ad alta voce. Poi registri la risposta in italiano e ReplyLingo la trasforma in un vocale nella lingua di chi ti ha scritto. Per una conversazione dal vivo, faccia a faccia, è meglio la modalità conversazione di Google Traduttore. ReplyLingo è la nostra app.",
    ],
    picks: [
      "Traduzione vocale: tre casi diversi",
      [
        "Vocale già ricevuto su WhatsApp o altre app: ReplyLingo apre il file audio e ti dà anche una risposta vocale tradotta.",
        "Conversazione dal vivo: modalità conversazione di Google Traduttore o Microsoft Translator.",
        "Una frase da dire una volta sola: basta un traduttore di testo con microfono.",
      ],
    ],
    steps: [
      "Come tradurre un vocale con ReplyLingo",
      [
        "Installa ReplyLingo da App Store o Google Play e tocca Continua come ospite.",
        "Su WhatsApp tieni premuto il vocale e tocca Condividi (su iPhone: Inoltra e poi Condividi).",
        "Scegli ReplyLingo. Riconosce la lingua da solo.",
        "Leggi la trascrizione e la traduzione in italiano, oppure ascoltala.",
        "Registra la risposta in italiano e condividi il vocale tradotto nella chat.",
      ],
    ],
    checks: [
      "Prima di fidarti della traduzione",
      [
        "Rumore, accenti forti e parlato veloce riducono la precisione.",
        "Groq trascrive l'audio (OpenAI come riserva), OpenAI traduce e la voce è generata da Google Cloud. ReplyLingo non conserva una copia dell'audio.",
        "Controlla nomi, cifre, date e indirizzi con chi ha inviato il vocale.",
      ],
    ],
    links: [
      { href: "/it/traduttore-vocale", label: "Traduttore vocale" },
      { href: "/it/tradurre-messaggio-vocale-whatsapp", label: "Tradurre un messaggio vocale di WhatsApp" },
    ],
    faqs: [
      { q: "Qual è la migliore app per la traduzione vocale dei vocali?", a: "Per i vocali ricevuti, ReplyLingo: condividi il vocale, lo leggi e ascolti in italiano e rispondi con un vocale nella lingua di chi scrive. Per parlare dal vivo, la modalità conversazione di Google Traduttore." },
      { q: "WhatsApp traduce i vocali?", a: "No. WhatsApp può trascrivere alcuni vocali nella lingua originale, ma non li traduce." },
      { q: "La risposta usa la mia voce?", a: "No, usa una voce sintetica naturale, non un clone della tua voce." },
      { q: "Funziona con vocali lunghi?", a: "Sì, fino a 15 minuti." },
    ],
    related: ["traduttore-vocale", "tradurre-messaggio-vocale-whatsapp", "come-tradurre-un-messaggio-vocale", "rispondere-a-un-vocale-in-un-altra-lingua"],
    relatedEn: [],
  }),
];
