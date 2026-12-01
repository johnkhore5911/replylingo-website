import { page19 } from "./build";

// Lote 19 (español), 1 de diciembre de 2026. Etiquetas de la app: ReplyLingo-Mobile/src/locales/es/common.json.
// Datos de otras apps: las mismas fuentes que batch17/en.ts (18-27/11/2026).
export const esB19 = [
  page19({
    slug: "mejor-app-android-traducir-audios",
    navLabel: "Mejor app Android para traducir audios",
    title: "Mejor app Android para traducir audios de WhatsApp",
    description:
      "¿Cuál es la mejor app Android para traducir audios? ReplyLingo, VocaLingo, Sayvo, Hearless y Google Traductor comparados con honestidad.",
    h1: "La mejor app para traducir audios en Android",
    subtitle: "Te llegó un audio en otro idioma a tu móvil Android. Mira qué app sirve en cada caso.",
    updated: "Última actualización: 1 de diciembre de 2026",
    short: [
      "La respuesta corta",
      "Para entender un audio de WhatsApp en Android y contestar con tu voz, usa ReplyLingo: compartes el audio con la app, lees y escuchas la traducción y grabas una respuesta que suena en el idioma de la otra persona. Son 3 traducciones gratis a la semana, sin cuenta. Elige Hearless si solo quieres el texto de lo que se dijo, VocaLingo si quieres voz clonada y Sayvo si te basta con leer la traducción. ReplyLingo es nuestra app.",
    ],
    compare: {
      title: "Las apps una al lado de otra",
      note: "Los datos de las otras apps salen de sus propias páginas, leídas entre el 18 y el 27 de noviembre de 2026. “No indicado” significa que la página no lo dice. Revisa la tienda antes de pagar.",
      headers: ["App", "Cómo entra el audio", "Traducción", "Respuesta hablada", "Gratis"],
      rows: [
        ["ReplyLingo", "Menú Compartir", "Más de 100 idiomas, texto y voz", "Sí, 55 idiomas, voz sintética", "3 por semana"],
        ["VocaLingo", "Compartir, subir archivo o grabar", "Sí, más de 100 idiomas según su página", "Sí, voz clonada", "Tokens gratis y Premium, con detalles distintos según la página"],
        ["Sayvo", "Compartir o abrir un archivo", "Sí, texto junto a la transcripción", "No indicado", "Con límites diarios"],
        ["Hearless", "De nota de voz a texto", "No descrita en su ficha", "No", "Primeros 2 minutos, luego paquetes"],
        ["Google Traductor", "Importar audios no indicado; escribes, dictas o reproduces", "Sí, texto y conversación", "No para un audio recibido", "Gratis"],
      ],
    },
    picks: [
      "¿Cuál elegir?",
      [
        "Entender y responder con voz: ReplyLingo.",
        "Solo pasar el audio a texto: Hearless.",
        "Oír la traducción con voz clonada: VocaLingo.",
        "Solo leer una traducción rápida: Sayvo.",
        "Texto escrito y conversación en directo: Google Traductor.",
      ],
    ],
    steps: [
      "Cómo traducir un audio en Android",
      [
        "Instala ReplyLingo desde Google Play y toca Continuar como Invitado.",
        "En WhatsApp, mantén pulsado el audio y toca Compartir.",
        "Elige ReplyLingo en la lista de apps.",
        "Lee la traducción y escúchala. Con Mostrar original ves el texto en el idioma hablado.",
        "Graba tu respuesta en tu idioma, revisa la vista previa y compártela en el chat.",
      ],
    ],
    checks: [
      "Antes de fiarte de la traducción",
      [
        "En audios de más de 3 minutos, ReplyLingo traduce los primeros 3 y te avisa.",
        "El audio lo procesan OpenAI y Google Cloud. ReplyLingo no guarda copia en su servidor.",
        "En el plan gratis, la respuesta grabada termina con un breve aviso hablado de ReplyLingo; Pro lo quita.",
        "Confirma nombres, números, fechas y direcciones con quien lo envió.",
      ],
    ],
    links: [
      { href: "/translate-whatsapp-voice-message-android", label: "Guía paso a paso en Android", en: "/translate-whatsapp-voice-message-android" },
      { href: "/pricing", label: "Precios y plan gratis", en: "/pricing" },
    ],
    faqs: [
      { q: "¿Qué app Android traduce audios de WhatsApp?", a: "ReplyLingo, VocaLingo y Sayvo aceptan un audio compartido. ReplyLingo además lee la traducción en voz alta y te deja contestar con voz en el idioma de la otra persona." },
      { q: "¿Hay una app gratis para Android?", a: "ReplyLingo ofrece 3 traducciones gratis a la semana, sin cuenta ni datos de pago. Google Traductor es gratis, pero hay que escribir o reproducir el audio." },
      { q: "¿Funciona en Samsung, Xiaomi y Motorola?", a: "ReplyLingo está en Google Play y usa el menú de compartir normal de Android." },
      { q: "¿WhatsApp traduce audios en Android?", a: "No. Transcribe algunos idiomas a texto en el mismo idioma, sin traducir." },
    ],
    related: ["traducir-audio-whatsapp-android", "mejor-app-traducir-audios-whatsapp", "mejor-app-iphone-traducir-audios-mensajes-de-voz", "app-gratis-para-traducir-audios"],
    relatedEn: [],
  }),
];
