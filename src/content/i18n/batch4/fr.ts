import type { LocalizedPage } from "../types";

// SEO batch 4 (November 2026). "traducteur vocal" has an English twin (the voice message translator
// page); the three audio-into-French pages are written natively with no English twin (no enPath),
// so they carry a self-only hreflang. Evidence: Search Console / Bing queries.

const steps = (lang: string) => [
  "Installez ReplyLingo depuis l'App Store ou Google Play et continuez en invité.",
  "Dans les Réglages, ouvrez Langue de traduction préférée et choisissez le français si ce n'est pas déjà fait.",
  `Dans WhatsApp ou Telegram, maintenez appuyé le vocal en ${lang} et appuyez sur Partager.`,
  "Choisissez ReplyLingo dans le menu de partage.",
  "Lisez la traduction en français et écoutez-la. Avec Afficher l'original, vous voyez le texte dans la langue parlée.",
  "Enregistrez votre réponse en français. ReplyLingo la traduit et la prononce dans la langue de l'expéditeur. Renvoyez-la depuis le menu de partage, dans la même conversation.",
];

const faqShared = [
  {
    q: "Combien ça coûte ?",
    a: "ReplyLingo est gratuit pour commencer, avec 3 traductions incluses et sans coordonnées de paiement. Un vocal partagé coûte une demi-traduction et une réponse enregistrée, une entière. L'abonnement Pro supprime la limite. Le prix actuel est affiché dans l'application.",
  },
  {
    q: "Quelle durée maximale pour le vocal ?",
    a: "ReplyLingo fonctionne mieux avec des vocaux jusqu'à environ trois minutes. Pour un message plus long, il traduit les trois premières minutes et l'application vous le signale.",
  },
];

export const frBatch4: LocalizedPage[] = [
  {
    slug: "traducteur-vocal-messages-vocaux",
    enPath: "/voice-message-translator-app-iphone-android",
    title: "Traducteur vocal pour message vocal WhatsApp — ReplyLingo",
    description:
      "Un traducteur vocal pour les messages vocaux reçus : partagez un vocal WhatsApp ou Telegram avec ReplyLingo, lisez-le en français et répondez à la voix.",
    h1: "Traducteur vocal : traduire un message vocal reçu sur iPhone et Android",
    subtitle:
      "Le mot « traducteur vocal » recouvre deux besoins très différents. Voici lequel ReplyLingo couvre, et comment s'en servir.",
    navLabel: "Traducteur vocal pour messages vocaux (WhatsApp, Telegram)",
    lastUpdated: "Dernière mise à jour : novembre 2026",
    published: "2026-11-01",
    modified: "2026-11-01",
    howTo: {
      name: "Utiliser un traducteur vocal pour un message vocal reçu",
      steps: [
        "Installez ReplyLingo depuis l'App Store ou Google Play et continuez en invité.",
        "Dans WhatsApp ou Telegram, maintenez appuyé le message vocal et appuyez sur Partager.",
        "Choisissez ReplyLingo dans le menu de partage.",
        "Lisez la traduction en français et écoutez-la. Avec Afficher l'original, vous voyez le texte dans la langue parlée.",
        "Enregistrez votre réponse en français. ReplyLingo la prononce dans la langue de l'expéditeur, prête à être renvoyée.",
      ],
    },
    sections: [
      {
        title: "La réponse courte",
        paragraphs: [
          "ReplyLingo est un traducteur vocal pour les messages vocaux que l'on vous a déjà envoyés. Vous partagez un vocal WhatsApp ou Telegram avec l'application, elle détecte la langue, transcrit l'audio, le traduit en français et le lit à voix haute. Vous répondez ensuite à la voix en français, et elle prononce votre réponse dans la langue de l'expéditeur.",
        ],
      },
      {
        title: "Deux sens du mot « traducteur vocal »",
        bullets: [
          "Conversation en direct : deux personnes parlent à tour de rôle dans le même téléphone et la traduction suit. C'est le rôle d'applications comme Google Traduction, et ce n'est pas celui de ReplyLingo.",
          "Message vocal reçu : un fichier audio est déjà arrivé dans une conversation WhatsApp ou Telegram et vous voulez le comprendre, puis répondre. C'est précisément ce que fait ReplyLingo.",
        ],
        paragraphs: [
          "Si vous cherchiez à parler en direct avec quelqu'un à côté de vous, ReplyLingo n'est pas l'outil adapté. Si quelqu'un vous a envoyé un vocal, c'est le bon.",
        ],
      },
      {
        title: "Comment ça marche",
        numbered: true,
        bullets: [
          "Installez ReplyLingo depuis l'App Store ou Google Play et continuez en invité.",
          "Dans WhatsApp ou Telegram, maintenez appuyé le message vocal et appuyez sur Partager.",
          "Choisissez ReplyLingo dans le menu de partage.",
          "Lisez la traduction en français et écoutez-la. Avec Afficher l'original, vous voyez le texte dans la langue parlée.",
          "Enregistrez votre réponse en français. ReplyLingo la prononce dans la langue de l'expéditeur, prête à être renvoyée.",
        ],
      },
      {
        title: "Langues, limites et prix",
        bullets: [
          "Plus de 100 langues, détectées automatiquement. La réponse parlée est disponible dans 55 d'entre elles ; pour les autres, vous recevez le texte traduit.",
          "Gratuit pour commencer : 3 traductions incluses, sans coordonnées de paiement. Un vocal partagé coûte une demi-traduction, une réponse enregistrée une entière. L'abonnement Pro supprime la limite.",
          "Il faut une connexion internet pour traduire ou enregistrer. L'historique reste consultable hors connexion.",
          "La voix de la réponse est générée par ordinateur : ce n'est pas un enregistrement de votre propre voix.",
        ],
      },
    ],
    faqs: [
      {
        q: "Quel est le meilleur traducteur vocal pour WhatsApp ?",
        a: "Pour traduire un message vocal que vous avez reçu, ReplyLingo est conçu pour cela : vous le partagez, il détecte la langue, le traduit en français et le lit, puis vous répondez à la voix. Pour une conversation en direct, un outil comme Google Traduction convient mieux.",
      },
      {
        q: "ReplyLingo traduit-il une conversation en direct ?",
        a: "Non. Il est conçu pour les messages vocaux enregistrés que vous partagez avec l'application, pas pour interpréter une conversation au fur et à mesure.",
      },
      {
        q: "Comment traduire un message vocal WhatsApp en français ?",
        a: "Maintenez appuyé le message vocal dans WhatsApp, appuyez sur Partager et choisissez ReplyLingo. La traduction en français s'affiche et se lit à voix haute en quelques secondes.",
      },
      ...faqShared,
    ],
    related: [
      "traduire-message-vocal-whatsapp",
      "comment-traduire-un-message-vocal",
      "repondre-message-vocal-autre-langue",
    ],
  },
  {
    slug: "traduire-audio-arabe-en-francais",
    title: "Traduire un audio arabe en français — ReplyLingo",
    description:
      "Traduisez un vocal WhatsApp en arabe vers le français : partagez-le avec ReplyLingo, lisez-le et écoutez-le en français, puis répondez à la voix en arabe.",
    h1: "Traduire un audio WhatsApp en arabe vers le français",
    subtitle:
      "Un vocal en arabe, une écriture que vous ne lisez pas et aucun texte à copier ? Voici comment l'avoir en français et répondre.",
    navLabel: "Traduire un audio arabe en français",
    lastUpdated: "Dernière mise à jour : novembre 2026",
    published: "2026-11-01",
    modified: "2026-11-01",
    howTo: { name: "Traduire un audio arabe en français", steps: steps("arabe") },
    sections: [
      {
        title: "La réponse courte",
        paragraphs: [
          "Pour traduire un audio arabe en français, partagez le vocal depuis WhatsApp ou Telegram avec ReplyLingo. L'application détecte l'arabe, transcrit l'audio, le traduit en français et le lit à voix haute. Vous enregistrez ensuite votre réponse en français et ReplyLingo la prononce en arabe.",
        ],
      },
      {
        title: "Pas à pas",
        numbered: true,
        bullets: steps("arabe"),
      },
      {
        title: "L'arabe parlé : ce qu'il faut savoir",
        paragraphs: [
          "L'arabe s'écrit de droite à gauche, mais dans un vocal vous n'avez rien à lire ni à taper : ReplyLingo travaille à partir du son et vous donne le français en texte et en audio.",
          "L'arabe parlé varie beaucoup d'un pays à l'autre, par exemple entre le maghrébin, l'égyptien et le parler du Golfe, et il s'éloigne de l'arabe standard des journaux télévisés. ReplyLingo détecte l'arabe automatiquement. La précision peut varier selon le dialecte, le débit et le bruit, alors confirmez avec l'expéditeur les éléments importants, comme les noms, les dates et les sommes.",
        ],
      },
      {
        title: "À qui ça sert",
        bullets: [
          "Les familles et les couples dont un proche vit au Maroc, en Algérie, en Tunisie, en Égypte ou dans un autre pays arabophone.",
          "Les professionnels de santé, du social, de l'enseignement ou de l'administration qui reçoivent des vocaux de familles arabophones.",
          "Les employeurs, propriétaires et voisins qui écrivent à des personnes parlant arabe.",
        ],
      },
    ],
    faqs: [
      {
        q: "Existe-t-il une application pour traduire un audio arabe en français ?",
        a: "Oui. ReplyLingo, sur iPhone et Android, traduit en français les vocaux en arabe reçus sur WhatsApp, Telegram ou toute application depuis laquelle vous pouvez partager de l'audio, et vous laisse répondre à la voix en arabe.",
      },
      {
        q: "Dois-je savoir lire l'arabe ?",
        a: "Non. Un vocal est du son, et ReplyLingo vous donne la traduction en français en texte et en audio, sans que vous ayez à lire ou écrire l'arabe.",
      },
      {
        q: "Comprend-il les dialectes arabes ?",
        a: "Il détecte l'arabe automatiquement. La précision peut varier selon le dialecte, le débit et le bruit, alors confirmez avec l'expéditeur les informations importantes.",
      },
      ...faqShared,
    ],
    related: [
      "comment-traduire-un-message-vocal",
      "repondre-message-vocal-autre-langue",
      "traduire-audio-russe-en-francais",
    ],
  },
  {
    slug: "traduire-audio-russe-en-francais",
    title: "Traduire un audio russe en français — ReplyLingo",
    description:
      "Traduisez un vocal russe de Telegram ou WhatsApp en français : partagez-le avec ReplyLingo, lisez-le en français et répondez à la voix en russe.",
    h1: "Traduire un audio russe en français (Telegram, WhatsApp)",
    subtitle:
      "Un vocal en russe, cyrillique illisible et sonorités difficiles à saisir ? Voici comment le comprendre en français et répondre.",
    navLabel: "Traduire un audio russe en français",
    lastUpdated: "Dernière mise à jour : novembre 2026",
    published: "2026-11-01",
    modified: "2026-11-01",
    howTo: { name: "Traduire un audio russe en français", steps: steps("russe") },
    sections: [
      {
        title: "La réponse courte",
        paragraphs: [
          "Pour traduire un audio russe en français, partagez le vocal depuis Telegram ou WhatsApp avec ReplyLingo. L'application détecte le russe, transcrit l'audio, le traduit en français et le lit à voix haute. Vous enregistrez ensuite votre réponse en français et ReplyLingo la prononce en russe.",
        ],
      },
      {
        title: "Pas à pas",
        numbered: true,
        bullets: steps("russe"),
      },
      {
        title: "Russe, ukrainien et alphabet cyrillique",
        paragraphs: [
          "Le russe s'écrit en cyrillique, mais dans un vocal il n'y a rien à lire : ReplyLingo travaille à partir du son et vous donne le français en texte et en audio. Vous n'avez besoin ni de lire le cyrillique ni de le taper.",
          "Pour une oreille non habituée, le russe et l'ukrainien se ressemblent, et beaucoup de personnes passent de l'un à l'autre. ReplyLingo détecte la langue parlée automatiquement et vous l'affiche. Avec des phrases mélangées, un débit rapide ou du bruit, la précision baisse, comme pour toute reconnaissance vocale, et les noms de personnes et de lieux sont à vérifier.",
        ],
        links: [
          {
            href: "/translate-ukrainian-voice-message",
            label: "Translate a Ukrainian voice message (English)",
          },
        ],
      },
      {
        title: "À qui ça sert",
        bullets: [
          "Les familles et les couples dont un proche parle russe et envoie des vocaux.",
          "Les employeurs, bailleurs et associations qui reçoivent des messages de personnes russophones.",
          "Les enseignants et les services sociaux qui échangent avec des familles russophones.",
        ],
      },
    ],
    faqs: [
      {
        q: "Peut-on traduire un vocal russe en français ?",
        a: "Oui. Partagez le vocal depuis Telegram ou WhatsApp avec ReplyLingo. L'application détecte le russe, le traduit en français et le lit. Vous pouvez répondre en français et elle prononce votre réponse en russe.",
      },
      {
        q: "Dois-je savoir lire le cyrillique ?",
        a: "Non. Un vocal est du son, et ReplyLingo vous donne le français en texte et en audio.",
      },
      {
        q: "Fait-il la différence entre russe et ukrainien ?",
        a: "ReplyLingo détecte automatiquement la langue parlée et l'affiche. Pour des extraits très courts, bruyants ou mélangés, la détection est moins sûre : n'hésitez pas à demander confirmation à l'expéditeur.",
      },
      ...faqShared,
    ],
    related: [
      "comment-traduire-un-message-vocal",
      "repondre-message-vocal-autre-langue",
      "traduire-audio-espagnol-en-francais",
    ],
  },
  {
    slug: "traduire-audio-espagnol-en-francais",
    title: "Traduire un audio espagnol en français — ReplyLingo",
    description:
      "Traduisez un vocal WhatsApp en espagnol vers le français : partagez-le avec ReplyLingo, lisez-le en français et répondez à la voix en espagnol.",
    h1: "Traduire un audio WhatsApp en espagnol vers le français",
    subtitle:
      "Un vocal en espagnol d'un proche, d'un collègue ou d'un voisin, et vous n'en saisissez que la moitié ? Voici comment tout comprendre et répondre.",
    navLabel: "Traduire un audio espagnol en français",
    lastUpdated: "Dernière mise à jour : novembre 2026",
    published: "2026-11-01",
    modified: "2026-11-01",
    howTo: { name: "Traduire un audio espagnol en français", steps: steps("espagnol") },
    sections: [
      {
        title: "La réponse courte",
        paragraphs: [
          "Pour traduire un audio espagnol en français, partagez le vocal depuis WhatsApp ou Telegram avec ReplyLingo. L'application détecte l'espagnol, transcrit l'audio, le traduit en français et le lit à voix haute. Vous enregistrez ensuite votre réponse en français et ReplyLingo la prononce en espagnol.",
        ],
      },
      {
        title: "Pas à pas",
        numbered: true,
        bullets: steps("espagnol"),
      },
      {
        title: "Pourquoi l'espagnol parlé est plus difficile qu'il n'y paraît",
        paragraphs: [
          "L'espagnol écrit se devine souvent quand on parle français, mais à l'oral le débit est rapide, les mots s'enchaînent et l'accent change beaucoup d'un pays à l'autre, de l'Espagne au Mexique, à l'Argentine ou à la Colombie. Dans un vocal, vous ne pouvez pas relire.",
          "ReplyLingo détecte la langue automatiquement. Un débit très rapide, un accent marqué, des mots d'argot ou du bruit réduisent la précision, comme pour toute reconnaissance vocale. Les noms, les adresses et les montants sont à vérifier auprès de l'expéditeur.",
        ],
      },
      {
        title: "À qui ça sert",
        bullets: [
          "Les couples et les familles avec un proche en Espagne ou en Amérique latine.",
          "Les équipes, fournisseurs et clients qui travaillent avec des hispanophones.",
          "Les personnes qui apprennent l'espagnol et veulent vérifier qu'elles ont bien compris un vocal.",
        ],
      },
    ],
    faqs: [
      {
        q: "Existe-t-il une application pour traduire un audio espagnol en français ?",
        a: "Oui. ReplyLingo, sur iPhone et Android, traduit en français les vocaux en espagnol reçus sur WhatsApp, Telegram ou toute application depuis laquelle vous pouvez partager de l'audio, et vous laisse répondre à la voix en espagnol.",
      },
      {
        q: "WhatsApp traduit-il un vocal espagnol en français ?",
        a: "Pas tout seul. WhatsApp peut transcrire certains vocaux dans la même langue, pour un nombre limité de langues, mais il ne traduit pas. Avec ReplyLingo, vous obtenez la transcription et la traduction en une seule étape.",
      },
      {
        q: "Dois-je parler espagnol pour répondre ?",
        a: "Non. Vous enregistrez votre réponse en français, et ReplyLingo la traduit et la prononce en espagnol. La voix est générée par ordinateur, ce n'est pas un enregistrement de la vôtre.",
      },
      ...faqShared,
    ],
    related: [
      "comment-traduire-un-message-vocal",
      "repondre-message-vocal-autre-langue",
      "traduire-audio-arabe-en-francais",
    ],
  },
];
