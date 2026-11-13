import type { LocalizedPage } from "../types";

// SEO batch 2 (octubre de 2026): páginas por plataforma y versiones locales de tres guías en inglés.
// Escritas de forma nativa, no traducidas palabra por palabra.
const WA = "/es/traducir-audio-whatsapp";
const REPLY = "/es/responder-audio-en-otro-idioma";
const links = (...extra: { href: string; label: string }[]) => [
  { href: WA, label: "Cómo traducir un audio de WhatsApp" },
  { href: REPLY, label: "Cómo responder a un audio en otro idioma" },
  ...extra,
];

export const esBatch2: LocalizedPage[] = [
  {
    slug: "traducir-audio-de-instagram",
    enPath: "/translate-instagram-voice-message",
    navLabel: "Cómo traducir un audio de Instagram",
    title: "Traducir un audio de Instagram (DM) — ReplyLingo",
    description:
      "Instagram convierte un audio en texto pero no lo traduce. Qué funciona de verdad y cómo traducir un audio de Instagram con ReplyLingo.",
    h1: "Cómo traducir un audio de Instagram",
    subtitle:
      "Instagram puede mostrar el texto de un audio de tus mensajes directos, pero solo en el idioma en que se habló. Esto es lo que ofrece la app y cómo conseguir la traducción.",
    lastUpdated: "Última actualización: octubre de 2026",
    note: "Según el Centro de ayuda de Instagram, consultado en octubre de 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Cómo traducir un audio de Instagram con ReplyLingo",
      steps: [
        "Instala ReplyLingo desde la App Store o Google Play y continúa como invitado.",
        "Pide a la otra persona que reenvíe el audio por WhatsApp o Telegram, o reprodúcelo en Instagram con el volumen alto.",
        "Si lo reproduces, grábalo en un sitio tranquilo con Notas de voz en iPhone o con la grabadora de Android.",
        "Abre el mensaje o la grabación, toca Compartir y elige ReplyLingo.",
        "Lee la traducción, escúchala en tu idioma y, si quieres, graba tu respuesta.",
      ],
    },
    sections: [
      {
        title: "Respuesta corta",
        paragraphs: [
          "Sí, con un rodeo. Instagram no traduce los audios por sí mismo y su Centro de ayuda no describe ningún botón para guardar o compartir un audio recibido, así que ReplyLingo necesita recibirlo como archivo. Pide a quien te lo envió que lo mande otra vez por WhatsApp o Telegram, o graba el audio con la grabadora del móvil mientras suena y comparte esa grabación.",
        ],
      },
      {
        title: "Qué hace Instagram con los audios",
        bullets: [
          "Transcripción: debajo del audio hay un botón de transcripción (en la versión en inglés, «View transcription»). Muestra el texto en el mismo idioma en que se habló.",
          "Traducción: la opción de traducir (mantén pulsado un mensaje) está descrita en la ayuda de Instagram para mensajes de texto, en iPhone y Android. No dice nada de los audios.",
          "Guardar o compartir: no hemos encontrado en el Centro de ayuda ninguna forma de guardar un audio recibido ni de mandarlo a otra app. Las extensiones de navegador y los «descargadores» de internet no son una función de Instagram, por eso no los recomendamos.",
        ],
      },
      {
        title: "En iPhone: graba el audio mientras suena",
        numbered: true,
        bullets: [
          "Abre el chat de Instagram y reproduce el audio con el volumen alto.",
          "Grábalo con la app Notas de voz (Voice Memos), en una habitación tranquila y con el móvil cerca del altavoz.",
          "En Notas de voz toca la grabación, luego el botón Más y Compartir.",
          "Elige ReplyLingo y espera unos segundos: verás el texto y la traducción.",
        ],
      },
      {
        title: "En Android: graba el audio mientras suena",
        numbered: true,
        bullets: [
          "Reproduce el audio en Instagram con el volumen alto.",
          "Grábalo en un sitio tranquilo con la grabadora del móvil, como Google Recorder o Samsung Voice Recorder, o con un segundo teléfono.",
          "Mantén pulsada la grabación y toca Compartir (en Google Recorder: Compartir archivo y luego Audio).",
          "Elige ReplyLingo y en unos segundos tendrás la traducción.",
        ],
      },
      {
        title: "Lo más fácil: que te lo manden otra vez",
        paragraphs: [
          "Si la otra persona también usa WhatsApp o Telegram, pídele el mismo mensaje allí. Solo tienes que mantenerlo pulsado, tocar Compartir y elegir ReplyLingo, y la calidad es mejor que con una grabación hecha desde el altavoz.",
        ],
      },
      {
        title: "Qué no resuelve",
        bullets: [
          "Una grabación desde el altavoz recoge el ruido de la habitación, y los nombres, cifras o direcciones pueden salir mal. Confirma los datos importantes con quien lo envió.",
          "ReplyLingo funciona mejor con audios de unos tres minutos. Un archivo más largo se corta a tres minutos o se rechaza, según el formato.",
          "La transcripción de Instagram, sin traducción, no te ayuda si no lees ese idioma.",
          "Graba solo conversaciones en las que participes y no difundas audios de otras personas.",
        ],
      },
      {
        title: "Siguientes pasos",
        paragraphs: [
          "Cuando entiendas el mensaje, responde con tu voz en tu idioma y envía la traducción de vuelta.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "¿Puede Instagram traducir un mensaje de voz?",
        a: "No hemos encontrado esa función. La opción de traducir está descrita para mensajes de texto; en los audios Instagram ofrece una transcripción en el idioma original.",
      },
      {
        q: "¿Instagram pasa los audios a texto?",
        a: "Sí. Debajo del audio hay un botón de transcripción. El texto sale en el mismo idioma del audio, y el Centro de ayuda no da la lista de idiomas.",
      },
      {
        q: "¿Puedo descargar o guardar un audio de Instagram?",
        a: "El Centro de ayuda de Instagram no describe esa opción para mensajes recibidos. Lo más seguro es pedir al remitente que lo envíe por WhatsApp o Telegram.",
      },
      {
        q: "¿Sirve grabar el audio desde el altavoz?",
        a: "Normalmente sí, si lo grabas en silencio y cerca de la fuente. La precisión es menor que con un archivo compartido directamente.",
      },
      {
        q: "¿Funciona en iPhone y Android?",
        a: "Sí. ReplyLingo está en la App Store y en Google Play y recibe el audio con el menú normal de compartir.",
      },
    ],
    related: [
      "como-traducir-un-audio",
      "traducir-audio-whatsapp",
      "traducir-audio-de-messenger",
      "traducir-nota-de-voz-o-archivo-de-audio",
    ],
  },
  {
    slug: "traducir-audio-de-messenger",
    enPath: "/translate-messenger-voice-message",
    navLabel: "Cómo traducir un audio de Messenger",
    title: "Traducir un audio de Messenger — ReplyLingo",
    description:
      "Messenger pasa un audio a texto solo en el idioma original. Qué ofrece y cómo traducir un mensaje de voz de Messenger con ReplyLingo.",
    h1: "Cómo traducir un audio de Messenger",
    subtitle:
      "Messenger tiene una opción de transcripción, pero no traduce. Mira qué cubre y cómo entender un audio en un idioma que no conoces.",
    lastUpdated: "Última actualización: octubre de 2026",
    note: "Según el Centro de ayuda de Messenger, consultado en octubre de 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Cómo traducir un audio de Messenger con ReplyLingo",
      steps: [
        "Instala ReplyLingo desde la App Store o Google Play y continúa como invitado.",
        "Pide a quien te lo envió que mande el audio otra vez por WhatsApp o Telegram, o como archivo de audio.",
        "Si no es posible, reproduce el audio en Messenger y grábalo con la grabadora del móvil en un sitio tranquilo.",
        "Toca Compartir en el mensaje o en la grabación y elige ReplyLingo.",
        "Lee la traducción, escúchala y, si quieres, graba tu respuesta.",
      ],
    },
    sections: [
      {
        title: "Respuesta corta",
        paragraphs: [
          "Sí, con un rodeo. Messenger puede pasar a texto un audio recibido (mantén pulsado el mensaje y elige transcribir), pero no lo traduce, y su ayuda no describe ninguna forma de guardarlo o compartirlo con otras apps. Para traducirlo con ReplyLingo necesitas el audio como archivo: pídelo por WhatsApp o Telegram, o grábalo con la grabadora del móvil mientras suena.",
        ],
      },
      {
        title: "Qué hace Messenger con los audios",
        bullets: [
          "Transcripción: mantén pulsado un audio recibido y elige la opción de transcribir (en inglés, «Transcribe»). El texto aparece debajo del mensaje y solo lo ves tú. La función se activa poco a poco, así que puede que aún no te salga.",
          "Idiomas: la lista de la ayuda de Messenger incluye, entre otros, español, inglés, francés, alemán, italiano, portugués, polaco, turco, neerlandés y ruso. El ucraniano no figuraba cuando lo comprobamos.",
          "Privacidad: Meta indica que el audio que transcribes se comparte con Meta, también en chats con cifrado de extremo a extremo.",
          "Reenviar: mantén pulsado el mensaje, elige More y después Forward (reenviar). Eso lo manda solo a otro chat de Messenger y no te da un archivo de audio.",
          "Guardar en el móvil: no hemos encontrado un artículo de la ayuda de Messenger sobre guardar un audio recibido.",
        ],
      },
      {
        title: "En iPhone",
        numbered: true,
        bullets: [
          "Reproduce el audio en Messenger con el volumen alto.",
          "Grábalo con la app Notas de voz (Voice Memos) en una habitación tranquila.",
          "En Notas de voz toca la grabación, el botón Más y Compartir.",
          "Elige ReplyLingo. En unos segundos verás el texto y la traducción.",
        ],
      },
      {
        title: "En Android",
        numbered: true,
        bullets: [
          "Reproduce el audio en Messenger con el volumen alto.",
          "Grábalo con una app de grabación, como Google Recorder o Samsung Voice Recorder.",
          "Mantén pulsada la grabación y toca Compartir (en Google Recorder: Compartir archivo y luego Audio).",
          "Elige ReplyLingo para obtener la transcripción y la traducción.",
        ],
      },
      {
        title: "Límites",
        bullets: [
          "Grabar desde el altavoz añade ruido; confirma cifras, nombres y direcciones con quien lo envió.",
          "Los archivos de más de unos tres minutos se cortan a tres minutos o se rechazan, según el formato.",
          "En iPhone, ReplyLingo recibe un archivo cada vez.",
          "Los mensajes de audio de Messenger no están disponibles en todas las cuentas, así que los pasos pueden variar en tu móvil.",
        ],
      },
      {
        title: "¿Transcripción o traducción?",
        paragraphs: [
          "Si lees el idioma de la otra persona, la transcripción de Messenger puede bastarte. Si no, un texto en el mismo idioma no cambia mucho. ReplyLingo escribe lo que se dijo, lo traduce a tu idioma y lo lee en voz alta, y además convierte tu respuesta en un audio en el idioma del remitente.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "¿Messenger traduce los mensajes de voz?",
        a: "No. Messenger pasa los audios a texto en una serie de idiomas, pero su ayuda no describe traducción. El texto sale en el idioma del audio.",
      },
      {
        q: "¿Dónde está el botón de transcribir en Messenger?",
        a: "Mantén pulsado un audio recibido y elige la opción de transcribir. Meta dice que la función se despliega poco a poco y no cubre todos los idiomas.",
      },
      {
        q: "¿Puedo guardar un audio de Messenger?",
        a: "No hemos encontrado ese artículo en la ayuda. Reenviar deja el mensaje dentro de Messenger. Lo más seguro es pedirlo por otra app o grabar la reproducción.",
      },
      {
        q: "¿La transcripción de Messenger entiende el español?",
        a: "Sí, el español figura en la lista de idiomas de la ayuda de Messenger, aunque la función no está disponible para todo el mundo.",
      },
      {
        q: "¿Es privado?",
        a: "Tu historial se queda en tu dispositivo y ReplyLingo no guarda copias en sus servidores. El audio va a OpenAI y Google Cloud solo mientras se procesa la traducción.",
      },
    ],
    related: [
      "como-traducir-un-audio",
      "traducir-audio-whatsapp",
      "traducir-audio-de-instagram",
      "traducir-audio-de-viber",
    ],
  },
  {
    slug: "traducir-audio-de-viber",
    enPath: "/translate-viber-voice-message",
    navLabel: "Cómo traducir un audio de Viber",
    title: "Traducir un audio de Viber — ReplyLingo",
    description:
      "Viber traduce texto pero no mensajes de voz. Cómo sacar un audio de Viber y traducirlo con ReplyLingo, por ejemplo del búlgaro o el rumano.",
    h1: "Cómo traducir un audio de Viber",
    subtitle:
      "Viber es muy usado en Europa del Este y entre quienes tienen familia allí, pero no tiene botón para traducir audios. Esto es lo que ofrece y cómo resolverlo.",
    lastUpdated: "Última actualización: octubre de 2026",
    note: "Según el Centro de ayuda de Viber, consultado en octubre de 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Cómo traducir un audio de Viber con ReplyLingo",
      steps: [
        "Instala ReplyLingo desde la App Store o Google Play y continúa como invitado.",
        "Saca el audio de Viber: pide que lo reenvíen por WhatsApp o Telegram, o busca el archivo en la carpeta de medios de Viber en el ordenador.",
        "Pasa el archivo al móvil, por ejemplo por correo o con la nube.",
        "Abre el archivo, toca Compartir y elige ReplyLingo.",
        "Lee la transcripción, escucha la traducción y, si quieres, graba tu respuesta.",
      ],
    },
    sections: [
      {
        title: "Respuesta corta",
        paragraphs: [
          "Sí, con un rodeo. Viber traduce mensajes de texto, no audios, y su Centro de ayuda no ofrece una opción para guardar o compartir un mensaje de voz en el móvil. Lo más seguro es pedir que te lo reenvíen por WhatsApp o Telegram, o copiar el archivo de la carpeta de medios de Viber en el ordenador y compartirlo con ReplyLingo.",
        ],
      },
      {
        title: "Qué hace Viber con los audios",
        bullets: [
          "Traducción: mantén pulsado un mensaje y elige la opción de traducir. Viber dice que la traducción solo la ves tú, pero no menciona los mensajes de voz.",
          "Voz a texto: los suscriptores de Viber Plus pueden transcribir un audio recibido con el icono del mensaje. Según Viber, por ahora solo en iOS, con conexión a internet, hasta 7000 caracteres y con los idiomas del dictado de iOS. El texto sigue en el idioma original.",
          "Menú en el móvil: en la ayuda de Viber aparecen opciones como responder, copiar, reenviar, traducir, fijar y borrar. Descargar y guardar como (Download, Save as) se describen para Viber en el ordenador.",
          "En el ordenador: Viber indica que las fotos, vídeos y mensajes de voz recibidos se guardan en una carpeta que se ve en los ajustes. Los archivos que no abres se borran a los 14 días.",
        ],
      },
      {
        title: "Opción 1: el archivo desde Viber en el ordenador",
        numbered: true,
        bullets: [
          "En el ordenador abre Viber y reproduce el audio para que se descargue.",
          "En los ajustes de Viber mira qué carpeta de medios aparece y busca el archivo nuevo.",
          "Envía el archivo al móvil por correo o con la nube y ábrelo.",
          "Toca Compartir y elige ReplyLingo.",
        ],
      },
      {
        title: "Opción 2: pídelo por otra app",
        numbered: true,
        bullets: [
          "Pide a la otra persona que mande el mismo audio por WhatsApp o Telegram, o como archivo.",
          "Mantén pulsado el mensaje, toca Compartir y elige ReplyLingo.",
        ],
      },
      {
        title: "Opción 3: graba la reproducción",
        numbered: true,
        bullets: [
          "Reproduce el audio en Viber con el volumen alto.",
          "Grábalo con Notas de voz (Voice Memos) en iPhone, o con Google Recorder o Samsung Voice Recorder en Android.",
          "Abre la grabación, toca Compartir (en Notas de voz, primero Más) y elige ReplyLingo.",
        ],
      },
      {
        title: "Un caso típico: un compañero búlgaro o rumano",
        paragraphs: [
          "Trabajas en España y un compañero de Bulgaria o Rumanía te manda audios por Viber en su idioma. La transcripción de Viber Plus daría solo texto en búlgaro o rumano. Con el audio en ReplyLingo tienes el texto, la traducción al español y una respuesta que hablas tú en español y le llega en su idioma.",
        ],
      },
      {
        title: "Qué no resuelve",
        bullets: [
          "Viber no documenta el formato de audio de sus mensajes de voz. Si ReplyLingo no abre el archivo del ordenador, usa la opción 2 o la 3.",
          "La grabación desde el altavoz recoge ruido: confirma nombres, importes y fechas con quien lo envió.",
          "ReplyLingo funciona con audios de unos tres minutos; los más largos se cortan o se rechazan.",
          "La voz a texto de Viber Plus es de pago, no está en todos los países y no traduce.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "¿Puede Viber traducir mensajes de voz?",
        a: "Viber tiene una opción para traducir mensajes, pero la ayuda no dice que funcione con audios. Lo que sí ofrece Viber Plus en iOS es una transcripción en el idioma original.",
      },
      {
        q: "¿Viber pasa los audios a texto?",
        a: "Sí, como función de Viber Plus y, según la ayuda, por ahora solo en iOS. Se toca el icono del mensaje. Necesita internet y llega hasta 7000 caracteres.",
      },
      {
        q: "¿Puedo guardar un audio de Viber?",
        a: "En el móvil, la ayuda de Viber no muestra una opción para guardar audios. En el ordenador, los mensajes de voz recibidos van a una carpeta que se ve en los ajustes.",
      },
      {
        q: "¿ReplyLingo entiende búlgaro, rumano o ucraniano?",
        a: "ReplyLingo admite más de 100 idiomas y detecta solo el idioma del audio. La respuesta hablada está disponible en 55 de ellos; en el resto recibes el texto traducido.",
      },
      {
        q: "¿Es privado?",
        a: "Tu historial se queda en tu dispositivo y ReplyLingo no guarda copias en sus servidores. El audio va a OpenAI y Google Cloud solo mientras se procesa. Una copia del audio en tu móvil u ordenador queda fuera de Viber.",
      },
    ],
    related: [
      "como-traducir-un-audio",
      "traducir-audio-whatsapp",
      "traducir-audio-de-signal",
      "traducir-audio-de-telegram",
    ],
  },
  {
    slug: "traducir-audio-de-signal",
    enPath: "/translate-signal-voice-message",
    navLabel: "Cómo traducir un audio de Signal",
    title: "Traducir un audio de Signal — ReplyLingo",
    description:
      "Signal deja guardar un audio pero no lo traduce. Guárdalo y compártelo con ReplyLingo para leerlo y escucharlo en tu idioma.",
    h1: "Cómo traducir un audio de Signal",
    subtitle:
      "Signal no tiene botón de traducción, pero sí permite guardar el sonido. Estos son los pasos exactos en iPhone y Android, y una nota sobre privacidad.",
    lastUpdated: "Última actualización: octubre de 2026",
    note: "Según el centro de ayuda de Signal, consultado en octubre de 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Cómo traducir un audio de Signal con ReplyLingo",
      steps: [
        "Instala ReplyLingo desde la App Store o Google Play y continúa como invitado.",
        "En Signal abre el chat, toca el nombre del contacto y entra en la lista de archivos multimedia, en la pestaña de audio.",
        "Elige el audio y guárdalo: en iPhone con el icono de compartir y Save Audio, en Android con los tres puntos y Save.",
        "Abre el archivo guardado en la app Archivos, toca Compartir y elige ReplyLingo.",
        "Lee la transcripción, escucha la traducción y, si quieres, graba tu respuesta.",
      ],
    },
    sections: [
      {
        title: "Respuesta corta",
        paragraphs: [
          "Sí. Signal no traduce los mensajes de voz, pero desde la lista de archivos del chat puedes guardar el sonido y luego compartir el archivo con ReplyLingo. En iPhone se hace con el icono de compartir y Save Audio; en Android, con el menú de los tres puntos y Save.",
        ],
      },
      {
        title: "Qué ofrece Signal con los audios",
        paragraphs: [
          "El centro de ayuda de Signal explica cómo ver y guardar archivos multimedia, incluidos los mensajes de voz. No menciona transcripción ni traducción de audios, así que primero hay que sacar el sonido de la app.",
        ],
      },
      {
        title: "En iPhone",
        numbered: true,
        bullets: [
          "Abre el chat y toca el nombre del contacto para entrar en los ajustes del chat.",
          "Elige All Media y la pestaña Audio.",
          "Selecciona el audio, toca el icono de compartir y elige Save Audio. Más rápido: mantén pulsado el mensaje en el chat, toca el icono de compartir y elige Save Items.",
          "Abre el audio guardado en la app Archivos, toca Compartir y elige ReplyLingo.",
        ],
      },
      {
        title: "En Android",
        numbered: true,
        bullets: [
          "Abre el chat, toca el nombre del contacto y entra en Shared media.",
          "Ve a Audio y abre el mensaje de voz.",
          "Toca el botón de los tres puntos y luego Save.",
          "Abre el archivo guardado en tu app de archivos, toca Compartir y elige ReplyLingo.",
        ],
      },
      {
        title: "Una nota sobre privacidad",
        paragraphs: [
          "Los chats de Signal tienen cifrado de extremo a extremo. Un audio guardado es un archivo normal del móvil, fuera de Signal, y al compartirlo con ReplyLingo el sonido va a OpenAI y Google Cloud mientras se transcribe y se traduce. ReplyLingo no guarda después copias en sus servidores y el historial se queda en tu dispositivo, pero si el contenido es muy sensible, piénsalo antes de compartirlo.",
        ],
      },
      {
        title: "Qué no resuelve",
        bullets: [
          "Signal no indica en qué formato guarda el sonido. Si el archivo no se abre, pide el mensaje otra vez por WhatsApp o Telegram.",
          "ReplyLingo funciona con audios de unos tres minutos; los más largos se cortan o se rechazan.",
          "En iPhone la app recibe un archivo cada vez.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "¿Signal traduce los mensajes de voz?",
        a: "No. El centro de ayuda de Signal no describe traducción ni transcripción de audios. Guarda el sonido y tradúcelo con ReplyLingo.",
      },
      {
        q: "¿Cómo guardo un audio en Signal?",
        a: "iPhone: ajustes del chat, All Media, Audio, selecciónalo, icono de compartir y Save Audio. Android: nombre del contacto, Shared media, Audio, ábrelo, tres puntos y Save.",
      },
      {
        q: "¿Es seguro traducir chats privados de Signal?",
        a: "Un audio guardado queda fuera del cifrado de Signal y el sonido va a OpenAI y Google Cloud mientras se traduce. No compartas nada que no deba procesarse así.",
      },
      {
        q: "¿Puedo responder con voz en el idioma de la otra persona?",
        a: "Sí. Graba tu respuesta en ReplyLingo, escucha la vista previa traducida y comparte el audio en el chat de Signal.",
      },
    ],
    related: [
      "como-traducir-un-audio",
      "traducir-audio-whatsapp",
      "traducir-audio-de-telegram",
      "traducir-nota-de-voz-o-archivo-de-audio",
    ],
  },
  {
    slug: "traducir-nota-de-voz-o-archivo-de-audio",
    enPath: "/translate-audio-file-or-voice-memo",
    navLabel: "Cómo traducir una nota de voz o un archivo de audio",
    title: "Traducir una nota de voz o un archivo de audio",
    description:
      "Traduce una grabación corta de Notas de voz, de tu grabadora o un archivo de audio del correo en iPhone y Android. Formatos y límites.",
    h1: "Cómo traducir una nota de voz o un archivo de audio",
    subtitle:
      "Una grabación de Notas de voz, de la grabadora de Android, un adjunto del correo o un archivo del móvil se puede compartir directamente con ReplyLingo. Así se hace y estos son los límites.",
    lastUpdated: "Última actualización: octubre de 2026",
    note: "Según las páginas de ayuda de Apple, Google y Samsung, consultadas en octubre de 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Cómo traducir una grabación o un archivo de audio con ReplyLingo",
      steps: [
        "Instala ReplyLingo desde la App Store o Google Play y continúa como invitado.",
        "Busca la grabación: en Notas de voz o Archivos en iPhone, o en tu grabadora o Archivos en Android.",
        "Toca Compartir y elige ReplyLingo. En iPhone comparte un archivo cada vez.",
        "Espera unos segundos mientras detecta el idioma, transcribe y traduce.",
        "Lee el texto, escucha la traducción y, si quieres, graba tu respuesta.",
      ],
    },
    sections: [
      {
        title: "Respuesta corta",
        paragraphs: [
          "Sí. Abre la grabación en Notas de voz, en Archivos o en tu grabadora, toca Compartir y elige ReplyLingo: en unos segundos tienes la transcripción y la traducción a tu idioma. Está pensado para clips cortos de hasta unos tres minutos, y una grabación de Notas de voz más larga hay que recortarla antes.",
        ],
      },
      {
        title: "En iPhone",
        numbered: true,
        bullets: [
          "Abre Notas de voz y toca la grabación que quieres traducir.",
          "Toca el botón Más y después Compartir.",
          "Toca Opciones y elige la variante que crea un solo archivo .m4a (en inglés, Rendered).",
          "Elige ReplyLingo en la hoja de compartir.",
          "Si es un archivo de la app Archivos o un adjunto del correo: ábrelo, toca Compartir y elige ReplyLingo.",
        ],
      },
      {
        title: "En Android",
        numbered: true,
        bullets: [
          "Google Recorder: mantén pulsada la grabación, toca Compartir archivo, elige Audio y luego ReplyLingo.",
          "Samsung Voice Recorder: mantén pulsada la grabación, toca Compartir, elige el archivo de voz (Voice file) y ReplyLingo. Los nombres del menú varían según el modelo.",
          "Archivo de la app de archivos o del correo: ábrelo, toca Compartir y elige ReplyLingo.",
        ],
      },
      {
        title: "Formatos y límites",
        bullets: [
          "ReplyLingo recibe archivos de audio compartidos desde otras apps: en Android, desde cualquiera que comparta sonido; en iPhone, un archivo cada vez.",
          "Duración: unos tres minutos. WAV, MP3 y Ogg más largos se traducen hasta los tres primeros minutos. Un .m4a más largo, que es el formato de Notas de voz, se rechaza con un aviso de que debe durar menos, así que recórtalo antes.",
          "Para recortar en iPhone, abre la grabación en Notas de voz y usa la edición.",
          "Tamaño: no se aceptan archivos de más de unos 15 MB.",
          "No sirve para reuniones ni clases. ReplyLingo está hecho para mensajes de voz y grabaciones cortas.",
        ],
      },
      {
        title: "Lo que ya hace tu móvil",
        paragraphs: [
          "Notas de voz en iPhone 12 o posterior puede transcribir una grabación en una lista limitada de idiomas y no en todos los países, y Google Recorder ofrece transcripción en los Pixel compatibles. Ambos dan texto en el idioma original y no traducen, que es justo lo que añade ReplyLingo.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "¿Puedo traducir una nota de voz del iPhone?",
        a: "Sí. Abre la grabación, toca Más, Compartir y elige ReplyLingo. Si dura más de tres minutos, recórtala primero.",
      },
      {
        q: "¿Qué formatos de audio funcionan?",
        a: "ReplyLingo acepta archivos de audio compartidos desde otras apps, como el .m4a de Notas de voz, MP3, WAV y el Ogg de WhatsApp. Un formato que no pueda leerse puede rechazarse.",
      },
      {
        q: "¿Cuánto puede durar la grabación?",
        a: "Unos tres minutos. Con WAV, MP3 y Ogg se traducen los primeros tres minutos; un .m4a más largo hay que recortarlo.",
      },
      {
        q: "¿Puedo traducir un audio que llegó por correo o está en Archivos?",
        a: "Sí. Abre el archivo, toca Compartir y elige ReplyLingo. En iPhone, un archivo cada vez.",
      },
      {
        q: "¿Notas de voz traduce las grabaciones?",
        a: "No. En los iPhone compatibles muestra una transcripción en el idioma de la grabación. La traducción y la versión hablada las añade ReplyLingo.",
      },
    ],
    related: [
      "como-traducir-un-audio",
      "traducir-audio-en-iphone",
      "traducir-audio-whatsapp",
      "traducir-audio-de-signal",
    ],
  },
  {
    slug: "traducir-audio-de-telegram",
    enPath: "/translate-telegram-voice-message",
    navLabel: "Cómo traducir un audio de Telegram",
    title: "Traducir un audio de Telegram — ReplyLingo",
    description:
      "Telegram traduce texto, no audios. Comparte el mensaje de voz de Telegram con ReplyLingo y responde con tu voz en tu idioma.",
    h1: "Cómo traducir un audio de Telegram",
    subtitle:
      "¿Te llegó un audio de Telegram en italiano, alemán o un idioma que no hablas? Esta es la forma más rápida de entenderlo y contestar.",
    lastUpdated: "Última actualización: octubre de 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Cómo traducir un audio de Telegram",
      steps: [
        "Instala ReplyLingo desde la App Store o Google Play.",
        "Abre el chat de Telegram con el audio.",
        "Mantén pulsado el mensaje de voz y elige reenviar o compartir.",
        "Elige ReplyLingo en el menú de compartir.",
        "Lee la transcripción y escucha la traducción en tu idioma.",
        "Graba tu respuesta en tu idioma y envía de vuelta el audio traducido por Telegram.",
      ],
    },
    sections: [
      {
        title: "Respuesta corta",
        paragraphs: [
          "Para traducir un audio de Telegram, compártelo con ReplyLingo en iPhone o Android. ReplyLingo pasa la voz a texto, la traduce a tu idioma y lee la traducción en voz alta en pocos segundos, y después te deja grabar una respuesta para enviarla de vuelta.",
        ],
      },
      {
        title: "Por qué cuesta tanto con los audios de Telegram",
        paragraphs: [
          "Telegram puede traducir mensajes escritos, pero un audio es un archivo de sonido: antes de traducir nada alguien tiene que convertir la voz en texto. A mano eso significa escribir lo que oyes y pegarlo en un traductor, algo que solo funciona si ya entiendes casi todo.",
          "Y la transcripción sola tampoco basta: un texto en italiano sigue siendo un texto en italiano. Lo que necesitas es voz escrita, traducida y leída en un solo paso.",
        ],
      },
      {
        title: "Paso a paso",
        numbered: true,
        bullets: [
          "Instala ReplyLingo desde la App Store o Google Play y continúa como invitado.",
          "En Telegram, mantén pulsado el audio y elige reenviar o compartir.",
          "Elige ReplyLingo en el menú de compartir del móvil.",
          "ReplyLingo detecta el idioma solo, así que no hace falta saber cuál es.",
          "Lee el texto y escucha la traducción.",
          "Graba tu respuesta en español: la app la traduce y la dice en el idioma de la otra persona. Envíala de vuelta por Telegram.",
        ],
      },
      {
        title: "Grupos y canales",
        paragraphs: [
          "ReplyLingo solo necesita el archivo de audio, así que un mensaje de un chat privado, de un grupo o de un canal funciona igual, siempre que Telegram te deje reenviarlo o compartirlo. En un grupo muy activo, traduce solo los que te interesen: cada uno cuenta para el límite del plan gratuito.",
        ],
      },
      {
        title: "Consejos",
        bullets: [
          "Los audios cortos y de un solo tema se traducen mejor. Pide que dividan una idea larga en dos mensajes.",
          "Los audios de hasta unos tres minutos funcionan mejor; los más largos se cortan a tres minutos.",
          "El ruido de fondo baja la precisión de cualquier reconocimiento de voz.",
          "En asuntos importantes, como dinero, salud o contratos, confirma los detalles con quien lo envió.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "¿Hay una app para traducir audios de Telegram?",
        a: "Sí. ReplyLingo para iPhone y Android traduce los audios de Telegram y de cualquier app desde la que puedas compartir un archivo de sonido.",
      },
      {
        q: "¿Telegram traduce los mensajes de voz por sí mismo?",
        a: "Las herramientas de traducción de Telegram están pensadas para texto. Un audio hay que pasarlo antes a texto. ReplyLingo hace la transcripción, la traducción y la lectura en un paso.",
      },
      {
        q: "¿Qué idiomas admite?",
        a: "Más de 100, y detecta solo el idioma del audio. La respuesta hablada está disponible en 55 de ellos; en el resto recibes el texto traducido.",
      },
      {
        q: "¿Es gratis?",
        a: "Puedes empezar gratis, con 3 traducciones gratuitas que se renuevan cada semana. La suscripción Pro quita el límite.",
      },
      {
        q: "¿Funciona sin conexión?",
        a: "Traducir y grabar, no, porque el procesamiento es en línea. Las traducciones anteriores puedes escucharlas sin conexión desde el Historial.",
      },
    ],
    related: [
      "como-traducir-un-audio",
      "traducir-audio-whatsapp",
      "traducir-audio-de-signal",
      "traducir-audio-de-messenger",
    ],
  },
  {
    slug: "traducir-audio-de-imessage",
    enPath: "/translate-imessage-audio-message",
    navLabel: "Cómo traducir un mensaje de audio de iMessage",
    title: "Traducir un mensaje de audio de iMessage en iPhone",
    description:
      "Traduce un mensaje de audio de la app Mensajes del iPhone: compártelo con ReplyLingo, léelo en tu idioma y responde con voz en el suyo.",
    h1: "Cómo traducir un mensaje de audio de iMessage en iPhone",
    subtitle:
      "¿Te mandaron un mensaje de audio en Mensajes, en un idioma que no conoces? Así lo entiendes y contestas, directamente en tu iPhone.",
    lastUpdated: "Última actualización: octubre de 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Cómo traducir un mensaje de audio de iMessage",
      steps: [
        "Descarga ReplyLingo de la App Store y continúa como invitado.",
        "En Mensajes, toca Conservar en el mensaje de audio para que no caduque.",
        "Mantén pulsado el mensaje de audio y compártelo.",
        "Elige ReplyLingo en la hoja de compartir de iOS.",
        "Lee la transcripción y escucha la traducción en tu idioma.",
        "Graba tu respuesta en tu idioma y comparte el audio traducido en la conversación.",
      ],
    },
    sections: [
      {
        title: "Respuesta corta",
        paragraphs: [
          "Para traducir un mensaje de audio de iMessage, compártelo desde la app Mensajes con ReplyLingo en tu iPhone. ReplyLingo lo pasa a texto, lo traduce a tu idioma y lo lee en voz alta en unos segundos, y tu respuesta la grabas en tu idioma y llega a la otra persona en el suyo.",
        ],
      },
      {
        title: "Por qué el iPhone no lo hace solo",
        paragraphs: [
          "Un mensaje de audio de iMessage es un archivo de sonido: el primer paso es pasar la voz a texto y el segundo traducirla. Sin una app que lo haga, tendrías que escribir lo que oyes y pegarlo en un traductor, y aun así no podrías contestar con voz en su idioma.",
        ],
      },
      {
        title: "Paso a paso",
        numbered: true,
        bullets: [
          "Descarga ReplyLingo de la App Store. No hace falta cuenta: continúa como invitado.",
          "En Mensajes, si junto al audio ves Conservar, tócalo para que el mensaje no desaparezca.",
          "Mantén pulsado el mensaje de audio y compártelo.",
          "Elige ReplyLingo en la hoja de compartir de iOS.",
          "Lee el texto y escucha la traducción.",
          "Graba tu respuesta en español. ReplyLingo la traduce y la dice en el idioma de la otra persona, y tú compartes el audio en la conversación.",
        ],
      },
      {
        title: "Para que los audios no desaparezcan",
        paragraphs: [
          "Por defecto el iPhone puede borrar los mensajes de audio un rato después de escucharlos si no tocas Conservar. Para conservarlos siempre, entra en Ajustes, luego Mensajes, y en la sección de mensajes de audio pon que caduquen Nunca. Así puedes traducir un audio más tarde y no solo justo cuando llega.",
        ],
      },
      {
        title: "Un ejemplo",
        paragraphs: [
          "Tienes un iPhone y un amigo en Estados Unidos te manda audios de iMessage en inglés. Los compartes con ReplyLingo y los lees en español; cuando respondes, tu mensaje en español le llega en inglés.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "¿Hay una app para traducir audios de iMessage?",
        a: "Sí. ReplyLingo para iPhone traduce los mensajes de audio de la app Mensajes cuando los compartes desde la hoja de iOS, y te deja responder con voz en el idioma del remitente.",
      },
      {
        q: "¿Por qué desapareció mi mensaje de audio?",
        a: "El iPhone puede borrar los mensajes de audio poco después de escucharlos si no tocas Conservar. Pon la caducidad en Nunca en Ajustes, en Mensajes.",
      },
      {
        q: "¿Qué idiomas admite?",
        a: "Más de 100, detectados automáticamente.",
      },
      {
        q: "¿Es gratis?",
        a: "Puedes empezar gratis, con 3 traducciones gratuitas que se renuevan cada semana. La suscripción Pro quita el límite.",
      },
    ],
    related: [
      "traducir-audio-en-iphone",
      "como-traducir-un-audio",
      "traducir-nota-de-voz-o-archivo-de-audio",
      "traducir-audio-de-telegram",
    ],
  },
  {
    slug: "traductor-de-audios-para-la-familia",
    enPath: "/voice-message-translator-for-family",
    navLabel: "Traductor de audios para la familia",
    title: "Traductor de audios para la familia — ReplyLingo",
    description:
      "¿Tus abuelos, padres o primos mandan audios en un idioma que no dominas? Tradúcelos con ReplyLingo y responde con voz en el suyo.",
    h1: "Traductor de audios para la familia: cerca aunque os separe el idioma",
    subtitle:
      "Padres, abuelos o familiares en otro país que mandan audios en un idioma que no hablas del todo. Así mantienes el contacto, cada uno en su idioma.",
    lastUpdated: "Última actualización: octubre de 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Cómo entender los audios de tu familia en otro idioma",
      steps: [
        "Pide a tu familia que siga mandando audios como siempre. No tienen que instalar nada.",
        "Instala ReplyLingo desde la App Store o Google Play y continúa como invitado.",
        "En WhatsApp, mantén pulsado el audio, toca Compartir y elige ReplyLingo.",
        "Lee el texto y escucha la traducción.",
        "Graba tu respuesta en tu idioma y envía el audio traducido por WhatsApp.",
      ],
    },
    sections: [
      {
        title: "Respuesta corta",
        paragraphs: [
          "Sí, puedes entender los audios de tu familia en otro idioma sin cambiar nada de cómo hablan. Ellos mandan los mensajes de siempre; tú los compartes con ReplyLingo, lees y escuchas la traducción, y grabas una respuesta que les llega en su idioma.",
        ],
      },
      {
        title: "Una situación muy común en familias con raíces en otro país",
        paragraphs: [
          "Tu abuela en Colombia o en Marruecos graba audios en su idioma, y tus hijos, nacidos en Alemania o en Francia, entienden solo una parte. O al revés: tus padres se mudaron y tú hablas poco el idioma de su nuevo país. Todos mandan audios igualmente, porque así se habla a diario.",
          "Escribir en un traductor sirve para cosas cortas, pero pierde lo más importante de un audio familiar: la voz de tu madre o de tu abuelo, el tono y el cariño.",
        ],
      },
      {
        title: "Cómo encaja en el día a día",
        bullets: [
          "La familia manda el audio como siempre, sin app nueva y sin cambios por su parte.",
          "Tú lo compartes con ReplyLingo y en unos segundos tienes el texto y la traducción en voz.",
          "Respondes hablando en tu idioma, como lo harías con ellos.",
          "ReplyLingo traduce tu respuesta y la dice en su idioma, y tú la mandas por WhatsApp.",
        ],
      },
      {
        title: "Conviene saber",
        bullets: [
          "ReplyLingo funciona con audios de hasta unos tres minutos; los más largos se cortan a tres minutos.",
          "En asuntos importantes, como médicos, dinero o papeles, confirma los detalles con tu familiar.",
          "Es asíncrono, como los propios audios: no hace falta coincidir a la misma hora.",
          "El historial se queda en tu móvil, en la pestaña Historial, por si quieres volver a un mensaje especial.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "¿Mis padres o abuelos tienen que instalar algo?",
        a: "No. Solo tú necesitas ReplyLingo. Ellos siguen mandando audios por WhatsApp como siempre.",
      },
      {
        q: "¿Funciona si mi abuela habla con un acento o dialecto muy marcado?",
        a: "ReplyLingo detecta el idioma solo y admite más de 100, pero un acento muy fuerte o el ruido pueden bajar la precisión. Confirma los datos importantes con quien lo envió.",
      },
      {
        q: "¿Es privado? Son conversaciones familiares.",
        a: "Tu historial se queda en tu dispositivo y ReplyLingo no guarda copias en sus servidores. El audio va a OpenAI y Google Cloud solo mientras se procesa.",
      },
      {
        q: "¿Cuánto puede durar un audio?",
        a: "Lo mejor es hasta unos tres minutos. Uno más largo se traduce desde el principio, hasta los tres minutos, y la app te lo avisa.",
      },
      {
        q: "¿Es gratis?",
        a: "Puedes empezar gratis, con 3 traducciones gratuitas que se renuevan cada semana. La suscripción Pro quita el límite.",
      },
    ],
    related: [
      "traducir-audio-whatsapp",
      "responder-audio-en-otro-idioma",
      "entender-audio-en-otro-idioma",
      "traductor-relacion-a-distancia",
    ],
  },
];
