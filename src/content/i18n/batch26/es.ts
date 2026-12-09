import { page26 } from "./build";

const CHECKS: [string, string[]] = [
  "Antes de fiarte de la traducción",
  [
    "El ruido, los acentos fuertes y el habla rápida bajan la precisión.",
    "Groq pasa el audio a texto (OpenAI como respaldo), OpenAI traduce y la voz la genera Google Cloud. ReplyLingo no se queda con una copia del audio.",
    "Confirma nombres, cifras, fechas y direcciones con quien lo envió.",
  ],
];

export const esB26 = [
  page26({
    slug: "replylingo-vs-chattune",
    enPath: "/replylingo-vs-chattune",
    navLabel: "ReplyLingo vs ChatTune",
    title: "ReplyLingo vs ChatTune: ¿qué app traduce mejor los audios?",
    description: "ReplyLingo o ChatTune para traducir audios de WhatsApp: iPhone o Android, cómo funciona cada una, idiomas, anuncios y privacidad, según sus fichas.",
    h1: "ReplyLingo vs ChatTune para traducir audios de WhatsApp",
    subtitle: "Las dos traducen audios de WhatsApp y te dejan responder con un audio traducido. Funcionan de forma muy distinta.",
    updated: "Última actualización: 9 de diciembre de 2026",
    short: [
      "La respuesta corta",
      "Elige ReplyLingo si tienes iPhone, si te llegan audios también por Telegram, Messenger o Instagram, o si hablas con alguien en uno de sus 100+ idiomas: compartes el audio con la app, lo escuchas en español y respondes hablando para que le llegue un audio en su idioma. Elige ChatTune si usas Android, solo WhatsApp y quieres ver las traducciones encima del chat: necesita el permiso de Accesibilidad de Android, puede mostrar anuncios y funciona sin conexión con paquetes de idioma. ReplyLingo es nuestra app.",
    ],
    compare: {
      title: "ReplyLingo y ChatTune, lado a lado",
      note: "Según la ficha de ChatTune en Google Play (versión 1.0.130), consultada el 9 de diciembre de 2026.",
      headers: ["", "ReplyLingo (nuestra app)", "ChatTune"],
      rows: [
        ["Plataformas", "iPhone y Android", "Android 9 o superior"],
        ["Apps de mensajería", "Cualquier app que pueda compartir audio", "WhatsApp"],
        ["Cómo recibe el audio", "Desde Compartir, uno a uno", "Capa sobre la pantalla de WhatsApp (Accesibilidad)"],
        ["Respuesta como audio traducido", "Sí", "Sí"],
        ["Traduce los mensajes escritos dentro del chat", "No", "Sí"],
        ["Idiomas", "100+", "33 en su lista"],
        ["Sin conexión", "No", "Sí, con paquetes descargados"],
        ["Cuenta", "No hace falta", "No hace falta"],
      ],
    },
    picks: [
      "Cuál te conviene",
      [
        "Tienes iPhone: ReplyLingo. ChatTune está en Google Play para Android.",
        "Recibes audios por Telegram, Messenger, Instagram, Signal o Viber: ReplyLingo. La ficha de ChatTune dice que sus funciones están pensadas para WhatsApp.",
        "No quieres dar permiso de Accesibilidad para que una app lea tu pantalla: ReplyLingo solo ve los audios que tú compartes.",
        "Quieres traducir también los mensajes escritos dentro de WhatsApp mientras haces scroll: ChatTune.",
        "Necesitas traducir sin internet en Android: el modo en el dispositivo de ChatTune. ReplyLingo necesita conexión.",
      ],
    ],
    steps: [
      "Cómo traducir un audio de WhatsApp y responder con ReplyLingo",
      [
        "Instala ReplyLingo desde App Store o Google Play y toca Continuar como Invitado.",
        "En WhatsApp, mantén pulsado el audio y toca Compartir (en iPhone: Reenviar y luego Compartir).",
        "Elige ReplyLingo en el menú de compartir.",
        "Lee y escucha la traducción al español.",
        "Graba tu respuesta en español y comparte el audio traducido en el chat.",
      ],
    ],
    checks: CHECKS,
    links: [
      { href: "https://play.google.com/store/apps/details?id=com.avenzasoft.chattune", label: "ChatTune en Google Play" },
      { href: "/es/replylingo-vs-vocalingo", label: "ReplyLingo vs VocaLingo" },
    ],
    faqs: [
      { q: "¿ChatTune está disponible para iPhone?", a: "Su ficha está en Google Play para Android 9 o superior. ReplyLingo funciona en iPhone y Android." },
      { q: "¿ChatTune traduce audios de Telegram o Messenger?", a: "Su ficha dice que sus funciones están pensadas para WhatsApp. ReplyLingo traduce audios de cualquier app que pueda compartirlos." },
      { q: "¿Por qué ChatTune pide permiso de Accesibilidad?", a: "Lo usa para leer la pantalla de WhatsApp y poner las traducciones sobre los mensajes. ReplyLingo no lo necesita porque tú le compartes cada audio." },
      { q: "¿Las dos responden con un audio traducido?", a: "Sí. En las dos grabas en tu idioma y envías un audio en el idioma de la otra persona." },
      { q: "¿Cuál tiene más idiomas?", a: "ChatTune enumera 33 idiomas. ReplyLingo traduce más de 100." },
    ],
    related: ["replylingo-vs-vocalingo", "mejor-app-traducir-audios-whatsapp", "comparativa-apps-traducir-audios-whatsapp", "mejor-app-android-traducir-audios"],
    relatedEn: [],
  }),
  page26({
    slug: "traductor-de-voz-portugues-espanol",
    navLabel: "Traductor de voz portugués español",
    title: "Traductor de voz portugués español: audios y respuestas",
    description: "Traduce audios en portugués al español y responde hablando en español: la otra persona oye tu mensaje en portugués. También de español a portugués.",
    h1: "Traductor de voz portugués español para audios y respuestas habladas",
    subtitle: "Entiende un audio en portugués de Brasil o Portugal en español y contesta con tu voz: tu respuesta llega como audio en portugués.",
    updated: "Última actualización: 9 de diciembre de 2026",
    short: [
      "La respuesta corta",
      "Si alguien te manda audios en portugués por WhatsApp, Telegram u otra app, compártelos con ReplyLingo (iPhone y Android): los lees y los escuchas en español, grabas tu respuesta hablando en español y la app la convierte en un audio en portugués para enviar. Funciona igual al revés, de español a portugués. Para una conversación cara a cara en directo, usa un traductor en tiempo real como Google Traductor. ReplyLingo es nuestra app y se puede empezar gratis.",
    ],
    compare: {
      title: "¿Traductor en tiempo real o traductor de audios?",
      note: "Según las fichas y páginas de ayuda de cada app, consultadas el 9 de diciembre de 2026.",
      headers: ["Herramienta", "Para qué sirve", "Audio que ya está en el chat", "Respuesta como audio en portugués", "Precio"],
      rows: [
        ["ReplyLingo (nuestra app)", "Audios ya enviados y respuestas habladas", "Sí, desde Compartir", "Sí, con voz sintética", "Gratis para empezar"],
        ["Google Traductor", "Conversación en directo, texto y cámara", "No previsto: hay que reproducirlo", "No, tú lees la traducción", "Gratis"],
        ["Microsoft Traductor", "Conversaciones, texto y voz", "No previsto", "No", "Gratis"],
      ],
    },
    extra: [
      [
        "Por qué el portugués engaña aunque se parezca al español",
        [
          "Muchas palabras se parecen pero significan otra cosa: «esquisito» es raro, no exquisito; «polvo» es pulpo; «apelido» es apellido.",
          "El portugués hablado, sobre todo el de Brasil, junta palabras y se come sílabas, así que un audio rápido cuesta más que un texto.",
          "La traducción automática resuelve esos falsos amigos mejor que adivinar por el parecido.",
        ],
      ],
    ],
    steps: [
      "Cómo traducir un audio en portugués y responder con tu voz",
      [
        "Instala ReplyLingo desde App Store o Google Play y toca Continuar como Invitado.",
        "En tu app de mensajes, mantén pulsado el audio en portugués y toca Compartir.",
        "Elige ReplyLingo en el menú de compartir.",
        "Lee y escucha la traducción al español. Mostrar original enseña el texto en portugués.",
        "Graba tu respuesta en español, revisa la vista previa y comparte el audio en portugués en el chat.",
      ],
    ],
    checks: CHECKS,
    links: [
      { href: "/es/traducir-audio-de-portugues-a-espanol", label: "Traducir un audio de portugués a español" },
      { href: "/es/traductor-de-voz-ingles-espanol", label: "Traductor de voz inglés español" },
    ],
    faqs: [
      { q: "¿Qué traductor de voz portugués español sirve para audios de WhatsApp?", a: "ReplyLingo: compartes el audio desde WhatsApp, lo lees y lo escuchas en español y respondes hablando. Google Traductor está pensado para conversar en directo." },
      { q: "¿Puedo hablar en español y que la otra persona me oiga en portugués?", a: "Sí. Grabas en español y ReplyLingo crea un audio en portugués con voz sintética para compartir en el chat." },
      { q: "¿Entiende el portugués de Brasil y el de Portugal?", a: "Sí, detecta el portugués del audio. Los acentos muy cerrados o el habla muy rápida pueden bajar la precisión." },
      { q: "¿Funciona de español a portugués también?", a: "Sí. Si te llega un audio en español y quieres responder en portugués, eliges el idioma de cada lado." },
      { q: "¿Es gratis?", a: "Se puede empezar gratis y sin cuenta. Los planes actuales están en la app." },
    ],
    related: ["traducir-audio-de-portugues-a-espanol", "traductor-de-voz-ingles-espanol", "traductor-de-voz", "responder-audio-en-otro-idioma"],
    relatedEn: [],
  }),
];
