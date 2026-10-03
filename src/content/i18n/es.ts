import type { LocalizedLanguage } from "./types";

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
    hubTitle: "ReplyLingo en español: traduce audios de WhatsApp",
    hubSubtitle:
      "Entiende cualquier audio en otro idioma y responde con tu voz en el tuyo. Comparte el audio con ReplyLingo y te lo transcribe, traduce y lee en voz alta en segundos.",
    hubDescription:
      "ReplyLingo traduce los audios de WhatsApp con IA en iPhone y Android. Recibe el audio, escucha la traducción y responde por voz en el idioma de la otra persona.",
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
      a: "Más de 100 idiomas. En algunos solo recibes el texto de la traducción, sin voz.",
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
          a: "El método manual es gratis pero lento. ReplyLingo es gratis para empezar, con un límite diario de traducciones, y tiene suscripción Pro para quien lo usa a menudo.",
        },
        {
          q: "¿Funciona con audios de grupos?",
          a: "Sí. Es igual venga de donde venga: comparte el audio con ReplyLingo desde cualquier chat, individual o de grupo.",
        },
      ],
      related: ["entender-audio-en-otro-idioma"],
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
          a: "Más de 100. En algunos idiomas puede que recibas solo el texto de la traducción, sin voz.",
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
      related: ["traducir-audio-whatsapp"],
    },
  ],
};
