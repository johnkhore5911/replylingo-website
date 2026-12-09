import { page26 } from "./build";

const CHECKS: [string, string[]] = [
  "Avant de l'enregistrer sur votre répondeur",
  [
    "Faites-le relire par quelqu'un qui parle la langue si le message est professionnel : une voix de synthèse peut mal prononcer un nom propre.",
    "Groq transcrit l'audio (OpenAI en secours), OpenAI traduit et la voix est générée par Google Cloud. ReplyLingo ne garde pas de copie de l'audio.",
    "Les étapes pour changer l'annonce dépendent de votre opérateur et de votre téléphone : composez le numéro de votre messagerie ou ouvrez l'onglet Messagerie de l'app Téléphone.",
  ],
];

export const frB26 = [
  page26({
    slug: "message-repondeur-en-anglais",
    navLabel: "Message de répondeur en anglais",
    title: "Message de répondeur en anglais : exemples et version audio",
    description: "Exemples de message de répondeur en anglais (pro et perso) avec la traduction, et comment obtenir la version audio en anglais sans parler anglais.",
    h1: "Message de répondeur en anglais : exemples prêts à l'emploi",
    subtitle: "Des annonces courtes en anglais, professionnelles ou personnelles, et une façon de les enregistrer même si vous ne parlez pas anglais.",
    updated: "Dernière mise à jour : 9 décembre 2026",
    short: [
      "Réponse courte",
      "Choisissez un des exemples ci-dessous et lisez-le vous-même, ou dites-le en français dans ReplyLingo (iPhone et Android) : l'app le traduit et vous donne un audio en anglais, avec une voix de synthèse, à enregistrer comme annonce. Pour un répondeur dans les deux langues, dites d'abord votre message en français puis faites jouer la version anglaise. ReplyLingo est notre app, gratuite pour commencer.",
    ],
    picks: [
      "Exemples de message de répondeur en anglais",
      [
        "Professionnel : « Hello, you've reached [prénom] [nom] at [entreprise]. I'm not available right now. Please leave your name, number and a short message, and I'll call you back as soon as possible. Thank you. » (Bonjour, vous êtes bien chez… Laissez votre nom, votre numéro et un court message, je vous rappelle au plus vite.)",
        "Absence ou congés : « Hello, this is [prénom]. I'm out of the office until [date]. For anything urgent, please call [collègue] on [numéro]. Otherwise, leave a message and I'll get back to you when I return. »",
        "Bilingue : « Bonjour, vous êtes bien chez [prénom]. Hello, you've reached [prénom]. Laissez-moi un message — please leave a message after the tone. Merci, thank you. »",
        "Personnel : « Hi, it's [prénom]. Sorry I missed your call. Leave a message and I'll call you back. »",
        "Petite entreprise : « Thank you for calling [entreprise]. Our opening hours are [horaires]. Please leave your name and number and we'll call you back on the next working day. »",
      ],
    ],
    extra: [
      [
        "Conseils pour une annonce claire",
        [
          "Restez sous 20 secondes : les appelants raccrochent si l'annonce est longue.",
          "Dites votre nom ou celui de l'entreprise dans la première phrase.",
          "Pour un numéro, dites-le chiffre par chiffre et lentement.",
          "« Please leave a message after the tone » est la formule la plus courante en anglais.",
        ],
      ],
    ],
    steps: [
      "Comment obtenir la version audio en anglais avec ReplyLingo",
      [
        "Installez ReplyLingo depuis l'App Store ou Google Play et touchez Continuer en tant qu'invité.",
        "Choisissez le français comme langue de départ et l'anglais comme langue d'arrivée.",
        "Enregistrez votre annonce en français, à voix posée.",
        "Écoutez l'aperçu en anglais et vérifiez le texte traduit.",
        "Partagez l'audio, puis faites-le jouer près du micro au moment d'enregistrer l'annonce de votre messagerie.",
      ],
    ],
    checks: CHECKS,
    links: [
      { href: "/fr/message-repondeur-multilingue", label: "Message de répondeur multilingue" },
      { href: "/fr/message-repondeur-en-espagnol", label: "Message de répondeur en espagnol" },
    ],
    faqs: [
      { q: "Comment dire « laissez un message après le bip » en anglais ?", a: "« Please leave a message after the tone. » On entend aussi « after the beep », un peu plus familier." },
      { q: "Quel message de répondeur professionnel en anglais utiliser ?", a: "« Hello, you've reached [nom] at [entreprise]. I'm not available right now. Please leave your name, number and a short message, and I'll call you back as soon as possible. »" },
      { q: "Puis-je avoir mon annonce en anglais sans parler anglais ?", a: "Oui. Dites-la en français dans ReplyLingo : l'app la traduit et produit un audio en anglais avec une voix de synthèse." },
      { q: "C'est ma voix qui parle en anglais ?", a: "Non, c'est une voix de synthèse. Si vous voulez votre propre voix, lisez un des exemples vous-même." },
      { q: "Comment changer l'annonce de ma messagerie ?", a: "Cela dépend de l'opérateur : en général, appelez votre messagerie et choisissez le menu de l'annonce, ou passez par l'onglet Messagerie de l'app Téléphone." },
    ],
    related: ["message-repondeur-multilingue", "message-repondeur-en-espagnol", "traduire-message-vocal-repondeur", "traducteur-vocal-anglais-francais"],
    relatedEn: [],
  }),
  page26({
    slug: "message-repondeur-en-espagnol",
    navLabel: "Message de répondeur en espagnol",
    title: "Message de répondeur en espagnol : exemples et version audio",
    description: "Exemples de message de répondeur en espagnol (pro et perso) avec la traduction, et comment obtenir la version audio en espagnol à partir du français.",
    h1: "Message de répondeur en espagnol : exemples prêts à l'emploi",
    subtitle: "Des annonces courtes en espagnol pour une clientèle hispanophone, la famille ou les vacances, et comment les enregistrer.",
    updated: "Dernière mise à jour : 9 décembre 2026",
    short: [
      "Réponse courte",
      "Choisissez un des exemples ci-dessous et lisez-le vous-même, ou dites-le en français dans ReplyLingo (iPhone et Android) : l'app le traduit et vous donne un audio en espagnol, avec une voix de synthèse, à enregistrer comme annonce. ReplyLingo est notre app, gratuite pour commencer.",
    ],
    picks: [
      "Exemples de message de répondeur en espagnol",
      [
        "Professionnel : « Hola, ha llamado a [prénom] [nom], de [entreprise]. En este momento no puedo atenderle. Por favor, deje su nombre, su número y un breve mensaje, y le devolveré la llamada lo antes posible. Gracias. » (Bonjour, vous êtes bien chez… Laissez votre nom, votre numéro et un court message.)",
        "Absence ou congés : « Hola, soy [prénom]. Estoy fuera de la oficina hasta el [date]. Para algo urgente, llame a [collègue] al [numéro]. Si no, deje un mensaje y le llamaré a mi regreso. »",
        "Bilingue : « Bonjour, vous êtes bien chez [prénom]. Hola, ha llamado a [prénom]. Laissez-moi un message — deje su mensaje después de la señal. Merci, gracias. »",
        "Personnel (tutoiement) : « Hola, soy [prénom]. Ahora no puedo contestar. Déjame un mensaje y te llamo. »",
        "Petite entreprise : « Gracias por llamar a [entreprise]. Nuestro horario es [horaires]. Deje su nombre y número y le llamaremos el próximo día laborable. »",
      ],
    ],
    extra: [
      [
        "Vouvoiement ou tutoiement ?",
        [
          "Pour un usage professionnel, utilisez « usted » (le vouvoiement) : « deje », « le llamaré ».",
          "Pour la famille et les amis, le tutoiement sonne plus naturel : « déjame », « te llamo ».",
          "« Deje su mensaje después de la señal » est la formule classique pour « après le bip ».",
        ],
      ],
    ],
    steps: [
      "Comment obtenir la version audio en espagnol avec ReplyLingo",
      [
        "Installez ReplyLingo depuis l'App Store ou Google Play et touchez Continuer en tant qu'invité.",
        "Choisissez le français comme langue de départ et l'espagnol comme langue d'arrivée.",
        "Enregistrez votre annonce en français, à voix posée.",
        "Écoutez l'aperçu en espagnol et vérifiez le texte traduit.",
        "Partagez l'audio, puis faites-le jouer près du micro au moment d'enregistrer l'annonce de votre messagerie.",
      ],
    ],
    checks: CHECKS,
    links: [
      { href: "/fr/message-repondeur-multilingue", label: "Message de répondeur multilingue" },
      { href: "/fr/message-repondeur-en-anglais", label: "Message de répondeur en anglais" },
    ],
    faqs: [
      { q: "Comment dire « laissez un message après le bip » en espagnol ?", a: "« Deje su mensaje después de la señal. » En tutoyant : « Déjame un mensaje después de la señal. »" },
      { q: "Quel message de répondeur professionnel en espagnol utiliser ?", a: "« Hola, ha llamado a [nom], de [entreprise]. En este momento no puedo atenderle. Por favor, deje su nombre, su número y un breve mensaje, y le devolveré la llamada lo antes posible. »" },
      { q: "Puis-je avoir mon annonce en espagnol sans parler espagnol ?", a: "Oui. Dites-la en français dans ReplyLingo : l'app la traduit et produit un audio en espagnol avec une voix de synthèse." },
      { q: "C'est ma voix qui parle en espagnol ?", a: "Non, c'est une voix de synthèse. Pour votre propre voix, lisez un des exemples vous-même." },
      { q: "Et si un client me laisse un message en espagnol ?", a: "Partagez le message vocal ou l'enregistrement avec ReplyLingo pour l'écouter en français, puis répondez à la voix en espagnol." },
    ],
    related: ["message-repondeur-multilingue", "message-repondeur-en-anglais", "traduire-message-vocal-repondeur", "traduire-audio-espagnol-en-francais"],
    relatedEn: [],
  }),
];
