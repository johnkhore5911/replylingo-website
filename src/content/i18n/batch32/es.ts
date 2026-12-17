import { page32 } from "./build";

export const esB32 = [
  page32({
    slug: "traducir-audio-de-darija-a-espanol",
    navLabel: "Traducir audio en darija",
    title: "Traducir un audio en darija marroquí al español",
    description:
      "¿Te mandan audios de WhatsApp en darija marroquí? Léelos y escúchalos en español y responde con un audio. ReplyLingo para iPhone y Android.",
    h1: "Traducir un audio en darija marroquí al español",
    subtitle:
      "Para audios de la familia de tu pareja, de compañeros de trabajo o de clientes marroquíes: qué funciona, dónde la darija sigue costando y cómo responder.",
    updated: "Última actualización: 17 de diciembre de 2026",
    short: [
      "Respuesta corta",
      "Comparte el audio en darija desde WhatsApp (o cualquier app de mensajes) con ReplyLingo, una app para iPhone y Android que puedes empezar a usar gratis y sin cuenta. Detecta el árabe sola, escribe lo que se dijo, lo traduce al español y puede leerte la traducción en voz alta. Ten en cuenta que la darija es de los dialectos árabes más difíciles para cualquier reconocimiento de voz: se habla rápido, se comen vocales y se mezclan palabras francesas y españolas. Los audios claros y tranquilos salen bien; para citas, precios o direcciones, confírmalo con quien lo envió. ReplyLingo es nuestra app.",
    ],
    compare: {
      title: "Opciones para entender un audio en darija",
      note: "Según las páginas de cada herramienta, revisadas el 17 de diciembre de 2026.",
      headers: ["Opción", "Audio que ya está en el chat", "Entiende la darija hablada", "Responder con un audio"],
      rows: [
        ["ReplyLingo (nuestra app)", "Sí, con Compartir", "Sí, con menos precisión que el árabe estándar", "Sí, en árabe estándar, francés o español"],
        ["Transcripción de WhatsApp", "Solo texto en árabe, sin traducir", "Limitada", "No"],
        ["Google Traductor", "No: hay que reproducir el audio cerca del micrófono", "Pensado para el árabe estándar", "No"],
        ["Preguntar a alguien de la familia", "Sí", "Sí", "Responde por ti"],
      ],
    },
    picks: [
      "Por qué la darija es difícil",
      [
        "Se come muchas vocales, así que al hablar rápido las palabras se juntan.",
        "Mezcla árabe, amazigh, francés y, en el norte (Tánger, Tetuán), español: «safi, hasta mañana».",
        "Muchas palabras no se usan en el resto del mundo árabe; ni un egipcio la entiende siempre.",
        "No tiene ortografía fija: se escribe con letras árabes o latinas y números (3, 7, 9).",
      ],
    ],
    extra: [
      [
        "Darija que oirás en los audios",
        [
          "¿Labas? ¿Todo bien? Wakha: vale. Safi: ya está, basta.",
          "Bghit: quiero. Daba: ahora. Bzaf: mucho. Wach…?: ¿…? (pregunta de sí o no).",
          "Khoya / khti: mi hermano / mi hermana, también entre amigos. Mzyan: bien.",
        ],
      ],
      [
        "Consejos para una mejor traducción",
        [
          "Pide que hablen un poco más despacio, cerca del móvil y lejos de la tele.",
          "Los audios cortos (uno o dos minutos) salen mejor que los muy largos.",
          "Si una frase sale rara, pide que la repitan con palabras más «árabes», en francés o en español.",
          "Para responder, muchos marroquíes del norte entienden español; si no, la respuesta suena en árabe estándar, que se entiende en Marruecos aunque es más formal.",
        ],
      ],
    ],
    steps: [
      "Cómo traducir un audio en darija con ReplyLingo",
      [
        "Instala ReplyLingo desde App Store o Google Play y sigue como invitado.",
        "En WhatsApp, mantén pulsado el audio y toca Compartir (en iPhone: Reenviar y luego Compartir).",
        "Elige ReplyLingo. Detecta el árabe solo; no tienes que elegir el dialecto.",
        "Lee la transcripción y la traducción al español, o escúchala.",
        "Para responder, graba en español, escucha la vista previa y comparte el audio traducido en el chat.",
      ],
    ],
    checks: [
      "Antes de fiarte de la traducción",
      [
        "El ruido, hablar rápido y mezclar idiomas bajan la precisión.",
        "Groq transcribe el audio (OpenAI de respaldo), OpenAI traduce y Google Cloud genera la voz. ReplyLingo no guarda copia de tus audios en sus servidores.",
        "Confirma nombres, cantidades, fechas y direcciones con quien lo envió.",
      ],
    ],
    links: [
      { href: "/es/traducir-audio-de-arabe-a-espanol", label: "Traducir un audio de árabe a español" },
      { href: "/es/traductor-de-audios-para-la-familia", label: "Traductor de audios para la familia" },
      { href: "/translate-moroccan-darija-voice-message-to-english", label: "Darija voice message to English" },
    ],
    faqs: [
      { q: "¿Qué app traduce audios de WhatsApp en darija marroquí?", a: "ReplyLingo: compartes el audio desde WhatsApp y te da la transcripción y la traducción al español, para leer o escuchar. En iPhone y Android. En audios rápidos o con ruido la precisión es menor que con el árabe estándar." },
      { q: "¿Por qué Google Traductor no entiende la darija?", a: "Su entrada de voz está pensada para el árabe estándar, y la darija cambia mucho de vocabulario y pronunciación. Además no puedes compartirle un audio de WhatsApp: tendrías que reproducirlo cerca del micrófono." },
      { q: "¿Puedo responder en darija?", a: "En darija no. Puedes responder en español, en francés o en árabe estándar, que se entiende en Marruecos aunque suena más formal." },
      { q: "¿Funciona con árabe argelino?", a: "Sí, lo reconoce, pero es parecido a la darija y tiene las mismas dificultades. Confirma los datos importantes." },
      { q: "¿Se guardan mis audios?", a: "No. El audio se envía a los servicios de IA para procesarlo y el historial se queda en tu móvil." },
    ],
    related: ["traducir-audio-de-arabe-a-espanol", "traductor-de-audios-para-la-familia", "mejor-app-traducir-audios-whatsapp", "responder-audio-en-otro-idioma"],
    relatedEn: [],
  }),
];
