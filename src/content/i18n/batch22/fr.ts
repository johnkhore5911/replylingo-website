import { page22 } from "./build";

const updated = "Dernière mise à jour : 5 décembre 2026";
const processing =
  "Groq transcrit l'audio (OpenAI en secours), OpenAI traduit, et la voix est générée par Google Cloud ou ElevenLabs. ReplyLingo n'en garde pas de copie.";
const headers = ["Option", "Comment le vocal arrive", "Traduction", "Réponse parlée", "Gratuit"];
const vocalingo = ["VocaLingo", "Partage, envoi de fichier ou enregistrement", "Oui, plus de 100 langues selon sa page", "Oui, voix clonée", "Jetons gratuits et Premium"];
const voiser = ["Voiser", "Partage, envoi de fichier ou lien", "Transcription traduite en plus de 120 langues", "Non indiqué", "Minutes d'essai puis PRO"];
const google = ["Google Traduction", "Import d'un vocal non indiqué", "Oui, texte et conversation", "Non pour un vocal reçu", "Gratuit"];
const note = "Autres applis : leurs propres pages, lues entre le 18 et le 27 novembre 2026. « Non indiqué » signifie que la page ne le dit pas.";

export const frB22 = [
  page22({
    slug: "meilleure-appli-traduire-message-vocal-telegram",
    navLabel: "Meilleure appli pour traduire un vocal Telegram",
    title: "Meilleure appli pour traduire un message vocal Telegram",
    description: "Quelle appli traduit les vocaux Telegram ? ReplyLingo, Sayvo, VocaLingo, Voiser et Google Traduction comparés honnêtement.",
    h1: "La meilleure appli pour traduire un message vocal Telegram",
    subtitle: "Un vocal Telegram que vous ne comprenez pas ? Voici quelle appli sert à quoi.",
    updated,
    short: [
      "La réponse courte",
      "Pour traduire un vocal Telegram et répondre à voix haute, utilisez ReplyLingo (iPhone et Android) : partagez le message à l'appli, lisez-le et écoutez-le dans votre langue, puis enregistrez une réponse dite dans la langue de votre interlocuteur. Démarrer est gratuit, sans compte. Sayvo convient si la lecture suffit, VocaLingo pour une voix clonée. ReplyLingo est notre appli.",
    ],
    compare: {
      title: "Les applis côte à côte",
      note,
      headers,
      rows: [
        ["ReplyLingo", "Menu Partager", "Plus de 100 langues, texte et voix", "Oui, voix de synthèse", "Gratuit pour commencer"],
        ["Sayvo", "Partage ou ouverture de fichier", "Oui, texte à côté de la transcription", "Non indiqué", "Avec limites quotidiennes"],
        vocalingo,
        voiser,
        google,
      ],
    },
    picks: [
      "Laquelle choisir ?",
      [
        "Comprendre et répondre à voix haute : ReplyLingo.",
        "Lire rapidement une traduction : Sayvo.",
        "Écouter la traduction avec une voix clonée : VocaLingo.",
        "Longs enregistrements en transcription : Voiser.",
        "Messages écrits : la traduction de Telegram.",
      ],
    ],
    steps: [
      "Comment traduire un message vocal Telegram",
      [
        "Installez ReplyLingo depuis l'App Store ou Google Play et touchez Continuer en tant qu'invité.",
        "Dans Telegram, maintenez le vocal et choisissez Partager ou Transférer. Si seuls des chats Telegram apparaissent, enregistrez le fichier et partagez-le depuis Fichiers.",
        "Choisissez ReplyLingo.",
        "Lisez et écoutez la traduction. Afficher l'original montre le texte dans la langue parlée.",
        "Enregistrez votre réponse dans votre langue, vérifiez-la et envoyez-la dans le chat.",
      ],
    ],
    checks: ["Avant de vous fier à la traduction", [processing, "Vérifiez noms, chiffres, dates et adresses auprès de l'expéditeur."]],
    links: [{ href: "/fr/traduire-message-vocal-telegram", label: "Guide pas à pas pour Telegram" }],
    faqs: [
      { q: "Y a-t-il une appli pour traduire les vocaux Telegram ?", a: "Oui. ReplyLingo, Sayvo et VocaLingo acceptent un vocal partagé. ReplyLingo lit la traduction à voix haute et permet de répondre avec la voix." },
      { q: "Faut-il un bot Telegram ?", a: "Non. ReplyLingo est une appli du téléphone qui passe par le menu Partager." },
      { q: "Est-ce gratuit ?", a: "Démarrer est gratuit, sans compte ni moyen de paiement." },
    ],
    related: ["traduire-message-vocal-telegram", "meilleure-appli-traduire-message-vocal-messenger", "application-gratuite-traduire-message-vocal", "meilleure-app-traduire-message-vocal-whatsapp"],
    relatedEn: [],
  }),
  page22({
    slug: "meilleure-appli-traduire-message-vocal-messenger",
    navLabel: "Meilleure appli pour traduire un vocal Messenger",
    title: "Meilleure appli pour traduire un message vocal Messenger",
    description: "Quelle appli traduit les vocaux Messenger ? Ce que Messenger fait lui-même, comment sortir l'audio et cinq options comparées.",
    h1: "La meilleure appli pour traduire un message vocal Messenger",
    subtitle: "Messenger transcrit un vocal mais ne le traduit pas. Voici quelle appli aide et l'étape à ne pas sauter.",
    updated,
    short: [
      "La réponse courte",
      "Pour comprendre un vocal Messenger dans votre langue et répondre à voix haute, utilisez ReplyLingo (iPhone et Android). L'aide de Messenger ne décrit aucun moyen de partager un vocal reçu vers une autre appli : demandez un renvoi par WhatsApp ou Telegram, ou enregistrez-le pendant la lecture, puis partagez cet audio à ReplyLingo. Démarrer est gratuit, sans compte. ReplyLingo est notre appli.",
    ],
    compare: {
      title: "Les options côte à côte",
      note: "Messenger : son Centre d'aide, octobre 2026. " + note,
      headers,
      rows: [
        ["ReplyLingo", "Renvoi par WhatsApp ou Telegram, ou enregistrement partagé", "Plus de 100 langues, texte et voix", "Oui, voix de synthèse", "Gratuit pour commencer"],
        ["Messenger", "Dans la discussion (transcription)", "Transcription seulement, dans la langue parlée", "Non", "Gratuit"],
        vocalingo,
        voiser,
        google,
      ],
    },
    picks: [
      "Laquelle choisir ?",
      [
        "Traduire et répondre à voix haute : ReplyLingo.",
        "Un vocal court : transcrivez dans Messenger puis collez le texte dans Google Traduction.",
        "Écouter la traduction avec une voix clonée, si vous avez le fichier : VocaLingo.",
        "Longs enregistrements à relire : Voiser.",
      ],
    ],
    steps: [
      "Comment traduire un message vocal Messenger",
      [
        "Installez ReplyLingo depuis l'App Store ou Google Play et touchez Continuer en tant qu'invité.",
        "Demandez un renvoi par WhatsApp ou Telegram, ou enregistrez le vocal avec le dictaphone pendant sa lecture, au calme.",
        "Appuyez sur Partager sur ce message ou cet enregistrement et choisissez ReplyLingo.",
        "Lisez et écoutez la traduction.",
        "Enregistrez votre réponse dans votre langue, vérifiez-la et partagez le vocal traduit.",
      ],
    ],
    checks: [
      "Avant de vous fier à la traduction",
      [
        "Un enregistrement depuis le haut-parleur capte du bruit et réduit la précision.",
        "Meta indique qu'un vocal transcrit dans Messenger est partagé avec Meta, y compris dans les discussions chiffrées de bout en bout.",
        processing,
        "N'enregistrez que des conversations auxquelles vous participez et vérifiez noms, chiffres et dates.",
      ],
    ],
    links: [{ href: "/fr/traduire-message-vocal-messenger", label: "Guide pas à pas pour Messenger" }],
    faqs: [
      { q: "Y a-t-il une appli pour traduire les vocaux Messenger ?", a: "Oui. ReplyLingo les traduit dès que l'audio arrive dans l'appli, renvoyé par WhatsApp ou Telegram ou enregistré pendant la lecture." },
      { q: "Messenger traduit-il les vocaux ?", a: "Non. Il peut les transcrire dans la langue parlée, sans les traduire." },
      { q: "Est-ce gratuit ?", a: "Démarrer est gratuit, sans compte ni moyen de paiement." },
    ],
    related: ["traduire-message-vocal-messenger", "meilleure-appli-traduire-message-vocal-telegram", "meilleure-appli-traduire-message-vocal-instagram", "application-gratuite-traduire-message-vocal"],
    relatedEn: [],
  }),
];
