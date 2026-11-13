import type { LocalizedPage } from "../types";

// Batch 7 (French): voice translator, multilingual voicemail greeting, WhatLingo alternative.
// In-app labels ("Enregistrer", "Afficher l’original") come from ReplyLingo-Mobile/src/locales/fr/common.json.

const U = "Mis à jour : novembre 2026";

export const frBatch7: LocalizedPage[] = [
  {
    slug: "message-repondeur-multilingue",
    enPath: "/multilingual-voicemail-greeting",
    navLabel: "Message de répondeur multilingue",
    title: "Message de répondeur multilingue — ReplyLingo",
    description:
      "Créez un message de répondeur multilingue : enregistrez-le dans votre langue, choisissez la langue cible et obtenez l’audio traduit.",
    h1: "Comment créer un message de répondeur multilingue",
    subtitle:
      "Vous ne parlez que votre langue. ReplyLingo transforme votre message en audio dans chaque langue choisie, prêt à être partagé.",
    lastUpdated: U,
    published: "2026-11-06",
    modified: "2026-11-06",
    howTo: {
      name: "Comment créer un message de répondeur en plusieurs langues",
      steps: [
        "Rédigez le message dans votre langue : qui vous êtes, quand vous rappelez, un autre contact.",
        "Ouvrez l’onglet Enregistrer de ReplyLingo et choisissez la première langue cible.",
        "Enregistrez le message dans votre langue et écoutez l’aperçu traduit.",
        "Partagez l’audio vers un endroit où le conserver, comme Fichiers ou votre messagerie.",
        "Répétez pour chaque langue, puis vérifiez comment votre opérateur ou standard accepte un message d’accueil.",
      ],
    },
    sections: [
      {
        title: "La réponse en bref",
        paragraphs: [
          "Pour obtenir un message de répondeur multilingue, enregistrez votre message dans votre langue dans l’onglet Enregistrer de ReplyLingo, choisissez la langue cible et écoutez l’audio traduit ; répétez avec la langue suivante et partagez chaque fichier. L’appli crée l’audio, mais pouvoir le charger comme message d’accueil dépend de votre opérateur ou de votre standard.",
        ],
      },
      {
        title: "Ce qui est possible, et ce qui ne l’est pas",
        bullets: [
          "Vous obtenez votre message parlé dans les langues à réponse vocale (55), sans les parler vous-même.",
          "Vous enregistrez toujours dans votre langue : un enregistrement n’est pas réutilisé pour plusieurs langues. Choisissez la langue, enregistrez, puis recommencez pour la suivante.",
          "ReplyLingo ne modifie pas votre répondeur. Certains opérateurs et standards acceptent un fichier audio, d’autres n’enregistrent que par téléphone.",
          "La voix est synthétique, ce n’est pas la vôtre.",
        ],
      },
      {
        title: "Pas à pas",
        numbered: true,
        bullets: [
          "Rédigez un message court : votre nom ou votre société, quand vous rappelez, la marche à suivre. Un texte bref se traduit plus proprement.",
          "Dans ReplyLingo, ouvrez Enregistrer et choisissez dans le sélecteur la langue de la première version.",
          "Appuyez pour lancer l’enregistrement et lisez le message à rythme normal dans votre langue.",
          "Patientez quelques secondes et écoutez l’aperçu de la voix traduite.",
          "Si un passage sonne mal, réenregistrez. Réécoutez les numéros et les noms.",
          "Partagez l’audio vers Fichiers, un e-mail ou une autre appli pour le conserver, puis passez à la langue suivante.",
        ],
      },
      {
        title: "Le mettre sur votre répondeur",
        paragraphs: [
          "Consultez d’abord les réglages de messagerie vocale de votre opérateur ou de votre standard. S’ils acceptent un fichier audio, utilisez celui que vous avez gardé. S’ils n’enregistrent que par appel, ReplyLingo ne peut pas le charger à votre place : demandez à votre fournisseur s’il existe une option de fichier.",
          "Un seul message qui enchaîne plusieurs langues demanderait de fusionner les audios en un fichier, ce que ReplyLingo ne fait pas. Certains standards proposent un message par langue ou un menu de langues.",
        ],
        links: [
          { href: "/fr/traducteur-vocal-messages-vocaux", label: "Traducteur vocal pour messages vocaux (WhatsApp, Telegram)" },
          { href: "/fr/langues-prises-en-charge", label: "Langues prises en charge" },
        ],
      },
    ],
    faqs: [
      {
        q: "Puis-je enregistrer le message une fois et l’obtenir en plusieurs langues ?",
        a: "Vous enregistrez dans votre langue à chaque fois. Pour chaque langue supplémentaire, vous la choisissez dans Enregistrer, vous dites le même message et vous recevez l’audio traduit. Vous n’avez jamais à parler les autres langues.",
      },
      {
        q: "ReplyLingo modifie-t-il mon répondeur ?",
        a: "Non. Il génère l’audio. Pouvoir l’utiliser comme message d’accueil dépend de ce qu’accepte votre opérateur ou votre standard.",
      },
      {
        q: "Dans quelles langues le message peut-il être parlé ?",
        a: "ReplyLingo traduit vers plus de 100 langues et la voix existe dans 55 d’entre elles. Pour les autres, vous obtenez seulement le texte traduit.",
      },
      {
        q: "Est-ce gratuit ?",
        a: "Vous pouvez essayer avec 3 traductions gratuites renouvelées chaque semaine. L’abonnement Pro lève la limite et les nouveaux abonnés ont 3 jours d’essai gratuit.",
      },
    ],
    related: ["traducteur-vocal-messages-vocaux", "repondre-message-vocal-autre-langue", "langues-prises-en-charge"],
  },
  {
    slug: "alternative-a-whatlingo",
    enPath: "/whatlingo-alternative",
    navLabel: "Alternative à WhatLingo",
    title: "Alternative à WhatLingo : ReplyLingo pour les vocaux",
    description:
      "Une alternative à WhatLingo ? Comparaison factuelle : ce que fait chaque appli avec les vocaux, comment on répond et la durée de l’essai gratuit.",
    h1: "Alternative à WhatLingo : quand ReplyLingo est le meilleur choix",
    subtitle:
      "Les deux applis aident avec WhatsApp dans une autre langue. Elles diffèrent par la façon de répondre, et c’est cela qui décide.",
    lastUpdated: U,
    note: "Les informations sur le concurrent viennent de notre comparaison d’octobre 2026 et ont pu changer. Vérifiez sur l’App Store.",
    published: "2026-11-06",
    modified: "2026-11-06",
    sections: [
      {
        title: "La réponse en bref",
        paragraphs: [
          "ReplyLingo est une alternative à WhatLingo si vous voulez répondre à un vocal par un vocal : vous enregistrez dans votre langue et l’appli le dit dans celle de l’autre. WhatLingo est une appli de traduction de discussions et, d’après notre comparaison d’octobre 2026, les réponses s’y tapent ; si vous lisez et écrivez surtout, elle peut mieux vous convenir.",
        ],
      },
      {
        title: "Face à face",
        table: {
          headers: ["", "ReplyLingo", "WhatLingo"],
          minWidth: "36rem",
          rows: [
            ["Idéal pour", "Les vocaux dans les deux sens", "Traduire des discussions en tapant"],
            ["Traduit les vocaux reçus", "Oui", "Oui"],
            ["Réponse vocale dans sa langue", "Oui (voix en 55 langues)", "Non, les réponses sont tapées"],
            ["Langues", "Traduit vers plus de 100", "Voir sa fiche App Store"],
            ["Essai gratuit", "3 jours pour les nouveaux abonnés, plus 3 traductions gratuites renouvelées chaque semaine", "7 jours (octobre 2026)"],
          ],
        },
      },
      {
        title: "Qui devrait choisir quoi",
        bullets: [
          "ReplyLingo si votre famille, votre partenaire ou vos collègues envoient des vocaux et que vous voulez répondre à voix haute dans leur langue.",
          "WhatLingo si vous lisez et tapez surtout et voulez des messages de discussion traduits.",
          "En cas de doute, essayez les deux : chacune propose un moyen gratuit de commencer.",
        ],
      },
      {
        title: "Les limites de ReplyLingo",
        bullets: [
          "Il traite des messages vocaux enregistrés, pas des appels en direct.",
          "La réponse parlée utilise une voix synthétique, pas la vôtre.",
          "Pro est payant après l’essai ; le prix actuel s’affiche dans l’appli.",
        ],
        links: [
          { href: "/replylingo-vs-whatlingo-vs-transcriber-for-whatsapp", label: "Comparaison complète : ReplyLingo, WhatLingo, Transcriber et Owll (en anglais)" },
          { href: "/fr/meilleure-app-traduire-message-vocal-whatsapp", label: "La meilleure appli pour traduire un vocal WhatsApp" },
        ],
      },
    ],
    faqs: [
      {
        q: "Quelle est une bonne alternative à WhatLingo ?",
        a: "Pour répondre par un vocal, ReplyLingo : vous enregistrez dans votre langue et l’appli le dit dans celle de l’autre. Pour traduire des discussions en tapant, WhatLingo peut rester le meilleur choix.",
      },
      {
        q: "WhatLingo répond-il par un vocal ?",
        a: "Dans notre comparaison d’octobre 2026, les réponses de WhatLingo étaient tapées. Consultez sa fiche App Store pour les fonctions actuelles.",
      },
      {
        q: "ReplyLingo est-il moins cher que WhatLingo ?",
        a: "Nous n’indiquons pas de prix ici car ils varient selon le pays et la formule. Chaque appli affiche le sien sur l’App Store avant l’abonnement.",
      },
      {
        q: "Fonctionne-t-il avec WhatsApp ?",
        a: "Oui. Appuyez longuement sur un vocal WhatsApp, touchez Partager et choisissez ReplyLingo. Il fonctionne aussi avec Telegram et toute appli qui partage un fichier audio.",
      },
    ],
    related: ["traducteur-vocal-messages-vocaux", "repondre-message-vocal-autre-langue", "meilleure-app-traduire-message-vocal-whatsapp"],
  },
];
