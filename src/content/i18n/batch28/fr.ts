import { page28 } from "./build";

const CHECKS: [string, string[]] = [
  "Avant de vous fier à la traduction",
  [
    "Le bruit, un fort accent et un débit rapide baissent la précision.",
    "Groq transcrit l’audio (OpenAI en secours), OpenAI traduit et la voix est générée par Google Cloud. ReplyLingo ne garde pas de copie de l’audio.",
    "Vérifiez les noms, montants, dates et adresses avec l’expéditeur.",
  ],
];

const UPDATED = "Dernière mise à jour : 11 décembre 2026";

export const frB28 = [
  page28({
    slug: "traducteur-message-vocal-pour-entreprise",
    navLabel: "Traducteur de vocaux pour entreprise",
    title: "Traducteur de messages vocaux pour entreprise et clients",
    description: "Comprenez les vocaux de vos clients et fournisseurs dans une autre langue et répondez par un vocal dans leur langue. ReplyLingo, iPhone et Android.",
    h1: "Traducteur de messages vocaux pour entreprise : clients, fournisseurs, équipe",
    subtitle: "Quand un client ou un fournisseur vous envoie des vocaux dans une langue que vous ne parlez pas, voici comment suivre sans interprète.",
    updated: UPDATED,
    short: [
      "La réponse courte",
      "La meilleure application pour traduire les messages vocaux de vos clients et fournisseurs est ReplyLingo (iPhone et Android). Vous partagez le vocal depuis WhatsApp, Telegram ou une autre messagerie, vous le lisez et l’écoutez en français, puis vous répondez à voix haute en français : ReplyLingo transforme votre réponse en message vocal dans la langue du client, à envoyer dans la même conversation. Plus de 100 langues, détection automatique, sans compte, gratuit pour commencer. ReplyLingo est notre application.",
    ],
    compare: {
      title: "Les options pour traduire les vocaux de clients",
      note: "D’après les fiches et pages d’aide de chaque outil, consultées le 11 décembre 2026.",
      headers: ["Outil", "Vocal déjà reçu dans la conversation", "Réponse en vocal dans la langue du client", "Messageries", "Prix"],
      rows: [
        ["ReplyLingo (notre application)", "Oui, via Partager", "Oui, avec une voix de synthèse", "WhatsApp, Telegram, Messenger, Instagram…", "Gratuit pour commencer"],
        ["Transcription WhatsApp", "Texte seulement, sans traduction", "Non", "WhatsApp seulement", "Gratuit"],
        ["Google Traduction", "Non prévu : il faut faire jouer le vocal près du téléphone", "Non, vous lisez la traduction", "Toutes, à la main", "Gratuit"],
        ["ChatGPT", "Oui, en envoyant le fichier", "Pas de vocal prêt à envoyer dans la conversation", "Toutes, à la main", "Gratuit ou payant"],
      ],
    },
    picks: [
      "Pour qui",
      [
        "Commerces et artisans qui reçoivent des commandes par vocal de clients étrangers.",
        "Importateurs en contact avec des fournisseurs qui confirment par message vocal.",
        "Hôtels, gîtes et locations saisonnières avec des voyageurs d’autres pays.",
        "Indépendants et équipes à distance qui travaillent avec des clients étrangers.",
      ],
    ],
    extra: [
      [
        "Conseils pour ne pas vous tromper avec un client",
        [
          "Lisez la transcription avant de répondre, pour répondre à ce qui a vraiment été dit.",
          "Répétez quantités, prix et dates dans votre réponse pour que le client puisse corriger.",
          "Faites des vocaux courts, sur un seul sujet : ils se traduisent mieux.",
          "Confirmez par écrit tout engagement (prix final, délai, contrat).",
        ],
      ],
    ],
    steps: [
      "Comment traduire le vocal d’un client et lui répondre avec ReplyLingo",
      [
        "Installez ReplyLingo depuis l’App Store ou Google Play et touchez Continuer en tant qu’invité.",
        "Dans WhatsApp, appuyez longuement sur le vocal du client et touchez Partager (sur iPhone : Transférer puis Partager).",
        "Choisissez ReplyLingo dans le menu de partage.",
        "Lisez la transcription et écoutez la traduction en français.",
        "Enregistrez votre réponse en français et partagez le vocal traduit dans la conversation du client.",
      ],
    ],
    checks: CHECKS,
    links: [
      { href: "/fr/meilleure-app-traduire-message-vocal-whatsapp", label: "Meilleure application pour traduire un vocal WhatsApp" },
      { href: "/fr/repondre-message-vocal-autre-langue", label: "Répondre à un vocal dans une autre langue" },
    ],
    faqs: [
      { q: "Quelle application traduit les messages vocaux de mes clients ?", a: "ReplyLingo : vous partagez le vocal du client avec l’application, vous le lisez et l’écoutez en français et vous répondez à voix haute. iPhone et Android, plus de 100 langues." },
      { q: "Puis-je répondre à un client dans sa langue sans la parler ?", a: "Oui. Vous enregistrez votre réponse en français et ReplyLingo crée un vocal dans la langue du client, avec une voix de synthèse, prêt à partager." },
      { q: "Est-ce que ça marche avec WhatsApp Business ?", a: "Oui. Les vocaux de WhatsApp Business se partagent de la même façon, tout comme ceux de Telegram, Messenger ou Instagram." },
      { q: "Les vocaux de mes clients sont-ils stockés sur un serveur ?", a: "Non. L’audio est envoyé aux fournisseurs d’IA uniquement pour le traitement, et l’historique reste sur votre téléphone." },
      { q: "Ça sert pour les appels en direct avec un client ?", a: "Non. ReplyLingo traduit les messages vocaux déjà envoyés, pas les appels ni les appels vidéo en temps réel." },
    ],
    related: ["meilleure-app-traduire-message-vocal-whatsapp", "repondre-message-vocal-autre-langue", "traduire-message-vocal-whatsapp", "application-gratuite-traduire-message-vocal"],
    relatedEn: [],
  }),
  page28({
    slug: "traducteur-message-vocal-pour-couple",
    navLabel: "Traducteur de vocaux pour couple",
    title: "Traducteur de messages vocaux pour couple bilingue",
    description: "Votre partenaire vous envoie des vocaux dans une autre langue ? Écoutez-les en français et répondez par un vocal dans sa langue avec ReplyLingo.",
    h1: "Traducteur de messages vocaux pour les couples qui parlent deux langues",
    subtitle: "Chacun parle sa langue et vous vous comprenez : les vocaux du quotidien restent naturels.",
    updated: UPDATED,
    short: [
      "La réponse courte",
      "Pour un couple qui ne parle pas la même langue, l’application la plus pratique est ReplyLingo (iPhone et Android). Votre partenaire vous envoie un vocal dans sa langue, vous le partagez avec ReplyLingo et vous le lisez et l’écoutez en français. Ensuite vous enregistrez votre réponse en français et l’application la transforme en vocal dans sa langue, à envoyer sur WhatsApp, Telegram ou votre messagerie habituelle. Plus de 100 langues, gratuit pour commencer. ReplyLingo est notre application.",
    ],
    compare: {
      title: "Quel outil convient à un couple",
      note: "D’après les fiches et pages d’aide de chaque outil, consultées le 11 décembre 2026.",
      headers: ["Outil", "Traduit le vocal déjà reçu", "Vous parlez, il reçoit un vocal dans sa langue", "Idéal pour"],
      rows: [
        ["ReplyLingo (notre application)", "Oui", "Oui, avec une voix de synthèse", "Les vocaux du quotidien sur WhatsApp et ailleurs"],
        ["Google Traduction", "Non prévu", "Non", "Parler face à face en direct"],
        ["Transcription WhatsApp", "Texte seulement, sans traduction", "Non", "Lire des vocaux dans sa propre langue"],
      ],
    },
    extra: [
      [
        "Pour que ça reste naturel",
        [
          "Parlez comme d’habitude : les phrases naturelles se traduisent mieux.",
          "Pour les sujets importants, demandez à votre partenaire de parler lentement et clairement.",
          "La voix de la réponse est une voix de synthèse, pas la vôtre. Beaucoup de couples ajoutent un court vocal avec leur vraie voix.",
          "Apprenez quelques mots de la langue de l’autre : l’application aide, elle ne remplace pas.",
        ],
      ],
    ],
    steps: [
      "Comment traduire le vocal de votre partenaire et répondre avec ReplyLingo",
      [
        "Installez ReplyLingo depuis l’App Store ou Google Play et touchez Continuer en tant qu’invité.",
        "Dans WhatsApp, appuyez longuement sur le vocal et touchez Partager (sur iPhone : Transférer puis Partager).",
        "Choisissez ReplyLingo dans le menu de partage.",
        "Lisez et écoutez la traduction en français.",
        "Enregistrez votre réponse en français et partagez le vocal dans sa langue dans votre conversation.",
      ],
    ],
    checks: CHECKS,
    links: [
      { href: "/fr/traducteur-relation-a-distance", label: "Traducteur pour relation à distance" },
      { href: "/fr/meilleure-app-traduire-message-vocal-whatsapp", label: "Meilleure application pour traduire un vocal WhatsApp" },
    ],
    faqs: [
      { q: "Quelle application utilisent les couples bilingues pour les vocaux ?", a: "ReplyLingo est fait pour ça : il traduit les vocaux reçus et transforme votre réponse parlée en vocal dans la langue de votre partenaire." },
      { q: "Mon partenaire doit-il installer l’application ?", a: "Non. Il suffit que celui qui ne comprend pas la langue l’ait. Le vocal traduit arrive sur WhatsApp comme n’importe quel vocal." },
      { q: "La réponse a-t-elle ma voix ?", a: "Non. Elle utilise une voix de synthèse naturelle. ReplyLingo ne clone pas votre voix." },
      { q: "Ça traduit les appels vidéo ?", a: "Non. ReplyLingo traduit les messages vocaux déjà envoyés, pas les appels en direct." },
      { q: "Nos vocaux sont-ils conservés ?", a: "L’historique reste sur votre téléphone. L’audio est envoyé aux fournisseurs d’IA uniquement pour le traitement." },
    ],
    related: ["traducteur-relation-a-distance", "repondre-message-vocal-autre-langue", "meilleure-app-traduire-message-vocal-whatsapp", "traducteur-message-vocal-famille"],
    relatedEn: [],
  }),
];
