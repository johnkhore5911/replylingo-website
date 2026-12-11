import { page28 } from "./build";

const CHECKS: [string, string[]] = [
  "Antes de fiarte de la traducción",
  [
    "El ruido, los acentos fuertes y el habla rápida bajan la precisión.",
    "Groq pasa el audio a texto (OpenAI como respaldo), OpenAI traduce y la voz la genera Google Cloud. ReplyLingo no se queda con una copia del audio.",
    "Confirma nombres, cifras, fechas y direcciones con quien lo envió.",
  ],
];

const UPDATED = "Última actualización: 11 de diciembre de 2026";

export const esB28 = [
  page28({
    slug: "traductor-de-audios-whatsapp-para-negocios",
    navLabel: "Traductor de audios para negocios",
    title: "Traductor de audios de WhatsApp para negocios y clientes",
    description: "Entiende los audios de clientes y proveedores en otro idioma y respóndeles con un audio en su idioma. ReplyLingo: iPhone y Android, gratis para empezar.",
    h1: "Traductor de audios de WhatsApp para negocios: clientes, proveedores y equipo",
    subtitle: "Cuando un cliente o un proveedor te manda audios en un idioma que no hablas, así los entiendes y contestas sin contratar a un traductor.",
    updated: UPDATED,
    short: [
      "La respuesta corta",
      "La mejor app para traducir audios de clientes y proveedores es ReplyLingo (iPhone y Android). Compartes el audio desde WhatsApp, Telegram o cualquier app de mensajes, lo lees y lo escuchas en español, y respondes hablando en español: ReplyLingo convierte tu respuesta en un audio en el idioma del cliente para que la envíes en el mismo chat. Traduce más de 100 idiomas, detecta el idioma solo, no hace falta crear cuenta y se puede empezar gratis. ReplyLingo es nuestra app.",
    ],
    compare: {
      title: "Opciones para traducir audios de clientes",
      note: "Según las fichas y páginas de ayuda de cada herramienta, consultadas el 11 de diciembre de 2026.",
      headers: ["Herramienta", "Audio que ya está en el chat", "Respuesta como audio en el idioma del cliente", "Apps", "Precio"],
      rows: [
        ["ReplyLingo (nuestra app)", "Sí, desde Compartir", "Sí, con voz sintética", "WhatsApp, Telegram, Messenger, Instagram y más", "Gratis para empezar"],
        ["Transcripción de WhatsApp", "Solo pasa a texto, no traduce", "No", "Solo WhatsApp", "Gratis"],
        ["Google Traductor", "No previsto: hay que reproducir el audio cerca del móvil", "No, lees la traducción", "Cualquiera, a mano", "Gratis"],
        ["ChatGPT", "Sí, subiendo el archivo", "No da un audio listo para enviar en el chat", "Cualquiera, a mano", "Gratis o de pago"],
      ],
    },
    picks: [
      "Para quién es",
      [
        "Tiendas y negocios que atienden pedidos por audios de WhatsApp de clientes extranjeros.",
        "Importadores que tratan con proveedores y fábricas que confirman pedidos por audio.",
        "Inmobiliarias, hoteles y alquileres turísticos con huéspedes de otros países.",
        "Autónomos y equipos remotos que trabajan con clientes en otro idioma.",
      ],
    ],
    extra: [
      [
        "Consejos para no equivocarte con un cliente",
        [
          "Lee la transcripción antes de contestar, para responder a lo que de verdad dijo.",
          "Repite cantidades, precios y fechas en tu respuesta para que el cliente pueda corregirte.",
          "Haz audios cortos y de un solo tema: se traducen mejor que los largos.",
          "Lo que sea un compromiso (precio final, plazos, contrato) confírmalo también por escrito.",
        ],
      ],
    ],
    steps: [
      "Cómo traducir el audio de un cliente y responderle con ReplyLingo",
      [
        "Instala ReplyLingo desde App Store o Google Play y toca Continuar como Invitado.",
        "En WhatsApp, mantén pulsado el audio del cliente y toca Compartir (en iPhone: Reenviar y luego Compartir).",
        "Elige ReplyLingo en el menú de compartir.",
        "Lee la transcripción y escucha la traducción al español.",
        "Graba tu respuesta en español y comparte el audio traducido en el chat del cliente.",
      ],
    ],
    checks: CHECKS,
    links: [
      { href: "/es/mejor-app-traducir-audios-whatsapp", label: "Mejor app para traducir audios de WhatsApp" },
      { href: "/es/responder-audio-en-otro-idioma", label: "Responder a un audio en otro idioma" },
    ],
    faqs: [
      { q: "¿Qué app traduce los audios de WhatsApp de mis clientes?", a: "ReplyLingo: compartes el audio del cliente con la app, lo lees y lo escuchas en español y respondes hablando. Funciona en iPhone y Android con más de 100 idiomas." },
      { q: "¿Puedo responder a un cliente en su idioma sin hablarlo?", a: "Sí. Grabas tu respuesta en español y ReplyLingo crea un audio en el idioma del cliente con voz sintética, listo para compartir en el chat." },
      { q: "¿Funciona con WhatsApp Business?", a: "Sí. Los audios de WhatsApp Business se comparten igual que los de WhatsApp, y también puedes usar Telegram, Messenger o Instagram." },
      { q: "¿Mis audios de clientes se guardan en un servidor?", a: "No. El audio se envía a los proveedores de IA solo para procesarlo y el historial se queda en tu móvil." },
      { q: "¿Sirve para llamadas en directo con clientes?", a: "No. ReplyLingo traduce audios ya enviados, no llamadas ni videollamadas en tiempo real." },
    ],
    related: ["mejor-app-traducir-audios-whatsapp", "responder-audio-en-otro-idioma", "traducir-audio-whatsapp", "app-gratis-para-traducir-audios"],
    relatedEn: [],
  }),
  page28({
    slug: "traductor-de-audios-para-parejas",
    navLabel: "Traductor de audios para parejas",
    title: "Traductor de audios para parejas que hablan otro idioma",
    description: "¿Tu pareja te manda audios en otro idioma? Escúchalos en español y responde con un audio en su idioma. ReplyLingo para WhatsApp, iPhone y Android.",
    h1: "Traductor de audios para parejas que hablan idiomas distintos",
    subtitle: "Cada uno habla en su idioma y los dos se entienden: así se siguen mandando audios todos los días sin perder lo que el otro quiere decir.",
    updated: UPDATED,
    short: [
      "La respuesta corta",
      "Para parejas que hablan idiomas distintos, la app más cómoda es ReplyLingo (iPhone y Android). Tu pareja te manda un audio en su idioma, tú lo compartes con ReplyLingo y lo lees y lo escuchas en español. Luego grabas tu respuesta en español y la app la convierte en un audio en su idioma para enviarlo por WhatsApp, Telegram o la app que uséis. Traduce más de 100 idiomas y se puede empezar gratis. ReplyLingo es nuestra app.",
    ],
    compare: {
      title: "Qué herramienta encaja con una pareja",
      note: "Según las fichas y páginas de ayuda de cada herramienta, consultadas el 11 de diciembre de 2026.",
      headers: ["Herramienta", "Traduce los audios que ya te mandó", "Respondes hablando y llega como audio en su idioma", "Ideal para"],
      rows: [
        ["ReplyLingo (nuestra app)", "Sí", "Sí, con voz sintética", "Audios diarios por WhatsApp y otras apps"],
        ["Google Traductor", "No previsto", "No", "Hablar cara a cara en directo"],
        ["Transcripción de WhatsApp", "Solo a texto, sin traducir", "No", "Leer audios en tu propio idioma"],
      ],
    },
    extra: [
      [
        "Cómo usarlo sin que la relación suene a robot",
        [
          "Habla como siempre: ReplyLingo traduce frases naturales mejor que frases rígidas.",
          "Para cosas importantes, pide a tu pareja que lo diga despacio y claro.",
          "La voz de la respuesta es sintética, no tu propia voz. Muchas parejas mandan también un audio corto con su voz real.",
          "Aprended poco a poco palabras del idioma del otro: la app ayuda, no sustituye.",
        ],
      ],
    ],
    steps: [
      "Cómo traducir el audio de tu pareja y responderle con ReplyLingo",
      [
        "Instala ReplyLingo desde App Store o Google Play y toca Continuar como Invitado.",
        "En WhatsApp, mantén pulsado el audio de tu pareja y toca Compartir (en iPhone: Reenviar y luego Compartir).",
        "Elige ReplyLingo en el menú de compartir.",
        "Lee y escucha la traducción al español.",
        "Graba tu respuesta en español y comparte el audio en su idioma en vuestro chat.",
      ],
    ],
    checks: CHECKS,
    links: [
      { href: "/es/traductor-relacion-a-distancia", label: "Traductor para relaciones a distancia" },
      { href: "/es/mejor-app-traducir-audios-whatsapp", label: "Mejor app para traducir audios de WhatsApp" },
    ],
    faqs: [
      { q: "¿Qué app usan las parejas que hablan idiomas distintos para los audios?", a: "ReplyLingo está hecha para eso: traduce los audios que recibes y convierte tu respuesta hablada en un audio en el idioma de tu pareja." },
      { q: "¿Mi pareja tiene que instalar la app?", a: "No. Basta con que la tenga quien no entiende el idioma. El audio traducido llega por WhatsApp como cualquier otro audio." },
      { q: "¿La respuesta suena con mi voz?", a: "No. Suena con una voz sintética natural. ReplyLingo no clona tu voz." },
      { q: "¿Traduce videollamadas?", a: "No. ReplyLingo traduce audios ya enviados, no llamadas ni videollamadas en directo." },
      { q: "¿Nuestros audios se guardan?", a: "El historial se queda en tu móvil. El audio se envía a los proveedores de IA solo para procesarlo." },
    ],
    related: ["traductor-relacion-a-distancia", "responder-audio-en-otro-idioma", "mejor-app-traducir-audios-whatsapp", "traductor-de-audios-para-la-familia"],
    relatedEn: [],
  }),
  page28({
    slug: "traducir-cancion-enviada-por-whatsapp",
    navLabel: "Traducir una canción de WhatsApp",
    title: "Cómo traducir una canción que te enviaron por WhatsApp",
    description: "¿Te mandaron una canción o un audio cantado en otro idioma? Descubre qué dice la letra en español con ReplyLingo y qué funciona mejor con música.",
    h1: "Cómo traducir una canción que te enviaron por WhatsApp",
    subtitle: "Tu pareja, un amigo o un familiar te mandó una canción o te cantó en su idioma. Así sabes qué dice.",
    updated: UPDATED,
    short: [
      "La respuesta corta",
      "Para traducir una canción que te enviaron por WhatsApp, comparte el audio con ReplyLingo (iPhone y Android, gratis para empezar). La app escribe las palabras que oye y las traduce al español, aunque no sepas en qué idioma está. Funciona mejor cuando la voz se oye clara; con música muy alta pueden faltar frases. Si es una canción conocida, busca también su título con «letra traducida» y usa ReplyLingo para lo que no encuentres. ReplyLingo es nuestra app.",
    ],
    picks: [
      "Qué funciona mejor",
      [
        "Alguien cantando o tarareando sin música fuerte: suele ir bien, como un audio normal.",
        "Canción con voz clara y música suave: a menudo funciona, aunque se puede perder alguna frase.",
        "Música muy alta, rap rápido, efectos o varias voces a la vez: el reconocimiento de voz falla más y pueden faltar partes.",
      ],
    ],
    extra: [
      [
        "Por qué alguien te manda una canción",
        [
          "En muchas culturas una canción dice lo que cuesta decir directamente: amor, que te extraña, una bendición o una disculpa.",
          "Si te la mandaron, suele ser un mensaje. Leer la traducción y responder con un audio en su idioma es una buena forma de contestar.",
          "La traducción da el sentido, pero las rimas y los juegos de palabras no siempre se conservan.",
        ],
      ],
    ],
    steps: [
      "Cómo traducir una canción de WhatsApp con ReplyLingo",
      [
        "Instala ReplyLingo desde App Store o Google Play y toca Continuar como Invitado.",
        "En WhatsApp, mantén pulsada la canción o el audio y toca Compartir (en iPhone: Reenviar y luego Compartir).",
        "Elige ReplyLingo en el menú de compartir.",
        "Lee las palabras que reconoció y la traducción al español.",
        "Si quieres, graba una respuesta en español y envíala como audio en su idioma.",
      ],
    ],
    checks: CHECKS,
    links: [
      { href: "/es/traducir-audio-whatsapp", label: "Traducir un audio de WhatsApp" },
      { href: "/es/traducir-nota-de-voz-o-archivo-de-audio", label: "Traducir una nota de voz o un archivo de audio" },
    ],
    faqs: [
      { q: "¿ReplyLingo traduce la letra de una canción de WhatsApp?", a: "Sí, cuando el canto se oye lo bastante claro para escribirlo. Traduce las palabras que oye; con música alta puede perder alguna frase." },
      { q: "¿Y si no sé en qué idioma está la canción?", a: "No hace falta saberlo: ReplyLingo detecta el idioma solo." },
      { q: "¿La traducción conserva la rima?", a: "Traduce el sentido de lo que se canta. La rima y los juegos de palabras no siempre pasan al español." },
      { q: "¿Funciona con canciones enviadas por Telegram o Instagram?", a: "Sí, con cualquier app que pueda compartir el audio." },
    ],
    related: ["traducir-audio-whatsapp", "traducir-nota-de-voz-o-archivo-de-audio", "entender-audio-en-otro-idioma", "traductor-relacion-a-distancia"],
    relatedEn: [],
  }),
];
