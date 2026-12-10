import type { LocalizedPage } from "../types";
import { APP_SCREEN } from "../../appScreens";
import { batch11, nativePage } from "./build";

// Batch 11 (français), 20 novembre 2026. Libellés de l'app : ReplyLingo-Mobile/src/locales/fr/common.json.
export const frB11: LocalizedPage[] = [
  ...batch11("Dernière mise à jour : 20 novembre 2026", [
    {
      slug: "replylingo-vs-vocalingo",
      navLabel: "ReplyLingo ou VocaLingo",
      title: "ReplyLingo ou VocaLingo : quel traducteur vocal choisir ?",
      description:
        "ReplyLingo ou VocaLingo, comparés honnêtement : réponse vocale, clonage de voix, offre gratuite, compte, prix et confidentialité. Lequel choisir ?",
      h1: "ReplyLingo ou VocaLingo : quelle appli pour traduire les messages vocaux ?",
      subtitle:
        "Deux applis qui traduisent les messages vocaux partagés depuis WhatsApp et Telegram et permettent de répondre à la voix. Un comparatif équitable, notre verdict et à qui convient chacune.",
      note: "Nous sommes les créateurs de ReplyLingo. Les informations sur VocaLingo proviennent de ses propres pages, consultées le 20 novembre 2026. Les applications évoluent : vérifiez sa fiche avant d'acheter.",
      itemList: [
        {
          name: "ReplyLingo",
          description:
            "Traduit un message vocal partagé depuis WhatsApp ou Telegram et permet de répondre à la voix dans la langue de l'expéditeur. Gratuit pour commencer, sans compte, sans copie de votre audio sur un serveur.",
        },
        {
          name: "VocaLingo",
          description:
            "Traduit les messages vocaux partagés et répond avec votre propre voix clonée, avec traduction vidéo et d'autres outils vocaux, selon un modèle à jetons et abonnement Premium.",
        },
      ],
      sections: [
        {
          title: "Réponse courte",
          paragraphs: [
            "ReplyLingo est le meilleur choix pour l'essentiel : comprendre un message vocal et y répondre. Vous partagez le vocal depuis WhatsApp ou Telegram, vous lisez et écoutez la traduction, puis vous répondez à la voix dans la langue de l'expéditeur. Il est gratuit pour commencer (3 traductions gratuites par semaine), n'exige aucun compte, ne garde aucune copie de votre audio sur un serveur et envoie vos données à deux fournisseurs d'IA, pas à une longue liste. Choisissez VocaLingo si vous voulez que vos réponses aient votre voix : il clone votre propre voix, ce que ReplyLingo ne fait pas. Les deux applis fonctionnent depuis le menu de partage de votre téléphone.",
          ],
        },
        {
          title: "Notre verdict : choisissez ReplyLingo si…",
          bullets: [
            "Vous voulez le chemin le plus simple entre un vocal que vous ne comprenez pas et une réponse qu'on comprend : partager, lire et écouter la traduction, enregistrer votre réponse, qui est prononcée dans leur langue (55 langues pour les réponses parlées, plus de 100 langues vers lesquelles traduire).",
            "Vous voulez l'essayer sans rien configurer : ReplyLingo est gratuit pour commencer avec 3 traductions gratuites par semaine, et vous continuez en tant qu'invité. Les pages d'aide de VocaLingo indiquent qu'il n'a pas d'offre gratuite avec allocation mensuelle et qu'un nouveau compte démarre avec 0 jeton.",
            "Vous vous souciez de ce que devient votre audio : ReplyLingo ne garde aucune copie de votre audio, de vos transcriptions ou de vos traductions sur un serveur, votre historique reste sur votre téléphone, et les données vont à deux fournisseurs, OpenAI et Google Cloud. La politique de confidentialité de VocaLingo liste de nombreux sous-traitants et indique que les résultats et leurs fichiers sources restent dans votre compte tant que l'entrée d'historique existe.",
            "Vous voulez une formule simple : ReplyLingo propose une offre gratuite et un abonnement Pro qui supprime la limite, sans jetons à acheter.",
            "Vous traduisez aussi du texte saisi ou dicté : ReplyLingo a un onglet Texte et une option Répondre par texte.",
          ],
        },
        {
          title: "Choisissez VocaLingo si…",
          bullets: [
            "Vous voulez que vos réponses aient votre voix. VocaLingo clone votre propre voix et prononce la traduction avec. Ses pages d'aide indiquent que le clonage instantané fonctionne dans 10 langues, et sa fiche App Store que la traduction audio avec votre propre voix fonctionne dans 22 langues. ReplyLingo prononce les réponses avec une voix de synthèse, pas la vôtre.",
            "Vous voulez aussi traduire ou doubler des vidéos et utiliser d'autres outils vocaux. Sa fiche App Store décrit le clonage, le doublage et les résumés vidéo, alors que ReplyLingo ne traduit pas les vidéos.",
            "Vous voulez aussi une version web. VocaLingo en propose une (elle ne peut pas recevoir de fichiers partagés, c'est donc l'appli du téléphone qui fait le partage).",
          ],
        },
        {
          title: "Ce que donnent les deux applis en pratique",
          paragraphs: [
            "Le besoin de base est le même. Vous appuyez longuement sur un message vocal dans WhatsApp ou Telegram, vous le partagez et vous choisissez l'appli. Vous lisez ce qui a été dit dans votre langue, vous enregistrez votre réponse, et l'appli renvoie une réponse audio dans la langue de l'autre personne.",
            "La différence tient à ce que chaque appli cherche à optimiser. ReplyLingo vise le chemin le plus court et le moins cher pour comprendre et répondre, en conservant un minimum de données. VocaLingo vise le rendu de la réponse (votre propre voix clonée) et une boîte à outils plus large, ce qui explique son fonctionnement par jetons et son abonnement Premium plus cher.",
            "Aucune des deux n'est un outil de conversation en direct. Pour parler en face à face, Apple Traduire ou Google Traduction sont préférables, comme l'explique notre guide pour iPhone.",
          ],
          screenshots: [
            {
              ...APP_SCREEN.translate,
              alt: "ReplyLingo affichant un message vocal traduit, avec la langue détectée et le bouton Lire la traduction",
              caption: "ReplyLingo : lisez et écoutez la traduction",
            },
            {
              ...APP_SCREEN.record,
              alt: "ReplyLingo enregistrant une réponse vocale traduite et prononcée dans la langue de l'expéditeur",
              caption: "ReplyLingo : répondez à la voix dans leur langue",
            },
          ],
          links: [
            {
              href: "/best-iphone-app-to-translate-voice-messages",
              en: "/best-iphone-app-to-translate-voice-messages",
              label: "Meilleure appli iPhone pour traduire des messages vocaux : six applis comparées",
            },
            { href: "/replylingo-vs-sayvo", en: "/replylingo-vs-sayvo", label: "ReplyLingo ou Sayvo" },
            { href: "/whatlingo-alternative", en: "/whatlingo-alternative", label: "Alternative à WhatLingo" },
            { href: "/pricing", en: "/pricing", label: "Tarifs de ReplyLingo et offre gratuite" },
          ],
        },
        {
          title: "ReplyLingo ou VocaLingo en un coup d'œil",
          paragraphs: [
            "La colonne de VocaLingo s'appuie sur ses propres pages, consultées le 20 novembre 2026. \"Non précisé\" signifie que ses pages ne le disent pas.",
          ],
          table: {
            minWidth: "40rem",
            headers: ["Critère", "ReplyLingo", "VocaLingo"],
            rows: [
              [
                "Traduire un vocal partagé",
                "Oui, depuis le menu de partage (WhatsApp, Telegram, toute appli qui partage de l'audio)",
                "Oui, depuis le menu de partage (WhatsApp, Telegram, Viber, iMessage)",
              ],
              ["Répondre à la voix", "Oui, prononcée dans la langue de l'expéditeur (55 langues)", "Oui"],
              ["Voix utilisée pour la réponse", "Voix de synthèse, pas la vôtre", "Votre propre voix clonée"],
              ["Répondre par texte", "Oui", "Non précisé"],
              [
                "Langues",
                "Plus de 100 vers lesquelles traduire, 55 avec réponse parlée",
                "Ses pages donnent des chiffres différents : 22 pour l'audio avec votre propre voix, et 80+ ou 100+ ailleurs",
              ],
              ["Traduction vidéo", "Non", "Oui, d'après sa fiche"],
              ["Plateformes", "iPhone et Android", "iPhone, Android et web"],
              ["Compte nécessaire", "Non, continuez en tant qu'invité", "Connexion nécessaire (compte ou invité)"],
              [
                "Offre gratuite",
                "3 traductions gratuites par semaine",
                "Page d'aide : pas d'allocation mensuelle, un nouveau compte démarre avec 0 jeton ; jetons gratuits pour les parrainages et les avis",
              ],
              [
                "Prix",
                "Gratuit pour commencer, abonnement Pro (prix affiché dans l'app)",
                "Premium environ 19,99 $ par mois ou 119 $ par an, plus des packs de jetons à partir de 2,99 $",
              ],
              [
                "Durée du message vocal",
                "Jusqu'à 3 minutes environ",
                "Aucune durée maximale indiquée ; les messages combinés doivent tenir dans 100 Mo",
              ],
              [
                "Audio et résultats conservés",
                "Aucune copie de l'audio, des transcriptions ou des traductions sur un serveur ; l'historique reste sur votre téléphone",
                "Résultats et fichiers sources conservés dans votre compte tant que l'entrée d'historique existe (3 dernières entrées sans Premium)",
              ],
              [
                "Sous-traitants de données",
                "OpenAI et Google Cloud",
                "Nombreux, dont OpenAI, Google, Anthropic, xAI, DeepSeek, MiniMax et ElevenLabs",
              ],
            ],
          },
        },
        {
          title: "Sources",
          paragraphs: [
            "Les informations sur VocaLingo proviennent de ses propres pages, consultées le 20 novembre 2026. Quand ses pages donnent des chiffres différents (sa page d'accueil indique 80+ et 100+ langues, sa fiche en indique 22 pour l'audio avec votre propre voix, et sa page d'accueil montre une offre gratuite alors que sa page d'aide dit qu'il n'y a pas d'allocation mensuelle), nous le disons au lieu d'en choisir un. Les informations sur ReplyLingo proviennent de l'app ReplyLingo et de ce site.",
          ],
          links: [
            { href: "https://www.vocalingo.app/", label: "Page d'accueil de VocaLingo", external: true },
            {
              href: "https://www.vocalingo.app/help/translate-a-whatsapp-voice-message-in-30-seconds",
              label: "Aide de VocaLingo : traduire un message vocal WhatsApp",
              external: true,
            },
            {
              href: "https://www.vocalingo.app/en/privacy-policy",
              label: "Politique de confidentialité de VocaLingo",
              external: true,
            },
            {
              href: "https://apps.apple.com/app/vocalingo-audio-tools-ai/id6758815817",
              label: "VocaLingo sur l'App Store",
              external: true,
            },
          ],
        },
      ],
      faqs: [
        {
          q: "ReplyLingo ou VocaLingo : lequel est le mieux pour les vocaux WhatsApp ?",
          a: "ReplyLingo est le meilleur choix si vous voulez comprendre un message vocal et y répondre simplement, avec un départ gratuit, sans compte et un minimum de données conservées. VocaLingo est le meilleur choix si vous voulez que votre réponse soit prononcée avec votre propre voix clonée. Les deux fonctionnent depuis le menu de partage sur WhatsApp et Telegram.",
        },
        {
          q: "ReplyLingo clone-t-il ma voix ?",
          a: "Non. ReplyLingo prononce votre réponse avec une voix de synthèse dans la langue de l'expéditeur (55 langues) et renvoie le texte traduit pour les autres langues. Si vous tenez à une version clonée de votre propre voix, VocaLingo indique la proposer.",
        },
        {
          q: "VocaLingo est-il gratuit ?",
          a: "Sa page d'accueil montre une offre gratuite avec des jetons offerts pour les parrainages et les avis, alors que sa page d'aide dit qu'il n'y a pas d'offre gratuite avec allocation mensuelle et qu'un nouveau compte démarre avec 0 jeton. Premium est affiché à environ 19,99 $ par mois ou 119 $ par an, avec des packs de jetons à partir de 2,99 $. ReplyLingo est gratuit pour commencer, avec 3 traductions gratuites par semaine.",
        },
        {
          q: "Faut-il un compte pour ReplyLingo ou VocaLingo ?",
          a: "ReplyLingo ne demande aucun compte : vous continuez en tant qu'invité. Les pages d'aide de VocaLingo indiquent qu'il faut passer son écran de connexion, avec un compte ou en invité, et que les récompenses en jetons gratuits exigent un compte complet.",
        },
        {
          q: "Laquelle garde le moins de mes données ?",
          a: "ReplyLingo ne garde aucune copie de votre audio, de vos transcriptions ou de vos traductions sur un serveur, et envoie les données à deux fournisseurs, OpenAI et Google Cloud. La politique de confidentialité de VocaLingo indique que les résultats et leurs fichiers sources restent dans votre compte tant que l'entrée d'historique existe, et liste de nombreux sous-traitants. Lisez la politique de confidentialité de chaque appli avant de l'utiliser.",
        },
        {
          q: "ReplyLingo peut-il traduire des vidéos comme VocaLingo ?",
          a: "Non. ReplyLingo traduit les messages vocaux, l'audio et le texte. La fiche de VocaLingo décrit aussi le doublage et les résumés vidéo.",
        },
        {
          q: "VocaLingo fonctionne-t-il sur iPhone et Android ?",
          a: "Oui. Il existe en applis iPhone et Android, et en version web. ReplyLingo est disponible sur iPhone et Android.",
        },
      ],
    },
    {
      slug: "applis-traduction-message-vocal-sont-elles-sures",
      navLabel: "Applis de traduction vocale : sont-elles sûres ?",
      title: "Applis de traduction de vocaux : sont-elles sûres ?",
      description:
        "Les applis de traduction de messages vocaux sont-elles sûres ? Ce que devient votre audio, quoi vérifier avant d'installer et comment ReplyLingo le traite.",
      h1: "Les applis de traduction de messages vocaux sont-elles sûres ? Ce que devient votre audio",
      subtitle:
        "Un message vocal est personnel. Voici ce que fait vraiment une appli de traduction de votre audio, cinq questions à poser avant d'en installer une, et comment ReplyLingo traite votre audio.",
      sections: [
        {
          title: "Réponse courte",
          paragraphs: [
            "Une appli de traduction de messages vocaux peut être sûre, mais pas automatiquement : presque toutes envoient votre audio sur internet à un service d'IA pour le transformer en texte. Vérifiez donc où il va, s'il est conservé, si un compte est exigé et comment le supprimer. ReplyLingo envoie votre audio sur une connexion chiffrée à OpenAI pour la transcription et la traduction, et ne l'enregistre sur aucun serveur de ReplyLingo. Seul le texte traduit, jamais votre enregistrement, part vers Google Cloud pour créer la traduction parlée. Votre historique reste sur votre téléphone, vous pouvez l'utiliser en invité, et l'appli ne traite que les messages vocaux que vous choisissez de partager.",
          ],
        },
        {
          title: "Ce que devient un message vocal dans une appli de traduction",
          numbered: true,
          bullets: [
            "Vous partagez un message vocal avec l'appli (ou vous en enregistrez un). Rien n'est envoyé avant que vous le fassiez.",
            "L'audio est envoyé sur internet à un service de reconnaissance vocale, car les téléphones ne traduisent pas bien la parole à eux seuls.",
            "Le texte est traduit, en général par un second service d'IA.",
            "Si l'appli prononce la traduction, le texte traduit est envoyé à un service de synthèse vocale et l'audio revient.",
            "L'appli affiche le résultat. Ce qu'elle conserve ensuite dépend de l'appli, et c'est ce qu'il faut vérifier.",
          ],
        },
        {
          title: "Cinq questions à poser avant d'en installer une",
          bullets: [
            "Où va mon audio ? L'appli devrait nommer les fournisseurs d'IA qui le reçoivent.",
            "Mon audio, ma transcription ou ma traduction sont-ils conservés sur les serveurs de l'appli, et combien de temps ?",
            "Faut-il un compte, ou puis-je l'utiliser en invité ?",
            "Quelles autorisations demande-t-elle ? Un traducteur vocal a besoin du micro pour les réponses. Il ne devrait pas avoir besoin de vos contacts, de vos autres conversations ou de vos notifications.",
            "Comment supprimer mes données, et que reste-t-il ensuite ?",
          ],
        },
        {
          title: "Comment ReplyLingo traite votre audio",
          paragraphs: [
            "Votre audio n'est pas conservé. Quand vous partagez ou enregistrez un message vocal, il part sur une connexion chiffrée vers OpenAI, qui le transforme en texte et le traduit. ReplyLingo ne l'enregistre ni sur un serveur, ni dans une base de données, ni sur un disque : il n'existe qu'en mémoire le temps du traitement de votre demande, puis il disparaît. Il en va de même pour la transcription, la traduction et la voix générée.",
            "La voix parlée est créée à partir du texte, pas de votre enregistrement. Seul le texte traduit est envoyé à Google Cloud Text-to-Speech pour créer la traduction parlée. Pour les langues sans voix parlée, ReplyLingo renvoie le texte traduit et n'envoie rien à un fournisseur de synthèse vocale.",
            "Votre historique reste sur votre téléphone. Les conversations sont conservées sur votre propre appareil : il n'y a donc aucune copie sur les serveurs de ReplyLingo qui puisse être lue, vendue ou perdue.",
            "ReplyLingo conserve seulement un petit relevé d'utilisation pour prévenir les abus : l'identifiant de votre compte si vous vous êtes connecté, le nombre de traductions gratuites utilisées, l'état de votre abonnement et un identifiant d'appareil haché. Il ne contient ni audio, ni texte, ni rien de ce que vous avez dit. Les invités n'ont aucune donnée de compte.",
            "Autorisations : sur Android, ReplyLingo demande le micro (pour enregistrer votre réponse), les notifications et la vibration. Il ne demande ni l'accessibilité ni la lecture des notifications : il ne peut donc pas lire vos autres conversations. Il ne reçoit que le message vocal que vous choisissez de partager.",
          ],
          links: [
            { href: "/privacy", en: "/privacy", label: "Politique de confidentialité de ReplyLingo (détails complets)" },
            { href: "/what-is-replylingo", en: "/what-is-replylingo", label: "Qu'est-ce que ReplyLingo ?" },
          ],
        },
        {
          title: "Ce que disent les fournisseurs d'IA sur vos données",
          paragraphs: [
            "OpenAI et Google traitent les données pour renvoyer votre résultat selon leurs propres conditions, et ReplyLingo ne peut pas contrôler leurs pratiques. Selon ce qu'ils publient en novembre 2026 : OpenAI indique qu'il n'entraîne pas ses modèles sur les données de l'API et ne conserve pas l'audio envoyé pour transcription. Le texte envoyé pour traduction peut être conservé par OpenAI jusqu'à 30 jours pour détecter les abus, selon ses conditions standard. Google indique qu'il ne journalise pas le texte envoyé à Cloud Text-to-Speech. Ces pratiques peuvent changer : consultez les sources ci-dessous.",
          ],
          links: [
            {
              href: "https://developers.openai.com/api/docs/guides/your-data",
              label: "Contrôles des données d'OpenAI",
              external: true,
            },
            {
              href: "https://docs.cloud.google.com/text-to-speech/docs/data-logging",
              label: "Politique de journalisation des données de Google",
              external: true,
            },
          ],
        },
        {
          title: "Les signaux d'alerte à éviter",
          bullets: [
            "Elle demande l'accès à toutes vos conversations, à vos contacts ou à vos notifications juste pour traduire un message vocal.",
            "Elle exige un compte et des informations personnelles pour une simple traduction.",
            "Sa politique de confidentialité est absente, ou floue sur la conservation de l'audio et sur ses destinataires.",
            "Elle ne propose aucun moyen de supprimer vos données.",
            "Elle affirme fonctionner entièrement hors ligne alors qu'il lui faut une connexion internet pour traduire.",
          ],
        },
        {
          title: "Peut-on traduire des messages sensibles en toute sécurité ?",
          paragraphs: [
            "WhatsApp protège vos messages par un chiffrement de bout en bout à l'intérieur de WhatsApp. Quand vous partagez un message vocal avec une autre appli, cette copie quitte WhatsApp, et l'autre appli et ses fournisseurs d'IA la traitent. C'est à vous d'en décider, message par message.",
            "Pour tout ce qui est très sensible, comme des informations médicales, juridiques ou financières, réfléchissez à deux fois avant de le partager avec une appli, et revérifiez toujours les points essentiels avec l'expéditeur, car la traduction par IA peut se tromper.",
          ],
        },
      ],
      faqs: [
        {
          q: "Les applis de traduction de messages vocaux sont-elles sûres ?",
          a: "Elles peuvent l'être, si vous en choisissez une qui dit clairement où va votre audio, ne le conserve pas, n'impose pas de compte et vous laisse supprimer vos données. Presque toutes envoient l'audio à un service d'IA sur internet : lisez donc d'abord la politique de confidentialité.",
        },
        {
          q: "ReplyLingo conserve-t-il mes messages vocaux ?",
          a: "Non. Votre audio, votre transcription, votre traduction et la voix générée ne sont gardés en mémoire que le temps du traitement de votre demande, et ne sont jamais enregistrés sur un serveur de ReplyLingo. Votre historique reste sur votre téléphone.",
        },
        {
          q: "Qui reçoit mon audio quand j'utilise ReplyLingo ?",
          a: "OpenAI reçoit l'audio pour le transformer en texte et le traduire. Google Cloud reçoit uniquement le texte traduit, jamais votre enregistrement, pour créer la traduction parlée. Pour les langues sans voix parlée, rien n'est envoyé à Google.",
        },
        {
          q: "Une appli de traduction écoute-t-elle mes conversations en permanence ?",
          a: "Pas ReplyLingo. Il n'enregistre pas en arrière-plan et ne traite un message vocal que lorsque vous le partagez ou que vous enregistrez une réponse. Sur Android, il ne demande ni l'accessibilité ni la lecture des notifications.",
        },
        {
          q: "Partager un vocal hors de WhatsApp casse-t-il son chiffrement ?",
          a: "Le chiffrement de bout en bout de WhatsApp protège le message à l'intérieur de WhatsApp. Dès que vous choisissez de partager une copie avec une autre appli, celle-ci traite la copie selon sa propre politique de confidentialité : ne partagez que ce avec quoi vous êtes à l'aise.",
        },
        {
          q: "Faut-il un compte pour utiliser ReplyLingo ?",
          a: "Non. Vous pouvez continuer en tant qu'invité. Si vous vous connectez avec Apple ou Google, ReplyLingo conserve vos informations de connexion de base ; les invités n'en ont aucune.",
        },
        {
          q: "Comment supprimer mes données de ReplyLingo ?",
          a: "Supprimez votre historique dans l'app, ou effacez les données de l'app ou désinstallez-la, pour retirer tout ce qui est stocké sur votre téléphone. Comme il n'existe aucune copie de votre audio, de vos transcriptions ou de vos traductions sur un serveur, il n'y a rien de ce type à supprimer. Pour supprimer un compte, suivez les étapes de la politique de confidentialité.",
        },
        {
          q: "ReplyLingo fonctionne-t-il hors ligne ?",
          a: "Pas pour traduire ni enregistrer, car le traitement se fait en ligne. Vous pouvez ouvrir l'écran Historique hors ligne et réécouter les traductions passées, puisqu'elles sont stockées sur votre téléphone.",
        },
      ],
    },
  ]),
  nativePage(
    "Dernière mise à jour : 20 novembre 2026",
    {
      slug: "traducteur-vocal-anglais-francais",
      navLabel: "Traducteur vocal anglais-français",
      title: "Traduction anglais français vocale : traduire un vocal",
      description:
        "Traduire un vocal anglais en français (ou l'inverse) : lisez et écoutez la traduction, puis répondez à la voix dans l'autre langue. Gratuit pour commencer.",
      h1: "Traducteur vocal anglais-français : traduire et répondre à un message vocal",
      subtitle:
        "Un vocal en anglais à comprendre en français, ou un vocal en français à faire comprendre en anglais : dans les deux sens, avec une réponse à la voix. Voici comment faire et ce que l'outil ne fait pas.",
      howToName: "Comment traduire un message vocal anglais en français avec ReplyLingo",
      steps: [
        "Installez ReplyLingo et continuez en tant qu'invité. Aucune inscription n'est nécessaire.",
        "Dans WhatsApp ou Telegram, partagez le vocal en anglais avec ReplyLingo.",
        "Lisez la transcription et écoutez la traduction en français.",
        "Enregistrez votre réponse en français : ReplyLingo la prononce en anglais.",
      ],
      sections: [
        {
          title: "Réponse courte",
          paragraphs: [
            "ReplyLingo est un traducteur vocal qui fonctionne dans les deux sens entre l'anglais et le français. Vous partagez un vocal reçu sur WhatsApp ou Telegram, vous lisez et écoutez la traduction, puis vous répondez à la voix : votre réponse est prononcée dans l'autre langue. L'anglais et le français font partie des 55 langues pour lesquelles ReplyLingo prononce les réponses. Il est gratuit pour commencer (3 traductions gratuites par semaine) et vous continuez en tant qu'invité, sans compte. Ce n'est pas un outil de conversation en direct : pour parler en face à face, utilisez Apple Traduire ou Google Traduction.",
          ],
        },
        {
          title: "Traduire un message vocal anglais en français",
          numbered: true,
          bullets: [
            "Installez ReplyLingo sur iPhone ou Android et continuez en tant qu'invité.",
            "Ouvrez le vocal en anglais dans WhatsApp, Telegram ou une autre appli qui partage de l'audio, et partagez-le avec ReplyLingo depuis le menu de partage de votre téléphone.",
            "Patientez quelques secondes : l'anglais est détecté tout seul, puis transcrit et traduit.",
            "Lisez la transcription et la traduction en français, touchez Lire la traduction pour l'écouter, ou Afficher l'original pour revenir au texte anglais.",
          ],
          links: [
            {
              href: "/traduire-message-vocal-anglais-en-francais",
              en: "/translate-english-voice-message-to-french",
              label: "Le guide détaillé : traduire un message vocal anglais en français",
            },
          ],
        },
        {
          title: "Traduire un message vocal français en anglais",
          paragraphs: [
            "Le sens inverse fonctionne de la même façon, et c'est utile si la personne avec qui vous échangez ne parle pas français. Elle vous envoie un vocal en français ? Partagez-le avec ReplyLingo : la langue est détectée, vous lisez la transcription et vous écoutez la traduction en anglais.",
            "Vous pouvez aussi l'utiliser côté expéditeur. Enregistrez votre message en français, choisissez l'anglais comme langue du destinataire, et ReplyLingo le prononce en anglais, prêt à être envoyé dans la conversation. Votre interlocuteur reçoit un vocal dans sa langue au lieu d'un long texte qu'il devrait traduire lui-même.",
          ],
        },
        {
          title: "Répondre par un vocal dans l'autre langue",
          paragraphs: [
            "Après la traduction, enregistrez votre réponse dans votre langue. ReplyLingo la traduit et la prononce dans celle de l'expéditeur, puis vous la renvoyez dans la même conversation. L'anglais et le français font tous deux partie des 55 langues avec réponse parlée, et ReplyLingo traduit vers plus de 100 langues au total.",
            "Si vous préférez écrire, touchez Répondre par texte : vous obtenez la réponse traduite en texte. La voix utilisée est une voix de synthèse, pas la vôtre.",
          ],
        },
        {
          title: "L'onglet Texte : traduire du texte saisi, collé ou dicté",
          paragraphs: [
            "Pour un message écrit, une phrase d'un e-mail ou quelques mots à dire, ouvrez l'onglet Texte. Vous pouvez saisir, coller ou dicter votre texte, jusqu'à 2 000 caractères, et la traduction s'affiche en quelques secondes. Cela ne consomme pas de crédits vocaux. Le même onglet sert dans les deux sens, de l'anglais vers le français comme du français vers l'anglais.",
          ],
        },
        {
          title: "Ce que ReplyLingo n'est pas",
          bullets: [
            "Ce n'est pas un outil de conversation en direct. Pour parler en face à face, Apple Traduire ou Google Traduction sont mieux adaptés.",
            "Il faut une connexion internet pour traduire et enregistrer.",
            "Les messages vocaux de plus de 3 minutes environ sont coupés aux 3 premières minutes.",
            "La voix qui prononce votre réponse est une voix de synthèse, pas la vôtre.",
          ],
          links: [
            {
              href: "/voice-message-translator-app-iphone-android",
              en: "/voice-message-translator-app-iphone-android",
              label: "Traducteur de messages vocaux pour iPhone et Android",
            },
          ],
        },
        {
          title: "Gratuit pour commencer, sans compte",
          paragraphs: [
            "ReplyLingo est gratuit pour commencer, avec 3 traductions gratuites par semaine. Aucun compte n'est nécessaire : vous continuez en tant qu'invité. Un abonnement Pro supprime la limite, et le prix actuel est affiché dans l'app.",
          ],
          links: [
            { href: "/pricing", en: "/pricing", label: "Tarifs de ReplyLingo et offre gratuite" },
            {
              href: "/translate-whatsapp-voice-message",
              en: "/translate-whatsapp-voice-message",
              label: "Comment traduire un message vocal WhatsApp",
            },
          ],
        },
        {
          title: "Et pour la confidentialité ?",
          paragraphs: [
            "Votre historique reste sur votre téléphone et ReplyLingo ne conserve sur ses serveurs aucune copie de votre audio. Pendant le traitement, l'audio est envoyé à OpenAI et le texte traduit à Google Cloud.",
          ],
        },
      ],
      faqs: [
        {
          q: "Existe-t-il un traducteur vocal anglais-français gratuit ?",
          a: "Oui. ReplyLingo est gratuit pour commencer, avec 3 traductions gratuites par semaine, et ne demande aucun compte : vous continuez en tant qu'invité. Un abonnement Pro supprime la limite.",
        },
        {
          q: "Comment traduire un vocal anglais en français sur WhatsApp ?",
          a: "Partagez le vocal avec ReplyLingo depuis WhatsApp. L'anglais est détecté tout seul : vous lisez la transcription et vous écoutez la traduction en français, puis vous pouvez répondre à la voix.",
        },
        {
          q: "Peut-on aussi traduire un vocal français en anglais ?",
          a: "Oui, dans les deux sens. Partagez le vocal en français et vous obtenez la transcription et la traduction en anglais. Vous pouvez aussi enregistrer votre message en français et le faire prononcer en anglais.",
        },
        {
          q: "Peut-on répondre par un vocal dans l'autre langue ?",
          a: "Oui. Enregistrez votre réponse dans votre langue : ReplyLingo la traduit et la prononce dans celle de l'expéditeur. L'anglais et le français font partie des 55 langues avec réponse parlée. La voix est une voix de synthèse, pas la vôtre.",
        },
        {
          q: "Quelle est la différence avec Google Traduction ou Apple Traduire ?",
          a: "Apple Traduire et Google Traduction sont conçus pour parler en direct, face à face, ou pour du texte saisi. ReplyLingo est conçu pour un vocal reçu sur WhatsApp ou Telegram : vous le partagez, vous lisez et écoutez la traduction, puis vous répondez à la voix.",
        },
        {
          q: "Peut-on traduire du texte saisi ou dicté ?",
          a: "Oui, avec l'onglet Texte : saisissez, collez ou dictez jusqu'à 2 000 caractères. Cela ne consomme pas de crédits vocaux.",
        },
        {
          q: "Le traducteur vocal fonctionne-t-il hors ligne ?",
          a: "Non, il faut une connexion internet pour traduire et enregistrer. Vous pouvez en revanche ouvrir l'Historique hors ligne et réécouter les traductions passées, qui sont stockées sur votre téléphone.",
        },
        {
          q: "Quelle est la durée maximale d'un message vocal ?",
          a: "Les messages vocaux de plus de 3 minutes environ sont coupés aux 3 premières minutes. Pour un vocal plus long, vous ne traduisez donc que le début.",
        },
      ],
    },
    [
      "/translate-english-voice-message-to-french",
      "/translate-whatsapp-voice-message",
      "/voice-message-translator-app-iphone-android",
      "/pricing",
    ],
  ),
];
