import { batch11 } from "./build";
import { APP_SCREEN } from "../../appScreens";

// Batch 11 (español), 20 de noviembre de 2026. Etiquetas de la app tomadas de ReplyLingo-Mobile/src/locales/es/common.json.
export const esB11 = batch11("Última actualización: 20 de noviembre de 2026", [
  {
    slug: "replylingo-vs-vocalingo",
    navLabel: "ReplyLingo vs VocaLingo",
    title: "ReplyLingo vs VocaLingo: ¿qué traductor de audios es mejor?",
    description:
      "ReplyLingo vs VocaLingo, comparados con justicia: respuesta con voz, clonación de voz, plan gratis, cuenta, precio y privacidad. Cuál elegir.",
    h1: "ReplyLingo vs VocaLingo: ¿qué traductor de audios es mejor?",
    subtitle:
      "Dos apps que traducen los mensajes de voz que compartes desde WhatsApp y Telegram y te dejan responder con voz. Una comparación justa, nuestro veredicto y quién debería elegir cuál.",
    note: "Hacemos ReplyLingo. Los datos de VocaLingo proceden de sus propias páginas, leídas el 20 de noviembre de 2026. Las apps cambian, así que revisa su ficha antes de pagar.",
    itemList: [
      {
        name: "ReplyLingo",
        description:
          "Traduce un audio que compartes desde WhatsApp o Telegram y te deja responder con voz en el idioma de quien lo envió. Gratis para empezar, sin cuenta y sin copia de tu audio en servidores.",
      },
      {
        name: "VocaLingo",
        description:
          "Traduce audios compartidos y responde con tu propia voz clonada, con traducción de vídeo y otras herramientas de voz, con un modelo de tokens y plan Premium.",
      },
    ],
    sections: [
      {
        title: "Respuesta corta",
        paragraphs: [
          "En ReplyLingo vs VocaLingo, ReplyLingo es la mejor opción como traductor de audios para lo esencial, que es entender un mensaje de voz y contestarlo: compartes el audio desde WhatsApp o Telegram, lees y escuchas la traducción y respondes con voz en el idioma de quien te escribió. Es gratis para empezar (3 traducciones gratuitas a la semana), no necesita cuenta, no guarda ninguna copia de tu audio en servidores y envía tus datos a dos proveedores de IA, no a una lista larga. Elige VocaLingo si quieres que tus respuestas suenen como tú: clona tu propia voz, algo que ReplyLingo no hace. Las dos apps funcionan desde el menú de compartir del teléfono.",
        ],
      },
      {
        title: "Nuestro veredicto: elige ReplyLingo si…",
        bullets: [
          "Quieres el camino más simple desde un audio que no entiendes hasta una respuesta que la otra persona sí entiende: compartes, lees y escuchas la traducción, grabas tu respuesta y se dice en su idioma (55 idiomas con respuesta hablada, más de 100 a los que traducir).",
          "Quieres probarla sin configurar nada: ReplyLingo es gratis para empezar, con 3 traducciones gratuitas a la semana, y entras como invitado. Las páginas de ayuda de VocaLingo dicen que no tiene un plan gratuito con asignación mensual y que una cuenta nueva empieza con 0 tokens.",
          "Te importa qué pasa con tu audio: ReplyLingo no guarda en servidores ninguna copia de tu audio, transcripciones ni traducciones, tu historial se queda en tu teléfono y los datos van a dos proveedores, OpenAI y Google Cloud. La política de privacidad de VocaLingo enumera muchos procesadores y dice que los resultados y sus archivos de origen permanecen en tu cuenta mientras exista la entrada del historial.",
          "Quieres un plan sencillo: ReplyLingo tiene una asignación gratuita y una suscripción Pro que quita el límite, sin tokens que comprar.",
          "También traduces texto escrito o dictado: ReplyLingo tiene una pestaña Texto y la opción Responder por texto.",
        ],
      },
      {
        title: "Elige VocaLingo si…",
        bullets: [
          "Quieres que tus respuestas suenen como tú. VocaLingo clona tu propia voz y dice la traducción con ella. Sus páginas de ayuda dicen que la clonación instantánea funciona en 10 idiomas, y su ficha de la App Store dice que la traducción de audio con tu propia voz funciona en 22 idiomas. ReplyLingo dice las respuestas con una voz sintética, no la tuya.",
          "También quieres traducir o doblar vídeo y usar otras herramientas de voz. Su ficha de la App Store describe clonación, doblaje y resúmenes de vídeo, y ReplyLingo no traduce vídeo.",
          "Quieres una versión web además de la app. VocaLingo la tiene (no puede recibir archivos compartidos, así que el compartir lo hace la app del teléfono).",
        ],
      },
      {
        title: "Cómo se comparan en la práctica",
        paragraphs: [
          "La tarea básica es la misma. Mantienes pulsado un audio en WhatsApp o Telegram, tocas Compartir o Reenviar y eliges la app. Lees lo que dijeron en tu idioma, grabas tu respuesta y la app te devuelve un audio en el idioma de la otra persona.",
          "La diferencia está en lo que prioriza cada una. ReplyLingo apuesta por el camino más corto y barato para entender y responder, guardando los mínimos datos. VocaLingo apuesta por cómo suena la respuesta (tu propia voz clonada) y por una caja de herramientas más amplia, y por eso funciona con tokens y con un plan Premium de precio más alto.",
          "Ninguna es una herramienta de conversación en directo. Si quieres hablar cara a cara, Traducir de Apple o Google Traductor son mejores, como explica nuestra guía para iPhone.",
        ],
        screenshots: [
          {
            ...APP_SCREEN.translate,
            alt: "ReplyLingo mostrando un audio traducido, con el idioma detectado y el botón Reproducir Traducción",
            caption: "ReplyLingo: léela y escúchala en tu idioma",
          },
          {
            ...APP_SCREEN.record,
            alt: "ReplyLingo grabando una respuesta de voz que se traduce y se dice en el idioma de quien envió el audio",
            caption: "ReplyLingo: responde con voz en su idioma",
          },
        ],
        links: [
          {
            href: "/best-iphone-app-to-translate-voice-messages",
            en: "/best-iphone-app-to-translate-voice-messages",
            label: "Mejor app para traducir mensajes de voz en iPhone: seis apps comparadas",
          },
          {
            href: "/replylingo-vs-sayvo",
            en: "/replylingo-vs-sayvo",
            label: "ReplyLingo frente a Sayvo",
          },
          {
            href: "/whatlingo-alternative",
            en: "/whatlingo-alternative",
            label: "Alternativa a WhatLingo",
          },
          {
            href: "/pricing",
            en: "/pricing",
            label: "Precios de ReplyLingo y plan gratuito",
          },
        ],
      },
      {
        title: "ReplyLingo vs VocaLingo de un vistazo",
        paragraphs: [
          "La columna de VocaLingo se basa en sus propias páginas, leídas el 20 de noviembre de 2026. \"No indicado\" significa que sus páginas no lo dicen.",
        ],
        table: {
          minWidth: "40rem",
          headers: ["Función", "ReplyLingo", "VocaLingo"],
          rows: [
            [
              "Traducir un audio compartido",
              "Sí, desde el menú de compartir (WhatsApp, Telegram, cualquier app que comparta audio)",
              "Sí, desde el menú de compartir (WhatsApp, Telegram, Viber, iMessage)",
            ],
            ["Responder con voz", "Sí, dicha en el idioma de quien escribió (55 idiomas)", "Sí"],
            ["Voz de la respuesta", "Voz sintética, no la tuya", "Tu propia voz clonada"],
            ["Responder por texto", "Sí", "No indicado"],
            [
              "Idiomas",
              "Más de 100 a los que traducir, 55 con respuesta hablada",
              "Sus páginas dan cifras distintas: 22 para audio con tu propia voz y 80+ o 100+ en otros sitios",
            ],
            ["Traducción de vídeo", "No", "Sí, según su ficha"],
            ["Plataformas", "iPhone y Android", "iPhone, Android y web"],
            ["¿Hace falta cuenta?", "No, entras como invitado", "Hay que iniciar sesión (cuenta o invitado)"],
            [
              "Plan gratuito",
              "3 traducciones gratuitas a la semana",
              "Página de ayuda: sin asignación mensual, una cuenta nueva empieza con 0 tokens; tokens gratis por recomendaciones y reseñas",
            ],
            [
              "Precio",
              "Gratis para empezar, suscripción Pro (el precio se muestra en la app)",
              "Premium por unos 19,99 $ al mes o 119 $ al año, más paquetes de tokens desde 2,99 $",
            ],
            [
              "Duración del audio",
              "Hasta unos 3 minutos",
              "No indica límite de duración; los mensajes combinados deben caber en 100 MB",
            ],
            [
              "Audio y resultados guardados",
              "Ninguna copia en servidores del audio, las transcripciones ni las traducciones; el historial se queda en tu teléfono",
              "Los resultados y los archivos de origen permanecen en tu cuenta mientras exista la entrada del historial (las 3 últimas entradas sin Premium)",
            ],
            [
              "Procesadores de datos",
              "OpenAI y Google Cloud",
              "Muchos enumerados, entre ellos OpenAI, Google, Anthropic, xAI, DeepSeek, MiniMax y ElevenLabs",
            ],
          ],
        },
      },
      {
        title: "Fuentes",
        paragraphs: [
          "Los datos de VocaLingo proceden de sus propias páginas, leídas el 20 de noviembre de 2026. Donde sus páginas dan cifras distintas (su página de inicio dice 80+ y 100+ idiomas, su ficha dice 22 para audio con tu propia voz, y su página de inicio muestra un plan gratuito mientras que su página de ayuda dice que no hay asignación mensual), lo decimos en lugar de quedarnos con una. Los datos de ReplyLingo proceden de la app ReplyLingo y de esta web.",
        ],
        links: [
          { href: "https://www.vocalingo.app/", label: "Página de inicio de VocaLingo", external: true },
          {
            href: "https://www.vocalingo.app/help/translate-a-whatsapp-voice-message-in-30-seconds",
            label: "Ayuda de VocaLingo: traducir un audio de WhatsApp",
            external: true,
          },
          {
            href: "https://www.vocalingo.app/en/privacy-policy",
            label: "Política de privacidad de VocaLingo",
            external: true,
          },
          {
            href: "https://apps.apple.com/app/vocalingo-audio-tools-ai/id6758815817",
            label: "VocaLingo en la App Store",
            external: true,
          },
        ],
      },
    ],
    faqs: [
      {
        q: "¿ReplyLingo o VocaLingo: cuál es mejor para audios de WhatsApp?",
        a: "ReplyLingo es mejor si quieres entender un audio y responder de forma sencilla, con inicio gratuito, sin cuenta y guardando los mínimos datos. VocaLingo es mejor si quieres que tu respuesta se diga con tu propia voz clonada. Las dos funcionan desde el menú de compartir de WhatsApp y Telegram.",
      },
      {
        q: "¿ReplyLingo clona mi voz?",
        a: "No. ReplyLingo dice tu respuesta con una voz sintética en el idioma de quien te escribió (55 idiomas) y, en los demás idiomas, devuelve el texto traducido. Si quieres específicamente una versión clonada de tu propia voz, VocaLingo dice que la ofrece.",
      },
      {
        q: "¿VocaLingo es gratis?",
        a: "Su página de inicio muestra un plan gratuito con tokens gratis por recomendaciones y reseñas, mientras que su página de ayuda dice que no tiene un plan gratuito con asignación mensual y que una cuenta nueva empieza con 0 tokens. Premium aparece a unos 19,99 $ al mes o 119 $ al año, con paquetes de tokens desde 2,99 $. ReplyLingo es gratis para empezar, con 3 traducciones gratuitas a la semana.",
      },
      {
        q: "¿Necesito una cuenta para ReplyLingo o VocaLingo?",
        a: "ReplyLingo no necesita cuenta: entras como invitado. Las páginas de ayuda de VocaLingo dicen que hay que pasar por su pantalla de inicio de sesión, con una cuenta o como invitado, y que las recompensas de tokens gratis requieren una cuenta completa.",
      },
      {
        q: "¿Cuál guarda menos datos míos?",
        a: "ReplyLingo no guarda en servidores ninguna copia de tu audio, transcripciones ni traducciones y envía los datos a dos proveedores, OpenAI y Google Cloud. La política de privacidad de VocaLingo dice que los resultados y sus archivos de origen permanecen en tu cuenta mientras exista la entrada del historial, y enumera muchos procesadores externos. Lee la política de privacidad de cada app antes de usarla.",
      },
      {
        q: "¿ReplyLingo puede traducir vídeo como VocaLingo?",
        a: "No. ReplyLingo traduce mensajes de voz, audio y texto. La ficha de VocaLingo describe además doblaje y resúmenes de vídeo.",
      },
      {
        q: "¿VocaLingo funciona en iPhone y Android?",
        a: "Sí. Tiene apps para iPhone y Android y una versión web. ReplyLingo está en iPhone y Android.",
      },
    ],
  },
  {
    slug: "son-seguras-apps-traducir-audios",
    navLabel: "¿Son seguras las apps para traducir audios?",
    title: "¿Son seguras las apps para traducir audios? Tu voz explicada",
    description:
      "¿Son seguras las apps para traducir audios y mensajes de voz? Qué pasa con tu audio, qué revisar antes de instalar y cómo lo trata ReplyLingo.",
    h1: "¿Son seguras las apps para traducir audios y mensajes de voz? Qué pasa con tu audio",
    subtitle:
      "Un mensaje de voz es algo personal. Esto es lo que hace de verdad una app de traducción con él, cinco preguntas antes de instalar una y cómo trata exactamente ReplyLingo tu audio.",
    sections: [
      {
        title: "Respuesta corta",
        paragraphs: [
          "¿Son seguras las apps para traducir audios y mensajes de voz? Pueden serlo, pero no de forma automática: casi todas envían tu audio por internet a un servicio de IA para convertirlo en texto, así que conviene comprobar adónde va, si se guarda, si hace falta cuenta y cómo borrarlo. ReplyLingo envía tu audio por una conexión cifrada a OpenAI para transcribirlo y traducirlo, y no lo guarda en ningún servidor de ReplyLingo. A Google Cloud solo llega el texto traducido, nunca tu grabación, para crear la traducción hablada. Tu historial se queda en tu teléfono, puedes usarla como invitado y solo trata los mensajes de voz que decides compartir.",
        ],
      },
      {
        title: "Qué pasa con un audio en una app de traducción",
        numbered: true,
        bullets: [
          "Compartes un audio con la app (o grabas uno). No se envía nada hasta que lo haces.",
          "El audio se envía por internet a un servicio de voz a texto, porque los teléfonos no traducen bien el habla por sí solos.",
          "El texto se traduce, normalmente con un segundo servicio de IA.",
          "Si la app dice la traducción en voz alta, el texto traducido se envía a un servicio de texto a voz y el audio vuelve.",
          "La app muestra el resultado. Lo que conserva después depende de la app, y esa es la parte que hay que revisar.",
        ],
      },
      {
        title: "Cinco preguntas antes de instalar una",
        bullets: [
          "¿Adónde va mi audio? La app debería nombrar a los proveedores de IA que lo reciben.",
          "¿Se guarda mi audio, la transcripción o la traducción en los servidores de la app, y durante cuánto tiempo?",
          "¿Necesito una cuenta o puedo usarla como invitado?",
          "¿Qué permisos pide? Un traductor de voz necesita el micrófono para las respuestas. No debería necesitar acceso a tus contactos, a tus otros chats ni a tus notificaciones.",
          "¿Cómo borro mis datos y qué queda después?",
        ],
      },
      {
        title: "Cómo trata ReplyLingo tu audio",
        paragraphs: [
          "Tu audio no se guarda. Cuando compartes o grabas un mensaje de voz, viaja por una conexión cifrada hasta OpenAI, que lo convierte en texto y lo traduce. ReplyLingo no lo guarda en un servidor, en una base de datos ni en disco: solo existe en memoria mientras se procesa tu petición y luego desaparece. Lo mismo ocurre con la transcripción, la traducción y la voz generada.",
          "La voz hablada se crea a partir de texto, no de tu grabación. Solo el texto traducido se envía a Google Cloud Text-to-Speech para crear la traducción hablada. En los idiomas sin voz hablada, ReplyLingo devuelve el texto traducido y no envía nada a ningún proveedor de texto a voz.",
          "Tu historial se queda en tu teléfono. Las conversaciones se guardan en tu propio dispositivo, así que no hay ninguna copia en servidores de ReplyLingo que se pueda leer, vender o perder.",
          "Lo que ReplyLingo sí conserva es un pequeño registro de uso para evitar abusos: el ID de tu cuenta si iniciaste sesión, cuántas traducciones gratuitas se han usado, el estado de tu suscripción y un identificador del dispositivo con hash. No contiene audio, ni texto, ni nada de lo que dijiste. Los invitados no tienen datos de cuenta.",
          "Permisos: en Android, ReplyLingo pide el micrófono (para grabar tu respuesta), las notificaciones y la vibración. No pide acceso de accesibilidad ni de lectura de notificaciones, así que no puede leer tus otros chats. Solo recibe el mensaje de voz que eliges compartir.",
        ],
        links: [
          {
            href: "/privacy",
            en: "/privacy",
            label: "Política de privacidad de ReplyLingo (todos los detalles)",
          },
          {
            href: "/what-is-replylingo",
            en: "/what-is-replylingo",
            label: "¿Qué es ReplyLingo?",
          },
        ],
      },
      {
        title: "Qué dicen los proveedores de IA sobre tus datos",
        paragraphs: [
          "OpenAI y Google procesan los datos para devolverte el resultado según sus propias condiciones, y ReplyLingo no puede controlar sus prácticas. Según lo que ellos publican en noviembre de 2026: OpenAI afirma que no entrena sus modelos con los datos de la API y que no conserva el audio enviado para transcribir. El texto enviado para traducir puede ser retenido por OpenAI hasta 30 días para vigilar abusos, según sus condiciones estándar. Google afirma que no registra el texto enviado a Cloud Text-to-Speech. Estas prácticas pueden cambiar, así que consulta las fuentes de abajo.",
        ],
        links: [
          {
            href: "https://developers.openai.com/api/docs/guides/your-data",
            label: "Controles de datos de OpenAI",
            external: true,
          },
          {
            href: "https://docs.cloud.google.com/text-to-speech/docs/data-logging",
            label: "Política de registro de datos de Google",
            external: true,
          },
        ],
      },
      {
        title: "Señales de alerta",
        bullets: [
          "Pide acceso a todos tus chats, a tus contactos o a tus notificaciones solo para traducir un mensaje de voz.",
          "Exige una cuenta y datos personales para una traducción básica.",
          "Su política de privacidad no existe o es vaga sobre si se guarda el audio y quién lo recibe.",
          "No ofrece ninguna forma de borrar tus datos.",
          "Dice que funciona totalmente sin conexión, pero necesita internet para traducir.",
        ],
      },
      {
        title: "¿Es seguro traducir mensajes delicados?",
        paragraphs: [
          "WhatsApp protege tus mensajes con cifrado de extremo a extremo dentro de WhatsApp. Cuando compartes un audio con otra app, esa copia sale de WhatsApp, y la otra app y sus proveedores de IA la procesan. Es una decisión tuya, mensaje a mensaje.",
          "Para algo muy delicado, como datos médicos, legales o financieros, piénsalo dos veces antes de compartirlo con cualquier app y confirma siempre los datos clave con quien te escribió, porque la traducción con IA puede cometer errores.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Son seguras las apps para traducir mensajes de voz?",
        a: "Pueden serlo, si eliges una que sea clara sobre adónde va tu audio, no lo guarde, no te obligue a crear una cuenta y te deje borrar tus datos. Casi todas envían el audio a un servicio de IA en internet, así que lee antes su política de privacidad.",
      },
      {
        q: "¿ReplyLingo guarda mis mensajes de voz?",
        a: "No. Tu audio, la transcripción, la traducción y la voz generada se mantienen solo en memoria mientras se procesa tu petición y nunca se guardan en un servidor de ReplyLingo. Tu historial se queda en tu teléfono.",
      },
      {
        q: "¿Quién recibe mi audio cuando uso ReplyLingo?",
        a: "OpenAI recibe el audio para convertirlo en texto y traducirlo. Google Cloud recibe solo el texto traducido, nunca tu grabación, para crear la traducción hablada. En los idiomas sin voz hablada no se envía nada a Google.",
      },
      {
        q: "¿Una app de traducción escucha mis chats todo el tiempo?",
        a: "ReplyLingo no. No graba en segundo plano y solo trata un mensaje de voz cuando lo compartes o grabas una respuesta. En Android no pide acceso de accesibilidad ni de lectura de notificaciones.",
      },
      {
        q: "¿Compartir un audio fuera de WhatsApp rompe su cifrado?",
        a: "El cifrado de extremo a extremo de WhatsApp protege el mensaje dentro de WhatsApp. Cuando decides compartir una copia con otra app, esa app procesa la copia según su propia política de privacidad, así que comparte solo lo que te parezca bien compartir.",
      },
      {
        q: "¿Necesito una cuenta para usar ReplyLingo?",
        a: "No. Puedes entrar como invitado. Si inicias sesión con Apple o Google, ReplyLingo guarda tus datos básicos de inicio de sesión; los invitados no tienen ninguno.",
      },
      {
        q: "¿Cómo borro mis datos de ReplyLingo?",
        a: "Borra tu historial dentro de la app, o borra los datos de la app o desinstálala, para eliminar todo lo guardado en tu teléfono. Como no hay copia en servidores de tu audio, transcripciones ni traducciones, no hay nada de eso que borrar. Para eliminar la cuenta, sigue los pasos de la política de privacidad.",
      },
      {
        q: "¿ReplyLingo funciona sin conexión?",
        a: "No para traducir ni grabar, porque el procesamiento se hace en línea. Puedes abrir la pantalla Historial sin conexión y reproducir traducciones anteriores, porque están guardadas en tu teléfono.",
      },
    ],
  },
]);
