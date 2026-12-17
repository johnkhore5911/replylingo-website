import { page32 } from "./build";

export const frB32 = [
  page32({
    slug: "traduire-message-vocal-darija-en-francais",
    navLabel: "Traduire un message vocal en darija",
    title: "Traduire un message vocal en darija en français",
    description:
      "Vous recevez des vocaux WhatsApp en darija marocaine ? Lisez-les et écoutez-les en français, puis répondez par la voix. ReplyLingo, iPhone et Android.",
    h1: "Traduire un message vocal en darija marocaine en français",
    subtitle:
      "Pour les vocaux de la belle-famille, des grands-parents au bled ou d'un collègue : ce qui marche, où la darija reste difficile, et comment répondre.",
    updated: "Dernière mise à jour : 17 décembre 2026",
    short: [
      "La réponse courte",
      "Partagez le vocal en darija depuis WhatsApp (ou toute autre messagerie) vers ReplyLingo, une application iPhone et Android gratuite pour commencer, sans compte. Elle détecte l'arabe toute seule, écrit ce qui a été dit, le traduit en français et peut lire la traduction à voix haute. Attention : la darija est l'un des dialectes arabes les plus difficiles pour toute reconnaissance vocale (débit rapide, voyelles avalées, mots français et espagnols). Les vocaux clairs et calmes passent bien ; pour un rendez-vous, une somme ou une adresse, vérifiez auprès de l'expéditeur. ReplyLingo est notre application.",
    ],
    compare: {
      title: "Les options pour comprendre un vocal en darija",
      note: "D'après les pages de chaque outil, vérifiées le 17 décembre 2026.",
      headers: ["Option", "Vocal déjà reçu dans la conversation", "Darija parlée", "Répondre par un vocal"],
      rows: [
        ["ReplyLingo (notre appli)", "Oui, via Partager", "Oui, moins précis que l'arabe standard", "Oui, en arabe standard ou en français"],
        ["Transcription WhatsApp", "Texte en arabe seulement, sans traduction", "Limitée", "Non"],
        ["Google Traduction", "Non : il faut faire jouer le vocal près du micro", "Pensé pour l'arabe standard", "Non"],
        ["Demander à un proche", "Oui", "Oui", "Il répond pour vous"],
      ],
    },
    picks: [
      "Pourquoi la darija est difficile à traduire",
      [
        "Elle avale beaucoup de voyelles : à l'oral rapide, les mots se collent.",
        "Elle mélange arabe, amazigh, français et espagnol dans la même phrase : « safi, à demain », « bghit n-réserver ».",
        "Beaucoup de mots n'existent pas ailleurs dans le monde arabe : même un Égyptien ou un Saoudien ne suit pas toujours.",
        "Elle n'a pas d'orthographe fixe : on l'écrit en lettres arabes ou latines avec des chiffres (3, 7, 9).",
      ],
    ],
    extra: [
      [
        "La darija qu'on entend dans les vocaux",
        [
          "Labas ? Ça va ? Wakha : d'accord. Safi : c'est bon, ça suffit.",
          "Bghit : je veux. Daba : maintenant. Bzaf : beaucoup. Wach… ? : est-ce que… ?",
          "Khoya / khti : mon frère / ma sœur (aussi entre amis). Mzyan : bien.",
        ],
      ],
      [
        "Pour une meilleure traduction",
        [
          "Demandez de parler un peu plus lentement, près du téléphone, loin de la télé.",
          "Les vocaux courts (une ou deux minutes) sont plus fiables que les très longs.",
          "Si une phrase sort bizarre, demandez de la redire avec des mots plus « arabes » ou directement en français.",
          "Pour répondre, choisissez le français si votre interlocuteur le parle : beaucoup de Marocains sont à l'aise en français. Sinon, la réponse est lue en arabe standard, compris au Maroc mais plus formel que la darija.",
        ],
      ],
    ],
    steps: [
      "Traduire un vocal en darija avec ReplyLingo",
      [
        "Installez ReplyLingo depuis l'App Store ou Google Play et continuez en invité.",
        "Dans WhatsApp, appuyez longuement sur le vocal puis sur Partager (sur iPhone : Transférer, puis Partager).",
        "Choisissez ReplyLingo. Il détecte l'arabe tout seul, pas besoin de choisir le dialecte.",
        "Lisez la transcription et la traduction en français, ou écoutez-la.",
        "Pour répondre, enregistrez-vous en français, écoutez l'aperçu et partagez le vocal traduit dans la conversation.",
      ],
    ],
    checks: [
      "Avant de vous fier à la traduction",
      [
        "Bruit, débit rapide et mélange de langues font baisser la précision.",
        "Groq transcrit l'audio (OpenAI en secours), OpenAI traduit et Google Cloud génère la voix. ReplyLingo ne garde pas de copie de vos vocaux sur ses serveurs.",
        "Vérifiez les noms, montants, dates et adresses avec l'expéditeur.",
      ],
    ],
    links: [
      { href: "/fr/traduire-audio-arabe-en-francais", label: "Traduire un audio arabe en français" },
      { href: "/fr/traducteur-message-vocal-famille", label: "Traducteur de messages vocaux pour la famille" },
      { href: "/translate-moroccan-darija-voice-message-to-english", label: "Darija voice message to English" },
    ],
    faqs: [
      { q: "Quelle application traduit la darija marocaine d'un vocal WhatsApp ?", a: "ReplyLingo : partagez le vocal depuis WhatsApp, il le transcrit et le traduit en français, à lire ou à écouter. Sur iPhone et Android. La précision est plus faible que pour l'arabe standard sur les vocaux rapides ou bruyants." },
      { q: "Pourquoi Google Traduction ne comprend pas la darija ?", a: "Sa saisie vocale est pensée pour l'arabe standard. La darija a un vocabulaire et une prononciation très différents, avec des mots français. Et on ne peut pas lui partager un vocal WhatsApp : il faut le faire jouer près du micro." },
      { q: "Puis-je répondre en darija ?", a: "Pas en darija. Vous pouvez répondre en français, que beaucoup de Marocains parlent, ou en arabe standard, compris au Maroc mais plus formel." },
      { q: "Ça marche aussi pour l'arabe algérien ou tunisien ?", a: "Oui, ils sont reconnus, mais ils sont proches de la darija et posent les mêmes difficultés : vérifiez les détails importants." },
      { q: "Mes vocaux sont-ils conservés ?", a: "Non. L'audio est envoyé aux services d'IA pour être traité, puis l'historique reste sur votre téléphone." },
    ],
    related: ["traduire-audio-arabe-en-francais", "traducteur-message-vocal-famille", "meilleure-app-traduire-message-vocal-whatsapp", "repondre-message-vocal-autre-langue"],
    relatedEn: [],
  }),
];
