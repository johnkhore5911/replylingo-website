import type { LocalizedPage } from "../types";
import { languagesPage, N, V } from "./build";

const G1 = "traducir-audio-whatsapp";

export const esBatch6: LocalizedPage[] = [
  {
    slug: "precios",
    enPath: "/pricing",
    navLabel: "Precios y prueba gratuita",
    title: "Precios de ReplyLingo: créditos gratis y prueba de 3 días",
    description:
      "ReplyLingo es gratis para empezar con 3 créditos. Pro tiene 3 días de prueba gratuita y plan mensual o anual. El precio varía según el país.",
    h1: "Precios de ReplyLingo: créditos gratis, prueba gratuita y planes",
    subtitle:
      "Qué es gratis, qué añade Pro, cómo funciona la prueba de 3 días y cómo cancelar. Sin letra pequeña.",
    lastUpdated: "Última actualización: noviembre de 2026",
    note: "No ponemos cifras aquí a propósito: el precio varía según el país y la app te lo muestra siempre antes de suscribirte.",
    published: "2026-11-02",
    modified: "2026-11-02",
    sections: [
      {
        title: "La respuesta corta",
        paragraphs: [
          "ReplyLingo es gratis para empezar: al instalarlo tienes 3 créditos gratuitos y no hace falta meter ninguna tarjeta. Si quieres seguir traduciendo sin límite, ReplyLingo Pro es una suscripción mensual o anual que empieza con 3 días de prueba gratuita si cumples los requisitos. El precio varía según el país y se muestra en la app antes de suscribirte.",
        ],
      },
      {
        title: "Qué es gratis",
        paragraphs: [
          "Todo el mundo empieza con 3 créditos gratuitos. Son una bolsa única, no se renuevan cada mes, y puedes usarlos como invitado o con tu cuenta de Google o Apple.",
        ],
        bullets: [
          "Un audio que compartes con ReplyLingo gasta medio crédito, así que con los créditos gratuitos puedes traducir hasta 6 audios.",
          "Una respuesta que grabas gasta un crédito, porque se traduce y se lee en el idioma de la otra persona.",
          "Los créditos gratuitos incluyen todo: detección del idioma, transcripción, traducción, traducción en voz alta y respuesta por voz.",
        ],
      },
      {
        title: "ReplyLingo Pro: prueba gratuita, plan mensual y plan anual",
        paragraphs: [
          "Pro quita el límite de créditos para que traduzcas y respondas cuanto quieras. Hay dos planes, que cobran la App Store o Google Play:",
        ],
        bullets: [
          "Mensual: se cobra cada mes. Es lo más flexible si solo lo necesitas una temporada.",
          "Anual: se cobra una vez al año. La app te enseña el equivalente mensual y cuánto ahorras frente a pagar mes a mes.",
          "Prueba gratuita de 3 días: al empezar Pro, los nuevos suscriptores que cumplen los requisitos tienen 3 días de acceso completo antes del primer cobro. La app muestra la fecha exacta en que termina y el precio que se aplica después.",
        ],
      },
      {
        title: "Por qué el precio cambia según el país",
        paragraphs: [
          "Apple y Google fijan el precio de cada suscripción en la moneda de cada país, con los impuestos locales incluidos. Por eso aquí no ponemos una cifra: el precio que ves en la pantalla de suscripción de la app es el que se te cobrará, junto con el periodo de facturación, antes de que confirmes nada.",
        ],
      },
      {
        title: "Cómo cancelar y qué pasa si cancelas",
        bullets: [
          "iPhone: abre Ajustes, toca tu nombre, entra en Suscripciones, elige ReplyLingo y pulsa Cancelar suscripción.",
          "Android: abre Google Play, toca tu foto de perfil, entra en Pagos y suscripciones > Suscripciones, elige ReplyLingo y pulsa Cancelar suscripción.",
          "Para que no te cobren al acabar la prueba, cancela antes de la fecha de fin que muestra la app. Si cancelas durante la prueba, conservas Pro hasta que termine.",
        ],
        numbered: true,
        paragraphs: [
          "Los pagos y los reembolsos los gestiona Apple o Google, no ReplyLingo, así que las solicitudes de reembolso se hacen en la tienda donde compraste. Borrar la app no cancela la suscripción.",
        ],
      },
      {
        title: "Gratis y Pro, de un vistazo",
        paragraphs: [
          "Gratis: 3 créditos en total, sin datos de pago, con todas las funciones. Pro: sin límite de créditos, con 3 días de prueba si cumples los requisitos y después plan mensual o anual, que puedes cancelar cuando quieras en los ajustes de la tienda. En el plan gratuito, la respuesta que grabas termina con una breve etiqueta hablada de ReplyLingo; Pro la quita.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿ReplyLingo es gratis?",
        a: "Es gratis para empezar. Tienes 3 créditos gratuitos sin datos de pago, suficientes para probarlo con audios reales. Pro quita el límite.",
      },
      {
        q: "¿Cuánto cuesta ReplyLingo Pro?",
        a: "Depende del país. Apple y Google fijan el precio en la moneda local y la app muestra el precio exacto del plan mensual y del anual antes de que te suscribas.",
      },
      {
        q: "¿Hay prueba gratuita?",
        a: "Sí. Los nuevos suscriptores que cumplen los requisitos tienen 3 días de prueba gratuita de Pro. La app indica cuándo termina y qué precio se aplica después, y puedes cancelar en los ajustes de la tienda antes de que acabe para que no te cobren.",
      },
      {
        q: "¿Me conviene el plan mensual o el anual?",
        a: "El mensual va bien para una temporada corta o para probar. El anual compensa si lo usas con frecuencia, porque la app muestra un equivalente mensual más bajo y el ahorro frente al plan mensual.",
      },
      {
        q: "¿Los créditos gratuitos caducan o se renuevan?",
        a: "Son una bolsa única y no se renuevan. Cuando se acaban, la app te propone empezar Pro.",
      },
      {
        q: "¿Cómo cancelo la suscripción o la prueba?",
        a: "En los ajustes de tu móvil: Ajustes > tu nombre > Suscripciones en iPhone, o Google Play > Pagos y suscripciones > Suscripciones en Android. Cancela antes de que acabe la prueba para evitar el primer cobro.",
      },
      {
        q: "¿Puedo pedir un reembolso?",
        a: "Los pagos los procesa Apple o Google, así que el reembolso se solicita a ellos. ReplyLingo no puede devolver directamente una compra hecha en la tienda.",
      },
    ],
    related: ["preguntas-frecuentes", "idiomas-compatibles", G1],
  },
  languagesPage({
    slug: "idiomas-compatibles",
    navLabel: "Idiomas compatibles",
    title: "Idiomas de ReplyLingo: lista completa por regiones",
    description: `Lista completa de los ${N} idiomas de ReplyLingo por regiones: del español y el árabe al hindi, el punyabí, el ucraniano y el suajili.`,
    h1: "Idiomas compatibles con ReplyLingo",
    subtitle: `Los ${N} idiomas que puedes elegir en la app, ordenados por región.`,
    lastUpdated: "Última actualización: noviembre de 2026",
    howTitle: "Cómo funcionan los idiomas en ReplyLingo",
    howBullets: [
      `La lista de ReplyLingo tiene ${N} idiomas, y puedes elegir cualquiera como tu idioma o como el de tu respuesta. El idioma de un audio que recibes se detecta solo, así que nunca tienes que indicarlo.`,
      "Eliges un idioma para leer y escuchar las traducciones: en los ajustes de la app se llama «Idioma de traducción preferido» en la versión en español.",
      "Al responder hablas en tu idioma y ReplyLingo lo traduce y lo dice en el idioma de quien te escribió, que ya ha detectado.",
      `La respuesta hablada está disponible en ${V} de ellos; en los otros ${N - V} recibes la traducción en texto («Respuesta solo de texto» en la app).`,
      "Los idiomas con menos recursos llevan una pequeña etiqueta «Beta» en la app: la transcripción y la traducción pueden ser menos precisas.",
      "La precisión es mejor en idiomas muy hablados y con audio claro, y varía en idiomas menos comunes y con acentos o dialectos marcados.",
    ],
    textOnlyLabel: "Solo texto:",
    regionTitles: {
      europe: "Europa",
      middleEast: "Oriente Medio",
      southAsia: "Asia meridional",
      eastAsia: "Asia oriental",
      southeastAsia: "Sudeste asiático",
      africa: "África",
      centralAsia: "Asia central",
      americasOceania: "América y Oceanía",
    },
    otherTitle: "Idiomas que no están en la lista",
    otherParagraphs: [
      "La lista de arriba es la que puedes elegir en la app. Los audios que recibes se reconocen automáticamente y a veces pueden venir en otros idiomas o variedades regionales, pero no está garantizado: prueba con un audio real usando tus 3 créditos gratuitos antes de fiarte.",
      "Los menús y botones de la propia app están traducidos a 20 idiomas, un conjunto menor que el de los idiomas de voz de arriba.",
    ],
    faqs: [
      {
        q: "¿Cuántos idiomas admite ReplyLingo?",
        a: `El selector de idioma de la app tiene ${N} idiomas. Los audios recibidos se detectan automáticamente y algunos idiomas fuera de la lista también pueden funcionar.`,
      },
      {
        q: "¿Tengo que elegir el idioma del audio?",
        a: "No. ReplyLingo detecta el idioma hablado. Solo eliges el idioma en el que quieres leer y escuchar.",
      },
      {
        q: "¿Admite hindi y punyabí?",
        a: "Sí. Hindi, punyabí, bengalí, guyaratí, maratí, tamil, telugu, canarés, malayalam y urdu están en la lista.",
      },
      {
        q: "¿Todos los idiomas se leen en voz alta?",
        a: `No todos. La respuesta hablada está disponible en ${V} idiomas; en los demás ${N - V} recibes la traducción en texto.`,
      },
      {
        q: "¿Funciona con árabe y sus dialectos?",
        a: "El árabe está en la lista. Los dialectos son más difíciles para cualquier sistema de reconocimiento de voz, así que los resultados varían y conviene revisar nombres y cifras.",
      },
    ],
    related: ["precios", "preguntas-frecuentes", G1],
  }),
  {
    slug: "preguntas-frecuentes",
    enPath: "/faq",
    navLabel: "Preguntas frecuentes",
    title: "Preguntas frecuentes de ReplyLingo: precio, privacidad",
    description:
      "20 respuestas sobre ReplyLingo: si es gratis, privacidad, apps compatibles, precisión, uso sin conexión, reembolsos y cómo compartir un audio.",
    h1: "Preguntas frecuentes sobre ReplyLingo: 20 respuestas",
    subtitle: "Precio, privacidad, apps compatibles, precisión y cómo compartir un audio.",
    lastUpdated: "Última actualización: noviembre de 2026",
    published: "2026-11-02",
    modified: "2026-11-02",
    sections: [
      {
        title: "La respuesta corta",
        paragraphs: [
          "ReplyLingo es una app para iPhone y Android que traduce audios: compartes el audio desde WhatsApp, Telegram u otra app y te lo transcribe, traduce y lee en voz alta en tu idioma; después traduce tu respuesta grabada al idioma de quien te escribió. Es gratis para empezar, con 3 créditos y sin datos de pago.",
        ],
      },
      {
        title: "Cómo compartir un audio con ReplyLingo",
        numbered: true,
        bullets: [
          "Instala ReplyLingo desde la App Store o Google Play y continúa como invitado.",
          "En WhatsApp o Telegram, mantén pulsado el audio.",
          "Toca Compartir (en iPhone puede salir primero Reenviar y después el icono de compartir).",
          "Elige ReplyLingo en el menú de compartir. En Android aparece en el menú de compartir para audio.",
          "Espera unos segundos y lee y escucha la traducción. Con «Mostrar original» ves el texto en el idioma hablado.",
        ],
      },
      {
        title: "Dónde seguir",
        paragraphs: [
          "El coste está detallado en la página de precios, la lista completa de idiomas en la de idiomas, y la guía paso a paso tiene capturas de pantalla.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Qué es ReplyLingo?",
        a: "ReplyLingo es una app para iPhone y Android que traduce audios. Transcribe una nota de voz, la traduce a tu idioma, te la lee en voz alta y te deja responder por voz en el idioma de quien te la envió.",
      },
      {
        q: "¿ReplyLingo es gratis?",
        a: "Es gratis para empezar. Tienes 3 créditos sin datos de pago. Un audio que compartes gasta medio crédito y una respuesta que grabas, uno. Pro quita el límite.",
      },
      {
        q: "¿Hay prueba gratuita?",
        a: "Sí. Los nuevos suscriptores de Pro que cumplen los requisitos tienen 3 días de prueba gratuita. La app indica cuándo termina y el precio posterior.",
      },
      {
        q: "¿Cuánto cuesta Pro?",
        a: "Varía según el país y se muestra en la app, tanto el plan mensual como el anual, antes de que te suscribas.",
      },
      {
        q: "¿Cómo cancelo la prueba gratuita o la suscripción?",
        a: "En los ajustes de la tienda: Ajustes > tu nombre > Suscripciones en iPhone, o Google Play > Pagos y suscripciones > Suscripciones en Android. Cancela antes de que acabe la prueba para que no te cobren.",
      },
      {
        q: "¿Puedo pedir un reembolso?",
        a: "Los pagos los gestionan Apple o Google, así que el reembolso se solicita a la tienda donde compraste. ReplyLingo no puede devolver una compra de la tienda directamente.",
      },
      {
        q: "¿Con qué apps funciona ReplyLingo?",
        a: "Con cualquier app que permita compartir un archivo de audio: WhatsApp, Telegram, Signal, Messenger, Instagram, iMessage, Viber y más. Está pensada sobre todo para los audios de WhatsApp.",
      },
      {
        q: "¿Cómo comparto un audio en iPhone?",
        a: "Mantén pulsado el audio en WhatsApp o Telegram, toca Compartir o Reenviar y elige ReplyLingo en el menú de compartir. En un mensaje de audio de iMessage, toca primero Conservar para que no caduque.",
      },
      {
        q: "¿Cómo comparto un audio en Android?",
        a: "Mantén pulsado el audio, toca Compartir y elige ReplyLingo en el menú de compartir de Android. ReplyLingo acepta archivos de audio compartidos desde otras apps.",
      },
      {
        q: "¿Qué idiomas admite?",
        a: `La lista de idiomas de la app tiene ${N}, entre ellos español, árabe, hindi, punyabí, ruso, ucraniano, chino y suajili. La lista completa está en la página de idiomas.`,
      },
      {
        q: "¿Tengo que saber en qué idioma está el audio?",
        a: "No. ReplyLingo detecta el idioma hablado automáticamente.",
      },
      {
        q: "¿Qué precisión tiene la traducción?",
        a: "Es buena con voz clara en idiomas muy hablados. El ruido, la música, varias personas hablando a la vez y los dialectos marcados reducen la precisión, y los nombres, números y direcciones son lo que más falla. Revisa lo importante, como dinero, salud o asuntos legales.",
      },
      {
        q: "¿Funciona sin conexión?",
        a: "No. Traducir y grabar necesitan internet porque el procesamiento se hace en línea. Sí puedes abrir el Historial sin conexión y volver a reproducir traducciones guardadas en tu dispositivo.",
      },
      {
        q: "¿Mis datos son privados?",
        a: "El audio y el texto se envían por una conexión segura a proveedores de IA (OpenAI y, para la voz, Google Cloud) solo para hacer la traducción que has pedido. ReplyLingo no guarda en un servidor una copia de tu historial de conversaciones: se queda en tu dispositivo. Los detalles están en la política de privacidad.",
      },
      {
        q: "¿Necesito una cuenta?",
        a: "No. Puedes continuar como invitado o entrar con Google o Apple. Puedes eliminar tu cuenta desde la propia app o con la página de eliminación de cuenta.",
      },
      {
        q: "¿Qué duración máxima puede tener un audio?",
        a: "Funcionan mejor los de hasta unos 3 minutos. En los más largos se traducen los primeros 3 minutos y la app te lo indica.",
      },
      {
        q: "¿Puedo responder por voz en el idioma de la otra persona?",
        a: "Sí. Grabas tu respuesta en tu idioma, escuchas la vista previa y ReplyLingo la devuelve como audio en el idioma de quien te escribió. La voz es sintética, no la tuya.",
      },
      {
        q: "¿Puedo leer el texto de un audio?",
        a: "Sí. Recibes la traducción escrita, «Mostrar original» enseña la transcripción en el idioma hablado y en el Historial puedes copiar la transcripción.",
      },
      {
        q: "¿Traduce llamadas en directo?",
        a: "No. ReplyLingo está pensada para audios y archivos de audio que compartes o grabas, de uno en uno, no para llamadas en directo.",
      },
      {
        q: "¿WhatsApp puede traducir audios por sí solo?",
        a: "No. WhatsApp traduce mensajes de texto y puede transcribir algunos audios en el mismo idioma, pero no traduce el audio. Compartir el audio con ReplyLingo cubre ese hueco.",
      },
    ],
    related: ["precios", "idiomas-compatibles", G1],
  },
];
