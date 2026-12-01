import { pairs12, type Pair12, type Ui12 } from "./build";

// Batch 12 (français), 21 novembre 2026. Libellés de l'app repris de ReplyLingo-Mobile/src/locales/fr/common.json.
export const uiFr: Ui12 = {
  updated: "Dernière mise à jour : 21 novembre 2026",
  shortTitle: "La réponse courte",
  stepsTitle: "Pas à pas",
  replyTitle: "Répondre sans connaître la langue",
  whoTitle: "À qui ça sert",
  tipsTitle: "Conseils pour une traduction plus claire",
  short: (p) =>
    `Pour traduire un message vocal en ${p.l} vers le français, partagez-le depuis WhatsApp ou Telegram avec ReplyLingo, une application iPhone et Android gratuite pour commencer. L'application détecte ${p.lThe}, écrit ce qui est dit, le traduit en français et le lit à voix haute. Vous enregistrez ensuite votre réponse en français et ReplyLingo la prononce en ${p.l}, prête à être envoyée dans la même conversation.`,
  steps: (p) => [
    "Installez ReplyLingo depuis l'App Store ou Google Play et continuez en invité.",
    "Dans les Réglages, ouvrez Langue de traduction préférée et choisissez le français si ce n'est pas déjà fait.",
    `Dans WhatsApp ou Telegram, maintenez appuyé le vocal en ${p.l} et appuyez sur Partager.`,
    "Choisissez ReplyLingo dans le menu de partage.",
    "Lisez la traduction en français et écoutez-la. Avec Afficher l'original, vous voyez le texte dans la langue parlée.",
    "Enregistrez votre réponse en français. ReplyLingo la traduit et la prononce dans la langue de l'expéditeur. Renvoyez-la depuis le menu de partage, dans la même conversation.",
  ],
  howTo: (p) => `Traduire un message vocal en ${p.l} vers le français avec ReplyLingo`,
  reply: (p) =>
    `Inutile de parler ${p.l} pour répondre. Vous enregistrez votre réponse en français, ReplyLingo la traduit et la prononce en ${p.l} avec une voix générée par ordinateur, et vous pouvez l'écouter avant de l'envoyer. Ce n'est pas un enregistrement de votre voix. Si la réponse contient un chiffre, une date ou une adresse, vérifiez-la une dernière fois avant l'envoi.`,
  tips: [
    "Si le vocal est très long, demandez qu'on le découpe en clips d'une ou deux minutes : ReplyLingo traduit les trois premières minutes et vous le signale.",
    "Un enregistrement fait dans un endroit calme donne un meilleur résultat qu'un enregistrement avec de la musique ou du bruit de rue.",
    "S'il s'agit d'argent, de santé ou de démarches juridiques, confirmez l'essentiel avec l'expéditeur.",
  ],
  faqs: (p) => [
    {
      q: `WhatsApp traduit-il les messages vocaux en ${p.l} ?`,
      a: "Pas tout seul. WhatsApp peut transcrire certains messages vocaux dans la même langue, pour une liste limitée de langues, mais il ne les traduit pas. Un traducteur de texte ne sert à rien non plus si vous n'avez pas le texte. Avec ReplyLingo, vous obtenez la transcription et la traduction en une seule étape.",
    },
    {
      q: "Combien ça coûte ?",
      a: "ReplyLingo est gratuit pour commencer, avec 3 traductions gratuites renouvelées chaque semaine et sans coordonnées de paiement. L'abonnement Pro supprime la limite. Le prix actuel est affiché dans l'application.",
    },
    {
      q: "Quelle durée maximale pour le vocal ?",
      a: "ReplyLingo fonctionne mieux avec des vocaux jusqu'à environ trois minutes. Pour un message plus long, il traduit les trois premières minutes et l'application vous le signale.",
    },
    {
      q: "Que devient mon vocal, et ma vie privée ?",
      a: "Votre historique de conversations reste sur votre appareil, et ReplyLingo ne conserve pas de copie de vos audios, transcriptions ou traductions sur un serveur. L'audio n'est envoyé aux fournisseurs d'IA (OpenAI et Google Cloud) que le temps du traitement de la traduction. Voir la politique de confidentialité pour le détail.",
    },
  ],
  baseRelated: ["traduire-message-vocal-whatsapp", "repondre-message-vocal-autre-langue", "comment-traduire-un-message-vocal"],
  relatedEn: ["/translate-whatsapp-voice-message", "/reply-to-voice-message-in-another-language", "/pricing", "/languages"],
};

const pairs: Pair12[] = [
  {
    slug: "traduire-message-vocal-portugais-en-francais",
    l: "portugais",
    lThe: "le portugais",
    navLabel: "Traduire un message vocal portugais en français",
    title: "Traduire un message vocal portugais en français | ReplyLingo",
    description:
      "Traduisez un vocal WhatsApp en portugais vers le français : partagez-le avec ReplyLingo, lisez et écoutez en français, répondez à voix haute en portugais.",
    h1: "Comment traduire un message vocal WhatsApp du portugais vers le français",
    subtitle:
      "Un vocal de la famille au Portugal ou au Brésil, et vous n'en saisissez que la moitié. Voici comment tout comprendre en français et répondre dans leur langue.",
    whyTitle: "Le portugais parlé : pourquoi on en perd la moitié",
    why: [
      "À l'écrit, le portugais se lit assez bien quand on parle français ou une autre langue romane. À l'oral, c'est une autre affaire : les voyelles nasales, des consonnes qui se prononcent autrement que dans l'écriture et un rythme rapide font que les mots que vous croyez reconnaître vous échappent. Dans un vocal, impossible de relire.",
      "ReplyLingo détecte automatiquement le portugais, du Portugal comme du Brésil ou d'Afrique lusophone, sans que vous choisissiez la variante. Avec un débit très rapide, de l'argot, un fort accent ou du bruit de fond, la précision baisse, comme avec n'importe quelle reconnaissance vocale. Les noms propres, les adresses et les montants sont à vérifier en priorité.",
    ],
    who: [
      "Les familles et amis avec des proches au Portugal, au Brésil ou en Afrique lusophone.",
      "Les artisans, entreprises et collègues qui échangent des vocaux avec des personnes lusophones.",
      "Les voisins, associations et services qui accueillent des personnes parlant portugais.",
      "Celles et ceux qui apprennent le portugais et veulent vérifier qu'ils ont bien compris.",
    ],
    faqs: [
      {
        q: "Existe-t-il une application pour traduire un vocal portugais en français ?",
        a: "Oui. ReplyLingo, sur iPhone et Android, traduit les vocaux en portugais reçus sur WhatsApp, Telegram ou n'importe quelle application qui permet de partager de l'audio, les lit en français et vous laisse répondre à voix haute en portugais.",
      },
      {
        q: "Comprend-il le portugais du Brésil comme celui du Portugal ?",
        a: "ReplyLingo détecte le portugais automatiquement, sans que vous choisissiez la variante. La précision peut varier selon l'accent, le débit et le bruit, alors confirmez les informations importantes avec l'expéditeur.",
      },
      {
        q: "Dois-je parler portugais pour répondre ?",
        a: "Non. Vous enregistrez votre réponse en français et ReplyLingo la traduit et la prononce en portugais. La voix est générée par ordinateur, ce n'est pas un enregistrement de votre voix.",
      },
    ],
    extraRelated: ["traduire-message-vocal-anglais-en-francais"],
  },
  {
    slug: "traduire-message-vocal-turc-en-francais",
    l: "turc",
    lThe: "le turc",
    navLabel: "Traduire un message vocal turc en français",
    title: "Traduire un message vocal turc en français | ReplyLingo",
    description:
      "Traduisez un vocal WhatsApp en turc vers le français : partagez-le avec ReplyLingo, lisez et écoutez en français, répondez à voix haute en turc.",
    h1: "Comment traduire un message vocal WhatsApp du turc vers le français",
    subtitle:
      "Un vocal en turc dont vous ne reconnaissez aucun mot. Voici comment le lire et l'écouter en français, puis répondre dans la langue de votre interlocuteur.",
    whyTitle: "Le turc parlé : une langue sans point d'appui",
    why: [
      "Le turc n'a presque aucun mot en commun avec le français, donc impossible de deviner le sens par ressemblance. C'est une langue agglutinante : des suffixes s'accrochent à la fin des mots pour exprimer ce que le français dit avec plusieurs mots, si bien qu'une longue séquence sonore peut être une phrase entière. Et dans un vocal, il n'y a pas de texte à copier dans un traducteur.",
      "ReplyLingo détecte automatiquement le turc et travaille sur le son : vous n'avez rien à taper ni à lire. Avec un débit très rapide, un fort accent régional, un mélange de turc et d'autres langues ou du bruit de fond, la précision baisse, comme avec n'importe quelle reconnaissance vocale. Vérifiez les noms, les adresses et les montants avec l'expéditeur.",
    ],
    who: [
      "Les familles et amis avec des proches en Turquie, ou installés ailleurs en Europe.",
      "Les artisans, commerçants et entreprises qui travaillent avec des clients ou fournisseurs turcs.",
      "Les étudiants, enseignants et services qui échangent avec des familles turcophones.",
      "Celles et ceux qui apprennent le turc et veulent vérifier qu'ils ont bien compris.",
    ],
    faqs: [
      {
        q: "Existe-t-il une application pour traduire un vocal turc en français ?",
        a: "Oui. ReplyLingo, sur iPhone et Android, traduit les vocaux en turc reçus sur WhatsApp, Telegram ou n'importe quelle application qui permet de partager de l'audio, les lit en français et vous laisse répondre à voix haute en turc.",
      },
      {
        q: "Faut-il connaître l'alphabet turc ?",
        a: "Non. Un vocal est du son : ReplyLingo vous donne la traduction en français sous forme de texte et de voix, sans rien à lire ni à écrire en turc.",
      },
      {
        q: "Comprend-il le turc parlé vite ou avec un accent ?",
        a: "Il détecte le turc automatiquement. La précision peut varier selon l'accent, le débit et le bruit, alors confirmez avec l'expéditeur ce qui est important.",
      },
    ],
  },
  {
    slug: "traduire-message-vocal-chinois-en-francais",
    l: "chinois",
    lThe: "le chinois",
    navLabel: "Traduire un message vocal chinois en français",
    title: "Traduire un message vocal chinois en français | ReplyLingo",
    description:
      "Traduisez un vocal en chinois vers le français : partagez-le avec ReplyLingo, lisez et écoutez en français, répondez à voix haute. Sans caractères.",
    h1: "Comment traduire un message vocal chinois en français",
    subtitle:
      "Un vocal en chinois, aucun texte à copier et des caractères que vous ne lisez pas. Voici comment l'avoir en français, à lire et à écouter.",
    whyTitle: "Le chinois parlé : tons et caractères",
    why: [
      "Un vocal en chinois ne se traduit pas en copiant du texte : il n'y a pas de texte, et s'il y en avait un, il faudrait lire des caractères. En plus, le mandarin est une langue à tons : le même son avec un autre ton est un autre mot, ce qui rend toute devinette à l'oreille très difficile sans de longues années d'étude.",
      "ReplyLingo détecte automatiquement le chinois et travaille sur le son, donc vous n'avez à lire ni à écrire aucun caractère. Le chinois parlé varie beaucoup d'une région à l'autre, et la précision peut baisser avec un fort accent, un mélange de dialectes, un débit rapide ou du bruit. Vérifiez les noms, les adresses et les montants avec l'expéditeur.",
    ],
    who: [
      "Les commerçants, importateurs et entreprises qui travaillent avec des fournisseurs ou clients chinois.",
      "Les étudiants, enseignants et familles avec un proche qui parle chinois.",
      "Les voisins, associations et services qui échangent par vocal avec des personnes sinophones.",
      "Celles et ceux qui apprennent le chinois et veulent vérifier qu'ils ont bien compris.",
    ],
    tips: [
      "Si le vocal arrive par WeChat, consultez d'abord notre guide WeChat : l'application peut ne pas proposer de partager le vocal comme un fichier.",
    ],
    links: [{ href: "/fr/traduire-message-vocal-wechat", label: "Traduire un message vocal WeChat" }],
    faqs: [
      {
        q: "Existe-t-il une application pour traduire un vocal chinois en français ?",
        a: "Oui. ReplyLingo, sur iPhone et Android, traduit les vocaux en chinois reçus sur WhatsApp, Telegram ou n'importe quelle application qui permet de partager de l'audio, les lit en français et vous laisse répondre à voix haute en chinois.",
      },
      {
        q: "Faut-il savoir lire le chinois ?",
        a: "Non. Un vocal est du son : ReplyLingo vous donne la traduction en français sous forme de texte et de voix, sans caractère à lire ni à écrire.",
      },
      {
        q: "Comprend-il les dialectes chinois ?",
        a: "Il détecte le chinois automatiquement. La précision peut varier selon le dialecte, l'accent, le débit et le bruit, alors confirmez avec l'expéditeur ce qui est important.",
      },
    ],
    extraRelated: ["traduire-audio-arabe-en-francais"],
  },
];

export const frB12 = pairs12(uiFr, pairs);
