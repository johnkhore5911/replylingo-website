import type { LocalizedPage } from "../types";
import { appPages, type AppsBundle } from "./apps";

// Batch 8 (français) : Snapchat, Discord, LINE et WeChat. Rédigées nativement.
// Libellés de l'app (« Partager », « Afficher l'original », « Enregistrer ») : ReplyLingo-Mobile/src/locales/fr/common.json.

const B: AppsBundle = {
  lang: "fr",
  updated: "Mis à jour en novembre 2026",
  note: "D'après l'aide publique et les guides consultés en novembre 2026. Les menus changent d'une version à l'autre : vérifiez dans votre propre appli.",
  howToName: (n) => `Comment traduire un message vocal ${n} avec ReplyLingo`,
  howToSteps: (n) => [
    "Installez ReplyLingo depuis l'App Store ou Google Play et continuez en invité.",
    `Demandez à la personne de renvoyer le message en vocal WhatsApp ou Telegram, ou écoutez-le dans ${n} à fort volume et enregistrez-le avec le dictaphone du téléphone.`,
    "Ouvrez le message ou l'enregistrement, touchez Partager et choisissez ReplyLingo.",
    "Lisez la transcription, touchez Afficher l'original pour voir le texte dans la langue parlée et écoutez la traduction dans votre langue.",
    "Touchez Enregistrer, dites votre réponse dans votre langue, écoutez l'aperçu traduit et envoyez-le avec le menu de partage.",
  ],
  shortTitle: "Réponse courte",
  ownTitle: (n) => `Ce que fait ${n} avec les messages vocaux`,
  stepsTitle: "Étapes",
  routeA: {
    heading: "Le plus simple : demander un renvoi",
    items: [
      "Demandez à la personne d'envoyer le même message en vocal WhatsApp ou Telegram, ou en fichier audio.",
      "Appuyez longuement sur le vocal là-bas, touchez Partager et choisissez ReplyLingo.",
      "ReplyLingo détecte la langue, transcrit le message et lit la traduction.",
    ],
  },
  routeB: (n) => ({
    heading: "Sinon : l'enregistrer pendant qu'il passe",
    items: [
      `Ouvrez la conversation ${n} et lancez le vocal à fort volume, dans une pièce calme.`,
      "Enregistrez-le avec Dictaphone sur iPhone, ou avec l'appli d'enregistrement de votre Android (par exemple Google Recorder ou Dictaphone Samsung).",
      "Ouvrez l'enregistrement, touchez Partager et choisissez ReplyLingo.",
      "Lisez la transcription, touchez Afficher l'original pour voir le texte dans la langue parlée et écoutez la traduction.",
    ],
  }),
  limitsTitle: "Ce qui marche moins bien",
  limits: [
    "Un enregistrement fait au haut-parleur capte aussi le bruit de la pièce et perd en précision. Les noms, les chiffres et les adresses sont les premiers à se tromper : vérifiez-les auprès de l'expéditeur.",
    "ReplyLingo donne les meilleurs résultats sur des vocaux d'environ trois minutes. Au-delà, les trois premières minutes sont traduites.",
    "La traduction parlée est une voix de synthèse, pas la voix de l'expéditeur ni la vôtre.",
    "N'enregistrez que des conversations auxquelles vous participez et gardez privés les vocaux des autres.",
  ],
  replyTitle: "Répondre dans sa langue",
  reply: (n) =>
    `Touchez Enregistrer dans ReplyLingo, choisissez la langue de votre correspondant et dites votre réponse dans la vôtre. ReplyLingo la traduit et la dit dans sa langue (réponse parlée dans 55 langues, texte pour les autres). Écoutez l'aperçu, puis envoyez l'audio avec le menu de partage vers l'appli que vous utilisez ensemble ; WhatsApp et Telegram l'acceptent, ${n} peut ne pas l'accepter, vérifiez donc d'abord.`,
  shortTail:
    "ReplyLingo détecte ensuite la langue, transcrit l'audio et lit la traduction à voix haute en quelques secondes, dans plus de 100 langues, et vous pouvez répondre à l'oral dans 55 d'entre elles.",
  faqsGeneric: [
    {
      q: "Est-ce que ça marche sur iPhone et sur Android ?",
      a: "Oui. ReplyLingo est sur l'App Store et Google Play, et le renvoi comme l'enregistrement fonctionnent sur les deux.",
    },
    {
      q: "Quelles langues sont prises en charge ?",
      a: "ReplyLingo traduit entre plus de 100 langues et détecte seul la langue du message. La réponse parlée existe dans 55 d'entre elles ; pour les autres, vous obtenez le texte traduit.",
    },
    {
      q: "Est-ce gratuit pour commencer ?",
      a: "Oui. Vous démarrez avec 3 crédits gratuits, sans carte bancaire. Un vocal partagé coûte un demi-crédit et une réponse enregistrée un crédit ; l'abonnement Pro lève la limite.",
    },
  ],
  waLabel: "Comment traduire un message vocal WhatsApp",
  replyLabel: "Répondre à un message vocal dans une autre langue",
  howLabel: "Comment traduire un message vocal",
  waSlug: "traduire-message-vocal-whatsapp",
  replySlug: "repondre-message-vocal-autre-langue",
  howSlug: "comment-traduire-un-message-vocal",
  apps: {
    snapchat: {
      name: "Snapchat",
      slug: "traduire-message-vocal-snapchat",
      navLabel: "Comment traduire un vocal Snapchat",
      title: "Traduire un message vocal Snapchat — ReplyLingo",
      description:
        "Snapchat ne traduit pas les notes vocales du chat. Ce que propose l'appli et comment traduire un vocal Snapchat avec ReplyLingo sur iPhone ou Android.",
      h1: "Comment traduire un message vocal Snapchat",
      subtitle:
        "Sur Snapchat, on peut envoyer des notes vocales dans une conversation, mais nous n'avons trouvé aucun moyen de les traduire dans l'appli. Voici ce qui marche aujourd'hui.",
      short:
        "Oui, avec un détour. Snapchat ne traduit pas les notes vocales et nous n'avons pas pu confirmer de bouton pour enregistrer ou partager une note reçue : ReplyLingo a donc besoin que l'audio lui arrive sous forme de fichier. Demandez un renvoi en vocal WhatsApp ou Telegram, ou enregistrez la note avec le dictaphone du téléphone pendant qu'elle passe et partagez l'enregistrement avec ReplyLingo.",
      own: [
        "Envoi : on peut enregistrer et envoyer une note vocale dans une conversation Snapchat, et l'autre personne l'écoute sur place.",
        "Traduction et transcription : dans les sources consultées, nous n'avons trouvé aucune option pour traduire ou transcrire les notes vocales du chat.",
        "Enregistrer ou partager : nous n'avons pas pu confirmer d'option pour enregistrer, télécharger ou partager une note reçue. Les outils en ligne qui prétendent extraire l'audio de Snapchat ne sont pas des fonctions de l'appli et nous ne les recommandons pas.",
      ],
      faqs: [
        {
          q: "Snapchat peut-il traduire une note vocale ?",
          a: "À notre connaissance, non. Les notes vocales du chat se lisent comme de l'audio et nous n'avons trouvé ni traduction ni transcription intégrées. ReplyLingo peut la traduire dès que l'audio lui arrive en fichier.",
        },
        {
          q: "Puis-je enregistrer une note vocale Snapchat pour la partager ?",
          a: "Nous n'avons pas pu confirmer de moyen intégré pour l'enregistrer ou la partager. Demandez un renvoi par WhatsApp ou Telegram, ou enregistrez-la pendant qu'elle passe.",
        },
      ],
    },
    discord: {
      name: "Discord",
      slug: "traduire-message-vocal-discord",
      navLabel: "Comment traduire un vocal Discord",
      title: "Traduire un message vocal Discord — ReplyLingo",
      description:
        "Les messages vocaux Discord n'ont pas de bouton traduire. Ce que propose Discord et comment traduire un vocal Discord avec ReplyLingo.",
      h1: "Comment traduire un message vocal Discord",
      subtitle:
        "Les messages vocaux Discord se lisent dans le salon ou le message privé, mais il n'y a pas de bouton traduire. Voici ce que fait Discord et comment obtenir une traduction.",
      short:
        "Oui, avec un détour. Discord ne traduit pas les messages vocaux et, pour autant que nous ayons pu le confirmer, l'appli mobile n'a pas de bouton intégré pour les télécharger : demandez un renvoi en vocal WhatsApp ou Telegram ou en fichier audio, ou enregistrez le message avec le dictaphone du téléphone pendant qu'il passe et partagez l'enregistrement avec ReplyLingo.",
      own: [
        "Envoi : Discord propose des messages vocaux, enregistrés avec le bouton du micro à côté de la zone de texte, que les autres écoutent dans le salon.",
        "Traduction : nous n'avons trouvé aucune fonction de traduction ou de transcription pour les messages vocaux Discord.",
        "Enregistrer : sur le forum d'aide de Discord, des utilisateurs réclament une option de téléchargement, et des guides en ligne sortent le fichier avec les outils de développement du navigateur. Ce n'est pas une fonction officielle et nous ne la recommandons pas. Un fichier audio joint à un message est différent : il se télécharge et se partage comme n'importe quelle pièce jointe.",
      ],
      faqs: [
        {
          q: "Discord peut-il traduire les messages vocaux ?",
          a: "À notre connaissance, non. Discord lit l'audio mais ne propose ni traduction ni texte pour les messages vocaux. ReplyLingo le traduit dès que l'audio lui arrive en fichier.",
        },
        {
          q: "Comment amener un vocal Discord dans ReplyLingo ?",
          a: "Demandez un nouvel envoi en vocal WhatsApp ou Telegram ou en fichier audio joint, ou enregistrez-le pendant qu'il passe. Partagez-le ensuite avec ReplyLingo.",
        },
      ],
    },
    line: {
      name: "LINE",
      slug: "traduire-message-vocal-line",
      navLabel: "Comment traduire un vocal LINE",
      title: "Traduire un message vocal LINE — ReplyLingo",
      description:
        "LINE n'a pas de bouton pour traduire les messages vocaux. Ce que propose LINE et comment traduire un vocal LINE avec ReplyLingo sur iPhone ou Android.",
      h1: "Comment traduire un message vocal LINE",
      subtitle:
        "Les messages vocaux LINE sont très utilisés au Japon, à Taïwan et en Thaïlande, mais nous n'avons trouvé aucune traduction intégrée. Voici comment en obtenir une.",
      short:
        "Oui. LINE ne traduit pas les messages vocaux ; certains guides décrivent un enregistrement via Keep (appui long sur le message, Keep, puis enregistrer sur l'appareil), et si votre version affiche cette option, vous pouvez partager le fichier enregistré avec ReplyLingo. Sinon, demandez un renvoi en vocal WhatsApp ou Telegram, ou enregistrez le message avec le dictaphone du téléphone pendant qu'il passe.",
      own: [
        "Envoi : on enregistre un message vocal avec le bouton du micro dans une conversation LINE et l'autre personne l'écoute sur place.",
        "Traduction et transcription : nous n'avons trouvé dans l'aide de LINE aucune option pour traduire ou transcrire les messages vocaux reçus.",
        "Enregistrer : des guides décrivent un appui long sur le message, Keep, puis Enregistrer sur l'appareil, ou un enregistrement depuis LINE sur ordinateur. Nous n'avons pas pu le confirmer dans l'aide de LINE et les menus changent d'une version à l'autre : essayez dans votre appli avant d'y compter.",
      ],
      faqs: [
        {
          q: "LINE peut-il traduire les messages vocaux ?",
          a: "À notre connaissance, non. LINE lit les messages vocaux, mais nous n'avons trouvé ni traduction ni texte pour ceux que vous recevez. Partagez l'audio avec ReplyLingo pour le lire et l'écouter dans votre langue.",
        },
        {
          q: "Puis-je enregistrer un vocal LINE sur mon téléphone ?",
          a: "Des guides parlent de Keep puis d'Enregistrer sur l'appareil, mais nous n'avons pas pu le confirmer dans l'aide de LINE. Si l'option n'apparaît pas, demandez un renvoi ou enregistrez le message pendant qu'il passe.",
        },
      ],
    },
    wechat: {
      name: "WeChat",
      slug: "traduire-message-vocal-wechat",
      navLabel: "Comment traduire un vocal WeChat",
      title: "Traduire un message vocal WeChat — ReplyLingo",
      description:
        "WeChat peut convertir un vocal en texte mais pas le traduire. Ce que propose WeChat et comment traduire un vocal WeChat avec ReplyLingo.",
      h1: "Comment traduire un message vocal WeChat",
      subtitle:
        "WeChat sait convertir un message vocal en texte, mais dans une seule langue et sans le traduire. Voici ce qu'il propose et comment obtenir une traduction.",
      short:
        "Oui, avec un détour. WeChat ne traduit pas les messages vocaux et nous n'avons pas pu confirmer de moyen officiel d'enregistrer un vocal reçu en fichier audio : demandez un renvoi en vocal WhatsApp ou Telegram, ou enregistrez le message avec le dictaphone du téléphone pendant qu'il passe et partagez l'enregistrement avec ReplyLingo.",
      own: [
        "Voix vers texte : le centre d'aide de WeChat décrit la conversion d'un message vocal en texte pendant l'enregistrement, dans la langue définie sur votre compte. C'est de la reconnaissance vocale dans une langue, pas une traduction.",
        "Messages reçus : des guides mentionnent une option de conversion en texte sur les vocaux reçus, mais nous n'avons pas pu la confirmer dans l'aide de WeChat, et le texte reste dans la langue parlée.",
        "Enregistrer : nous n'avons pas pu confirmer de moyen officiel d'enregistrer un vocal reçu en fichier. Des guides citent des formats comme AMR ou SILK, que beaucoup d'applis n'ouvrent pas : une raison de plus de passer par un renvoi ou un enregistrement.",
      ],
      faqs: [
        {
          q: "WeChat peut-il traduire un message vocal ?",
          a: "À notre connaissance, non. L'aide de WeChat décrit la conversion d'un vocal en texte dans la langue de votre compte. ReplyLingo le traduit dans votre langue et le lit à voix haute.",
        },
        {
          q: "Puis-je enregistrer un vocal WeChat ?",
          a: "Nous n'avons pas pu confirmer de moyen officiel d'enregistrer un vocal reçu. Demandez un renvoi par WhatsApp ou Telegram, ou enregistrez-le pendant qu'il passe.",
        },
      ],
    },
  },
};

export const frBatch8: LocalizedPage[] = appPages(B);
