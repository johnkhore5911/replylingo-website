import { page24 } from "./build";

export const frB24 = [
  page24({
    slug: "enregistrer-message-vocal-whatsapp",
    enPath: "/save-whatsapp-voice-message",
    navLabel: "Comment enregistrer un vocal WhatsApp",
    title: "Enregistrer un message vocal WhatsApp (ou s’en passer)",
    description: "Comment garder un vocal WhatsApp en fichier, ce que propose l’aide de WhatsApp et la voie rapide pour le comprendre : le partager avec une appli.",
    h1: "Comment enregistrer un message vocal WhatsApp",
    subtitle: "Vous voulez l’audio en fichier, ou simplement comprendre ce qu’il dit. Voici les deux voies.",
    updated: "Dernière mise à jour : 7 décembre 2026",
    short: [
      "La réponse courte",
      "L’aide de WhatsApp décrit deux façons de sortir un vocal de l’appli : le transférer par e-mail ou exporter la discussion avec les médias. Elle ne décrit pas de bouton « Enregistrer dans Fichiers » pour un seul vocal, et les messages vocaux WhatsApp sont souvent des fichiers .opus que tous les lecteurs n’ouvrent pas. Si vous voulez surtout comprendre le vocal, inutile de l’enregistrer : maintenez-le appuyé, touchez Partager et choisissez ReplyLingo (iPhone et Android), qui affiche la transcription, la traduit et la lit à voix haute.",
    ],
    picks: [
      "Garder l’audio en fichier",
      [
        "Transférez le vocal vers votre propre adresse e-mail : ouvrez le message, touchez Transférer et choisissez l’e-mail.",
        "Exportez la discussion avec les médias : sur iPhone, touchez le nom du contact ou du groupe puis Exporter la discussion ; sur Android, Plus d’options, Plus, Exporter la discussion. Choisissez d’inclure les médias et envoyez l’export vers Fichiers, l’e-mail ou une autre appli.",
        "Lisez le fichier avec une appli compatible avec l’audio .opus, car les messages vocaux WhatsApp sont souvent enregistrés dans ce format.",
        "Les messages envoyés en vue unique ne peuvent pas être transférés, enregistrés ni partagés.",
      ],
    ],
    steps: [
      "Comprendre un vocal WhatsApp sans l’enregistrer",
      [
        "Installez ReplyLingo depuis l’App Store ou Google Play et touchez Continuer en tant qu’invité.",
        "Dans WhatsApp, maintenez le vocal appuyé puis touchez Partager.",
        "Choisissez ReplyLingo dans le menu de partage.",
        "Lisez la transcription et écoutez la traduction dans votre langue.",
        "Enregistrez votre réponse dans votre langue, vérifiez l’aperçu et partagez-la dans la discussion.",
      ],
    ],
    checks: [
      "Avant de vous fier à la traduction",
      [
        "Le bruit, l’argot et le débit rapide réduisent la précision.",
        "Groq transcrit l’audio (OpenAI en secours), OpenAI traduit et la voix est générée par Google Cloud. ReplyLingo ne garde pas de copie de l’audio.",
        "Confirmez noms, chiffres, dates et adresses auprès de l’expéditeur.",
      ],
    ],
    links: [
      { href: "/fr/traduire-message-vocal-whatsapp", label: "Traduire un vocal WhatsApp pas à pas" },
      { href: "/fr/message-vocal-whatsapp-en-texte", label: "Message vocal WhatsApp en texte" },
    ],
    faqs: [
      { q: "Peut-on enregistrer un vocal WhatsApp sur le téléphone ?", a: "L’aide de WhatsApp décrit le transfert par e-mail ou l’export de la discussion avec les médias. Elle ne décrit pas d’option « Enregistrer dans Fichiers » pour un seul vocal." },
      { q: "Comment extraire l’audio d’un vocal WhatsApp ?", a: "Exportez la discussion avec les médias ou transférez le vocal par e-mail, puis ouvrez le fichier dans un lecteur compatible .opus." },
      { q: "Faut-il enregistrer le vocal pour le traduire ?", a: "Non. Maintenez-le appuyé, touchez Partager et choisissez ReplyLingo : il transcrit, traduit, lit à voix haute et vous laisse répondre à voix haute." },
      { q: "Pourquoi certains vocaux ne peuvent-ils pas être transférés ?", a: "Les messages envoyés en vue unique ne peuvent pas être transférés, enregistrés ni partagés." },
    ],
    related: ["traduire-message-vocal-whatsapp", "meilleure-app-traduire-message-vocal-whatsapp", "message-vocal-whatsapp-en-texte", "enregistrer-message-vocal-messenger-instagram-telegram"],
    relatedEn: [],
  }),
];
