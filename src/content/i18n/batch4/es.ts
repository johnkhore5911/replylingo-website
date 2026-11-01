import type { LocalizedPage } from "../types";

// SEO batch 4 (November 2026): pages written natively for one language, with no English twin
// (no enPath), so they carry a self-only hreflang. Evidence: Search Console / Bing queries.

const steps = (lang: string) => [
  "Instala ReplyLingo desde la App Store o Google Play y continúa como invitado.",
  "En Ajustes, abre Idioma de traducción preferido y elige español si todavía no lo está.",
  `Mantén pulsado el audio en ${lang} en WhatsApp o Telegram y toca Compartir.`,
  "Elige ReplyLingo en el menú de compartir.",
  "Lee la traducción al español y escúchala. Con Mostrar original ves el texto en el idioma hablado.",
  "Graba tu respuesta en español. ReplyLingo la traduce y la dice en el idioma de quien te escribió. Envíala de vuelta desde el menú de compartir, en el mismo chat.",
];

const faqShared = [
  {
    q: "¿Cuánto cuesta?",
    a: "ReplyLingo es gratis para empezar, con 3 traducciones incluidas y sin datos de pago. Un audio que compartes cuesta media traducción y una respuesta que grabas, una entera. La suscripción Pro quita el límite. El precio actual se muestra en la app.",
  },
  {
    q: "¿Cuánto puede durar el audio?",
    a: "ReplyLingo funciona mejor con audios de hasta unos tres minutos. Si es más largo, traduce los primeros tres minutos y la app te lo indica.",
  },
];

export const esBatch4: LocalizedPage[] = [
  {
    slug: "traducir-audio-de-portugues-a-espanol",
    title: "Traducir un audio de portugués a español — ReplyLingo",
    description:
      "Traduce un audio de WhatsApp en portugués al español: compártelo con ReplyLingo, léelo en español y responde con tu voz en portugués.",
    h1: "Cómo traducir un audio de WhatsApp de portugués a español",
    subtitle:
      "Portugués y español se parecen tanto que engañan: lees media frase y te pierdes el resto. Así lo entiendes entero y respondes en su idioma.",
    navLabel: "Traducir un audio de portugués a español",
    lastUpdated: "Última actualización: noviembre de 2026",
    published: "2026-11-01",
    modified: "2026-11-01",
    howTo: { name: "Traducir un audio de portugués a español", steps: steps("portugués") },
    sections: [
      {
        title: "La respuesta corta",
        paragraphs: [
          "Para traducir un audio de portugués a español, compártelo desde WhatsApp o Telegram con ReplyLingo. La app detecta el portugués, escribe lo que se dice, lo traduce al español y lo lee en voz alta. Después grabas tu respuesta en español y ReplyLingo la dice en portugués.",
        ],
      },
      {
        title: "Paso a paso",
        numbered: true,
        bullets: steps("portugués"),
      },
      {
        title: "Por qué el portugués engaña a quien habla español",
        paragraphs: [
          "Escrito, el portugués se deja leer bastante bien si hablas español. Hablado es otra cosa: las vocales nasales, la pronunciación de la s y de la r y el ritmo rápido hacen que muchas palabras suenen distinto de como las esperas. En un audio no puedes releer ni buscar una palabra.",
          "ReplyLingo detecta el idioma solo, así que no tienes que saber si es portugués de Brasil o de Portugal. Con habla muy rápida, mezcla de idiomas, acentos fuertes o ruido de fondo la precisión baja, como en cualquier reconocimiento de voz, y los nombres de personas y lugares son lo más importante que revisar.",
        ],
      },
      {
        title: "A quién le sirve",
        bullets: [
          "Parejas, familias y amistades con alguien de Brasil o Portugal.",
          "Equipos y clientes que trabajan con personas de habla portuguesa.",
          "Quien estudia portugués y quiere comprobar que ha entendido bien un audio.",
        ],
      },
      {
        title: "Consejos para una traducción más clara",
        bullets: [
          "Si el audio es muy largo, pide que lo dividan en clips de uno o dos minutos.",
          "Una grabación en un sitio tranquilo da mejor resultado que una con música o ruido de calle.",
          "Si se trata de dinero, salud o asuntos legales, confirma lo importante con quien lo envió.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Hay una app para traducir audios de portugués a español?",
        a: "Sí. ReplyLingo para iPhone y Android traduce audios en portugués de WhatsApp, Telegram y de cualquier app desde la que puedas compartir audio, los lee en español y te deja responder con tu voz en portugués.",
      },
      {
        q: "¿WhatsApp traduce los audios de portugués a español?",
        a: "Por sí solo no. WhatsApp puede transcribir algunos audios en el mismo idioma, para un número limitado de idiomas, pero no los traduce. Con ReplyLingo obtienes la transcripción y la traducción en un solo paso.",
      },
      {
        q: "¿Tengo que hablar portugués para responder?",
        a: "No. Grabas tu respuesta en español y ReplyLingo la traduce y la dice en portugués. La voz es generada por ordenador, no es una grabación tuya.",
      },
      ...faqShared,
    ],
    related: [
      "como-traducir-un-audio",
      "responder-audio-en-otro-idioma",
      "traducir-audio-de-arabe-a-espanol",
    ],
  },
  {
    slug: "traducir-audio-de-arabe-a-espanol",
    title: "Traducir un audio de árabe a español — ReplyLingo",
    description:
      "Traduce un audio de WhatsApp en árabe al español: compártelo con ReplyLingo, léelo y escúchalo en español y responde con tu voz en árabe.",
    h1: "Cómo traducir un audio de WhatsApp de árabe a español",
    subtitle:
      "Te llega un audio en árabe, no sabes qué dice y no puedes ni leer la escritura ni copiar el texto. Así lo tienes en español y puedes responder.",
    navLabel: "Traducir un audio de árabe a español",
    lastUpdated: "Última actualización: noviembre de 2026",
    published: "2026-11-01",
    modified: "2026-11-01",
    howTo: { name: "Traducir un audio de árabe a español", steps: steps("árabe") },
    sections: [
      {
        title: "La respuesta corta",
        paragraphs: [
          "Para traducir un audio de árabe a español, compártelo desde WhatsApp o Telegram con ReplyLingo. La app detecta el árabe, escribe lo que se dice, lo traduce al español y lo lee en voz alta. Después grabas tu respuesta en español y ReplyLingo la dice en árabe.",
        ],
      },
      {
        title: "Paso a paso",
        numbered: true,
        bullets: steps("árabe"),
      },
      {
        title: "Árabe hablado: lo que conviene saber",
        paragraphs: [
          "El árabe se escribe de derecha a izquierda con su propio alfabeto, pero en un audio no necesitas leerlo ni escribirlo: ReplyLingo trabaja con el sonido y te da el español como texto y como audio.",
          "El árabe hablado cambia mucho de un país a otro, por ejemplo entre el dialecto marroquí, el egipcio y el del Golfo, y entre cualquiera de ellos y el árabe estándar que se escucha en las noticias. ReplyLingo detecta el árabe automáticamente. La precisión puede variar según el dialecto, la velocidad y el ruido, así que en lo importante, como nombres, fechas o cantidades, conviene confirmarlo con quien envió el audio.",
        ],
      },
      {
        title: "A quién le sirve",
        bullets: [
          "Familias y parejas con alguien en Marruecos, Argelia, Egipto u otros países de habla árabe.",
          "Profesionales de la salud, el trabajo social, la enseñanza o la administración que reciben audios de familias arabófonas.",
          "Empresas, caseros y vecinos que se escriben con personas que hablan árabe.",
        ],
      },
      {
        title: "Consejos para una traducción más clara",
        bullets: [
          "Pide que dividan los audios muy largos en clips de uno o dos minutos.",
          "Una grabación en un sitio tranquilo da mejor resultado que una con ruido de fondo.",
          "Si se trata de dinero, salud o asuntos legales, confirma lo importante con quien lo envió.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Hay una app que traduzca audios de árabe a español?",
        a: "Sí. ReplyLingo para iPhone y Android traduce audios en árabe de WhatsApp, Telegram y de cualquier app desde la que puedas compartir audio, los lee en español y te deja responder con tu voz en árabe.",
      },
      {
        q: "¿Tengo que saber leer árabe?",
        a: "No. Un audio es sonido, y ReplyLingo te da la traducción al español como texto y en voz, sin que tengas que leer ni escribir en árabe.",
      },
      {
        q: "¿Entiende los dialectos del árabe?",
        a: "Detecta el árabe automáticamente. La precisión puede variar según el dialecto, la velocidad del habla y el ruido, así que confirma con quien lo envió los datos importantes.",
      },
      ...faqShared,
    ],
    related: [
      "como-traducir-un-audio",
      "responder-audio-en-otro-idioma",
      "traducir-audio-de-portugues-a-espanol",
    ],
  },
];
