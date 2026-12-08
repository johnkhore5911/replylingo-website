import { page25 } from "./build";

export const esB25 = [
  page25({
    slug: "traductor-de-voz-ingles-espanol",
    navLabel: "Traductor de voz inglés español",
    title: "Traductor de voz inglés español: audios y respuestas",
    description: "Traduce audios en inglés al español y responde hablando en español: la otra persona oye tu mensaje en inglés. Cuándo usar un traductor en tiempo real.",
    h1: "Traductor de voz inglés español para audios y respuestas habladas",
    subtitle: "Entiende un audio en inglés en español y contesta con tu voz: tu respuesta llega como audio en inglés.",
    updated: "Última actualización: 8 de diciembre de 2026",
    short: [
      "La respuesta corta",
      "Si alguien te manda audios en inglés por WhatsApp, Telegram u otra app, compártelos con ReplyLingo (iPhone y Android): los lees y los escuchas en español, grabas tu respuesta hablando en español y la app la convierte en un audio en inglés para enviar. Funciona igual al revés, de español a inglés. Si lo que necesitas es hablar en directo con alguien que tienes delante, usa un traductor en tiempo real como Google Traductor. ReplyLingo es nuestra app y se puede empezar gratis.",
    ],
    compare: {
      title: "¿Traductor en tiempo real o traductor de audios?",
      note: "Según las fichas y páginas de ayuda de cada app, consultadas el 8 de diciembre de 2026.",
      headers: ["Herramienta", "Para qué sirve", "Audio que ya está en el chat", "Respuesta como audio en inglés", "Precio"],
      rows: [
        ["ReplyLingo (nuestra app)", "Audios ya enviados y respuestas habladas", "Sí, desde Compartir", "Sí, con voz sintética", "Gratis para empezar"],
        ["Google Traductor", "Conversación en directo, texto y cámara", "No previsto: hay que reproducirlo", "No, tú lees la traducción", "Gratis"],
        ["Microsoft Traductor", "Conversaciones, texto y voz", "No previsto", "No", "Gratis"],
      ],
    },
    steps: [
      "Cómo traducir un audio en inglés y responder con tu voz",
      [
        "Instala ReplyLingo desde App Store o Google Play y toca Continuar como Invitado.",
        "En tu app de mensajes, mantén pulsado el audio en inglés y toca Compartir.",
        "Elige ReplyLingo en el menú de compartir.",
        "Lee y escucha la traducción al español. Mostrar original enseña el texto en inglés.",
        "Graba tu respuesta en español, revisa la vista previa y comparte el audio en inglés en el chat.",
      ],
    ],
    checks: [
      "Antes de fiarte de la traducción",
      [
        "El ruido, los acentos fuertes y el habla rápida bajan la precisión.",
        "Groq pasa el audio a texto (OpenAI como respaldo), OpenAI traduce y la voz la genera Google Cloud. ReplyLingo no se queda con una copia del audio.",
        "Confirma nombres, cifras, fechas y direcciones con quien lo envió.",
      ],
    ],
    links: [
      { href: "/es/traducir-audio-de-ingles-a-espanol", label: "Traducir un audio de inglés a español" },
      { href: "/es/traductor-en-tiempo-real-o-traductor-de-audios", label: "Traductor en tiempo real o de audios" },
    ],
    faqs: [
      { q: "¿Qué traductor de voz inglés español sirve para audios de WhatsApp?", a: "ReplyLingo: compartes el audio desde WhatsApp, lo lees y lo escuchas en español y respondes hablando. Google Traductor está pensado para conversar en directo." },
      { q: "¿Puedo hablar en español y que la otra persona me oiga en inglés?", a: "Sí. Grabas en español y ReplyLingo crea un audio en inglés con voz sintética para compartir en el chat." },
      { q: "¿Funciona de español a inglés también?", a: "Sí. Si te llega un audio en español y quieres responder en inglés, o al revés, eliges el idioma de cada lado." },
      { q: "¿Es un traductor simultáneo?", a: "No. Traduce audios ya enviados. Para una conversación cara a cara usa el modo conversación de Google Traductor o Microsoft Traductor." },
      { q: "¿Es gratis?", a: "Se puede empezar gratis y sin cuenta. Los planes actuales están en la app." },
    ],
    related: ["traducir-audio-de-ingles-a-espanol", "traductor-en-tiempo-real-o-traductor-de-audios", "traductor-de-voz", "responder-audio-en-otro-idioma"],
    relatedEn: [],
  }),
];
