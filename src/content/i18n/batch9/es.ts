import { batch9 } from "./build";

// Batch 9 (español), noviembre de 2026. Etiquetas de la app tomadas de ReplyLingo-Mobile/src/locales/es/common.json.
export const esB9 = batch9("Última actualización: noviembre de 2026", [
  {
    slug: "traducir-buzon-de-voz",
    navLabel: "Traducir un mensaje del buzón de voz",
    title: "Traducir buzón de voz en iPhone y Android | ReplyLingo",
    description:
      "Cómo traducir un mensaje del buzón de voz en iPhone y Android: compártelo con ReplyLingo, léelo y escúchalo en tu idioma y responde con tu voz.",
    h1: "Cómo traducir un mensaje del buzón de voz en iPhone y Android",
    subtitle:
      "Un mensaje del buzón de voz en un idioma que no hablas es solo una grabación. Así lo entiendes rápido y respondes en el idioma de quien llamó.",
    howToName: "Cómo traducir un mensaje del buzón de voz en iPhone con ReplyLingo",
    steps: [
      "Instala ReplyLingo desde la App Store o Google Play.",
      "En el iPhone, abre la app Teléfono y toca Buzón de voz.",
      "Toca el mensaje y pulsa el botón de compartir.",
      "Elige ReplyLingo en el menú de compartir.",
      "Lee la transcripción y escucha la traducción en tu idioma.",
      "Graba tu respuesta en tu idioma y envía el audio traducido.",
    ],
    sections: [
      {
        title: "Respuesta corta",
        paragraphs: [
          "Para traducir un mensaje del buzón de voz, compártelo desde tu móvil con ReplyLingo, una app para iPhone y Android que sirve de traductor de buzón de voz. ReplyLingo detecta el idioma, escribe lo que se dijo, lo traduce al tuyo y lo lee en voz alta en pocos segundos; después puedes responder con tu voz en el idioma de quien llamó.",
        ],
      },
      {
        title: "Traducir buzón de voz en iPhone, paso a paso",
        numbered: true,
        bullets: [
          "Instala ReplyLingo desde la App Store y ábrelo una vez.",
          "Abre la app Teléfono, toca Buzón de voz y elige el mensaje que quieres traducir.",
          "Pulsa el botón Compartir (un cuadrado con una flecha) de ese mensaje.",
          "Elige ReplyLingo en el menú. Si no sale en la primera fila, desliza la fila o toca Más y búscalo en la lista.",
          "ReplyLingo detecta solo el idioma. Lee la transcripción y la traducción y toca Reproducir Traducción para oírla.",
          "Toca Mostrar original si quieres ver el texto en el idioma hablado.",
        ],
      },
      {
        title: "Traducir buzón de voz en Android",
        paragraphs: [
          "En Android depende de tu operador y de la app de buzón de voz de tu móvil (Teléfono de Google, Samsung o la app del operador), así que no todos los móviles ofrecen lo mismo.",
        ],
        bullets: [
          "Si el mensaje tiene la opción Compartir, Enviar o Descargar, compártelo con ReplyLingo desde el menú de Android, o guárdalo y usa Subir un archivo de audio dentro de ReplyLingo.",
          "Si tu app no permite exportarlo, reproduce el mensaje en altavoz en un sitio tranquilo, grábalo con la grabadora del móvil y comparte esa grabación con ReplyLingo.",
          "Si tu operador te manda el buzón por correo o mensaje con un audio adjunto, abre el adjunto y compártelo igual.",
        ],
      },
      {
        title: "Si no puedes compartir el mensaje",
        bullets: [
          "Ponlo en altavoz y grábalo con Notas de voz (iPhone) o con tu grabadora (Android); luego comparte la grabación.",
          "Pide a quien llamó que mande lo mismo como audio de WhatsApp o Telegram, que sí se comparte directamente.",
        ],
      },
      {
        title: "Responder con tu voz en su idioma",
        paragraphs: [
          "Toca Grabar en ReplyLingo, elige el idioma de la otra persona y di tu respuesta en el tuyo. ReplyLingo la traduce, te deja oír una vista previa y te da un audio para mandar por WhatsApp, Telegram, iMessage o cualquier app que acepte audio. No se puede dejar un audio en el buzón de nadie así: envíalo por una app de mensajes o usa el texto traducido para preparar tu llamada.",
        ],
        links: [
          {
            href: "/reply-to-voice-message-in-another-language",
            en: "/reply-to-voice-message-in-another-language",
            label: "Cómo responder a un audio en otro idioma",
          },
        ],
      },
      {
        title: "Lo que conviene saber",
        bullets: [
          "ReplyLingo no lee la transcripción de tu operador ni traduce el buzón por su cuenta: tú eliges qué mensaje compartir.",
          "Si el mensaje dura más de tres minutos, se traducen los tres primeros.",
          "Una grabación hecha desde el altavoz recoge ruido, y los nombres, números y direcciones son lo primero que falla. Confírmalos con quien llamó.",
          "Qué formatos se pueden exportar depende del operador y del móvil. Los mensajes compartidos desde la app Teléfono del iPhone han funcionado en nuestras pruebas, pero no podemos prometerlo para todos los operadores.",
          "La voz de la traducción es sintética, no la de quien llamó ni la tuya. No es un intérprete en directo y necesita conexión a internet.",
          "Traduce solo mensajes que te han dejado a ti y ten cuidado con los datos privados de otras personas.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Cómo traducir un mensaje del buzón de voz en iPhone?",
        a: "Abre Teléfono, toca Buzón de voz, elige el mensaje, pulsa Compartir y elige ReplyLingo. La app detecta el idioma, muestra la transcripción y la traducción y las lee en voz alta.",
      },
      {
        q: "¿Hay una app para traducir el buzón de voz?",
        a: "Sí. ReplyLingo para iPhone y Android traduce los mensajes del buzón de voz que compartas con ella, además de audios de WhatsApp, Telegram y otras apps. No traduce el buzón automáticamente en segundo plano.",
      },
      {
        q: "¿Puedo traducir un buzón de voz al español?",
        a: "Sí. ReplyLingo traduce de más de 100 idiomas al que elijas, incluido el español, y detecta solo el idioma hablado.",
      },
      {
        q: "¿Funciona en Android?",
        a: "Normalmente sí, pero depende de tu operador y de la app de buzón. Si el mensaje se puede compartir o descargar, compártelo con ReplyLingo; si no, grábalo mientras suena y comparte la grabación.",
      },
      {
        q: "¿El iPhone traduce el buzón de voz por sí solo?",
        a: "El buzón visual puede mostrar una transcripción en algunos idiomas y países, pero está en el idioma hablado y no es una traducción. ReplyLingo te da la traducción y una versión hablada.",
      },
    ],
  },
  {
    slug: "idioma-transcripcion-audios-whatsapp",
    navLabel: "Idioma de la transcripción de audios de WhatsApp",
    title: "Idioma de transcripción de audios de WhatsApp | ReplyLingo",
    description:
      "Qué es la transcripción de audios de WhatsApp, cómo cambiar el idioma y cómo obtener una traducción cuando la transcripción no basta.",
    h1: "Idioma de la transcripción de audios de WhatsApp: qué es y cómo cambiarlo",
    subtitle:
      "WhatsApp puede escribir un audio como texto, pero solo en el idioma que elijas y nunca como traducción. Así funciona y qué hacer si necesitas entender otro idioma.",
    sections: [
      {
        title: "Respuesta corta",
        paragraphs: [
          "La transcripción de un audio de WhatsApp es el texto que WhatsApp escribe bajo la nota de voz en el idioma en que se habló, y el idioma de la transcripción se elige en los ajustes de chats de WhatsApp. Es una transcripción, no una traducción: para leer o escuchar un audio en otro idioma, compártelo con ReplyLingo, una app para iPhone y Android que transcribe, traduce y lo lee en voz alta.",
        ],
      },
      {
        title: "¿Qué es la transcripción de audios en WhatsApp?",
        paragraphs: [
          "Es el texto de lo que alguien dijo en una nota de voz, que aparece bajo el mensaje para que puedas leerlo sin reproducir el audio. WhatsApp lo genera en tu dispositivo para los audios que recibes después de activar la función.",
        ],
      },
      {
        title: "Cómo cambiar el idioma de la transcripción",
        numbered: true,
        bullets: [
          "Abre WhatsApp y ve a Configuración y luego a Chats.",
          "Toca Transcripciones de mensajes de voz y actívalas.",
          "Elige el idioma de la transcripción: el idioma en que esperas recibir los audios.",
          "Para usar otro idioma, vuelve a esa pantalla y cámbialo. Si desactivas la función, puede que se borre tu elección.",
          "Los nombres de los menús y los idiomas disponibles dependen de tu móvil y de la versión de WhatsApp.",
        ],
      },
      {
        title: "Por qué no sale la transcripción o sale en otro idioma",
        bullets: [
          "WhatsApp intenta reconocer el idioma que elegiste. Si el audio está en otro, puede que no aparezca transcripción o que salga un aviso de que no está disponible.",
          "Los idiomas que ofrece dependen de tu móvil, del sistema y de la versión de WhatsApp, y la lista cambia. No la reproducimos aquí: míralo en Configuración, Chats, de tu propia app.",
          "Solo se transcriben los audios recibidos después de activar la función, y puede fallar con audios muy cortos o con ruido.",
          "Si tu idioma no está en la lista, WhatsApp no puede transcribirlo, pero ReplyLingo sí puede transcribirlo y traducirlo.",
        ],
      },
      {
        title: "Una transcripción no es una traducción",
        paragraphs: [
          "La transcripción de WhatsApp se queda en el idioma hablado: un audio en inglés tiene una transcripción en inglés, que no te sirve si no lo lees. La traducción de mensajes de WhatsApp funciona con texto escrito, no con audios.",
          "Si buscas cómo traducir un audio de WhatsApp a texto en tu idioma, hace falta transcribirlo y traducirlo, y eso es lo que hace ReplyLingo.",
        ],
      },
      {
        title: "Traducir un audio de WhatsApp con ReplyLingo",
        numbered: true,
        bullets: [
          "Instala ReplyLingo desde la App Store o Google Play.",
          "En WhatsApp, mantén pulsado el audio, toca Compartir y elige ReplyLingo.",
          "ReplyLingo detecta el idioma hablado: no tienes que elegirlo.",
          "Lee la transcripción y la traducción, toca Mostrar original para ver el texto en el idioma hablado y escucha la traducción.",
          "Para responder, graba en tu idioma, revisa la vista previa traducida y envíala de vuelta al chat.",
        ],
        links: [
          {
            href: "/whatsapp-voice-message-transcripts",
            en: "/whatsapp-voice-message-transcripts",
            label: "Transcripciones de audios de WhatsApp, explicadas",
          },
          {
            href: "/can-whatsapp-translate-voice-messages",
            en: "/can-whatsapp-translate-voice-messages",
            label: "¿Puede WhatsApp traducir audios?",
          },
        ],
      },
      {
        title: "Límites",
        bullets: [
          "ReplyLingo no cambia los ajustes de transcripción de WhatsApp ni lee su transcripción: transcribe el audio por su cuenta.",
          "Necesita internet y rinde mejor con audios de hasta unos tres minutos; en los más largos se traducen los tres primeros.",
          "Los acentos fuertes, el ruido y varias personas a la vez bajan la precisión: confirma nombres y números con quien escribe.",
          "Se puede probar gratis; un uso intensivo requiere una suscripción Pro.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Cómo cambio el idioma de la transcripción en WhatsApp?",
        a: "Ve a Configuración, Chats, Transcripciones de mensajes de voz y elige el idioma ahí. Los nombres exactos del menú y los idiomas disponibles dependen de tu móvil y de la versión de WhatsApp.",
      },
      {
        q: "¿Qué es la transcripción de un audio de WhatsApp?",
        a: "Es el texto que WhatsApp escribe bajo una nota de voz para que la leas en vez de reproducirla. Está en el idioma hablado y no es una traducción.",
      },
      {
        q: "¿Cómo traducir un audio de WhatsApp a texto?",
        a: "Comparte el audio con ReplyLingo: lo transcribe, lo traduce a tu idioma y te muestra el texto, además de leerlo en voz alta. La transcripción de WhatsApp por sí sola no traduce.",
      },
      {
        q: "¿Puede WhatsApp traducir la transcripción de un audio?",
        a: "No. WhatsApp puede mostrar una transcripción en un idioma compatible, pero no la traduce. Para leer o escuchar el audio en tu idioma, compártelo con ReplyLingo.",
      },
      {
        q: "¿Qué hago si WhatsApp no admite mi idioma?",
        a: "WhatsApp no hace transcripciones en idiomas que no ofrece. Comparte el audio con ReplyLingo, que lo transcribe, lo traduce y lo lee en voz alta.",
      },
    ],
  },
  {
    slug: "guardar-audio-messenger-instagram-telegram",
    navLabel: "Guardar un audio de Messenger, Instagram o Telegram",
    title: "Guardar audio: Messenger, Instagram, Telegram | ReplyLingo",
    description:
      "Cómo guardar, descargar o compartir un audio de Messenger, Instagram, Telegram y WhatsApp en iPhone y Android para poder traducirlo.",
    h1: "Cómo guardar o descargar un audio de Messenger, Instagram, Telegram y WhatsApp",
    subtitle:
      "Algunas apps dejan compartir un audio como archivo y otras no. Esto es lo que permite cada una y el truco honesto cuando no se puede.",
    howToName: "Cómo sacar un audio de un chat y llevarlo a ReplyLingo",
    steps: [
      "Abre el chat que contiene el audio.",
      "Mantén pulsado el audio.",
      "Toca Compartir o Reenviar y elige ReplyLingo. Si la app no ofrece Compartir, pide a la otra persona que lo reenvíe por WhatsApp o Telegram.",
      "Si no es posible, reproduce el audio y grábalo con Notas de voz en iPhone o con la grabadora de Android, y comparte la grabación con ReplyLingo.",
      "Lee la transcripción y escucha la traducción en tu idioma.",
    ],
    sections: [
      {
        title: "Respuesta corta",
        paragraphs: [
          "WhatsApp y Telegram dejan compartir un audio directamente desde el chat, así que lo mandas a ReplyLingo desde el menú de compartir. Messenger e Instagram no describen ninguna opción para guardar o descargar un audio recibido, así que ahí hay que pedir que te lo reenvíen por otra app o grabarlo mientras suena.",
        ],
      },
      {
        title: "WhatsApp: compartir o exportar una nota de voz",
        bullets: [
          "iPhone y Android: mantén pulsado el audio, toca Compartir (en Android puede estar en el menú de tres puntos) y elige ReplyLingo.",
          "Para guardarlo como archivo, compártelo con Archivos u otra app. Los audios antiguos también salen al exportar el chat con archivos multimedia, que los incluye como archivos de audio.",
          "Las notas de voz de WhatsApp suelen ser audio .opus. ReplyLingo las acepta desde el menú de compartir.",
        ],
        links: [
          {
            href: "/translate-whatsapp-voice-message",
            en: "/translate-whatsapp-voice-message",
            label: "Traducir un audio de WhatsApp",
          },
        ],
      },
      {
        title: "Telegram: compartir o reenviar un audio",
        bullets: [
          "Mantén pulsado el audio, toca Reenviar o Compartir y elige ReplyLingo en el menú de compartir.",
          "En algunas versiones de Android, el mismo menú ofrece guardar en el dispositivo. Depende de la versión de la app.",
          "Los audios de chats privados, grupos y canales funcionan igual.",
        ],
        links: [
          {
            href: "/translate-telegram-voice-message",
            en: "/translate-telegram-voice-message",
            label: "Traducir un audio de Telegram",
          },
        ],
      },
      {
        title: "Messenger: no hay opción documentada de guardar o descargar",
        bullets: [
          "El Centro de ayuda de Messenger no describe ninguna opción de guardar o compartir con otras apps un audio recibido. Reenviarlo lo deja dentro de Messenger y no te da un archivo.",
          "Lo mejor: pide a la otra persona que te mande lo mismo como audio de WhatsApp o Telegram, o como archivo de audio.",
          "Si no, reproduce el audio con el volumen alto en un sitio tranquilo y grábalo con Notas de voz (iPhone) o con la grabadora de Android; luego comparte la grabación con ReplyLingo.",
          "La descarga de tu información de Facebook puede incluir mensajes con sus archivos, pero abarca toda tu cuenta, es lenta y no la hemos probado con ReplyLingo.",
        ],
        links: [
          {
            href: "/translate-messenger-voice-message",
            en: "/translate-messenger-voice-message",
            label: "Traducir un audio de Messenger",
          },
        ],
      },
      {
        title: "Instagram: no hay opción documentada de guardar o descargar",
        bullets: [
          "La ayuda de Instagram no describe ninguna forma de guardar o compartir como archivo un audio recibido por mensaje directo.",
          "Pide que te lo reenvíen por WhatsApp o Telegram, o graba la reproducción con tu grabadora y comparte esa grabación.",
          "Una grabación hecha desde el altavoz tiene menos calidad: confirma nombres, números y lugares con quien te escribe.",
        ],
        links: [
          {
            href: "/translate-instagram-voice-message",
            en: "/translate-instagram-voice-message",
            label: "Traducir un audio de Instagram",
          },
        ],
      },
      {
        title: "Después, tradúcelo con ReplyLingo",
        numbered: true,
        bullets: [
          "Comparte el audio o tu grabación con ReplyLingo, o abre la app y usa Subir un archivo de audio.",
          "ReplyLingo detecta el idioma, lo transcribe y lo traduce al tuyo.",
          "Léelo, escúchalo y toca Mostrar original para ver el texto en el idioma hablado.",
          "Graba tu respuesta en tu idioma y envía el audio traducido por la app en la que habláis.",
        ],
      },
      {
        title: "Ten en cuenta",
        bullets: [
          "Guarda solo audios de conversaciones en las que participas y no compartas mensajes de otras personas sin su permiso.",
          "Si el audio dura más de tres minutos, se traducen los tres primeros.",
          "ReplyLingo necesita internet y se puede probar gratis; un uso intensivo requiere una suscripción Pro.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Cómo descargar un audio de Messenger?",
        a: "Messenger no documenta ninguna opción para descargar o guardar un audio recibido. Pide que te lo reenvíen por WhatsApp o Telegram, o grábalo mientras suena y comparte la grabación con ReplyLingo.",
      },
      {
        q: "¿Cómo guardar un audio de Instagram?",
        a: "La ayuda de Instagram no describe ninguna opción para guardar un audio de un mensaje directo. Las salidas son pedir que lo reenvíen por otra app o grabar la reproducción.",
      },
      {
        q: "¿Cómo guardar un audio de Telegram?",
        a: "Mantén pulsado el audio y usa Reenviar o Compartir. Puedes mandarlo a ReplyLingo directamente desde el menú de compartir; algunas versiones de Android también ofrecen guardarlo en el dispositivo.",
      },
      {
        q: "¿Cómo exportar una nota de voz de WhatsApp?",
        a: "Mantén pulsado el audio y toca Compartir, o exporta el chat con archivos multimedia para obtener audios antiguos como archivos. Los nombres de los menús dependen de tu móvil y de la versión de WhatsApp.",
      },
      {
        q: "¿Puedo traducir un audio que grabé desde el altavoz?",
        a: "Sí. ReplyLingo funciona con cualquier audio que le compartas, también con la grabación de un audio que suena, aunque con menos calidad que el archivo original.",
      },
    ],
  },
]);
