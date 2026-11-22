import { batch13 } from "./build";

// Lote 13 (español), noviembre 2026. Etiquetas de la app: ReplyLingo-Mobile/src/locales/es/common.json
export const esB13 = batch13("Última actualización: noviembre 2026", [
  {
    slug: "chatgpt-traducir-audio-whatsapp",
    navLabel: "¿ChatGPT traduce audios?",
    title: "¿ChatGPT puede traducir un audio de WhatsApp?",
    description:
      "¿Puede ChatGPT traducir un audio de WhatsApp? Qué hace bien, qué es incómodo y una forma más rápida de entender y responder audios con ReplyLingo.",
    h1: "¿Puede ChatGPT traducir un audio de voz?",
    subtitle:
      "ChatGPT traduce muy bien texto. Un audio de WhatsApp es otra cosa: sonido dentro de otra app. Esto es lo que funciona y lo que resulta incómodo.",
    howToName: "Cómo traducir un audio de WhatsApp con ReplyLingo en lugar de copiarlo a ChatGPT",
    steps: [
      "Instala ReplyLingo desde App Store o Google Play.",
      "En WhatsApp, mantén pulsado el audio y toca Compartir.",
      "Elige ReplyLingo en el menú de compartir.",
      "Lee la traducción y toca Mostrar original para ver la transcripción en el idioma hablado.",
      "Escucha la traducción o graba una respuesta en tu idioma y compártela de vuelta.",
    ],
    sections: [
      {
        title: "La respuesta corta",
        paragraphs: [
          "ChatGPT traduce texto muy bien y, según tu plan y la versión de la app, puede aceptar audio, pero un audio de WhatsApp está dentro de WhatsApp: primero hay que exportarlo como archivo y la respuesta llega como texto en el chat. ReplyLingo está hecha justo para esto: compartes el audio desde WhatsApp y la app detecta el idioma, lo transcribe, lo traduce, lo lee en voz alta y te deja responder con tu voz.",
        ],
      },
      {
        title: "Qué hace bien ChatGPT y qué resulta incómodo",
        bullets: [
          "Muy bueno traduciendo texto, explicando frases hechas y redactando una respuesta educada.",
          "Sacar el audio del chat es lo difícil, y cambia según la app.",
          "La respuesta llega como mensaje de texto: no obtienes un audio en el idioma del otro listo para enviar.",
          "Es un asistente general: no te dice qué idioma hablan en el audio ni guarda un historial de audios traducidos.",
        ],
      },
      {
        title: "Cómo traducir el audio con ReplyLingo",
        numbered: true,
        bullets: [
          "Instala ReplyLingo desde App Store o Google Play.",
          "En WhatsApp, mantén pulsado el audio, toca Compartir y elige ReplyLingo.",
          "Lee la traducción, toca Mostrar original para ver el texto en el idioma hablado y escúchala.",
          "Para responder, graba en tu idioma, revisa la vista previa y comparte el audio traducido en el chat.",
        ],
      },
      {
        title: "Si prefieres seguir con ChatGPT",
        paragraphs: [
          "Convierte el audio en texto primero y pégalo. Si WhatsApp ofrece transcripción en tu idioma, actívala en Ajustes, Chats, y copia el texto que aparece bajo el audio. Luego pídele a ChatGPT que lo traduzca y que redacte una respuesta. Lo mejor es combinarlos: ReplyLingo para el audio, ChatGPT para pulir las palabras.",
        ],
      },
      {
        title: "Antes de fiarte de cualquier traducción",
        bullets: [
          "En ReplyLingo, los audios de más de 3 minutos se recortan: solo se traducen los primeros 3 minutos.",
          "En ambas herramientas el audio lo procesan servicios de IA. No compartas grabaciones con datos privados de otras personas.",
          "Nombres, números y direcciones son lo primero que falla: confírmalos con quien te escribió.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿ChatGPT puede traducir un audio de WhatsApp?",
        a: "No directamente desde el chat. Necesitas el audio como archivo o como texto. ReplyLingo se salta ese paso: compartes el audio desde WhatsApp.",
      },
      {
        q: "¿Cuál es la forma más fácil de entender un audio en otro idioma?",
        a: "Compartirlo en ReplyLingo desde tu app de chat. Detecta el idioma, muestra la transcripción y la traducción, y lee la traducción en voz alta.",
      },
      {
        q: "¿ReplyLingo es mejor que ChatGPT para audios?",
        a: "Para audios es más rápida, porque toma el audio desde el menú de compartir y puede responder con voz en el otro idioma. Para dudas de texto y de redacción, ChatGPT es mejor.",
      },
      {
        q: "¿Es gratis?",
        a: "ReplyLingo empieza gratis con unas pocas traducciones que se renuevan cada semana. La app muestra cualquier plan de pago antes de suscribirte.",
      },
    ],
  },
  {
    slug: "traducir-audio-largo-whatsapp",
    navLabel: "Traducir un audio largo",
    title: "Cómo traducir un audio largo (más de 3 minutos)",
    description:
      "Cómo traducir un audio largo de WhatsApp: qué pasa a partir de 3 minutos, cómo dividir el audio y cómo traducir el mensaje completo.",
    h1: "Cómo traducir un audio largo de WhatsApp",
    subtitle:
      "Hay quien manda audios de cinco minutos. Esto es lo que hace ReplyLingo con un audio largo y cómo traducirlo entero.",
    howToName: "Cómo traducir un audio de más de 3 minutos",
    steps: [
      "Mira cuánto dura el audio. Si pasa de 3 minutos, solo se traducen los primeros 3.",
      "Guarda el audio como archivo o pide a la persona que lo reenvíe en audios más cortos.",
      "Si tienes el archivo, recórtalo en partes de hasta 3 minutos con la grabadora o un editor de audio del móvil.",
      "Comparte la primera parte en ReplyLingo y lee o escucha la traducción.",
      "Comparte la siguiente parte y repite hasta cubrir todo el audio.",
    ],
    sections: [
      {
        title: "La respuesta corta",
        paragraphs: [
          "ReplyLingo traduce los primeros 3 minutos de un audio y recorta lo que sobra. Para traducir un audio largo completo, divídelo en partes de hasta 3 minutos o pide a quien te lo envió que lo mande en audios más cortos, y comparte cada parte en ReplyLingo una tras otra.",
        ],
      },
      {
        title: "Qué pasa con un audio largo",
        paragraphs: [
          "ReplyLingo gestiona audios de hasta unos 3 minutos. Si el mensaje es más largo, se recorta: se transcriben y traducen los primeros 3 minutos y el resto se queda fuera. Si la transcripción termina antes que el audio que escuchaste, el mensaje duraba más de 3 minutos.",
        ],
      },
      {
        title: "Opción 1: pide audios más cortos",
        paragraphs: [
          "Es lo más rápido si puedes escribirle a la persona. Pídele que mande lo mismo en dos o tres audios cortos, o solo lo esencial. Casi todo el mundo lo hace sin problema.",
        ],
      },
      {
        title: "Opción 2: divide el audio y traduce cada parte",
        numbered: true,
        bullets: [
          "Guarda el audio como archivo. Si tu app no lo permite, pide que lo reenvíen.",
          "Ábrelo en la grabadora o en un editor de audio del móvil y córtalo en partes de hasta 3 minutos, en una pausa natural entre frases.",
          "Comparte la primera parte en ReplyLingo, o usa la opción de subir un archivo de audio dentro de la app.",
          "Lee la traducción y comparte la siguiente parte. Cada parte se procesa como una traducción.",
          "Anota lo que dijo cada parte, o búscalas luego en la pestaña Historial.",
        ],
      },
      {
        title: "Consejos",
        bullets: [
          "Toca Mostrar original para ver la transcripción en el idioma hablado y comprobar nombres y números.",
          "Un audio de 3 minutos o menos no hace falta dividirlo: compártelo como siempre.",
          "La voz de la traducción es sintética y ReplyLingo no es un intérprete en directo.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Hay un límite de duración para los audios en ReplyLingo?",
        a: "Sí. Los audios de más de 3 minutos se recortan: se traducen los primeros 3 minutos y el resto se deja fuera.",
      },
      {
        q: "¿Cómo traduzco un audio de 5 minutos?",
        a: "Divídelo en dos partes de hasta 3 minutos, o pide que lo reenvíen en dos audios más cortos, y comparte cada parte en ReplyLingo.",
      },
      {
        q: "¿Cómo sé si mi audio se cortó?",
        a: "Si la transcripción y la traducción terminan antes que el audio, duraba más de 3 minutos. Traduce el resto por separado.",
      },
      {
        q: "¿Un audio largo gasta más traducciones?",
        a: "Cada parte que compartes se procesa como una traducción, así que un audio dividido usa una traducción por parte.",
      },
    ],
  },
  {
    slug: "traductor-de-audios-es-preciso",
    navLabel: "¿Qué tan preciso es?",
    title: "¿Qué tan preciso es traducir un audio de voz?",
    description:
      "¿Qué tan preciso es traducir un audio? Qué lo afecta (acentos, ruido, jerga, nombres), cómo comprobar la traducción y cuándo conviene confirmar.",
    h1: "¿Qué tan preciso es traducir un audio de voz?",
    subtitle:
      "Un audio claro suele traducirse bien. Uno con ruido, jerga y nombres necesita más cuidado. Esto marca la diferencia y así puedes comprobarlo.",
    sections: [
      {
        title: "La respuesta corta",
        paragraphs: [
          "Traducir un audio suele ser lo bastante preciso para entender el mensaje principal cuando el sonido es claro, pero baja con ruido de fondo, acentos marcados, jerga, mezcla de idiomas, y con nombres y números. ReplyLingo muestra la transcripción original junto a la traducción para que compruebes lo importante, y algunos idiomas están marcados como Beta porque pueden ser menos precisos.",
        ],
      },
      {
        title: "Dos pasos, dos lugares donde puede fallar",
        paragraphs: [
          "Primero el audio se convierte en texto y después se traduce. Si una palabra se oye mal en el primer paso, la traducción la tratará con seguridad pero equivocada. Por eso conviene ver la transcripción además de la traducción.",
        ],
      },
      {
        title: "Qué mejora y qué empeora la precisión",
        bullets: [
          "Mejora: sonido claro, un solo hablante, ritmo normal y frases completas.",
          "Empeora: ruido, música, varias personas a la vez, acentos y dialectos marcados, mucha velocidad.",
          "Empeora: jerga, chistes, ironía y modismos que no se traducen palabra por palabra.",
          "Empeora: mensajes que mezclan dos idiomas, clips muy cortos e idiomas marcados como Beta.",
          "Lo más fácil de oír mal: nombres, números, direcciones y horas.",
        ],
      },
      {
        title: "Cómo comprobar una traducción en ReplyLingo",
        numbered: true,
        bullets: [
          "Comparte el audio en ReplyLingo y lee la traducción.",
          "Toca Mostrar original para ver la transcripción en el idioma hablado.",
          "Revisa nombres, números, lugares y fechas. Si algo suena raro, pide a la persona que lo confirme.",
          "Vuelve a escuchar el audio original donde algo no tenga sentido y fíjate en el ruido.",
          "Si es importante, responde en su idioma y pídele que confirme lo que entendiste.",
        ],
      },
      {
        title: "Cuándo no fiarte solo de la traducción",
        bullets: [
          "Asuntos legales, médicos o financieros, contratos y documentos oficiales.",
          "Cualquier cosa donde un número o un nombre equivocado cueste dinero o cause daño.",
          "En esos casos, confirma con la persona o acude a un traductor humano cualificado.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Qué tan preciso es traducir un audio?",
        a: "Suele bastar para entender el mensaje principal si el audio es claro. Con ruido, acentos marcados, jerga o mezcla de idiomas baja, y nombres y números siempre deben confirmarse.",
      },
      {
        q: "¿Por qué a veces la traducción suena mal?",
        a: "Muchas veces una palabra se oyó mal en la transcripción. Toca Mostrar original para ver el texto y detectarla.",
      },
      {
        q: "¿Sirve para mensajes importantes?",
        a: "Para el día a día, sí. Para temas legales, médicos, financieros u oficiales, confirma con la persona o usa un traductor humano.",
      },
      {
        q: "¿Qué significa Beta junto a algunos idiomas?",
        a: "Son idiomas más nuevos en la app y pueden ser menos precisos que los principales. Revisa esas traducciones con más cuidado.",
      },
    ],
  },
]);
