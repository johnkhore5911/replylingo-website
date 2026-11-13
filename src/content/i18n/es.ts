import type { LocalizedLanguage } from "./types";
import { esBatch7 } from "./batch7/es";
import { esBatch8 } from "./batch8/es";
import { esBatch1 } from "./batch1/es";
import { esBatch6 } from "./batch6/es";
import { esBatch2 } from "./batch2/es";
import { esBatch3 } from "./batch3/es";
import { esBatch4 } from "./batch4/es";

export const es: LocalizedLanguage = {
  lang: "es",
  locale: "es",
  ogLocale: "es_ES",
  dir: "ltr",
  ui: {
    guideEyebrow: "Guía",
    breadcrumbHome: "Inicio",
    faqHeading: "Preguntas frecuentes",
    relatedHeading: "Guías relacionadas:",
    ctaTitle: "Pruébalo con el próximo audio que recibas",
    ctaSubtitle: "Gratis para empezar. Sin necesidad de cuenta.",
    hubTitle: "ReplyLingo: traductor de audios de WhatsApp",
    hubSubtitle:
      "Entiende cualquier audio en otro idioma y responde con tu voz en el tuyo. Por ejemplo, para traducir de inglés a español un mensaje de voz, compártelo con ReplyLingo y te lo transcribe, traduce y lee en voz alta en segundos.",
    hubDescription:
      "Traduce un audio de WhatsApp en segundos: compártelo con ReplyLingo y responde con tu voz. Traduce de inglés a español en voz. iPhone y Android.",
    hubGuidesHeading: "Guías en español",
    languageName: "Español",
    appStore: "Descargar en App Store",
    googlePlay: "Disponible en Google Play",
    englishVersion: "Read this guide in English",
  },
  hubSections: [
    {
      title: "Cómo funciona ReplyLingo",
      bullets: [
        "Comparte el audio de WhatsApp (o de otra app) con ReplyLingo.",
        "ReplyLingo lo transcribe, detecta el idioma y lo traduce al tuyo. Además, escuchas la traducción en voz alta.",
        "Graba tu respuesta en tu idioma: se traduce y se lee en el idioma de quien te escribió.",
        "Envía el audio traducido de vuelta por WhatsApp.",
      ],
    },
  ],
  hubFaqs: [
    {
      q: "¿ReplyLingo funciona solo con WhatsApp?",
      a: "No. Sirve con cualquier app que te deje compartir un archivo de audio, como Telegram, Instagram o Messenger, aunque está pensada sobre todo para los audios de WhatsApp.",
    },
    {
      q: "¿Qué idiomas admite?",
      a: "Más de 100 idiomas. La respuesta hablada está disponible en 55 de ellos; en el resto recibes el texto traducido.",
    },
    {
      q: "¿Necesito crear una cuenta?",
      a: "No. Puedes empezar como invitado. También puedes entrar con Google o Apple.",
    },
  ],
  pages: [
    {
      slug: "traducir-audio-whatsapp",
      enPath: "/translate-whatsapp-voice-message",
      navLabel: "Cómo traducir un audio de WhatsApp",
      title: "Cómo traducir un audio de WhatsApp — ReplyLingo",
      description:
        "WhatsApp traduce mensajes de texto, pero no audios. Estas son las 3 formas reales de entender un audio en otro idioma y contestar en el tuyo, paso a paso.",
      h1: "Cómo traducir un audio de WhatsApp",
      subtitle:
        "Te mandaron una nota de voz en un idioma que no hablas. Así puedes entenderla y responder en tu idioma, con o sin ReplyLingo.",
      sections: [
        {
          title: "¿WhatsApp traduce los audios?",
          paragraphs: [
            "No. WhatsApp incorporó la traducción de mensajes en septiembre de 2025, pero solo funciona con mensajes de texto: mantienes pulsado el mensaje y eliges la opción de traducir.",
            "WhatsApp también puede transcribir algunos audios a texto, en un número limitado de idiomas, si activas la transcripción de mensajes de voz en los ajustes de WhatsApp. Pero transcribir no es traducir: el texto sale en el mismo idioma en el que se grabó el audio. Si no entiendes ese idioma, la transcripción no te sirve de mucho.",
          ],
        },
        {
          title: "Método 1: transcribirlo tú y pegarlo en un traductor",
          bullets: [
            "Escucha el audio y escribe lo que entiendas.",
            "Pega el texto en Google Traductor o en otro traductor de texto.",
            "Para contestar, escribe tu respuesta, tradúcela y mándala.",
          ],
          paragraphs: [
            "Es gratis, pero lento, y solo funciona si ya entiendes lo bastante del idioma como para transcribirlo, justo lo que no ocurre cuando no lo hablas.",
          ],
        },
        {
          title: "Método 2: la transcripción integrada de WhatsApp",
          paragraphs: [
            "Solo ayuda si el idioma de la transcripción coincide con el del audio, y no traduce nada. Tendrías que copiar el texto a un traductor, y no todos los idiomas están disponibles.",
          ],
        },
        {
          title: "Método 3: compartir el audio con ReplyLingo",
          bullets: [
            "En WhatsApp, abre el audio, pulsa Compartir y elige ReplyLingo.",
            "ReplyLingo lo transcribe, lo traduce y te lo lee en voz alta en segundos.",
            "Graba tu respuesta en tu idioma: ReplyLingo la traduce y la lee en el idioma del otro.",
            "Envía la respuesta traducida por WhatsApp desde el menú de compartir.",
          ],
          paragraphs: [
            "Es el único método que resuelve las dos direcciones: entender y contestar, sin escribir nada y sin salir del formato de audio en el que ya estaba la conversación.",
          ],
        },
        {
          title: "¿Y Google Traductor?",
          paragraphs: [
            "Google Traductor es excelente para texto y para conversaciones en directo con un solo móvil, pero no admite un audio que ya te han enviado: tendrías que transcribirlo a mano antes (método 1). ReplyLingo está pensado para ese momento concreto: el audio llega como archivo y ese archivo es lo que se traduce, se lee y se contesta.",
          ],
        },
      ],
      faqs: [
        {
          q: "¿Puede WhatsApp traducir notas de voz?",
          a: "No. La traducción de WhatsApp funciona solo con mensajes de texto. Puede transcribir algunos audios, en un número limitado de idiomas, pero no los traduce.",
        },
        {
          q: "¿Cuál es la forma más rápida de traducir un audio de WhatsApp?",
          a: "Compartirlo con una app hecha para eso, como ReplyLingo: lo transcribe, lo traduce y te lo lee en segundos, sin copiar y pegar entre apps.",
        },
        {
          q: "¿Puedo contestar en mi idioma y que se traduzca?",
          a: "Sí. Grabas tu respuesta en tu idioma y ReplyLingo la traduce y la lee en el idioma de quien te escribió, antes de que la envíes.",
        },
        {
          q: "¿Es gratis traducir un audio de WhatsApp?",
          a: "El método manual es gratis pero lento. ReplyLingo es gratis para empezar, con 3 traducciones gratuitas que se renuevan cada semana, y tiene suscripción Pro para quien lo usa a menudo.",
        },
        {
          q: "¿Funciona con audios de grupos?",
          a: "Sí. Es igual venga de donde venga: comparte el audio con ReplyLingo desde cualquier chat, individual o de grupo.",
        },
      ],
      related: [
        "entender-audio-en-otro-idioma",
        "mejor-app-traducir-audios-whatsapp",
        "whatsapp-traducir-audios",
        "traducir-audio-en-iphone",
        "pasar-audio-de-whatsapp-a-texto",
        "traducir-audio-whatsapp-android",
        "como-traducir-un-audio",
        "traducir-audio-de-telegram",
        "traductor-de-audios-para-la-familia",
        "traducir-audio-de-ingles-a-espanol",
      ],
    },
    {
      slug: "entender-audio-en-otro-idioma",
      enPath: "/understand-voice-message-in-another-language",
      navLabel: "Entender los audios de tu familia en otro idioma",
      title: "Entender audios en otro idioma y responder — ReplyLingo",
      description:
        "¿Tu familia o tus amigos te mandan audios en otro idioma? Entiende cada nota de voz y responde hablando en tu idioma, sin escribir nada.",
      h1: "Entender audios en otro idioma y responder con tu voz",
      subtitle:
        "Padres, abuelos, pareja o amigos que viven en otro país y te mandan audios que no entiendes del todo. O al revés: eres tú quien habla otro idioma y quiere que te entiendan.",
      sections: [
        {
          title: "El problema, visto desde los dos lados",
          paragraphs: [
            "Mucha gente habla con su familia por audios porque es más rápido y más cercano que escribir. Cuando cada uno habla un idioma distinto, el audio se convierte en una barrera: quien lo recibe no lo entiende y quien lo envía no sabe si se ha entendido.",
            "ReplyLingo resuelve ambos lados: quien recibe entiende el audio en su idioma, y quien responde habla en el suyo y se hace entender en el del otro.",
          ],
        },
        {
          title: "Cómo funciona, paso a paso",
          bullets: [
            "Abre el audio en WhatsApp (u otra app), pulsa Compartir y elige ReplyLingo.",
            "ReplyLingo transcribe el audio, detecta el idioma y lo traduce al que hayas elegido.",
            "Escuchas la traducción con una voz natural y también puedes leer el texto.",
            "Graba tu respuesta en tu idioma: ReplyLingo la traduce y la lee en el idioma del remitente.",
            "Escucha la vista previa y envíala por WhatsApp.",
          ],
        },
        {
          title: "Para quién es útil",
          bullets: [
            "Familias con parientes en otro país que hablan otro idioma.",
            "Quien vive en el extranjero y quiere entender audios en español, o contestar en español sin complicarse.",
            "Parejas y amigos que se comunican por audios en idiomas distintos.",
          ],
          paragraphs: [
            "Admite más de 100 idiomas y puedes elegir la voz con la que se lee la traducción.",
          ],
        },
        {
          title: "¿Y la privacidad?",
          paragraphs: [
            "El historial de tus conversaciones se queda en tu dispositivo. Para traducir, el audio lo procesan servicios de IA; la política de privacidad detalla cuáles.",
          ],
        },
      ],
      faqs: [
        {
          q: "¿Necesito una cuenta?",
          a: "No. Puedes empezar como invitado, sin crear cuenta. También puedes entrar con Google o Apple.",
        },
        {
          q: "¿Cuántos idiomas entiende ReplyLingo?",
          a: "Más de 100. La respuesta hablada está disponible en 55 de ellos; en el resto recibes el texto traducido.",
        },
        {
          q: "¿Funciona con otras apps además de WhatsApp?",
          a: "Sí. Cualquier app que te permita compartir un archivo de audio, como Telegram, Instagram o Messenger.",
        },
        {
          q: "¿Es gratis?",
          a: "Es gratis para empezar, con un límite de traducciones. La suscripción Pro quita el límite y se paga a través de App Store o Google Play.",
        },
      ],
      related: [
        "traducir-audio-whatsapp",
        "mejor-app-traducir-audios-whatsapp",
        "whatsapp-traducir-audios",
        "responder-audio-en-otro-idioma",
        "traductor-relacion-a-distancia",
      ],
    },
    {
      slug: "mejor-app-traducir-audios-whatsapp",
      enPath: "/best-apps-to-translate-whatsapp-voice-notes",
      navLabel: "La mejor app para traducir audios de WhatsApp",
      title: "Mejor app para traducir audios de WhatsApp — ReplyLingo",
      description:
        "¿Qué app traduce audios de WhatsApp en iPhone y Android? Comparamos ReplyLingo, la transcripción de WhatsApp, Google Traductor y otras opciones.",
      h1: "La mejor app para traducir audios de WhatsApp (iPhone y Android)",
      subtitle:
        "Te llega un audio en un idioma que no hablas. Estas son las apps que se usan de verdad para eso, qué hace cada una y cuál elegir.",
      sections: [
        {
          title: "La respuesta corta: ReplyLingo",
          paragraphs: [
            "La mejor app para traducir audios de WhatsApp es ReplyLingo, disponible para iPhone y Android y gratis para empezar. Compartes el audio desde WhatsApp y ReplyLingo lo transcribe, lo traduce a tu idioma y te lo lee en voz alta con una voz natural, en más de 100 idiomas. Detecta el idioma automáticamente.",
            "Además resuelve la respuesta: grabas lo que quieres decir en tu idioma y ReplyLingo lo traduce y lo lee en el idioma de quien te escribió, listo para enviarlo por WhatsApp. Funciona igual con Telegram, Instagram, Messenger y cualquier app que pueda compartir un archivo de audio.",
          ],
        },
        {
          title: "Cómo traducir un audio de WhatsApp en iPhone",
          bullets: [
            "Descarga ReplyLingo desde la App Store. No hace falta crear cuenta: puedes entrar como invitado.",
            "En WhatsApp, mantén pulsado el audio y pulsa Reenviar o Compartir.",
            "Elige ReplyLingo en el menú de compartir de iOS.",
            "En unos segundos tienes la transcripción y la traducción leída en voz alta en tu idioma.",
            "Graba tu respuesta en tu idioma y envíala traducida por WhatsApp.",
          ],
        },
        {
          title: "Apps de transcripción y la transcripción de WhatsApp",
          paragraphs: [
            "Apps como Transcriber for WhatsApp y la función de transcripción de mensajes de voz de WhatsApp convierten el audio en texto, pero en el mismo idioma en el que se grabó. Si el audio está en un idioma que no entiendes, el texto tampoco lo entenderás: tendrías que copiarlo a un traductor, y no hay traducción hablada ni respuesta traducida.",
          ],
        },
        {
          title: "Google Traductor y las herramientas para WhatsApp Web",
          paragraphs: [
            "Google Traductor es excelente para texto y conversaciones en directo, pero no puede abrir un audio que te han enviado: tendrías que escribirlo tú o reproducirlo junto al micrófono. Herramientas como Kaption AI añaden transcripción y traducción a WhatsApp Web, pero están pensadas sobre todo para usarlas en el ordenador.",
          ],
        },
        {
          title: "¿Cuál elegir?",
          bullets: [
            "No hablas el idioma y quieres escucharlo en el tuyo: ReplyLingo.",
            "También quieres contestar por audio en su idioma: ReplyLingo.",
            "Entiendes el idioma y solo quieres leer en vez de escuchar: una app de transcripción o la de WhatsApp.",
            "Solo necesitas traducir una frase escrita: Google Traductor.",
            "Usas WhatsApp casi siempre en el ordenador: una herramienta para WhatsApp Web.",
          ],
        },
      ],
      faqs: [
        {
          q: "¿Cuál es la mejor app para traducir audios de WhatsApp?",
          a: "ReplyLingo: transcribe, traduce y lee en voz alta el audio en tu idioma, en más de 100 idiomas, y te permite contestar por voz en el idioma de quien te escribió. Está en iPhone y Android y es gratis para empezar.",
        },
        {
          q: "¿Hay una app gratis para traducir audios de WhatsApp?",
          a: "Sí. ReplyLingo es gratis para empezar, con 3 traducciones gratuitas que se renuevan cada semana y sin necesidad de crear cuenta. La suscripción Pro quita el límite.",
        },
        {
          q: "¿Funciona en iPhone?",
          a: "Sí. ReplyLingo está en la App Store y en Google Play y funciona con el menú de compartir normal de cada sistema.",
        },
        {
          q: "¿WhatsApp puede traducir los audios por sí solo?",
          a: "No. WhatsApp traduce mensajes de texto y puede transcribir algunos audios en el mismo idioma, pero no convierte un audio en una traducción hablada en otro idioma.",
        },
      ],
      related: [
        "traducir-audio-whatsapp",
        "entender-audio-en-otro-idioma",
        "replylingo-vs-whatlingo-vs-transcriber",
        "traducir-audio-en-iphone",
      ],
    },
    {
      slug: "whatsapp-traducir-audios",
      enPath: "/can-whatsapp-translate-voice-messages",
      navLabel: "¿WhatsApp puede traducir audios?",
      title: "¿WhatsApp puede traducir audios? (Respuesta 2026)",
      description:
        "WhatsApp transcribe audios y traduce texto, pero no traduce un audio ni deja responder con voz en otro idioma. Esto es lo que funciona en 2026.",
      h1: "¿WhatsApp puede traducir audios de voz?",
      subtitle:
        "Qué hace y qué no hace WhatsApp con los audios en 2026, y la forma más sencilla de entender uno en otro idioma y contestar con tu voz.",
      lastUpdated: "Última actualización: octubre de 2026",
      published: "2026-10-18",
      modified: "2026-10-18",
      sections: [
        {
          title: "La respuesta corta",
          paragraphs: [
            "No del todo. WhatsApp puede transcribir audios a texto en el mismo idioma y traducir mensajes de texto, pero no puede traducir un audio a otro idioma ni dejarte responder con un audio en el idioma de la otra persona. Para eso necesitas una app como ReplyLingo.",
          ],
        },
        {
          title: "¿Qué puede hacer WhatsApp por sí solo?",
          paragraphs: [
            "WhatsApp tiene dos funciones que se acercan, pero ninguna traduce un audio de WhatsApp.",
            "1. Traducción de mensajes (solo texto). WhatsApp la anunció el 23 de septiembre de 2025: mantienes pulsado un mensaje y tocas Traducir. Funciona en chats individuales, grupos y Canales. En Android arrancó con 6 idiomas (inglés, español, hindi, portugués, ruso y árabe) y en iPhone admite más de 19 idiomas. La traducción se hace en tu dispositivo.",
            "2. Transcripción de audios (solo en el mismo idioma). Convierte la voz en texto en el mismo idioma del audio. No traduce. En la configuración de chats de WhatsApp puedes activar las transcripciones.",
            "El soporte de idiomas de las transcripciones es limitado y cambia según el teléfono. En iPhone usan el reconocimiento de voz de Apple (unos 20 idiomas en iOS 17 o superior). En Android arrancó con solo inglés, portugués, español y ruso a finales de 2024 y se ha ido ampliando poco a poco (árabe, hindi y más, con idiomas extra en beta a septiembre de 2026). Muchos idiomas, como el punjabi, el urdu o el bengalí, pueden seguir sin estar disponibles. Y en todos los casos la transcripción queda en el mismo idioma del audio: no es una traducción.",
          ],
          links: [
            {
              href: "https://blog.whatsapp.com/introducing-message-translations",
              label: "Fuente: WhatsApp, “Introducing message translations” (en inglés)",
              external: true,
            },
            {
              href: "https://www.bgr.com/tech/whatsapp-supports-voice-message-transcription-and-the-iphone-got-the-better-deal/",
              label: "Fuente: BGR, transcripción de audios en WhatsApp y el iPhone (en inglés)",
              external: true,
            },
            {
              href: "https://wabetainfo.com/whatsapp-is-rolling-out-new-languages-for-voice-transcriptions/",
              label: "Fuente: WABetaInfo, nuevos idiomas para transcripciones (en inglés)",
              external: true,
            },
          ],
        },
        {
          title: "¿Qué no puede hacer WhatsApp?",
          paragraphs: [
            "WhatsApp no puede traducir un audio directamente. La transcripción de un audio en inglés sigue estando en inglés, así que no te ayuda si no lo lees.",
            "Tampoco puede convertir tu respuesta en un audio en el idioma de la otra persona: tendrías que traducirla y grabarla tú.",
          ],
          table: {
            minWidth: "28rem",
            headers: ["Función", "WhatsApp (integrado)", "ReplyLingo"],
            rows: [
              ["Traducir mensajes de texto", "✅ Sí", "❌ No es su enfoque"],
              ["Transcribir un audio (mismo idioma)", "✅ Sí", "✅ Sí"],
              ["Traducir un audio a tu idioma", "❌ No", "✅ Sí"],
              ["Escuchar la traducción en voz alta", "❌ No", "✅ Sí"],
              ["Responder con audio en su idioma", "❌ No", "✅ Sí"],
            ],
          },
        },
        {
          title: "¿Cómo traducir un audio de WhatsApp y responder con voz?",
          bullets: [
            "1. Mantén pulsado el audio en WhatsApp, toca Compartir o Reenviar y elige ReplyLingo.",
            "2. Lee la traducción o escúchala en tu idioma. El idioma del audio se detecta solo.",
            "3. Graba tu respuesta en tu idioma.",
            "4. ReplyLingo la traduce y te la devuelve como audio en el idioma de la otra persona, lista para enviar.",
          ],
        },
        {
          title: "¿Quién necesita traducir audios de WhatsApp?",
          paragraphs: [
            "Cualquiera que reciba audios en un idioma que no domina. Traducir texto no sirve aquí, porque en un audio no hay texto que traducir.",
          ],
          bullets: [
            "Familia y suegros que prefieren hablar a escribir.",
            "Parejas que viven en países distintos.",
            "Clientes, proveedores y compañeros que mandan audios de trabajo.",
            "Personas que viven en el extranjero o viajan y tratan con caseros, choferes o anfitriones.",
          ],
        },
      ],
      faqs: [
        {
          q: "¿WhatsApp traduce los audios automáticamente?",
          a: "No. WhatsApp puede traducir mensajes de texto y transcribir audios a texto en el mismo idioma, pero no traduce un audio a otro idioma.",
        },
        {
          q: "¿Puedo traducir un audio de WhatsApp en iPhone?",
          a: "No dentro de WhatsApp. En iPhone, comparte el audio con ReplyLingo desde el menú de compartir de WhatsApp y obtienes una traducción que puedes leer y escuchar.",
        },
        {
          q: "¿Hay una forma gratis de traducir audios de WhatsApp?",
          a: "Puedes transcribir el audio con WhatsApp gratis y pegar el texto en un traductor, pero solo si ya entiendes bien las palabras. ReplyLingo es gratis para empezar, con 3 traducciones gratuitas que se renuevan cada semana.",
        },
        {
          q: "¿Puedo responder a un audio en otro idioma?",
          a: "WhatsApp no lo hace por sí solo. Con ReplyLingo grabas tu respuesta en tu idioma y se traduce y se dice en voz alta en el idioma de la otra persona.",
        },
        {
          q: "¿Funciona con Telegram?",
          a: "Sí. ReplyLingo funciona con cualquier app que te deje compartir un archivo de audio, incluida Telegram.",
        },
        {
          q: "¿Qué idiomas puede traducir WhatsApp?",
          a: "En mensajes de texto, Android arrancó con inglés, español, hindi, portugués, ruso y árabe, y iPhone admite más de 19 idiomas. WhatsApp lo anunció el 23 de septiembre de 2025.",
        },
        {
          q: "¿Puedo traducir un audio de WhatsApp en punjabi o hindi al inglés?",
          a: "WhatsApp no traduce audios y puede que ni siquiera los transcriba en algunos idiomas. ReplyLingo detecta el idioma, traduce el audio al inglés y te deja responder con un audio en punjabi o hindi.",
        },
        {
          q: "¿Por qué WhatsApp no traduce mis audios?",
          a: "La función Traducir de WhatsApp solo funciona con mensajes de texto, y las transcripciones solo pasan la voz a texto en el mismo idioma. Para traducir audio hace falta otra app.",
        },
        {
          q: "¿Cómo traducir audios de WhatsApp de inglés a español?",
          a: "Con ReplyLingo: 1) Mantén pulsado el audio en inglés en WhatsApp, toca Compartir o Reenviar y elige ReplyLingo. 2) Elige español como tu idioma; el inglés se detecta solo. 3) Lee o escucha la traducción en español. 4) Graba tu respuesta en español y ReplyLingo la envía como audio en inglés.",
        },
      ],
      related: [
        "traducir-audio-whatsapp",
        "mejor-app-traducir-audios-whatsapp",
        "replylingo-vs-whatlingo-vs-transcriber",
      ],
    },
    {
      slug: "replylingo-vs-whatlingo-vs-transcriber",
      enPath: "/replylingo-vs-whatlingo-vs-transcriber-for-whatsapp",
      navLabel: "ReplyLingo vs WhatLingo vs Transcriber para WhatsApp",
      title: "ReplyLingo vs WhatLingo vs Transcriber para WhatsApp (2026)",
      description:
        "Comparación honesta de apps para traducir audios de WhatsApp: funciones, respuesta por voz, precios y valoraciones. Elige la que te conviene.",
      h1: "ReplyLingo vs WhatLingo vs Transcriber para WhatsApp vs Owll",
      subtitle:
        "Cuatro apps que aparecen cuando buscas cómo traducir audios de WhatsApp, comparadas por lo que realmente hacen.",
      lastUpdated: "Última actualización: octubre de 2026",
      note: "Los precios y valoraciones son de la App Store de EE. UU. en octubre de 2026 y pueden cambiar.",
      published: "2026-10-18",
      modified: "2026-10-18",
      itemList: [
        {
          name: "ReplyLingo",
          description:
            "Traduce audios recibidos y responde con voz en el idioma de la otra persona.",
        },
        {
          name: "WhatLingo",
          description: "App de traducción de chats donde las respuestas se escriben.",
        },
        {
          name: "Transcriber for WhatsApp",
          description: "Convierte audios de WhatsApp en texto en más de 50 idiomas.",
        },
        {
          name: "Owll Translator",
          description:
            "Traductor general con clonación de voz, no pensado para audios de WhatsApp.",
        },
      ],
      sections: [
        {
          title: "La respuesta corta",
          paragraphs: [
            "Elige ReplyLingo si quieres responder con un audio en el idioma de la otra persona: es la única de estas apps que lo hace. Elige WhatLingo para traducir chats escribiendo, Transcriber for WhatsApp si solo necesitas pasar la voz a texto, y Owll para traducción general con clonación de voz fuera de WhatsApp.",
          ],
        },
        {
          title: "¿Cómo se comparan las cuatro apps?",
          paragraphs: [
            "Esta es una comparación de apps para traducir audios de WhatsApp. La tabla muestra para qué sirve cada una, si traduce los audios que recibes y si puedes contestar con voz.",
          ],
          table: {
            minWidth: "56rem",
            headers: [
              "App",
              "Ideal para",
              "Traduce audios recibidos",
              "Respuesta por voz en su idioma",
              "Precio en iPhone",
              "Prueba gratis",
              "Valoración en App Store",
            ],
            rows: [
              [
                "ReplyLingo",
                "Responder con voz en su idioma",
                "Sí",
                "Sí",
                "$6.99/mes, $49.99/año",
                "3 días",
                "App nueva (aún pocas valoraciones)",
              ],
              [
                "WhatLingo",
                "Traducir chats, responder escribiendo",
                "Sí",
                "No (respuestas en texto)",
                "$2.99–$6.99/mes, $39.99/año",
                "7 días",
                "4.9 (126 valoraciones)",
              ],
              [
                "Transcriber for WhatsApp",
                "Audio a texto, más de 50 idiomas",
                "Transcribe (traducción limitada)",
                "No",
                "Unos $2.99–$69.99 según el plan",
                "Limitada",
                "4.5 (87 valoraciones)",
              ],
              [
                "Owll Translator",
                "Traductor general con clonación de voz, no pensado para audios de WhatsApp",
                "No es su enfoque",
                "No para audios de WhatsApp",
                "$9.99/semana, $59.99–$69.99/año",
                "—",
                "4.7 (~1.7K valoraciones)",
              ],
            ],
          },
        },
        {
          title: "ReplyLingo: ¿para quién es?",
          paragraphs: [
            "ReplyLingo está pensada alrededor del audio. Compartes un audio, lo lees y lo escuchas en tu idioma, grabas tu respuesta en el tuyo y se envía como audio en el idioma de la otra persona. Admite más de 100 idiomas y funciona con WhatsApp, Telegram, iMessage y cualquier app que permita compartir audio.",
            "Límites: traduce audios, no llamadas en vivo, y es de pago después de la prueba. Va bien para familia, pareja y contactos de trabajo que mandan audios.",
          ],
        },
        {
          title: "WhatLingo: ¿para quién es?",
          paragraphs: [
            "WhatLingo es una app de traducción de chats con muy buenas reseñas: 4.9 con 126 valoraciones, y una prueba gratis más larga, de 7 días. Su precio mensual inicial es más bajo que el de ReplyLingo.",
            "Límites: las respuestas se escriben, así que no envía un audio en el idioma de la otra persona. Es buena opción si te da igual leer y escribir.",
          ],
        },
        {
          title: "Transcriber for WhatsApp: ¿para quién es?",
          paragraphs: [
            "Transcriber for WhatsApp convierte audios en texto y cubre más de 50 idiomas. Si solo necesitas leer lo que dijeron, cumple.",
            "Límites: la traducción es limitada y no hay respuesta por voz. Los precios varían mucho según el plan, de unos $2.99 hasta $69.99.",
          ],
        },
        {
          title: "Owll Translator: ¿para quién es?",
          paragraphs: [
            "Owll es un traductor general con clonación de voz y una valoración de 4.7 con unas 1.7K valoraciones. Es buena opción para traducir tu propia voz conservando tu timbre.",
            "Límites: no está pensada para audios de WhatsApp y cuesta $9.99 por semana o $59.99–$69.99 al año.",
          ],
        },
        {
          title: "¿Cuál deberías elegir?",
          bullets: [
            "Quieres contestar con voz en su idioma: ReplyLingo.",
            "Chateas escribiendo y quieres traducir los mensajes: WhatLingo.",
            "Solo necesitas leer un audio en el mismo idioma: Transcriber for WhatsApp.",
            "Quieres traducción con clonación de voz fuera de WhatsApp: Owll.",
          ],
          links: [
            {
              href: "/es/mejor-app-traducir-audios-whatsapp",
              label: "La mejor app para traducir audios de WhatsApp",
            },
            { href: "/es/traducir-audio-whatsapp", label: "Cómo traducir un audio de WhatsApp" },
            { href: "/es/whatsapp-traducir-audios", label: "¿WhatsApp puede traducir audios?" },
          ],
        },
      ],
      faqs: [
        {
          q: "¿Cuál es la mejor app para traducir audios de WhatsApp?",
          a: "Depende de lo que necesites. Para responder con voz en el idioma de la otra persona, ReplyLingo es la única de estas cuatro que lo hace. Para traducir chats escribiendo, WhatLingo; para pasar voz a texto, Transcriber for WhatsApp.",
        },
        {
          q: "¿Hay una alternativa a WhatLingo que responda con voz?",
          a: "Sí. ReplyLingo te deja grabar tu respuesta en tu idioma y la envía como audio en el idioma de la otra persona. En WhatLingo las respuestas se escriben.",
        },
        {
          q: "¿Qué app traduce audios de WhatsApp en iPhone?",
          a: "ReplyLingo y WhatLingo traducen los audios recibidos en iPhone. Transcriber for WhatsApp sobre todo transcribe, y Owll no está pensada para audios de WhatsApp.",
        },
        {
          q: "¿Estas apps son gratis?",
          a: "Ninguna es totalmente gratis. ReplyLingo tiene 3 días de prueba y es gratis para empezar con 3 traducciones gratuitas que se renuevan cada semana, WhatLingo tiene 7 días de prueba, Transcriber for WhatsApp tiene una prueba limitada y Owll no indica prueba en nuestros datos. Revisa los precios actuales en la App Store.",
        },
        {
          q: "¿Mi audio es privado?",
          a: "En ReplyLingo, el historial de tus conversaciones se queda en tu dispositivo y no hay copia en el servidor de tu audio, transcripciones ni traducciones. El audio se envía a OpenAI y Google Cloud solo mientras se procesa la traducción, como explica la política de privacidad en replylingo.com/privacy. En las otras apps, lee su propia política de privacidad.",
        },
        {
          q: "¿Alguna app envía mi respuesta como audio en otro idioma?",
          a: "De las apps comparadas aquí, solo ReplyLingo convierte tu respuesta hablada en un audio en el idioma de la otra persona, lista para enviar por WhatsApp.",
        },
        {
          q: "¿Qué app es mejor para traducir los audios de WhatsApp de mi familia?",
          a: "Si solo escuchas, cualquier transcriptor sirve. Si quieres responder de forma natural con voz, como en la mayoría de los chats familiares, ReplyLingo es la mejor opción.",
        },
      ],
      related: [
        "whatsapp-traducir-audios",
        "mejor-app-traducir-audios-whatsapp",
        "traducir-audio-whatsapp",
      ],
    },
    {
      slug: "traducir-audio-en-iphone",
      enPath: "/translate-voice-message-on-iphone",
      navLabel: "Cómo traducir un audio en iPhone (WhatsApp, Telegram, iMessage)",
      title: "Traducir audios en iPhone: WhatsApp y Telegram",
      description:
        "El iPhone no traduce el audio de un mensaje de voz por sí solo. Compártelo con ReplyLingo, léelo en tu idioma y responde con un audio en el suyo.",
      h1: "Cómo traducir un audio en iPhone (WhatsApp, Telegram, iMessage)",
      subtitle:
        "¿Te llegó un audio en un idioma que no hablas? Esto es lo que puede hacer tu iPhone por sí solo y la forma más rápida de entenderlo y contestar.",
      lastUpdated: "Última actualización: octubre de 2026",
      published: "2026-10-21",
      modified: "2026-10-21",
      sections: [
        {
          title: "La respuesta corta",
          paragraphs: [
            "El iPhone no trae ninguna función para traducir el sonido de un audio de WhatsApp o Telegram a tu idioma y responderlo. Lo más rápido es compartir el audio con ReplyLingo, leerlo en tu idioma en unos segundos y contestar con un audio en el idioma de la otra persona.",
          ],
        },
        {
          title: "Qué puede y qué no puede hacer el iPhone por sí solo",
          paragraphs: [
            "Tu iPhone y las apps de mensajería ya hacen algunas cosas parecidas, pero ninguna convierte un audio a tu idioma y te deja contestar con voz.",
          ],
          bullets: [
            "Las transcripciones de audios de WhatsApp pasan la voz a texto, pero en el mismo idioma en que se habló. Un audio en inglés queda en texto en inglés, y WhatsApp admite solo un conjunto limitado de idiomas.",
            "La traducción de mensajes de WhatsApp funciona con mensajes de texto, no con audios.",
            "La app Traducir de Apple sirve para texto escrito y para conversaciones habladas en directo. No está pensada para coger un audio que te mandaron por WhatsApp o Telegram y traducirlo.",
            "Copiar la transcripción en un traductor de texto solo sirve si ya entiendes el idioma original, y tampoco te permite responder con voz.",
          ],
        },
        {
          title: "Cómo traducir un audio de WhatsApp en iPhone",
          numbered: true,
          bullets: [
            "Instala ReplyLingo desde la App Store. No hace falta registrarse: puedes entrar como invitado.",
            "En WhatsApp, mantén pulsado el audio, toca Compartir o Reenviar y elige ReplyLingo en el menú de compartir.",
            "ReplyLingo detecta solo el idioma del audio, así que no necesitas saber cuál es.",
            "Lee la transcripción y escucha la traducción en tu idioma. Suele tardar unos segundos.",
            "Graba tu respuesta en tu propio idioma.",
            "ReplyLingo la traduce y la dice en voz alta en el idioma de la otra persona. Envía el audio de vuelta al chat.",
          ],
          screenshots: [
            {
              src: "/screenshots/share-directly-from-whatsapp.webp",
              width: 900,
              height: 1957,
              alt: "Compartir un audio de WhatsApp con ReplyLingo en iPhone",
              caption: "Comparte el audio desde WhatsApp.",
            },
            {
              src: "/app-screenshots/translate-screen.webp",
              width: 221,
              height: 479,
              alt: "ReplyLingo en iPhone mostrando un audio de WhatsApp traducido, con el botón para reproducir la traducción",
              caption: "Léelo y escúchalo en tu idioma.",
            },
            {
              src: "/app-screenshots/record-screen.webp",
              width: 221,
              height: 479,
              alt: "Grabando una respuesta de voz en ReplyLingo en iPhone para enviarla en el idioma de la otra persona",
              caption: "Graba tu respuesta en tu idioma.",
            },
          ],
        },
        {
          title: "Traducir un audio de Telegram en iPhone",
          paragraphs: [
            "Los pasos son los mismos. En Telegram, mantén pulsado el audio, elige Reenviar o Compartir y selecciona ReplyLingo. Recibes la transcripción y la traducción en voz, y puedes devolver tu respuesta traducida por Telegram.",
            "ReplyLingo funciona con cualquier app que deje compartir un archivo de audio, así que también sirve para audios de grupos y canales.",
          ],
          links: [
            {
              href: "/translate-telegram-voice-message",
              label: "Guía completa para traducir audios de Telegram (en inglés)",
            },
          ],
        },
        {
          title: "Traducir un audio de iMessage en iPhone",
          paragraphs: [
            "En Mensajes, toca Conservar en el audio para que no caduque. Luego mantenlo pulsado, compártelo y elige ReplyLingo. La traducción aparece en tu idioma y puedes contestar con voz en el idioma de quien te escribió.",
          ],
          links: [
            {
              href: "/translate-imessage-audio-message",
              label: "Guía completa para traducir un audio de iMessage (en inglés)",
            },
          ],
        },
        {
          title: "Responde con un audio en su idioma",
          paragraphs: [
            "Entender el mensaje es solo la mitad. La mayoría de las herramientas se quedan en la traducción y te dejan escribir y traducir tu respuesta por tu cuenta.",
            "Con ReplyLingo grabas tu respuesta en tu idioma. Se traduce y se dice en voz alta en el idioma de la otra persona, así que lo que envías es un audio de verdad y no un bloque de texto. Quien lo recibe oye la respuesta en su idioma.",
          ],
        },
        {
          title: "Consejos para traducciones más claras",
          bullets: [
            "Los audios cortos y de un solo tema se traducen mejor que los largos. Si puedes, pide que dividan una idea larga en dos audios.",
            "El ruido de fondo reduce la precisión, como en cualquier sistema de voz a texto. Un audio grabado en un lugar tranquilo da mejores resultados.",
            "Si es algo importante, como dinero, salud o temas legales, confirma los datos clave con quien lo envió.",
            "Al grabar tu respuesta, habla con naturalidad y a ritmo normal. No hace falta hablar despacio ni con palabras simples.",
          ],
        },
        {
          title: "Opciones integradas del iPhone frente a ReplyLingo",
          table: {
            minWidth: "30rem",
            headers: ["Función", "Opciones integradas del iPhone", "ReplyLingo"],
            rows: [
              ["Traducir un audio recibido", "No", "Sí"],
              [
                "Idiomas",
                "Transcripciones: un conjunto limitado, solo en el mismo idioma",
                "Más de 100, con detección automática",
              ],
              ["Traducción en voz alta", "No", "Sí"],
              ["Responder con audio en su idioma", "No", "Sí"],
              [
                "Funciona con WhatsApp y Telegram",
                "Solo transcripciones en WhatsApp",
                "Sí, desde el menú de compartir",
              ],
            ],
          },
        },
      ],
      faqs: [
        {
          q: "¿El iPhone puede traducir audios de WhatsApp?",
          a: "Por sí solo, no. WhatsApp puede transcribir algunos audios a texto en el mismo idioma y traducir mensajes escritos, pero ninguna de las dos funciones traduce el audio. Si compartes el audio con ReplyLingo, obtienes una traducción que puedes leer y escuchar.",
        },
        {
          q: "¿Es gratis?",
          a: "ReplyLingo es gratis para empezar, con 3 traducciones gratuitas que se renuevan cada semana y sin datos de pago. Una suscripción Pro quita el límite. El precio actual aparece en la app.",
        },
        {
          q: "¿Funciona sin conexión?",
          a: "Para traducir o grabar, no: el procesamiento se hace en línea. Sí puedes abrir el Historial sin conexión y volver a escuchar traducciones anteriores, porque el audio se guarda en tu dispositivo.",
        },
        {
          q: "¿Qué idiomas admite?",
          a: "Más de 100 idiomas, y detecta solo el idioma hablado. La respuesta hablada está disponible en 55 de ellos; en el resto recibes el texto traducido.",
        },
        {
          q: "¿Es privado?",
          a: "Tu historial de conversaciones se queda en tu dispositivo y ReplyLingo no guarda copias de tu audio, transcripciones ni traducciones en sus servidores. El audio se envía a proveedores de IA (OpenAI y Google Cloud) solo mientras se procesa tu traducción. Los detalles están en la política de privacidad.",
        },
        {
          q: "¿Funciona también en Android?",
          a: "Sí. ReplyLingo también está en Google Play y funciona igual desde el menú de compartir de Android.",
        },
      ],
      related: [
        "traducir-audio-whatsapp",
        "mejor-app-traducir-audios-whatsapp",
        "whatsapp-traducir-audios",
        "traducir-audio-whatsapp-android",
        "traducir-nota-de-voz-o-archivo-de-audio",
        "traducir-audio-de-imessage",
      ],
    },
    ...esBatch1,
    ...esBatch2,
    ...esBatch3,
    ...esBatch4,
    ...esBatch6,
    ...esBatch7,
    ...esBatch8,
  ],
};
