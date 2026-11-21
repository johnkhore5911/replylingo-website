import { pairs12, type Pair12, type Ui12 } from "./build";

// Batch 12 (español), 21 de noviembre de 2026. Etiquetas de la app tomadas de ReplyLingo-Mobile/src/locales/es/common.json.
const ui: Ui12 = {
  updated: "Última actualización: 21 de noviembre de 2026",
  shortTitle: "La respuesta corta",
  stepsTitle: "Paso a paso",
  replyTitle: "Cómo responder sin saber el idioma",
  whoTitle: "A quién le sirve",
  tipsTitle: "Consejos para una traducción más clara",
  short: (p) =>
    `Para traducir un audio de ${p.l} a español, compártelo desde WhatsApp o Telegram con ReplyLingo, una app para iPhone y Android que se puede probar gratis. La app detecta ${p.lThe}, escribe lo que se dice, lo traduce al español y lo lee en voz alta. Después grabas tu respuesta en español y ReplyLingo la dice en ${p.l}, lista para enviar por el mismo chat.`,
  steps: (p) => [
    "Instala ReplyLingo desde la App Store o Google Play y continúa como invitado.",
    "En Ajustes, abre Idioma de traducción preferido y elige español si todavía no lo está.",
    `Mantén pulsado el audio en ${p.l} en WhatsApp o Telegram y toca Compartir.`,
    "Elige ReplyLingo en el menú de compartir.",
    "Lee la traducción al español y escúchala. Con Mostrar original ves el texto en el idioma hablado.",
    "Graba tu respuesta en español. ReplyLingo la traduce y la dice en el idioma de quien te escribió. Envíala de vuelta desde el menú de compartir, en el mismo chat.",
  ],
  howTo: (p) => `Traducir un audio de ${p.l} a español con ReplyLingo`,
  reply: (p) =>
    `No hace falta saber ${p.l} para contestar. Grabas tu respuesta en español, ReplyLingo la traduce y la dice en ${p.l} con una voz generada por ordenador, y antes de enviarla puedes escucharla. La voz no es una grabación tuya. Si la respuesta incluye una cifra, una fecha o una dirección, vuelve a comprobarla antes de mandarla.`,
  tips: [
    "Si el audio es muy largo, pide que lo dividan en clips de uno o dos minutos: ReplyLingo traduce los tres primeros minutos y te lo indica.",
    "Una grabación en un sitio tranquilo da mejor resultado que una con música o ruido de calle.",
    "Si se trata de dinero, salud o asuntos legales, confirma lo importante con quien lo envió.",
  ],
  faqs: (p) => [
    {
      q: `¿WhatsApp traduce los audios de ${p.l} a español?`,
      a: `Por sí solo no. WhatsApp puede transcribir algunos audios en el mismo idioma, solo para una lista limitada de idiomas, pero no los traduce. Un traductor de texto tampoco sirve si no tienes el texto. Con ReplyLingo obtienes la transcripción y la traducción en un solo paso.`,
    },
    {
      q: "¿Cuánto cuesta?",
      a: "ReplyLingo es gratis para empezar, con 3 traducciones gratuitas que se renuevan cada semana y sin datos de pago. La suscripción Pro quita el límite. El precio actual se muestra en la app.",
    },
    {
      q: "¿Cuánto puede durar el audio?",
      a: "ReplyLingo funciona mejor con audios de hasta unos tres minutos. Si es más largo, traduce los primeros tres minutos y la app te lo indica.",
    },
    {
      q: "¿Qué pasa con mi audio y mi privacidad?",
      a: "Tu historial de conversaciones se queda en tu dispositivo y ReplyLingo no guarda en el servidor una copia de tus audios, transcripciones ni traducciones. El audio se envía a proveedores de IA (OpenAI y Google Cloud) solo mientras se procesa la traducción. Los detalles están en la política de privacidad.",
    },
  ],
  baseRelated: ["traducir-audio-whatsapp", "responder-audio-en-otro-idioma", "como-traducir-un-audio"],
  relatedEn: ["/translate-whatsapp-voice-message", "/reply-to-voice-message-in-another-language", "/pricing", "/languages"],
};

const pairs: Pair12[] = [
  {
    slug: "traducir-audio-de-frances-a-espanol",
    l: "francés",
    lThe: "el francés",
    navLabel: "Traducir un audio de francés a español",
    title: "Traducir un audio de francés a español — ReplyLingo",
    description:
      "Traduce un audio de WhatsApp en francés al español: compártelo con ReplyLingo, léelo y escúchalo en español y responde con tu voz en francés.",
    h1: "Cómo traducir un audio de WhatsApp de francés a español",
    subtitle:
      "Lees francés bastante bien, pero un audio rápido es otra cosa. Así lo entiendes entero en español y respondes en su idioma, sin escribir en francés.",
    whyTitle: "El francés hablado: por qué cuesta seguirlo",
    why: [
      "Aunque hayas estudiado francés o lo leas con facilidad, un audio es otra cosa: las palabras se enlazan entre sí, muchas letras finales no se pronuncian y el ritmo rápido hace que varias palabras suenen como una sola. En un audio no puedes releer ni detenerte en una palabra.",
      "ReplyLingo detecta el francés automáticamente, sea de Francia, Bélgica, Suiza, Canadá o África, sin que elijas la variante. Con habla muy rápida, argot, mezcla de idiomas en la misma frase (por ejemplo francés y árabe), acentos fuertes o ruido de fondo la precisión baja, como en cualquier reconocimiento de voz. Los nombres de personas y lugares y las cifras son lo primero que conviene revisar.",
    ],
    who: [
      "Parejas, familias y amistades con alguien en Francia, Bélgica, Suiza, Canadá o un país africano de habla francesa.",
      "Estudiantes de intercambio y personas que viven o trabajan en un país francófono.",
      "Empresas, proveedores y clientes que se escriben con interlocutores franceses.",
      "Quien estudia francés y quiere comprobar que ha entendido bien un audio.",
    ],
    faqs: [
      {
        q: "¿Hay una app para traducir audios de francés a español?",
        a: "Sí. ReplyLingo para iPhone y Android traduce audios en francés de WhatsApp, Telegram y de cualquier app desde la que puedas compartir audio, los lee en español y te deja responder con tu voz en francés.",
      },
      {
        q: "¿Entiende el francés de Canadá, Bélgica o África?",
        a: "Detecta el francés automáticamente, sin que elijas la variante. La precisión puede variar según el acento, la velocidad del habla y el ruido, así que confirma con quien lo envió los datos importantes.",
      },
      {
        q: "¿Tengo que saber francés para responder?",
        a: "No. Grabas tu respuesta en español y ReplyLingo la traduce y la dice en francés. La voz es generada por ordenador, no es una grabación tuya.",
      },
    ],
    extraRelated: ["traducir-audio-de-ingles-a-espanol"],
  },
  {
    slug: "traducir-audio-de-rumano-a-espanol",
    l: "rumano",
    lThe: "el rumano",
    navLabel: "Traducir un audio de rumano a español",
    title: "Traducir un audio de rumano a español — ReplyLingo",
    description:
      "Traduce un audio de WhatsApp en rumano al español: compártelo con ReplyLingo, léelo y escúchalo en español y responde con tu voz en rumano.",
    h1: "Cómo traducir un audio de WhatsApp de rumano a español",
    subtitle:
      "El rumano se parece al español lo justo para confundirte: pillas una palabra de cada tres. Así lo tienes entero en español y puedes contestar.",
    whyTitle: "Rumano y español: se parecen menos de lo que suena",
    why: [
      "El rumano es una lengua romance, así que por escrito muchas palabras te resultarán familiares. Hablado cuesta más: tiene sonidos que el español no tiene, como la ă y la î, el acento cae donde no lo esperas y una parte importante del vocabulario viene del eslavo y no se parece a nada. Entiendes media frase, te pierdes el resto y en un audio no puedes volver atrás.",
      "ReplyLingo detecta el rumano automáticamente y te da el español como texto y como audio. Con habla muy rápida, regionalismos, acentos fuertes o ruido de fondo la precisión baja, como en cualquier reconocimiento de voz. Los nombres propios, las direcciones y las cifras son lo primero que conviene confirmar.",
    ],
    who: [
      "Familias, vecinos y amistades con alguien en Rumanía o en Moldavia.",
      "Encargados, empresas y compañeros de trabajo que se escriben con personas de habla rumana.",
      "Profesores, personal sanitario y trabajadores sociales que reciben audios de familias rumanas.",
      "Quien está aprendiendo rumano y quiere comprobar que ha entendido bien.",
    ],
    faqs: [
      {
        q: "¿Hay una app para traducir audios de rumano a español?",
        a: "Sí. ReplyLingo para iPhone y Android traduce audios en rumano de WhatsApp, Telegram y de cualquier app desde la que puedas compartir audio, los lee en español y te deja responder con tu voz en rumano.",
      },
      {
        q: "¿Por qué no me basta con entender un poco de rumano?",
        a: "Porque el parecido engaña: puedes entender la idea general y perder justo la palabra que importa, como una hora, un precio o una negación. Con la traducción completa y Mostrar original sabes qué se dijo exactamente.",
      },
      {
        q: "¿Entiende el rumano de Moldavia?",
        a: "Detecta el rumano automáticamente. La precisión puede variar según el acento, la velocidad del habla y el ruido, así que confirma con quien lo envió los datos importantes.",
      },
    ],
  },
  {
    slug: "traducir-audio-de-chino-a-espanol",
    l: "chino",
    lThe: "el chino",
    navLabel: "Traducir un audio de chino a español",
    title: "Traducir un audio de chino a español — ReplyLingo",
    description:
      "Traduce un audio en chino al español: compártelo con ReplyLingo, léelo y escúchalo en español y responde con tu voz en chino, sin leer caracteres.",
    h1: "Cómo traducir un audio de chino a español",
    subtitle:
      "Te llega un audio en chino y no hay nada que copiar ni leer. Así lo tienes en español, como texto y en voz, y respondes sin escribir ni un carácter.",
    whyTitle: "El chino hablado: tonos y caracteres",
    why: [
      "Un audio en chino no se puede traducir copiando texto: no hay texto, y aunque lo hubiera tendrías que leer caracteres. Además el mandarín es una lengua tonal: el mismo sonido con otro tono es otra palabra, así que adivinar de oído es muy difícil si no lo has estudiado mucho.",
      "ReplyLingo detecta el chino automáticamente y trabaja con el sonido, así que no necesitas leer ni escribir caracteres. El chino hablado varía mucho de una región a otra, y la precisión puede bajar con acentos fuertes, mezcla de dialectos, habla rápida o ruido. Revisa nombres de personas, direcciones y cifras con quien lo envió.",
    ],
    who: [
      "Quien trabaja con proveedores, clientes o socios de China o de comunidades chinas en el extranjero.",
      "Estudiantes de intercambio, profesores y familias con alguien que habla chino.",
      "Tiendas, empresas y casas que se escriben por voz con personas de habla china.",
      "Quien estudia chino y quiere comprobar que ha entendido bien un audio.",
    ],
    tips: [
      "Si el audio llega por WeChat, mira antes nuestra guía de WeChat: la app puede no ofrecer compartir el audio como archivo.",
    ],
    links: [{ href: "/es/traducir-audio-de-wechat", label: "Cómo traducir un audio de WeChat" }],
    faqs: [
      {
        q: "¿Hay una app para traducir audios de chino a español?",
        a: "Sí. ReplyLingo para iPhone y Android traduce audios en chino de WhatsApp, Telegram y de cualquier app desde la que puedas compartir audio, los lee en español y te deja responder con tu voz en chino.",
      },
      {
        q: "¿Tengo que saber leer chino?",
        a: "No. Un audio es sonido, y ReplyLingo te da la traducción al español como texto y en voz, sin que tengas que leer ni escribir caracteres.",
      },
      {
        q: "¿Entiende los dialectos del chino?",
        a: "Detecta el chino automáticamente. La precisión puede variar según el dialecto, el acento, la velocidad del habla y el ruido, así que confirma con quien lo envió los datos importantes.",
      },
    ],
  },
];

export const esB12 = pairs12(ui, pairs);
