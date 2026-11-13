import type { LocalizedPage } from "../types";

// SEO batch 2 (octobre 2026) : pages par plateforme et versions locales de trois guides anglais.
// Rédigées nativement, pas traduites mot à mot.
const WA = "/fr/traduire-message-vocal-whatsapp";
const REPLY = "/fr/repondre-message-vocal-autre-langue";
const links = (...extra: { href: string; label: string }[]) => [
  { href: WA, label: "Comment traduire un message vocal WhatsApp" },
  { href: REPLY, label: "Répondre à un message vocal dans une autre langue" },
  ...extra,
];

export const frBatch2: LocalizedPage[] = [
  {
    slug: "traduire-message-vocal-instagram",
    enPath: "/translate-instagram-voice-message",
    navLabel: "Comment traduire un message vocal Instagram",
    title: "Traduire un message vocal Instagram (DM) — ReplyLingo",
    description:
      "Instagram transcrit un vocal mais ne le traduit pas. Ce qui marche vraiment et comment traduire un message vocal Instagram avec ReplyLingo.",
    h1: "Comment traduire un message vocal Instagram",
    subtitle:
      "Instagram peut afficher le texte d'un vocal reçu en message privé, mais seulement dans la langue parlée. Voici ce que l'appli propose et comment obtenir une traduction.",
    lastUpdated: "Dernière mise à jour : octobre 2026",
    note: "D'après le Centre d'aide d'Instagram, consulté en octobre 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Comment traduire un message vocal Instagram avec ReplyLingo",
      steps: [
        "Installez ReplyLingo depuis l'App Store ou Google Play et continuez en invité.",
        "Demandez à votre correspondant de renvoyer le vocal par WhatsApp ou Telegram, ou écoutez-le sur Instagram à plein volume.",
        "Si vous l'écoutez, enregistrez-le dans une pièce calme avec Dictaphone sur iPhone ou le dictaphone d'Android.",
        "Ouvrez le message ou l'enregistrement, appuyez sur Partager et choisissez ReplyLingo.",
        "Lisez la traduction, écoutez-la dans votre langue et, si vous voulez, enregistrez votre réponse.",
      ],
    },
    sections: [
      {
        title: "Réponse courte",
        paragraphs: [
          "Oui, avec un détour. Instagram ne traduit pas les messages vocaux lui-même et son Centre d'aide ne décrit aucun bouton pour enregistrer ou partager un vocal reçu, donc ReplyLingo doit recevoir l'audio sous forme de fichier. Demandez à l'expéditeur de le renvoyer par WhatsApp ou Telegram, ou enregistrez le vocal avec le dictaphone du téléphone pendant qu'il joue et partagez cet enregistrement.",
        ],
      },
      {
        title: "Ce qu'Instagram fait des vocaux",
        bullets: [
          "Transcription : sous le message vocal se trouve un bouton de transcription (dans la version anglaise « View transcription »). Il affiche le texte dans la langue parlée.",
          "Traduction : l'option de traduction (appui long sur un message) est décrite par Instagram pour les messages texte, sur iPhone et Android. Rien n'est dit sur les vocaux.",
          "Enregistrer ou partager : nous n'avons trouvé dans le Centre d'aide aucun moyen d'enregistrer un vocal reçu ou de l'envoyer vers une autre appli. Les extensions de navigateur et les « téléchargeurs » ne sont pas des fonctions d'Instagram, nous ne les recommandons donc pas.",
        ],
      },
      {
        title: "Sur iPhone : enregistrer le vocal pendant qu'il joue",
        numbered: true,
        bullets: [
          "Ouvrez la conversation Instagram et lancez le vocal à plein volume.",
          "Enregistrez-le avec l'appli Dictaphone (Voice Memos), dans une pièce calme, le téléphone près du haut-parleur.",
          "Dans Dictaphone, touchez l'enregistrement, puis le bouton Plus et Partager.",
          "Choisissez ReplyLingo : après quelques secondes, vous voyez le texte et la traduction.",
        ],
      },
      {
        title: "Sur Android : enregistrer le vocal pendant qu'il joue",
        numbered: true,
        bullets: [
          "Lancez le vocal dans Instagram à plein volume.",
          "Enregistrez-le dans un endroit calme avec le dictaphone du téléphone, comme Google Recorder ou Samsung Voice Recorder, ou avec un second téléphone.",
          "Maintenez l'enregistrement, puis appuyez sur Partager (dans Google Recorder : Partager le fichier, puis Audio).",
          "Choisissez ReplyLingo ; la traduction arrive en quelques secondes.",
        ],
      },
      {
        title: "Le plus simple : demander un renvoi",
        paragraphs: [
          "Si votre correspondant utilise aussi WhatsApp ou Telegram, demandez-lui le même message là-bas. Il suffit de maintenir le vocal, d'appuyer sur Partager et de choisir ReplyLingo, et la qualité est meilleure qu'avec un enregistrement fait au haut-parleur.",
        ],
      },
      {
        title: "Ce que cela ne règle pas",
        bullets: [
          "Un enregistrement au haut-parleur capte le bruit de la pièce : prénoms, chiffres et adresses peuvent être déformés. Confirmez les détails importants avec l'expéditeur.",
          "ReplyLingo fonctionne mieux avec des vocaux d'environ trois minutes. Un fichier plus long est coupé à trois minutes ou refusé, selon le format.",
          "La transcription d'Instagram, sans traduction, ne vous aide pas si vous ne lisez pas cette langue.",
          "N'enregistrez que des conversations auxquelles vous participez et ne diffusez pas les vocaux d'autrui.",
        ],
      },
      {
        title: "Et ensuite",
        paragraphs: [
          "Une fois le message compris, répondez à voix haute dans votre langue et renvoyez la traduction.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Instagram peut-il traduire un message vocal ?",
        a: "Nous n'avons trouvé aucune fonction de ce genre. L'option de traduction est décrite pour les messages texte ; pour les vocaux, Instagram propose une transcription dans la langue d'origine.",
      },
      {
        q: "Instagram transcrit-il les vocaux ?",
        a: "Oui. Un bouton de transcription apparaît sous le message vocal. Le texte est dans la même langue que l'audio et le Centre d'aide ne donne pas la liste des langues.",
      },
      {
        q: "Peut-on télécharger ou enregistrer un vocal Instagram ?",
        a: "Le Centre d'aide d'Instagram ne décrit pas cette option pour les messages reçus. Le plus sûr est de demander à l'expéditeur de l'envoyer par WhatsApp ou Telegram.",
      },
      {
        q: "Enregistrer le son au haut-parleur suffit-il ?",
        a: "En général oui, si vous êtes au calme et près de la source. La précision est inférieure à celle d'un fichier partagé directement.",
      },
      {
        q: "Est-ce que ça marche sur iPhone et Android ?",
        a: "Oui. ReplyLingo est sur l'App Store et Google Play et reçoit l'audio par le menu de partage habituel.",
      },
    ],
    related: [
      "comment-traduire-un-message-vocal",
      "traduire-message-vocal-whatsapp",
      "traduire-message-vocal-messenger",
      "traduire-memo-vocal-ou-fichier-audio",
    ],
  },
  {
    slug: "traduire-message-vocal-messenger",
    enPath: "/translate-messenger-voice-message",
    navLabel: "Comment traduire un message vocal Messenger",
    title: "Traduire un message vocal Messenger — ReplyLingo",
    description:
      "Messenger transcrit un vocal dans la langue d'origine seulement. Ce qu'il offre et comment traduire un message vocal Messenger avec ReplyLingo.",
    h1: "Comment traduire un message vocal Messenger",
    subtitle:
      "Messenger propose une transcription, mais pas de traduction. Voici ce qu'elle couvre et comment comprendre un vocal dans une langue que vous ne parlez pas.",
    lastUpdated: "Dernière mise à jour : octobre 2026",
    note: "D'après le Centre d'aide de Messenger, consulté en octobre 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Comment traduire un message vocal Messenger avec ReplyLingo",
      steps: [
        "Installez ReplyLingo depuis l'App Store ou Google Play et continuez en invité.",
        "Demandez à l'expéditeur de renvoyer le vocal par WhatsApp ou Telegram, ou comme fichier audio.",
        "Sinon, écoutez le vocal dans Messenger et enregistrez-le avec le dictaphone du téléphone dans un endroit calme.",
        "Appuyez sur Partager sur le message ou l'enregistrement et choisissez ReplyLingo.",
        "Lisez la traduction, écoutez-la et, si vous voulez, enregistrez une réponse.",
      ],
    },
    sections: [
      {
        title: "Réponse courte",
        paragraphs: [
          "Oui, avec un détour. Messenger peut transcrire un vocal reçu (appui long sur le message, puis l'option de transcription) mais ne le traduit pas, et son aide ne décrit aucun moyen de l'enregistrer ou de le partager vers d'autres applis. Pour le traduire avec ReplyLingo, il vous faut l'audio sous forme de fichier : demandez-le par WhatsApp ou Telegram, ou enregistrez-le avec le dictaphone pendant la lecture.",
        ],
      },
      {
        title: "Ce que Messenger fait des vocaux",
        bullets: [
          "Transcription : maintenez un vocal reçu et choisissez l'option de transcription (en anglais « Transcribe »). Le texte apparaît sous le message et vous seul le voyez. La fonction est déployée progressivement, elle peut donc manquer chez vous.",
          "Langues : la liste de l'aide de Messenger comprend notamment français, anglais, allemand, italien, espagnol, portugais, polonais, turc, néerlandais et russe. L'ukrainien n'y figurait pas lors de notre vérification.",
          "Confidentialité : Meta indique que le vocal que vous transcrivez est partagé avec Meta, y compris dans les conversations chiffrées de bout en bout.",
          "Transférer : appui long sur le message, puis More et Forward (transférer). Cela l'envoie seulement vers une autre conversation Messenger et ne vous donne pas de fichier audio.",
          "Enregistrer sur le téléphone : nous n'avons trouvé aucun article de l'aide de Messenger sur l'enregistrement d'un vocal reçu.",
        ],
      },
      {
        title: "Sur iPhone",
        numbered: true,
        bullets: [
          "Lancez le vocal dans Messenger à plein volume.",
          "Enregistrez-le avec l'appli Dictaphone (Voice Memos) dans une pièce calme.",
          "Dans Dictaphone, touchez l'enregistrement, le bouton Plus et Partager.",
          "Choisissez ReplyLingo. En quelques secondes, le texte et la traduction s'affichent.",
        ],
      },
      {
        title: "Sur Android",
        numbered: true,
        bullets: [
          "Lancez le vocal dans Messenger à plein volume.",
          "Enregistrez-le avec une appli d'enregistrement, par exemple Google Recorder ou Samsung Voice Recorder.",
          "Maintenez l'enregistrement et appuyez sur Partager (dans Google Recorder : Partager le fichier, puis Audio).",
          "Choisissez ReplyLingo pour obtenir la transcription et la traduction.",
        ],
      },
      {
        title: "Limites",
        bullets: [
          "Enregistrer au haut-parleur ajoute du bruit ; confirmez chiffres, noms et adresses avec l'expéditeur.",
          "Les fichiers de plus d'environ trois minutes sont coupés à trois minutes ou refusés, selon le format.",
          "Sur iPhone, ReplyLingo reçoit un seul fichier à la fois.",
          "Les messages audio de Messenger ne sont pas disponibles pour tous les comptes, les étapes peuvent donc varier sur votre téléphone.",
        ],
      },
      {
        title: "Transcription ou traduction ?",
        paragraphs: [
          "Si vous lisez la langue de votre correspondant, la transcription de Messenger peut suffire. Sinon, un texte dans la même langue ne change pas grand-chose. ReplyLingo écrit ce qui a été dit, le traduit dans votre langue et le lit à voix haute, et transforme aussi votre réponse en message vocal dans la langue de l'expéditeur.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Messenger traduit-il les messages vocaux ?",
        a: "Non. Messenger transcrit les vocaux dans plusieurs langues, mais son aide ne décrit pas de traduction. Le texte est dans la langue de l'audio.",
      },
      {
        q: "Où est le bouton de transcription dans Messenger ?",
        a: "Maintenez un vocal reçu et choisissez l'option de transcription. Meta précise que la fonction est déployée progressivement et ne couvre pas toutes les langues.",
      },
      {
        q: "Peut-on enregistrer un vocal Messenger ?",
        a: "Nous n'avons trouvé aucun article d'aide à ce sujet. Transférer laisse le message dans Messenger. Le plus sûr : le demander via une autre appli ou enregistrer la lecture.",
      },
      {
        q: "La transcription de Messenger comprend-elle le français ?",
        a: "Oui, le français figure dans la liste de langues de l'aide de Messenger, même si la fonction n'est pas disponible pour tout le monde.",
      },
      {
        q: "Est-ce confidentiel ?",
        a: "Votre historique reste sur votre appareil et ReplyLingo ne garde aucune copie sur ses serveurs. L'audio part chez OpenAI et Google Cloud uniquement le temps du traitement.",
      },
    ],
    related: [
      "comment-traduire-un-message-vocal",
      "traduire-message-vocal-whatsapp",
      "traduire-message-vocal-instagram",
      "traduire-message-vocal-viber",
    ],
  },
  {
    slug: "traduire-message-vocal-viber",
    enPath: "/translate-viber-voice-message",
    navLabel: "Comment traduire un message vocal Viber",
    title: "Traduire un message vocal Viber — ReplyLingo",
    description:
      "Viber traduit le texte mais pas les vocaux. Comment sortir un message vocal de Viber et le traduire avec ReplyLingo, par exemple du roumain.",
    h1: "Comment traduire un message vocal Viber",
    subtitle:
      "Viber est très répandu en Europe de l'Est, mais il n'a pas de bouton pour traduire les vocaux. Voici ce qu'il propose et comment s'en sortir.",
    lastUpdated: "Dernière mise à jour : octobre 2026",
    note: "D'après le Centre d'aide de Viber, consulté en octobre 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Comment traduire un message vocal Viber avec ReplyLingo",
      steps: [
        "Installez ReplyLingo depuis l'App Store ou Google Play et continuez en invité.",
        "Sortez l'audio de Viber : demandez un renvoi par WhatsApp ou Telegram, ou trouvez le fichier dans le dossier de médias de Viber sur ordinateur.",
        "Transférez le fichier sur le téléphone, par e-mail ou via le cloud.",
        "Ouvrez le fichier, appuyez sur Partager et choisissez ReplyLingo.",
        "Lisez la transcription, écoutez la traduction et, si vous voulez, enregistrez votre réponse.",
      ],
    },
    sections: [
      {
        title: "Réponse courte",
        paragraphs: [
          "Oui, avec un détour. Viber traduit les messages texte, pas les vocaux, et son Centre d'aide ne propose aucune option pour enregistrer ou partager un message vocal sur téléphone. Le plus sûr est de demander un renvoi par WhatsApp ou Telegram, ou de copier le fichier du dossier de médias de Viber sur ordinateur et de le partager à ReplyLingo.",
        ],
      },
      {
        title: "Ce que Viber fait des vocaux",
        bullets: [
          "Traduction : maintenez un message et choisissez l'option de traduction. Viber précise que vous seul voyez la traduction, mais ne parle pas des messages vocaux.",
          "Voix vers texte : les abonnés Viber Plus peuvent transcrire un vocal reçu avec l'icône dans la bulle. Selon Viber, pour l'instant seulement sur iOS, avec une connexion internet, jusqu'à 7 000 caractères et dans les langues de la dictée iOS. Le texte reste dans la langue d'origine.",
          "Menu sur téléphone : l'aide de Viber cite des options comme répondre, copier, transférer, traduire, épingler et supprimer. Télécharger et enregistrer sous (Download, Save as) sont décrits pour Viber sur ordinateur.",
          "Sur ordinateur : Viber indique que les photos, vidéos et messages vocaux reçus sont enregistrés dans un dossier visible dans les paramètres. Les fichiers que vous n'ouvrez pas sont supprimés au bout de 14 jours.",
        ],
      },
      {
        title: "Option 1 : le fichier depuis Viber sur ordinateur",
        numbered: true,
        bullets: [
          "Sur l'ordinateur, ouvrez Viber et lancez le vocal pour qu'il se télécharge.",
          "Dans les paramètres de Viber, regardez quel dossier de médias est indiqué et trouvez-y le nouveau fichier.",
          "Envoyez le fichier au téléphone par e-mail ou via le cloud et ouvrez-le.",
          "Appuyez sur Partager et choisissez ReplyLingo.",
        ],
      },
      {
        title: "Option 2 : demander l'audio via une autre appli",
        numbered: true,
        bullets: [
          "Demandez à votre correspondant d'envoyer le même vocal par WhatsApp ou Telegram, ou comme fichier audio.",
          "Maintenez le message, appuyez sur Partager et choisissez ReplyLingo.",
        ],
      },
      {
        title: "Option 3 : enregistrer la lecture",
        numbered: true,
        bullets: [
          "Lancez le vocal dans Viber à plein volume.",
          "Enregistrez-le avec Dictaphone (Voice Memos) sur iPhone, ou avec Google Recorder ou Samsung Voice Recorder sur Android.",
          "Ouvrez l'enregistrement, appuyez sur Partager (dans Dictaphone, d'abord Plus) et choisissez ReplyLingo.",
        ],
      },
      {
        title: "Un cas typique : un collègue roumain ou ukrainien",
        paragraphs: [
          "Vous travaillez en France et un collègue roumain ou ukrainien vous envoie des vocaux Viber dans sa langue. La transcription de Viber Plus ne donnerait que du texte roumain ou ukrainien. Avec l'audio dans ReplyLingo, vous obtenez le texte, la traduction en français et une réponse que vous dites en français et qui lui arrive dans sa langue.",
        ],
      },
      {
        title: "Ce que cela ne règle pas",
        bullets: [
          "Viber ne documente pas le format audio de ses vocaux. Si ReplyLingo n'ouvre pas le fichier de l'ordinateur, utilisez l'option 2 ou 3.",
          "L'enregistrement au haut-parleur capte du bruit : confirmez prénoms, montants et dates avec l'expéditeur.",
          "ReplyLingo fonctionne avec des clips d'environ trois minutes ; au-delà, ils sont coupés ou refusés.",
          "La fonction voix vers texte de Viber Plus est payante, pas disponible dans tous les pays, et ne traduit pas.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Viber peut-il traduire un message vocal ?",
        a: "Viber a une option pour traduire les messages, mais l'aide ne dit pas qu'elle fonctionne sur les vocaux. Viber Plus propose sur iOS une transcription dans la langue d'origine.",
      },
      {
        q: "Viber transcrit-il les vocaux ?",
        a: "Oui, dans Viber Plus et, d'après l'aide, pour l'instant seulement sur iOS. On touche l'icône dans la bulle. Il faut une connexion internet et la limite est de 7 000 caractères.",
      },
      {
        q: "Peut-on enregistrer un vocal Viber ?",
        a: "Sur téléphone, l'aide de Viber ne montre pas d'option d'enregistrement pour les vocaux. Sur ordinateur, les messages vocaux reçus vont dans un dossier indiqué dans les paramètres.",
      },
      {
        q: "ReplyLingo comprend-il le roumain ou l'ukrainien ?",
        a: "ReplyLingo gère plus de 100 langues et détecte seul la langue de l'audio. La réponse parlée est disponible dans 55 d'entre elles ; pour les autres, vous recevez le texte traduit.",
      },
      {
        q: "Est-ce confidentiel ?",
        a: "Votre historique reste sur votre appareil et ReplyLingo ne garde aucune copie sur ses serveurs. L'audio part chez OpenAI et Google Cloud uniquement le temps du traitement. Une copie du vocal sur votre téléphone ou ordinateur est hors de Viber.",
      },
    ],
    related: [
      "comment-traduire-un-message-vocal",
      "traduire-message-vocal-whatsapp",
      "traduire-message-vocal-signal",
      "traduire-message-vocal-telegram",
    ],
  },
  {
    slug: "traduire-message-vocal-signal",
    enPath: "/translate-signal-voice-message",
    navLabel: "Comment traduire un message vocal Signal",
    title: "Traduire un message vocal Signal — ReplyLingo",
    description:
      "Signal permet d'enregistrer un vocal mais ne le traduit pas. Enregistrez-le puis partagez-le à ReplyLingo pour le lire et l'écouter dans votre langue.",
    h1: "Comment traduire un message vocal Signal",
    subtitle:
      "Signal n'a pas de bouton de traduction, mais il permet d'enregistrer le son. Voici les étapes exactes sur iPhone et Android, et une remarque sur la confidentialité.",
    lastUpdated: "Dernière mise à jour : octobre 2026",
    note: "D'après le centre d'aide de Signal, consulté en octobre 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Comment traduire un message vocal Signal avec ReplyLingo",
      steps: [
        "Installez ReplyLingo depuis l'App Store ou Google Play et continuez en invité.",
        "Dans Signal, ouvrez la conversation, touchez le nom du contact et ouvrez la liste des médias, onglet audio.",
        "Sélectionnez le vocal et enregistrez-le : sur iPhone l'icône de partage puis Save Audio, sur Android les trois points puis Save.",
        "Ouvrez le fichier enregistré dans l'appli Fichiers, appuyez sur Partager et choisissez ReplyLingo.",
        "Lisez la transcription, écoutez la traduction et, si vous voulez, enregistrez une réponse.",
      ],
    },
    sections: [
      {
        title: "Réponse courte",
        paragraphs: [
          "Oui. Signal ne traduit pas les messages vocaux, mais vous pouvez enregistrer le son depuis la liste des médias de la conversation, puis partager le fichier à ReplyLingo. Sur iPhone, c'est l'icône de partage puis Save Audio ; sur Android, le menu à trois points puis Save.",
        ],
      },
      {
        title: "Ce que Signal propose pour les vocaux",
        paragraphs: [
          "Le centre d'aide de Signal explique comment afficher et enregistrer les médias et fichiers, y compris les messages vocaux. Il ne mentionne ni transcription ni traduction des vocaux : il faut donc d'abord sortir le son de l'appli.",
        ],
      },
      {
        title: "Sur iPhone",
        numbered: true,
        bullets: [
          "Ouvrez la conversation et touchez le nom du contact pour accéder aux réglages.",
          "Choisissez All Media, puis l'onglet Audio.",
          "Sélectionnez le vocal, touchez l'icône de partage et choisissez Save Audio. Plus rapide : maintenez le message dans la conversation, touchez l'icône de partage et choisissez Save Items.",
          "Ouvrez l'audio enregistré dans l'appli Fichiers, appuyez sur Partager et choisissez ReplyLingo.",
        ],
      },
      {
        title: "Sur Android",
        numbered: true,
        bullets: [
          "Ouvrez la conversation, touchez le nom du contact puis Shared media.",
          "Allez dans Audio et ouvrez le message vocal.",
          "Touchez le bouton à trois points, puis Save.",
          "Ouvrez le fichier enregistré dans votre gestionnaire de fichiers, appuyez sur Partager et choisissez ReplyLingo.",
        ],
      },
      {
        title: "Une remarque sur la confidentialité",
        paragraphs: [
          "Les conversations Signal sont chiffrées de bout en bout. Un vocal enregistré est un fichier ordinaire sur le téléphone, hors de Signal, et lorsque vous le partagez à ReplyLingo, le son part chez OpenAI et Google Cloud le temps de la transcription et de la traduction. ReplyLingo ne garde ensuite aucune copie sur ses serveurs et l'historique reste sur votre appareil, mais si le contenu est très sensible, réfléchissez avant de partager.",
        ],
      },
      {
        title: "Ce que cela ne règle pas",
        bullets: [
          "Signal n'indique pas dans quel format il enregistre le son. Si le fichier ne s'ouvre pas, demandez le message par WhatsApp ou Telegram.",
          "ReplyLingo fonctionne avec des clips d'environ trois minutes ; au-delà, ils sont coupés ou refusés.",
          "Sur iPhone, l'appli reçoit un seul fichier à la fois.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Signal traduit-il les messages vocaux ?",
        a: "Non. Le centre d'aide de Signal ne décrit ni traduction ni transcription des vocaux. Enregistrez le son et traduisez-le avec ReplyLingo.",
      },
      {
        q: "Comment enregistrer un vocal dans Signal ?",
        a: "iPhone : réglages de la conversation, All Media, Audio, sélection, icône de partage et Save Audio. Android : nom du contact, Shared media, Audio, ouvrir, trois points et Save.",
      },
      {
        q: "Peut-on traduire sans risque des conversations Signal privées ?",
        a: "Un vocal enregistré est hors du chiffrement de Signal et le son va chez OpenAI et Google Cloud pendant la traduction. Ne partagez rien qui ne doive pas être traité ainsi.",
      },
      {
        q: "Peut-on répondre à voix haute dans la langue de l'autre ?",
        a: "Oui. Enregistrez votre réponse dans ReplyLingo, écoutez l'aperçu traduit puis partagez l'audio dans la conversation Signal.",
      },
    ],
    related: [
      "comment-traduire-un-message-vocal",
      "traduire-message-vocal-whatsapp",
      "traduire-message-vocal-telegram",
      "traduire-memo-vocal-ou-fichier-audio",
    ],
  },
  {
    slug: "traduire-memo-vocal-ou-fichier-audio",
    enPath: "/translate-audio-file-or-voice-memo",
    navLabel: "Comment traduire un mémo vocal ou un fichier audio",
    title: "Traduire un mémo vocal ou un fichier audio",
    description:
      "Traduisez un court enregistrement de Dictaphone, d'une appli d'enregistrement ou un fichier audio reçu par mail sur iPhone et Android. Formats et limites.",
    h1: "Comment traduire un mémo vocal ou un fichier audio",
    subtitle:
      "Un enregistrement de Dictaphone, d'un dictaphone Android, une pièce jointe d'e-mail ou un fichier du téléphone se partage directement à ReplyLingo. Voici comment, et les limites.",
    lastUpdated: "Dernière mise à jour : octobre 2026",
    note: "D'après les pages d'aide d'Apple, Google et Samsung, consultées en octobre 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Comment traduire un enregistrement ou un fichier audio avec ReplyLingo",
      steps: [
        "Installez ReplyLingo depuis l'App Store ou Google Play et continuez en invité.",
        "Trouvez l'enregistrement : dans Dictaphone ou Fichiers sur iPhone, ou dans votre appli d'enregistrement ou Fichiers sur Android.",
        "Appuyez sur Partager et choisissez ReplyLingo. Sur iPhone, un fichier à la fois.",
        "Patientez quelques secondes pendant la détection de la langue, la transcription et la traduction.",
        "Lisez le texte, écoutez la traduction et, si vous voulez, enregistrez une réponse.",
      ],
    },
    sections: [
      {
        title: "Réponse courte",
        paragraphs: [
          "Oui. Ouvrez l'enregistrement dans Dictaphone, Fichiers ou votre appli d'enregistrement, appuyez sur Partager et choisissez ReplyLingo : en quelques secondes, vous obtenez la transcription et la traduction dans votre langue. L'appli est faite pour des clips courts d'environ trois minutes, et un enregistrement de Dictaphone plus long doit d'abord être raccourci.",
        ],
      },
      {
        title: "Sur iPhone",
        numbered: true,
        bullets: [
          "Ouvrez Dictaphone et touchez l'enregistrement à traduire.",
          "Touchez le bouton Plus, puis Partager.",
          "Touchez Options et choisissez la variante qui crée un seul fichier .m4a (en anglais Rendered).",
          "Choisissez ReplyLingo dans la feuille de partage.",
          "Pour un fichier de l'appli Fichiers ou une pièce jointe d'e-mail : ouvrez-le, appuyez sur Partager et choisissez ReplyLingo.",
        ],
      },
      {
        title: "Sur Android",
        numbered: true,
        bullets: [
          "Google Recorder : maintenez l'enregistrement, touchez Partager le fichier, choisissez Audio, puis ReplyLingo.",
          "Samsung Voice Recorder : maintenez l'enregistrement, touchez Partager, choisissez le fichier vocal (Voice file) puis ReplyLingo. Les noms du menu varient selon le modèle.",
          "Fichier du gestionnaire de fichiers ou d'un e-mail : ouvrez-le, appuyez sur Partager et choisissez ReplyLingo.",
        ],
      },
      {
        title: "Formats et limites",
        bullets: [
          "ReplyLingo reçoit les fichiers audio partagés depuis d'autres applis : sur Android depuis toute appli qui partage du son, sur iPhone un fichier à la fois.",
          "Durée : environ trois minutes. Les WAV, MP3 et Ogg plus longs sont traduits jusqu'aux trois premières minutes. Un .m4a plus long, le format de Dictaphone, est refusé avec un message demandant moins de trois minutes : raccourcissez-le avant.",
          "Pour raccourcir sur iPhone, ouvrez l'enregistrement dans Dictaphone et utilisez la modification.",
          "Taille : un fichier de plus d'environ 15 Mo n'est pas accepté.",
          "Ce n'est pas un outil pour réunions ou cours. ReplyLingo est conçu pour les messages vocaux et les courts enregistrements.",
        ],
      },
      {
        title: "Ce que votre téléphone fait déjà",
        paragraphs: [
          "Dictaphone sur iPhone 12 ou plus récent peut transcrire un enregistrement dans une liste limitée de langues et pas dans tous les pays, et Google Recorder propose une transcription sur les Pixel compatibles. Les deux donnent du texte dans la langue d'origine et ne traduisent pas, ce que ReplyLingo ajoute.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Peut-on traduire un mémo vocal de l'iPhone ?",
        a: "Oui. Ouvrez l'enregistrement, touchez Plus, Partager et choisissez ReplyLingo. S'il dépasse trois minutes, raccourcissez-le d'abord.",
      },
      {
        q: "Quels formats audio fonctionnent ?",
        a: "ReplyLingo accepte les fichiers audio partagés depuis d'autres applis, comme le .m4a de Dictaphone, le MP3, le WAV et l'Ogg de WhatsApp. Un format illisible peut être refusé.",
      },
      {
        q: "Quelle durée maximale ?",
        a: "Environ trois minutes. Pour WAV, MP3 et Ogg, les trois premières minutes sont traduites ; un .m4a plus long doit être raccourci.",
      },
      {
        q: "Peut-on traduire un fichier audio reçu par e-mail ou stocké dans Fichiers ?",
        a: "Oui. Ouvrez le fichier, appuyez sur Partager et choisissez ReplyLingo. Sur iPhone, un fichier à la fois.",
      },
      {
        q: "Dictaphone traduit-il les enregistrements ?",
        a: "Non. Sur les iPhone compatibles il affiche une transcription dans la langue de l'enregistrement. La traduction et la version parlée viennent de ReplyLingo.",
      },
    ],
    related: [
      "comment-traduire-un-message-vocal",
      "traduire-message-vocal-iphone",
      "traduire-message-vocal-whatsapp",
      "traduire-message-vocal-signal",
    ],
  },
  {
    slug: "traduire-message-vocal-telegram",
    enPath: "/translate-telegram-voice-message",
    navLabel: "Comment traduire un message vocal Telegram",
    title: "Traduire un message vocal Telegram — ReplyLingo",
    description:
      "Telegram traduit le texte, pas les vocaux. Partagez le message vocal Telegram à ReplyLingo et répondez à voix haute dans votre langue.",
    h1: "Comment traduire un message vocal Telegram",
    subtitle:
      "Un vocal Telegram en russe, en arabe ou dans une langue que vous ne parlez pas ? Voici le moyen le plus rapide de le comprendre et de répondre.",
    lastUpdated: "Dernière mise à jour : octobre 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Comment traduire un message vocal Telegram",
      steps: [
        "Installez ReplyLingo depuis l'App Store ou Google Play.",
        "Ouvrez la conversation Telegram avec le vocal.",
        "Maintenez le message vocal et choisissez transférer ou partager.",
        "Choisissez ReplyLingo dans le menu de partage.",
        "Lisez la transcription et écoutez la traduction dans votre langue.",
        "Enregistrez votre réponse dans votre langue et renvoyez l'audio traduit par Telegram.",
      ],
    },
    sections: [
      {
        title: "Réponse courte",
        paragraphs: [
          "Pour traduire un message vocal Telegram, partagez-le à ReplyLingo sur iPhone ou Android. ReplyLingo transcrit la voix, la traduit dans votre langue et lit la traduction à voix haute en quelques secondes, puis vous laisse enregistrer une réponse à renvoyer.",
        ],
      },
      {
        title: "Pourquoi les vocaux Telegram sont pénibles à traduire",
        paragraphs: [
          "Telegram sait traduire les messages écrits, mais un vocal est un fichier sonore : avant de traduire quoi que ce soit, il faut transformer la voix en texte. À la main, cela veut dire écrire ce que vous entendez puis le coller dans un traducteur, ce qui ne marche que si vous comprenez déjà presque tout.",
          "La transcription seule ne suffit pas non plus : un texte en russe reste un texte en russe. Il vous faut la voix écrite, traduite et lue en une seule étape.",
        ],
      },
      {
        title: "Pas à pas",
        numbered: true,
        bullets: [
          "Installez ReplyLingo depuis l'App Store ou Google Play et continuez en invité.",
          "Dans Telegram, maintenez le vocal et choisissez transférer ou partager.",
          "Choisissez ReplyLingo dans le menu de partage du téléphone.",
          "ReplyLingo détecte la langue tout seul : inutile de savoir laquelle c'est.",
          "Lisez le texte et écoutez la traduction.",
          "Enregistrez votre réponse en français : l'appli la traduit et la dit dans la langue de l'autre. Renvoyez-la par Telegram.",
        ],
      },
      {
        title: "Groupes et canaux",
        paragraphs: [
          "ReplyLingo n'a besoin que du fichier audio : un vocal d'une conversation privée, d'un groupe ou d'un canal fonctionne pareil, tant que Telegram permet de le transférer ou de le partager. Dans un groupe très actif, ne traduisez que ceux qui vous concernent : chacun compte dans la limite du forfait gratuit.",
        ],
      },
      {
        title: "Conseils",
        bullets: [
          "Les vocaux courts et sur un seul sujet se traduisent plus proprement. Demandez de scinder une longue idée en deux messages.",
          "Les vocaux jusqu'à environ trois minutes marchent le mieux ; les plus longs sont coupés à trois minutes.",
          "Le bruit de fond réduit la précision de toute reconnaissance vocale.",
          "Pour les sujets importants, comme l'argent, la santé ou les contrats, confirmez les détails avec l'expéditeur.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Existe-t-il une appli pour traduire les vocaux Telegram ?",
        a: "Oui. ReplyLingo, sur iPhone et Android, traduit les vocaux de Telegram et de toute appli depuis laquelle on peut partager un fichier audio.",
      },
      {
        q: "Telegram traduit-il lui-même les messages vocaux ?",
        a: "Les outils de traduction de Telegram concernent le texte. Un vocal doit d'abord devenir du texte. ReplyLingo fait la transcription, la traduction et la lecture en une étape.",
      },
      {
        q: "Quelles langues sont prises en charge ?",
        a: "Plus de 100, avec détection automatique de la langue parlée. La réponse parlée est disponible dans 55 d'entre elles ; pour les autres, vous recevez le texte traduit.",
      },
      {
        q: "Est-ce gratuit ?",
        a: "Vous pouvez commencer gratuitement, avec 3 traductions gratuites renouvelées chaque semaine. L'abonnement Pro supprime la limite.",
      },
      {
        q: "Est-ce que ça marche hors connexion ?",
        a: "Traduire et enregistrer, non, car le traitement se fait en ligne. Les traductions passées peuvent être réécoutées hors connexion depuis l'Historique.",
      },
    ],
    related: [
      "comment-traduire-un-message-vocal",
      "traduire-message-vocal-whatsapp",
      "traduire-message-vocal-signal",
      "traduire-message-vocal-messenger",
    ],
  },
  {
    slug: "traduire-message-audio-imessage",
    enPath: "/translate-imessage-audio-message",
    navLabel: "Comment traduire un message audio iMessage",
    title: "Traduire un message audio iMessage sur iPhone",
    description:
      "Traduisez un message audio de l'appli Messages de l'iPhone : partagez-le à ReplyLingo, lisez-le dans votre langue et répondez à voix haute dans la sienne.",
    h1: "Comment traduire un message audio iMessage sur iPhone",
    subtitle:
      "On vous a envoyé un message audio dans Messages, dans une langue que vous ne parlez pas ? Voici comment le comprendre et répondre, directement sur votre iPhone.",
    lastUpdated: "Dernière mise à jour : octobre 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Comment traduire un message audio iMessage",
      steps: [
        "Téléchargez ReplyLingo depuis l'App Store et continuez en invité.",
        "Dans Messages, appuyez sur Conserver sous le message audio pour qu'il n'expire pas.",
        "Maintenez le message audio et partagez-le.",
        "Choisissez ReplyLingo dans la feuille de partage d'iOS.",
        "Lisez la transcription et écoutez la traduction dans votre langue.",
        "Enregistrez votre réponse dans votre langue et partagez l'audio traduit dans la conversation.",
      ],
    },
    sections: [
      {
        title: "Réponse courte",
        paragraphs: [
          "Pour traduire un message audio iMessage, partagez-le depuis l'appli Messages à ReplyLingo sur votre iPhone. ReplyLingo le transcrit, le traduit dans votre langue et le lit à voix haute en quelques secondes, puis vous enregistrez votre réponse dans votre langue et elle arrive dans la sienne.",
        ],
      },
      {
        title: "Pourquoi l'iPhone ne le fait pas tout seul",
        paragraphs: [
          "Un message audio iMessage est un fichier sonore : il faut d'abord transformer la voix en texte, puis traduire. Sans appli dédiée, vous devriez écrire ce que vous entendez et le coller dans un traducteur, sans pouvoir répondre à voix haute dans sa langue.",
        ],
      },
      {
        title: "Pas à pas",
        numbered: true,
        bullets: [
          "Téléchargez ReplyLingo depuis l'App Store. Aucun compte requis : continuez en invité.",
          "Dans Messages, si vous voyez Conserver près de l'audio, touchez-le pour que le message ne disparaisse pas.",
          "Maintenez le message audio et partagez-le.",
          "Choisissez ReplyLingo dans la feuille de partage d'iOS.",
          "Lisez le texte et écoutez la traduction.",
          "Enregistrez votre réponse en français. ReplyLingo la traduit et la dit dans la langue de l'autre, puis vous partagez l'audio dans la conversation.",
        ],
      },
      {
        title: "Pour que les messages audio ne disparaissent pas",
        paragraphs: [
          "Par défaut, l'iPhone peut supprimer les messages audio peu après leur écoute si vous ne touchez pas Conserver. Pour les garder automatiquement, allez dans Réglages, puis Messages, et réglez l'expiration des messages audio sur Jamais. Vous pourrez ainsi traduire un audio plus tard, et pas seulement juste après sa réception.",
        ],
      },
      {
        title: "Un exemple",
        paragraphs: [
          "Vous avez un iPhone et un ami aux États-Unis vous envoie des messages audio iMessage en anglais. Vous les partagez à ReplyLingo et les lisez en français ; quand vous répondez, votre message en français lui arrive en anglais.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Existe-t-il une appli pour traduire les messages audio iMessage ?",
        a: "Oui. ReplyLingo pour iPhone traduit les messages audio de l'appli Messages quand vous les partagez depuis la feuille d'iOS, et vous laisse répondre à voix haute dans la langue de l'expéditeur.",
      },
      {
        q: "Pourquoi mon message audio a-t-il disparu ?",
        a: "L'iPhone peut supprimer les messages audio peu après leur écoute si vous ne touchez pas Conserver. Réglez l'expiration sur Jamais dans Réglages, rubrique Messages.",
      },
      {
        q: "Quelles langues sont prises en charge ?",
        a: "Plus de 100, détectées automatiquement.",
      },
      {
        q: "Est-ce gratuit ?",
        a: "Vous pouvez commencer gratuitement, avec 3 traductions gratuites renouvelées chaque semaine. L'abonnement Pro supprime la limite.",
      },
    ],
    related: [
      "traduire-message-vocal-iphone",
      "comment-traduire-un-message-vocal",
      "traduire-memo-vocal-ou-fichier-audio",
      "traduire-message-vocal-telegram",
    ],
  },
  {
    slug: "traducteur-message-vocal-famille",
    enPath: "/voice-message-translator-for-family",
    navLabel: "Traducteur de messages vocaux pour la famille",
    title: "Traducteur de messages vocaux pour la famille",
    description:
      "Vos grands-parents, parents ou cousins envoient des vocaux dans une langue que vous maîtrisez mal ? Traduisez-les avec ReplyLingo et répondez dans la leur.",
    h1: "Traducteur de vocaux pour la famille : restez proches malgré la langue",
    subtitle:
      "Parents, grands-parents ou proches à l'étranger qui envoient des vocaux dans une langue que vous ne parlez pas bien. Voici comment garder le lien, chacun dans sa langue.",
    lastUpdated: "Dernière mise à jour : octobre 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Comment comprendre les vocaux de sa famille dans une autre langue",
      steps: [
        "Demandez à votre famille de continuer à envoyer des vocaux comme d'habitude. Ils n'ont rien à installer.",
        "Installez ReplyLingo depuis l'App Store ou Google Play et continuez en invité.",
        "Dans WhatsApp, maintenez le vocal, appuyez sur Partager et choisissez ReplyLingo.",
        "Lisez le texte et écoutez la traduction.",
        "Enregistrez votre réponse dans votre langue et envoyez l'audio traduit par WhatsApp.",
      ],
    },
    sections: [
      {
        title: "Réponse courte",
        paragraphs: [
          "Oui, vous pouvez comprendre les vocaux de votre famille dans une autre langue sans rien changer à leur façon de faire. Ils envoient leurs messages comme d'habitude ; vous les partagez à ReplyLingo, vous lisez et écoutez la traduction, puis vous enregistrez une réponse qui leur arrive dans leur langue.",
        ],
      },
      {
        title: "Une situation très courante dans les familles d'origine étrangère",
        paragraphs: [
          "Une grand-mère au Portugal ou en Algérie enregistre des vocaux dans sa langue, et des petits-enfants nés en France n'en comprennent qu'une partie. Ou l'inverse : vos parents ont déménagé et vous parlez peu la langue de leur nouveau pays. Tout le monde envoie des vocaux quand même, car c'est ainsi qu'on se parle au quotidien.",
          "Taper dans un traducteur suffit pour les choses courtes, mais perd l'essentiel d'un vocal familial : la voix de votre mère ou de votre grand-père, le ton et la tendresse.",
        ],
      },
      {
        title: "Comment ça s'intègre au quotidien",
        bullets: [
          "La famille envoie le vocal comme d'habitude, sans nouvelle appli et sans rien changer de leur côté.",
          "Vous le partagez à ReplyLingo et, en quelques secondes, vous avez le texte et la traduction à voix haute.",
          "Vous répondez en parlant dans votre langue, comme vous le feriez avec eux.",
          "ReplyLingo traduit votre réponse et la dit dans leur langue, et vous l'envoyez par WhatsApp.",
        ],
      },
      {
        title: "Bon à savoir",
        bullets: [
          "ReplyLingo fonctionne avec des vocaux d'environ trois minutes ; les plus longs sont coupés à trois minutes.",
          "Pour les sujets importants, comme un rendez-vous médical, de l'argent ou des papiers, confirmez les détails avec votre proche.",
          "C'est asynchrone, comme les vocaux eux-mêmes : inutile de se caler sur la même heure.",
          "L'historique reste sur votre téléphone, dans l'onglet Historique, pour retrouver un message qui compte.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Mes parents ou grands-parents doivent-ils installer quelque chose ?",
        a: "Non. Vous seul avez besoin de ReplyLingo. Ils continuent d'envoyer leurs vocaux sur WhatsApp comme avant.",
      },
      {
        q: "Est-ce que ça marche si ma grand-mère a un fort accent ou un dialecte ?",
        a: "ReplyLingo détecte la langue seul et en gère plus de 100, mais un accent très marqué ou du bruit peuvent réduire la précision. Confirmez les détails importants avec l'expéditeur.",
      },
      {
        q: "Est-ce confidentiel ? Ce sont des échanges de famille.",
        a: "Votre historique reste sur votre appareil et ReplyLingo ne garde aucune copie sur ses serveurs. L'audio part chez OpenAI et Google Cloud uniquement le temps du traitement.",
      },
      {
        q: "Quelle longueur maximale pour un vocal ?",
        a: "Idéalement jusqu'à environ trois minutes. Un vocal plus long est traduit depuis le début, jusqu'à trois minutes, et l'appli vous le signale.",
      },
      {
        q: "Est-ce gratuit ?",
        a: "Vous pouvez commencer gratuitement, avec 3 traductions gratuites renouvelées chaque semaine. L'abonnement Pro supprime la limite.",
      },
    ],
    related: [
      "traduire-message-vocal-whatsapp",
      "repondre-message-vocal-autre-langue",
      "comprendre-message-vocal-autre-langue",
      "traducteur-relation-a-distance",
    ],
  },
];
