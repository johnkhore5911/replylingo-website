import type { LocalizedPage } from "../types";
import { appPages, type AppsBundle } from "./apps";

// Batch 8 (español): Snapchat, Discord, LINE y WeChat. Escritas de forma nativa.
// Etiquetas de la app ("Compartir", "Mostrar original", "Grabar") de ReplyLingo-Mobile/src/locales/es/common.json.

const B: AppsBundle = {
  lang: "es",
  updated: "Última actualización: noviembre de 2026",
  note: "Según la ayuda pública y las guías consultadas en noviembre de 2026. Los menús cambian entre versiones, así que comprueba tu propia app.",
  howToName: (n) => `Cómo traducir un audio de ${n} con ReplyLingo`,
  howToSteps: (n) => [
    "Instala ReplyLingo desde la App Store o Google Play y continúa como invitado.",
    `Pide a la otra persona que reenvíe el audio por WhatsApp o Telegram, o reprodúcelo en ${n} con el volumen alto y grábalo con la grabadora del móvil.`,
    "Abre el mensaje o la grabación, toca Compartir y elige ReplyLingo.",
    "Lee la transcripción, toca Mostrar original para ver el texto en el idioma hablado y escucha la traducción en tu idioma.",
    "Toca Grabar, di tu respuesta en tu idioma, escucha la vista previa traducida y envíala desde el menú de compartir.",
  ],
  shortTitle: "Respuesta corta",
  ownTitle: (n) => `Qué hace ${n} con los audios`,
  stepsTitle: "Pasos",
  routeA: {
    heading: "Lo más fácil: pide que te lo reenvíen",
    items: [
      "Pide a la otra persona que mande el mismo mensaje como audio de WhatsApp o Telegram, o como archivo de audio.",
      "Mantén pulsado el audio ahí, toca Compartir y elige ReplyLingo.",
      "ReplyLingo detecta el idioma, transcribe el mensaje y reproduce la traducción.",
    ],
  },
  routeB: (n) => ({
    heading: "Si no, grábalo mientras suena",
    items: [
      `Abre el chat de ${n} y reproduce el audio con el volumen alto, en un sitio tranquilo.`,
      "Grábalo con Notas de voz en iPhone, o con la grabadora de tu móvil Android (por ejemplo Google Recorder o la Grabadora de Samsung).",
      "Abre la grabación, toca Compartir y elige ReplyLingo.",
      "Lee la transcripción, toca Mostrar original para ver el texto en el idioma hablado y escucha la traducción.",
    ],
  }),
  limitsTitle: "Lo que no funciona bien",
  limits: [
    "Una grabación hecha desde el altavoz recoge también el ruido de la habitación y pierde precisión. Los nombres, los números y las direcciones son lo primero que falla, así que confírmalos con quien te escribe.",
    "ReplyLingo rinde mejor con audios de unos tres minutos. Si el audio es más largo, se traducen los tres primeros minutos.",
    "La traducción hablada es una voz sintética, no la voz del remitente ni la tuya.",
    "Graba solo conversaciones en las que participes y no compartas los audios de otras personas.",
  ],
  replyTitle: "Responde en su idioma",
  reply: (n) =>
    `Toca Grabar en ReplyLingo, elige el idioma de la otra persona y di tu respuesta en el tuyo. ReplyLingo la traduce y la dice en su idioma (respuesta hablada en 55 idiomas, texto en el resto). Escucha la vista previa y envía el audio desde el menú de compartir a la app con la que habláis; WhatsApp y Telegram lo aceptan, y ${n} puede que no, así que compruébalo antes.`,
  shortTail:
    "Después ReplyLingo detecta el idioma, transcribe el audio y te lee la traducción en pocos segundos, en más de 100 idiomas, y puedes contestar con una respuesta hablada en 55 de ellos.",
  faqsGeneric: [
    {
      q: "¿Funciona en iPhone y en Android?",
      a: "Sí. ReplyLingo está en la App Store y en Google Play, y tanto el reenvío como la grabación funcionan en los dos tipos de móvil.",
    },
    {
      q: "¿Qué idiomas entiende?",
      a: "ReplyLingo traduce entre más de 100 idiomas y detecta solo el idioma del mensaje. La respuesta hablada está disponible en 55 de ellos; en los demás recibes el texto traducido.",
    },
    {
      q: "¿Es gratis para empezar?",
      a: "Sí. Empiezas con 3 créditos gratis y sin tarjeta. Un audio que compartes cuesta medio crédito y una respuesta grabada, uno; el plan Pro quita el límite.",
    },
  ],
  waLabel: "Cómo traducir un audio de WhatsApp",
  replyLabel: "Cómo responder a un audio en otro idioma",
  howLabel: "Cómo traducir un audio",
  waSlug: "traducir-audio-whatsapp",
  replySlug: "responder-audio-en-otro-idioma",
  howSlug: "como-traducir-un-audio",
  apps: {
    snapchat: {
      name: "Snapchat",
      slug: "traducir-audio-de-snapchat",
      navLabel: "Cómo traducir un audio de Snapchat",
      title: "Traducir un audio de Snapchat — ReplyLingo",
      description:
        "Snapchat no traduce las notas de voz del chat. Qué ofrece la app y cómo traducir un audio de Snapchat con ReplyLingo en iPhone o Android.",
      h1: "Cómo traducir un audio de Snapchat",
      subtitle:
        "En Snapchat puedes mandar notas de voz en un chat, pero no hemos encontrado ninguna forma de traducirlas dentro de la app. Esto es lo que funciona hoy.",
      short:
        "Sí, con un rodeo. Snapchat no traduce las notas de voz por sí mismo y no hemos podido confirmar que tenga un botón para guardar o compartir una recibida, así que ReplyLingo necesita que el audio le llegue como archivo: pide que te lo reenvíen como audio de WhatsApp o Telegram, o grábalo con la grabadora del móvil mientras suena y comparte esa grabación con ReplyLingo.",
      own: [
        "Envío: puedes grabar y mandar una nota de voz en un chat de Snapchat y la otra persona la reproduce ahí mismo.",
        "Traducción y transcripción: en las fuentes que hemos consultado no hay ninguna opción para traducir o transcribir las notas de voz del chat.",
        "Guardar o compartir: no hemos podido confirmar una opción de guardar, descargar o compartir una nota recibida. Las herramientas de internet que dicen extraer el audio de Snapchat no son funciones de la app y no las recomendamos.",
      ],
      faqs: [
        {
          q: "¿Puede Snapchat traducir una nota de voz?",
          a: "Que sepamos, no. Las notas de voz del chat se reproducen como audio y no hemos encontrado traducción ni texto integrados. ReplyLingo puede traducirla en cuanto el audio le llega como archivo.",
        },
        {
          q: "¿Puedo guardar una nota de voz de Snapchat para compartirla?",
          a: "No hemos podido confirmar una forma integrada de guardarla o compartirla. Pide que te la reenvíen por WhatsApp o Telegram, o grábala mientras suena.",
        },
      ],
    },
    discord: {
      name: "Discord",
      slug: "traducir-audio-de-discord",
      navLabel: "Cómo traducir un audio de Discord",
      title: "Traducir un audio de Discord — ReplyLingo",
      description:
        "Los mensajes de voz de Discord no tienen botón de traducir. Qué ofrece Discord y cómo traducir un audio de Discord con ReplyLingo.",
      h1: "Cómo traducir un mensaje de voz de Discord",
      subtitle:
        "Los mensajes de voz de Discord se reproducen en el canal o en el mensaje directo, pero no hay botón de traducir. Esto es lo que hace Discord y cómo conseguir la traducción.",
      short:
        "Sí, con un rodeo. Discord no traduce los mensajes de voz por sí mismo y, hasta donde hemos podido confirmar, la app móvil no tiene un botón integrado para descargarlos, así que pide que te reenvíen el mensaje como audio de WhatsApp o Telegram o como archivo de audio, o grábalo con la grabadora del móvil mientras suena y comparte esa grabación con ReplyLingo.",
      own: [
        "Envío: Discord tiene mensajes de voz que se graban con el botón del micrófono junto al cuadro de texto y que los demás reproducen en el chat.",
        "Traducción: no hemos encontrado ninguna función de traducción o transcripción para los mensajes de voz de Discord.",
        "Guardar: en el foro de ayuda de Discord hay usuarios que piden una opción de descarga, y hay guías que sacan el archivo con las herramientas de desarrollo del navegador. No es una función oficial y no la recomendamos. Un archivo de audio adjunto a un mensaje es otra cosa: se descarga y se comparte como cualquier adjunto.",
      ],
      faqs: [
        {
          q: "¿Puede Discord traducir los mensajes de voz?",
          a: "Que sepamos, no. Discord reproduce el audio, pero no ofrece traducción ni texto de los mensajes de voz. ReplyLingo lo traduce en cuanto el audio le llega como archivo.",
        },
        {
          q: "¿Cómo paso un mensaje de voz de Discord a ReplyLingo?",
          a: "Pide que te lo envíen de nuevo como audio de WhatsApp o Telegram o como archivo de audio adjunto, o grábalo mientras suena. Luego compártelo con ReplyLingo.",
        },
      ],
    },
    line: {
      name: "LINE",
      slug: "traducir-audio-de-line",
      navLabel: "Cómo traducir un audio de LINE",
      title: "Traducir un audio de LINE — ReplyLingo",
      description:
        "LINE no tiene botón para traducir mensajes de voz. Qué ofrece LINE y cómo traducir un audio de LINE con ReplyLingo en iPhone o Android.",
      h1: "Cómo traducir un mensaje de voz de LINE",
      subtitle:
        "Los mensajes de voz de LINE son muy usados en Japón, Taiwán y Tailandia, pero no hemos encontrado traducción integrada. Así se consigue la traducción.",
      short:
        "Sí. LINE no traduce los mensajes de voz por sí mismo; algunas guías describen guardarlos con Keep (mantén pulsado el mensaje, elige Keep y guárdalo en el dispositivo), y si tu versión muestra esa opción puedes compartir el archivo guardado con ReplyLingo. Si no, pide que te lo reenvíen como audio de WhatsApp o Telegram, o grábalo con la grabadora del móvil mientras suena.",
      own: [
        "Envío: grabas un mensaje de voz con el botón del micrófono en un chat de LINE y la otra persona lo reproduce ahí.",
        "Traducción y transcripción: no hemos encontrado en la ayuda de LINE ninguna opción para traducir o transcribir los mensajes de voz recibidos.",
        "Guardar: las guías describen mantener pulsado el mensaje, elegir Keep y luego guardarlo en el dispositivo, o guardarlo desde LINE en el ordenador. No hemos podido confirmarlo en la ayuda de LINE y los menús cambian entre versiones, así que pruébalo en tu app antes de contar con ello.",
      ],
      faqs: [
        {
          q: "¿Puede LINE traducir mensajes de voz?",
          a: "Que sepamos, no. LINE reproduce los mensajes de voz, pero no hemos encontrado traducción ni texto para los recibidos. Comparte el audio con ReplyLingo para leerlo y escucharlo en tu idioma.",
        },
        {
          q: "¿Puedo guardar un mensaje de voz de LINE en el móvil?",
          a: "Las guías hablan de Keep y luego guardar en el dispositivo, pero no lo hemos podido confirmar en la ayuda de LINE. Si no ves la opción, pide un reenvío o graba el mensaje mientras suena.",
        },
      ],
    },
    wechat: {
      name: "WeChat",
      slug: "traducir-audio-de-wechat",
      navLabel: "Cómo traducir un audio de WeChat",
      title: "Traducir un audio de WeChat — ReplyLingo",
      description:
        "WeChat puede pasar un mensaje de voz a texto, pero no traducirlo. Qué ofrece WeChat y cómo traducir un audio de WeChat con ReplyLingo.",
      h1: "Cómo traducir un mensaje de voz de WeChat",
      subtitle:
        "WeChat puede convertir un mensaje de voz en texto, pero en un solo idioma y sin traducirlo. Esto es lo que ofrece y cómo conseguir la traducción.",
      short:
        "Sí, con un rodeo. WeChat no traduce los mensajes de voz por sí mismo y no hemos podido confirmar una forma oficial de guardar uno recibido como archivo de audio, así que pide que te lo reenvíen como audio de WhatsApp o Telegram, o grábalo con la grabadora del móvil mientras suena y comparte esa grabación con ReplyLingo.",
      own: [
        "De voz a texto: el Centro de ayuda de WeChat describe convertir un mensaje de voz en texto mientras lo grabas, con el idioma configurado en tu cuenta. Es voz a texto en un idioma, no una traducción.",
        "Mensajes recibidos: hay guías que mencionan una opción de convertir a texto en los mensajes recibidos, pero no hemos podido confirmarla en la ayuda de WeChat, y el texto sigue en el idioma hablado.",
        "Guardar: no hemos podido confirmar una forma oficial de guardar un mensaje de voz recibido como archivo. Las guías mencionan formatos como AMR o SILK, que muchas apps no abren, otra razón para usar un reenvío o una grabación.",
      ],
      faqs: [
        {
          q: "¿Puede WeChat traducir un mensaje de voz?",
          a: "Que sepamos, no. La ayuda de WeChat describe pasar un mensaje de voz a texto en el idioma de tu cuenta. ReplyLingo lo traduce a tu idioma y lo lee en voz alta.",
        },
        {
          q: "¿Puedo guardar un mensaje de voz de WeChat?",
          a: "No hemos podido confirmar una forma oficial de guardar un mensaje recibido. Pide que te lo reenvíen por WhatsApp o Telegram, o grábalo mientras suena.",
        },
      ],
    },
  },
};

export const esBatch8: LocalizedPage[] = appPages(B);
