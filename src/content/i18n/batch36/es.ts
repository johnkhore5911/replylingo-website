import { page36 } from "./build";

export const esB36 = [
  page36({
    slug: "detectar-idioma-de-un-audio",
    navLabel: "Detectar el idioma de un audio",
    title: "Detectar el idioma de un audio de WhatsApp y traducirlo",
    description:
      "¿Te mandaron un audio y no sabes en qué idioma está? Cómo averiguarlo con una app, por el prefijo o de oído, y cómo leerlo en español.",
    h1: "Cómo saber en qué idioma está un audio",
    subtitle:
      "Un número desconocido, un cliente, un vecino nuevo: llega un audio y no reconoces ni el idioma. Así lo identificas y te enteras de lo que dice.",
    updated: "Última actualización: 23 de diciembre de 2026",
    short: [
      "Respuesta corta",
      "Comparte el audio con ReplyLingo, una app para iPhone y Android: detecta sola el idioma hablado, te lo muestra en pantalla y traduce el mensaje al español en texto y en voz. No tienes que elegir ni adivinar el idioma antes. Sirve con audios de WhatsApp, Telegram y otras apps que permitan compartir el audio, y es gratis para empezar, sin cuenta. ReplyLingo es nuestra app.",
    ],
    compare: {
      title: "Formas de averiguar el idioma",
      note: "Qué resuelve cada una cuando solo tienes el audio y ningún texto que copiar.",
      headers: ["Forma", "Qué haces", "¿Te dice el idioma?", "¿Te lo traduce?"],
      rows: [
        ["ReplyLingo (nuestra app)", "Compartir el audio", "Sí, lo detecta al procesarlo", "Sí, texto y voz en español"],
        ["Chatbot que acepta audio", "Guardar el archivo y adjuntarlo", "Sí, si tu plan y versión admiten audio", "Sí, en texto"],
        ["Transcripción de WhatsApp", "Activarla en Ajustes > Chats", "No está pensada para eso: transcribe en idiomas concretos", "No, deja el texto en el idioma original"],
        ["Prefijo del número", "Mirar el código de país", "Solo una pista", "No"],
        ["Preguntar a quien lo envió", "Escribir «Language?»", "Sí", "No"],
      ],
    },
    extra: [
      [
        "Pistas de oído: busca la palabra «gracias»",
        [
          "«Obrigado» u «obrigada»: portugués. «Mulțumesc» (multsumésc): rumano.",
          "«Shukran»: árabe. Si además oyes «bzaf» o «wakha», lo más probable es que sea dariya marroquí.",
          "«Spasibo»: ruso. «Diákuyu»: ucraniano.",
          "«Shukriya»: urdu, y también hindi coloquial. «Dhanyavaad»: hindi.",
          "«Teşekkürler» (teshekkürler): turco. «Xièxie» (shié-shie): chino mandarín.",
        ],
      ],
      [
        "Pistas en el número de teléfono",
        [
          "+55 Brasil, +40 Rumanía, +212 Marruecos, +380 Ucrania, +92 Pakistán, +86 China.",
          "El prefijo dice dónde se dio de alta la línea, no qué idioma habla la persona. Tómalo como una pista y nada más.",
          "Si el número es desconocido y el audio pide dinero, un código o que abras un enlace, no respondas, aunque ya entiendas lo que dice.",
        ],
      ],
      [
        "Idiomas que la app no reconoce",
        [
          "ReplyLingo admite más de 100 idiomas, entre ellos el catalán, el gallego y el euskera, pero no todos los del mundo.",
          "El quechua, el guaraní y el náhuatl no están en nuestra lista. Con un audio en uno de ellos el resultado no será fiable: pide ayuda a un hablante.",
        ],
      ],
    ],
    steps: [
      "Cómo detectar el idioma de un audio de WhatsApp",
      [
        "Instala ReplyLingo desde la App Store o Google Play y continúa como invitado.",
        "En WhatsApp, mantén pulsado el audio y toca Compartir (en iPhone: Reenviar y luego Compartir).",
        "Elige ReplyLingo en la lista de apps.",
        "Espera unos segundos: verás el idioma detectado junto a la traducción al español.",
        "Si quieres contestar, graba tu respuesta en español, revísala y compártela traducida en el chat.",
      ],
    ],
    checks: [
      "Cuándo puede fallar la detección",
      [
        "Con audios de dos o tres segundos hay muy poca voz para acertar. Pide uno más largo.",
        "Los idiomas muy parecidos se confunden: hindi y urdu, serbio y croata, noruego y danés, portugués y gallego.",
        "Si la persona mezcla dos idiomas, puede aparecer solo uno.",
        "La música de fondo y el ruido de la calle empeoran el resultado. Tampoco sirve para identificar canciones.",
        "Groq convierte la voz en texto (OpenAI como respaldo), OpenAI traduce y Google Cloud pone la voz. ReplyLingo no guarda copia del audio en el servidor; el historial queda en tu móvil.",
      ],
    ],
    links: [
      { href: "/es/entender-audio-en-otro-idioma", label: "Entender un audio en otro idioma" },
      { href: "/es/responder-audio-en-otro-idioma", label: "Responder a un audio en otro idioma" },
    ],
    faqs: [
      { q: "¿Qué app detecta el idioma de un audio de WhatsApp?", a: "ReplyLingo, para iPhone y Android. Compartes el audio, la app detecta el idioma hablado y te da la traducción al español en texto y en voz." },
      { q: "¿Google Traductor detecta el idioma de un audio?", a: "Google Traductor detecta idiomas en texto y puede escuchar por el micrófono, pero no recibe directamente un audio de WhatsApp. Tendrías que reproducirlo en voz alta cerca del móvil." },
      { q: "¿Tengo que elegir el idioma de origen?", a: "No. Solo eliges el idioma al que quieres traducir." },
      { q: "¿Funciona con una grabación que no viene de un chat?", a: "Sí, con cualquier audio de hasta 15 minutos que puedas compartir como archivo, por ejemplo una nota de voz del móvil." },
      { q: "¿Y si me dice un idioma equivocado?", a: "Prueba con un audio más largo y más limpio. Si el mensaje es importante, confirma el idioma con quien lo envió." },
    ],
    related: ["traducir-audio-whatsapp", "traducir-nota-de-voz-o-archivo-de-audio", "traducir-audio-de-telegram", "traductor-de-audios-es-preciso"],
    relatedEn: [],
  }),
];
