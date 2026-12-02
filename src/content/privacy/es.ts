import type { PrivacyDoc } from "./types";

export const es: PrivacyDoc = {
  "title": "Política de privacidad de ReplyLingo: no guardamos tu voz",
  "description": "ReplyLingo nunca guarda tus mensajes de voz y nadie los escucha. Qué se procesa, quién lo recibe y lo poco que conservamos.",
  "h1": "Política de privacidad",
  "subtitle": "En resumen: ReplyLingo nunca guarda tus audios, transcripciones ni traducciones, y nadie escucha tus mensajes de voz. Aquí explicamos exactamente qué se procesa, quién lo recibe, por qué y lo poco que conservamos.",
  "updated": "Última actualización: diciembre de 2026",
  "languageLabel": "Idioma",
  "notice": "Esta traducción se ofrece para tu comodidad. Si hay alguna diferencia, prevalece la versión en inglés.",
  "englishLinkLabel": "Leer la versión en inglés",
  "summary": {
    "heading": "En resumen: nunca guardamos tu voz",
    "points": [
      {
        "lead": "Tu audio solo se usa para traducir y luego se elimina. Nadie lo escucha.",
        "body": "Cuando compartes o grabas un mensaje de voz, el audio viaja por una conexión cifrada a Groq, que lo convierte en texto (si Groq no está disponible, lo hace OpenAI). Después, OpenAI traduce el texto. Nadie en ReplyLingo escucha tu audio ni lee tus mensajes. La mayoría de los mensajes de voz se procesan solo en memoria y nunca se guardan. Los archivos de más de 2 MB se suben a un almacenamiento privado y cifrado de Cloudflare R2 solo porque son demasiado grandes para enviarlos directamente; se eliminan en cuanto termina el procesamiento, salga bien o no, y una limpieza automática borra cualquier resto en menos de 1 día. La transcripción, la traducción y la voz generada nunca se guardan en nuestros servidores."
      },
      {
        "lead": "La voz se genera a partir de texto, no de tu grabación.",
        "body": "Solo el texto traducido (nunca tu audio) se envía a Google Cloud Text-to-Speech, o a ElevenLabs para algunos idiomas como el persa, el zulú y el irlandés, para crear la traducción hablada, que vuelve directamente a tu teléfono."
      },
      {
        "lead": "Tu historial se queda en tu teléfono.",
        "body": "Las conversaciones se guardan únicamente en tu dispositivo. No hay copia en nuestros servidores, así que no hay nada que podamos leer, vender o perder."
      },
      {
        "lead": "Además de los datos básicos de inicio de sesión, lo único que conservamos es el uso, para evitar abusos.",
        "body": "Si inicias sesión con Apple o Google, conservamos tus datos básicos de inicio de sesión; los invitados no tienen ninguno. Aparte de eso, solo guardamos un contador: tu identificador de cuenta, cuántas traducciones gratuitas has usado, el estado de tu suscripción y un identificador de dispositivo cifrado (hash), para que los créditos gratuitos no se puedan abusar. Eso es todo. Nada de ello contiene audio, texto ni lo que dijiste. Si eliminas tu cuenta, la borramos junto con todo lo vinculado a ella. Solo conservamos el identificador de dispositivo con hash y su contador de uso gratuito, sin vínculo contigo ni con tu cuenta, y lo eliminamos tras 12 meses sin uso. Si nos escribes a través de «Ayuda y comentarios», también conservamos el texto de esa conversación (y tu ID de cuenta) durante 12 meses para poder responderte y después lo eliminamos automáticamente."
      }
    ],
    "transparency": {
      "before": "Para total transparencia: Groq, OpenAI, Google y ElevenLabs procesan los datos para devolverte el resultado según sus propios términos. ReplyLingo ha activado la retención cero de datos (Zero Data Retention) de Groq, así que Groq no guarda tu audio ni su transcripción. OpenAI indica que no entrena sus modelos con datos de la API y no conserva el audio enviado para transcripción; el texto enviado para traducir puede conservarse hasta 30 días para detectar abusos según sus términos estándar. Google indica que no registra el texto enviado a Cloud Text-to-Speech. Consulta ",
      "openaiLink": "los controles de datos de OpenAI",
      "between": " y ",
      "googleLink": "la política de registro de datos de Google",
      "after": ". Sus prácticas son las que ellos publican en diciembre de 2026 y pueden cambiar."
    }
  },
  "sections": [
    {
      "title": "Qué procesa ReplyLingo",
      "paragraphs": [
        "Solo cuando inicias una traducción, ReplyLingo procesa lo siguiente. Nunca graba en segundo plano ni sin que tú lo pidas. El acceso al micrófono se solicita a través de tu sistema operativo y puedes retirarlo en los ajustes del dispositivo en cualquier momento."
      ],
      "bullets": [
        "Las grabaciones de voz que haces en ReplyLingo y los audios que compartes desde otra app",
        "La transcripción (texto) de ese audio",
        "El texto traducido",
        "La traducción hablada (voz generada)"
      ]
    },
    {
      "title": "Quién lo recibe",
      "bullets": [
        "Groq: voz a texto, se usa primero. Recibe tu audio.",
        "OpenAI: detección del idioma y traducción. Recibe la transcripción; recibe tu audio solo si Groq no está disponible.",
        "Google Cloud: texto a voz. Recibe solo el texto traducido para crear el audio hablado. En idiomas sin voz no se envía nada.",
        "ElevenLabs: texto a voz para algunos idiomas (como el persa, el zulú y el irlandés). Recibe solo el texto traducido.",
        "Cloudflare R2: almacenamiento temporal para mensajes de voz de más de 2 MB. Guarda el archivo de audio solo hasta que termina el procesamiento y luego se elimina (limpieza automática en menos de 1 día)."
      ],
      "paragraphs": [
        "Cada proveedor procesa los datos únicamente para devolver el resultado de tu solicitud, según sus propias condiciones. Ningún otro servicio recibe tus grabaciones, transcripciones ni traducciones."
      ]
    },
    {
      "title": "Qué guardamos y durante cuánto tiempo",
      "bullets": [
        "Transcripciones, traducciones y voz generada: ReplyLingo no las guarda. Solo existen en memoria mientras se procesa tu solicitud y nunca se escriben en una base de datos. Nadie en ReplyLingo escucha tu audio ni lee tus mensajes.",
        "Mensajes de voz de más de 2 MB: se guardan en un almacenamiento privado de Cloudflare R2 solo mientras se procesan y después se eliminan de inmediato, salga bien o no el procesamiento. Una regla automática borra cualquier resto pasado 1 día. Los mensajes de voz más pequeños nunca se guardan.",
        "Historial de conversaciones: se guarda solo en tu propio dispositivo hasta que lo borres, borres los datos de la app o la desinstales. No se sube a ReplyLingo.",
        "Registros de uso (identificador de cuenta, contadores de traducciones, estado de la suscripción, un identificador de dispositivo cifrado y registros técnicos que solo contienen el nombre del proveedor, el tiempo y si tuvo éxito): se conservan para aplicar los límites gratuitos y evitar abusos. No contienen audio ni texto.",
        "Registro antiabuso del dispositivo (un hash irreversible de un identificador del dispositivo, un contador de traducciones gratuitas usadas en ese dispositivo y si ya se usó una bonificación promocional única): se usa solo para aplicar los límites gratuitos y prevenir abusos. Cuando eliminas tu cuenta, se desvincula de ella y deja de estar asociado a ti; no se usa para publicidad ni seguimiento y no se comparte. Se elimina automáticamente tras 12 meses sin uso.",
        "Datos de la cuenta (nombre y correo de Apple o Google, si inicias sesión con ellos): se conservan mientras exista tu cuenta y se borran cuando la eliminas.",
        "El único audio en los servidores de ReplyLingo son nuestras voces de muestra generadas de antemano y la breve etiqueta «Sent with ReplyLingo», nunca grabaciones de nadie.",
        "Mensajes de «Ayuda y comentarios» (el texto que decides enviarnos desde Ajustes, nuestras respuestas, tu ID de cuenta, la versión de la app y su idioma): se usan solo para responderte y resolver problemas, nunca para publicidad. Cada mensaje se elimina automáticamente 12 meses después de escribirse y todos se eliminan de inmediato cuando borras tu cuenta."
      ]
    },
    {
      "title": "Cuenta y uso",
      "paragraphs": [
        "Puedes usar ReplyLingo como invitado o iniciar sesión con Apple o Google. No es obligatorio tener una cuenta.",
        "Las traducciones gratuitas se cuentan por cuenta y por dispositivo para que los créditos gratuitos no se puedan abusar. Ese contador es lo único que se conserva sobre tu uso."
      ]
    },
    {
      "title": "Para qué usamos tus datos",
      "bullets": [
        "Convertir voz en texto",
        "Traducir mensajes entre idiomas",
        "Generar traducciones y respuestas habladas",
        "Mantener tu historial de conversaciones en tu dispositivo"
      ],
      "paragraphs": [
        "Tus conversaciones nunca se usan para publicidad, elaboración de perfiles ni ningún otro fin ajeno."
      ]
    },
    {
      "title": "Tus decisiones y tu consentimiento",
      "paragraphs": [
        "ReplyLingo no puede traducir sin procesamiento de IA. Al usar la grabación, el envío o la traducción, se te informa de que tu voz y tu texto se envían a Groq, OpenAI, Google Cloud y ElevenLabs, como se describe arriba, solo para producir la traducción o la voz que pediste.",
        "Tú tienes el control: no se envía nada a ningún proveedor de IA a menos que inicies una traducción. Puedes retirar el permiso del micrófono en los ajustes del dispositivo, o dejar de usar las funciones de IA, cuando quieras.",
        "Si retiras tu consentimiento, ReplyLingo deja de enviar datos a los proveedores de IA y las funciones que dependen de ellos (transcripción, traducción, voz) no estarán disponibles hasta que vuelvas a aceptar. El historial que ya está en tu dispositivo no se ve afectado."
      ]
    },
    {
      "title": "Cómo borrar tus datos",
      "bullets": [
        "Historial de conversaciones, audio, transcripciones y traducciones: borra tu historial en la app, o borra los datos de la app o desinstálala para eliminar todo lo guardado en tu dispositivo.",
        "Cuenta: elimina tu cuenta desde la app o escríbenos al correo de abajo para pedir que borremos tu cuenta y tus datos de inicio de sesión."
      ],
      "paragraphs": [
        "Como ReplyLingo no guarda ninguna copia de tus conversaciones en un servidor, no hay datos de conversaciones que podamos borrar. Los datos que Groq, OpenAI, Google Cloud o ElevenLabs procesan para atender una solicitud se rigen por sus propias políticas. Los mensajes de voz grandes guardados temporalmente en Cloudflare R2 ya se eliminan justo después del procesamiento (como máximo en 1 día). Cuando se elimina tu cuenta, se borran el registro de la cuenta, los identificadores de inicio de sesión, el nombre, el correo y cualquier comentario que hayas enviado. Lo único que conservamos es el registro antiabuso del dispositivo descrito arriba (un hash irreversible de un identificador del dispositivo y un contador de uso gratuito, sin vínculo contigo ni con tu cuenta), para que borrar y volver a crear una cuenta no sirva para obtener uso gratuito de nuevo; se elimina automáticamente tras 12 meses sin uso."
      ]
    },
    {
      "title": "Analítica",
      "paragraphs": [
        "Recopilamos analíticas anónimas. No contienen audio, texto ni contenido de conversaciones y nunca se usan para publicidad. Incluyen:"
      ],
      "bullets": [
        "Versión de la app",
        "Modelo del dispositivo",
        "Registros de fallos",
        "Uso de funciones"
      ]
    },
    {
      "title": "Suscripciones",
      "paragraphs": [
        "Las suscripciones se gestionan con RevenueCat y las cobra la App Store o Google Play.",
        "RevenueCat procesa el estado de la suscripción necesario para gestionar las compras. ReplyLingo no recibe los datos de tu tarjeta de pago."
      ]
    },
    {
      "title": "Seguridad",
      "paragraphs": [
        "Usamos prácticas de seguridad estándar del sector. Los datos enviados a los proveedores de IA viajan por conexiones cifradas. La mayor parte del audio se procesa solo en memoria. Los mensajes de voz de más de 2 MB se guardan brevemente en un almacenamiento privado y cifrado de Cloudflare R2 al que solo accede nuestro servidor, y se eliminan en cuanto termina el procesamiento (como máximo en 1 día). Nada se escribe en una base de datos, así que no hay grabaciones guardadas que puedan filtrarse."
      ]
    },
    {
      "title": "Menores",
      "paragraphs": [
        "ReplyLingo no está dirigido a menores de 13 años."
      ]
    }
  ],
  "contact": {
    "heading": "Contacto",
    "email": "Correo:",
    "phone": "Teléfono:"
  }
};
