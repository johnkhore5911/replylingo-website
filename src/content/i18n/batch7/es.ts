import type { LocalizedPage } from "../types";

// Batch 7 (Spanish): voice translator, multilingual voicemail greeting, WhatLingo alternative.
// In-app labels ("Compartir", "Mostrar original", "Grabar") come from ReplyLingo-Mobile/src/locales/es/common.json.

const U = "Actualizado: noviembre de 2026";

export const esBatch7: LocalizedPage[] = [
  {
    slug: "traductor-de-voz",
    enPath: "/voice-translator-app",
    navLabel: "Traductor de voz: traduce audios y responde hablando",
    title: "Traductor de voz: app para audios en 100+ idiomas",
    description:
      "Traductor de voz para iPhone y Android: traduce un audio a tu idioma y responde con voz en el suyo. 100+ idiomas, 3 traducciones gratis cada semana.",
    h1: "Traductor de voz: entiende un audio y responde en su idioma",
    subtitle:
      "Un traductor de voz que trabaja con los audios que ya recibes: escucha, traduce, lee el resultado en voz alta y dice tu respuesta en el idioma del otro.",
    lastUpdated: U,
    published: "2026-11-06",
    modified: "2026-11-06",
    howTo: {
      name: "Cómo usar un traductor de voz con un audio",
      steps: [
        "Instala ReplyLingo desde App Store o Google Play y entra como invitado.",
        "En el chat, mantén pulsado el audio, toca Compartir y elige ReplyLingo.",
        "Lee la transcripción y escucha la traducción en tu idioma.",
        "Graba tu respuesta en tu idioma y escucha la vista previa traducida.",
        "Envía el audio traducido al mismo chat desde el menú de compartir.",
      ],
    },
    sections: [
      {
        title: "Respuesta corta",
        paragraphs: [
          "ReplyLingo es un traductor de voz para iPhone y Android: compartes un audio con la app y en unos segundos lo lees y lo escuchas en tu idioma. Después grabas tu respuesta hablando en tu idioma y la app la dice en el del otro; traduce a más de 100 idiomas y la respuesta hablada está disponible en 55.",
        ],
      },
      {
        title: "Cómo se usa, paso a paso",
        numbered: true,
        bullets: [
          "Instala ReplyLingo desde App Store o Google Play. Puedes entrar como invitado.",
          "En WhatsApp u otro chat, mantén pulsado el audio y toca Compartir; elige ReplyLingo.",
          "La app detecta el idioma que se habla. Lee la transcripción y escucha la traducción; con Mostrar original ves el texto tal como se dijo.",
          "Graba tu respuesta con normalidad, sin hablar despacio ni simplificar.",
          "Escucha la vista previa de la voz traducida y envíala al chat desde Compartir.",
          "Para iniciar tú la conversación, abre la pestaña Grabar, elige el idioma del destinatario y habla.",
        ],
      },
      {
        title: "Qué cubre y qué no",
        table: {
          headers: ["Quieres…", "ReplyLingo", "Alternativa habitual"],
          minWidth: "34rem",
          rows: [
            ["Entender un audio recibido", "Sí, lo compartes con la app", "Escribirlo a mano y usar un traductor de texto"],
            ["Responder con un audio", "Sí, en el idioma del remitente (voz en 55 idiomas)", "Responder por escrito"],
            ["Interpretar una charla en vivo cara a cara", "No es su función", "Un modo conversación de un traductor general"],
            ["Traducir una llamada mientras ocurre", "No", "No lo hace ReplyLingo"],
          ],
        },
      },
      {
        title: "Límites que conviene conocer",
        bullets: [
          "La voz de la traducción es sintética: no es una grabación de tu propia voz.",
          "Funciona mejor con audios de hasta unos tres minutos; si es más largo, se traducen los tres primeros.",
          "El ruido de fondo baja la precisión. Revisa nombres, cifras y direcciones.",
          "Necesita conexión a internet para traducir y grabar; el Historial se puede escuchar sin conexión.",
        ],
        links: [
          { href: "/es/precios", label: "Precios y prueba gratuita" },
          { href: "/es/idiomas-compatibles", label: "Idiomas compatibles" },
        ],
      },
    ],
    faqs: [
      {
        q: "¿Cuál es el mejor traductor de voz para audios de WhatsApp?",
        a: "Depende de lo que necesites. Para entender un audio recibido y contestar con otro audio en el idioma del remitente, ReplyLingo está pensado justo para eso. Para interpretar una conversación en directo, te irá mejor un traductor general con modo conversación.",
      },
      {
        q: "¿Puede traducir mi voz mientras hablo?",
        a: "Traduce un mensaje grabado: hablas, paras y recibes el audio traducido para escucharlo y enviarlo. No es un intérprete para una conversación que ocurre en ese instante.",
      },
      {
        q: "¿La otra persona necesita la app?",
        a: "No. Recibe un audio normal en su idioma en el chat que ya usa. Solo tú necesitas ReplyLingo.",
      },
      {
        q: "¿Es gratis?",
        a: "Puedes empezar gratis con 3 traducciones gratuitas que se renuevan cada semana. La suscripción Pro quita el límite y los suscriptores nuevos tienen 3 días de prueba gratuita; el precio actual aparece en la app.",
      },
    ],
    related: ["como-traducir-un-audio", "responder-audio-en-otro-idioma", "traducir-audio-whatsapp"],
  },
  {
    slug: "mensaje-buzon-de-voz-varios-idiomas",
    enPath: "/multilingual-voicemail-greeting",
    navLabel: "Mensaje de buzón de voz en varios idiomas",
    title: "Mensaje de buzón de voz en varios idiomas — ReplyLingo",
    description:
      "Cómo crear un saludo de buzón de voz en varios idiomas: lo grabas en el tuyo, eliges el idioma y la app genera el audio traducido.",
    h1: "Cómo crear un mensaje de buzón de voz en varios idiomas",
    subtitle:
      "Tú solo hablas tu idioma. ReplyLingo convierte tu mensaje en un audio en cada idioma que elijas, listo para compartir.",
    lastUpdated: U,
    published: "2026-11-06",
    modified: "2026-11-06",
    howTo: {
      name: "Cómo crear un saludo de buzón de voz en varios idiomas",
      steps: [
        "Escribe el saludo en tu idioma: quién eres, cuándo devuelves la llamada y otro contacto.",
        "Abre la pestaña Grabar de ReplyLingo y elige el primer idioma de destino.",
        "Graba el saludo en tu idioma y escucha la vista previa traducida.",
        "Comparte el audio a un lugar donde puedas guardarlo, como Archivos o el correo.",
        "Repite con cada idioma y comprueba cómo acepta el saludo tu operador o centralita.",
      ],
    },
    sections: [
      {
        title: "Respuesta corta",
        paragraphs: [
          "Para tener un mensaje de buzón de voz en varios idiomas, graba el saludo en tu idioma en la pestaña Grabar de ReplyLingo, elige el idioma de destino y escucha el audio traducido que genera; luego repites con el siguiente idioma y compartes cada archivo. La app crea el audio, pero que puedas subirlo como saludo depende de tu operador o de tu centralita.",
        ],
      },
      {
        title: "Qué puedes hacer y qué no",
        bullets: [
          "Puedes obtener tu saludo hablado en los idiomas con respuesta de voz (55), sin hablarlos tú.",
          "Siempre grabas en tu idioma: no se reutiliza una grabación para varios idiomas. Eliges el idioma, grabas y repites para el siguiente.",
          "ReplyLingo no cambia tu buzón. Algunos operadores y centralitas aceptan un archivo de audio; otros solo permiten grabar por teléfono.",
          "La voz es sintética, no la tuya.",
        ],
      },
      {
        title: "Paso a paso",
        numbered: true,
        bullets: [
          "Redacta un saludo corto: tu nombre o negocio, cuándo devuelves la llamada y qué hacer a continuación. Un texto breve se traduce con más limpieza.",
          "En ReplyLingo ve a Grabar y elige en el selector el idioma de la primera versión.",
          "Toca para empezar a grabar y lee el saludo a ritmo normal en tu idioma.",
          "Espera unos segundos y escucha la vista previa de la voz traducida.",
          "Si algo suena mal, graba de nuevo. Escucha dos veces los números y los nombres.",
          "Comparte el audio a Archivos, al correo o a otra app para guardarlo, y repite con el siguiente idioma.",
        ],
      },
      {
        title: "Cómo llevarlo a tu buzón",
        paragraphs: [
          "Mira primero los ajustes de buzón de tu operador o de tu centralita. Si admiten subir un archivo de audio, usa el que guardaste. Si solo graban por llamada, ReplyLingo no puede cargarlo por ti; pregunta a tu proveedor si hay opción de archivo.",
          "Un único saludo que diga varios idiomas seguidos exigiría unir los audios en un archivo, algo que ReplyLingo no hace. Algunas centralitas ofrecen un saludo por idioma o un menú de idiomas.",
        ],
        links: [
          { href: "/es/traductor-de-voz", label: "Traductor de voz: cómo funciona" },
          { href: "/es/idiomas-compatibles", label: "Idiomas compatibles" },
        ],
      },
    ],
    faqs: [
      {
        q: "¿Puedo grabar el saludo una vez y tenerlo en otros idiomas?",
        a: "Grabas en tu idioma cada vez. Por cada idioma extra lo eliges en Grabar, dices el mismo saludo y recibes el audio traducido. No tienes que hablar los otros idiomas.",
      },
      {
        q: "¿ReplyLingo cambia mi buzón de voz?",
        a: "No. Genera el audio. Si puedes usarlo como saludo depende de lo que acepte tu operador o tu centralita.",
      },
      {
        q: "¿En qué idiomas puede hablar el saludo?",
        a: "ReplyLingo traduce a más de 100 idiomas y la voz está disponible en 55. En los demás obtienes solo el texto traducido.",
      },
      {
        q: "¿Es gratis?",
        a: "Puedes probarlo con 3 traducciones gratuitas que se renuevan cada semana. La suscripción Pro quita el límite y los nuevos suscriptores tienen 3 días de prueba gratuita.",
      },
    ],
    related: ["traductor-de-voz", "responder-audio-en-otro-idioma", "idiomas-compatibles"],
  },
  {
    slug: "alternativa-a-whatlingo",
    enPath: "/whatlingo-alternative",
    navLabel: "Alternativa a WhatLingo",
    title: "Alternativa a WhatLingo: ReplyLingo para audios",
    description:
      "¿Buscas una alternativa a WhatLingo? Comparación honesta: qué hace cada app con los audios, cómo se responde y cuánto dura la prueba gratuita.",
    h1: "Alternativa a WhatLingo: cuándo te conviene ReplyLingo",
    subtitle:
      "Las dos apps ayudan con WhatsApp en otro idioma. Cambia la forma de responder, y de eso depende cuál te encaja.",
    lastUpdated: U,
    note: "Los datos de la competencia vienen de nuestra comparación de octubre de 2026 y pueden haber cambiado. Consulta la App Store.",
    published: "2026-11-06",
    modified: "2026-11-06",
    sections: [
      {
        title: "Respuesta corta",
        paragraphs: [
          "ReplyLingo es una alternativa a WhatLingo si quieres contestar un audio con otro audio: grabas en tu idioma y la app lo dice en el del otro. WhatLingo es una app de traducción de chat y, según nuestra comparación de octubre de 2026, las respuestas se escriben; si sobre todo lees y escribes, puede encajarte mejor.",
        ],
      },
      {
        title: "Comparación directa",
        table: {
          headers: ["", "ReplyLingo", "WhatLingo"],
          minWidth: "36rem",
          rows: [
            ["Ideal para", "Audios en los dos sentidos", "Traducir chats escribiendo"],
            ["Traduce audios recibidos", "Sí", "Sí"],
            ["Respuesta en audio en su idioma", "Sí (voz en 55 idiomas)", "No, las respuestas se escriben"],
            ["Idiomas", "Traduce a más de 100", "Consulta su ficha de la App Store"],
            ["Prueba gratuita", "3 días para nuevos suscriptores, más 3 traducciones gratis que se renuevan cada semana", "7 días (octubre de 2026)"],
          ],
        },
      },
      {
        title: "Quién debería elegir cuál",
        bullets: [
          "ReplyLingo, si tu familia, tu pareja o tus colegas te mandan audios y quieres responder hablando en su idioma.",
          "WhatLingo, si sobre todo lees y escribes y quieres traducir mensajes de chat.",
          "Si dudas, prueba las dos: ambas tienen una forma gratuita de empezar.",
        ],
      },
      {
        title: "Dónde se queda corto ReplyLingo",
        bullets: [
          "Trabaja con mensajes de voz grabados, no con llamadas en directo.",
          "La respuesta hablada usa una voz sintética, no la tuya.",
          "Pro es de pago tras la prueba; el precio vigente se ve en la app.",
        ],
        links: [
          { href: "/es/replylingo-vs-whatlingo-vs-transcriber", label: "Comparación completa: ReplyLingo vs WhatLingo vs Transcriber" },
          { href: "/es/mejor-app-traducir-audios-whatsapp", label: "La mejor app para traducir audios de WhatsApp" },
        ],
      },
    ],
    faqs: [
      {
        q: "¿Cuál es una buena alternativa a WhatLingo?",
        a: "Si quieres responder con audio, ReplyLingo: grabas en tu idioma y la app lo dice en el del otro. Si prefieres traducir chats escribiendo, WhatLingo puede seguir siendo la mejor opción.",
      },
      {
        q: "¿WhatLingo responde con audio?",
        a: "En nuestra comparación de octubre de 2026, las respuestas de WhatLingo eran escritas. Mira su ficha de la App Store para ver las funciones actuales.",
      },
      {
        q: "¿ReplyLingo es más barato que WhatLingo?",
        a: "No ponemos precios aquí porque cambian según el país y el plan. Cada app muestra el suyo en la App Store antes de suscribirte.",
      },
      {
        q: "¿Funciona con WhatsApp?",
        a: "Sí. Mantén pulsado un audio de WhatsApp, toca Compartir y elige ReplyLingo. También sirve con Telegram y con cualquier app que comparta un archivo de audio.",
      },
    ],
    related: ["replylingo-vs-whatlingo-vs-transcriber", "traductor-de-voz", "responder-audio-en-otro-idioma"],
  },
];
