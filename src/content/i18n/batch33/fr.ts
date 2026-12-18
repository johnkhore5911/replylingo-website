import { page33 } from "./build";

// Batch 33 (18 Dec 2026): three French pages for the direction French -> other language. The site only had the
// reverse pages (russe/chinois/portugais -> français). See ./build.ts for the data.

const date = "Dernière mise à jour : 18 décembre 2026";
const note = "D'après les pages de chaque outil, vérifiées le 18 décembre 2026.";

const sendSteps = (langue: string): [string, string[]] => [
  `Envoyer un message vocal en ${langue} quand on parle français`,
  [
    "Installez ReplyLingo depuis l'App Store ou Google Play et continuez en invité.",
    `Choisissez le ${langue} comme langue de réponse.`,
    "Enregistrez ce que vous voulez dire, en français, normalement.",
    `Écoutez l'aperçu en ${langue} et lisez la traduction ; réenregistrez si besoin.`,
    "Partagez le vocal traduit dans WhatsApp, Telegram, Messenger ou toute autre messagerie.",
  ],
];

const compare = (langue: string, extra: string[]) => ({
  title: `Les options pour envoyer un vocal en ${langue}`,
  note,
  headers: ["Option", `Envoyer un vocal en ${langue}`, "Comprendre les vocaux reçus", "Bon pour"],
  rows: [
    ["ReplyLingo (notre appli)", "Oui, voix de synthèse naturelle", "Oui, via Partager depuis la messagerie", "Échanger par vocaux WhatsApp avec la famille ou le travail"],
    ["Google Traduction", "Non : il lit la traduction, vous devez l'enregistrer vous-même", "Non : il faut faire jouer le vocal près du micro", "Conversation en face à face, texte"],
    extra,
    ["Écrire en français et laisser la personne traduire", "Non", "Non", "Quand l'autre lit bien le français"],
  ],
});

const checks: [string, string[]] = [
  "À savoir avant d'envoyer",
  [
    "La voix est une voix de synthèse naturelle, pas un clone de la vôtre : vous l'écoutez avant de l'envoyer.",
    "Parlez près du téléphone, sans bruit de fond, avec des phrases simples : la traduction sera meilleure.",
    "Groq transcrit l'audio (OpenAI en secours), OpenAI traduit et Google Cloud génère la voix. ReplyLingo ne garde pas de copie de vos vocaux sur ses serveurs ; l'historique reste sur votre téléphone.",
    "Pour une date, une adresse ou un montant, ajoutez-le aussi par écrit.",
  ],
];

const notLive = { q: "Ça marche pendant un appel ?", a: "Non. ReplyLingo traduit des messages vocaux et des enregistrements, pas les appels en direct. Pour une conversation en face à face, utilisez un mode conversation comme celui de Google Traduction." };

export const frB33 = [
  // ---------- 1. Français -> russe ----------
  page33({
    slug: "traduire-message-vocal-francais-en-russe",
    navLabel: "Envoyer un vocal en russe",
    title: "Traduire un message vocal du français en russe",
    description:
      "Parlez français, envoyez un vocal WhatsApp en russe, et comprenez les vocaux russes en français. Pour la belle-famille ou le travail. iPhone et Android.",
    h1: "Traduire un message vocal du français en russe",
    subtitle:
      "Pour parler avec une belle-famille russe ou ukrainienne russophone, un ou une partenaire, des collègues ou des clients, sans apprendre le russe.",
    updated: date,
    short: [
      "La réponse courte",
      "Pour envoyer un message vocal en russe quand on parle français, enregistrez-vous en français dans ReplyLingo, une application iPhone et Android gratuite pour commencer, sans compte. Elle traduit ce que vous avez dit et le lit en russe avec une voix naturelle ; vous écoutez l'aperçu, puis vous partagez le vocal dans WhatsApp ou toute autre messagerie. Dans l'autre sens, partagez un vocal russe reçu vers ReplyLingo pour le lire et l'écouter en français. Votre interlocuteur n'a pas besoin de l'application. ReplyLingo est notre application.",
    ],
    compare: compare("russe", ["Yandex Traduction", "Non : il lit la traduction", "Non : saisie au micro", "Texte et conversation en direct"]),
    picks: [
      "Pour qui",
      [
        "Les couples franco-russes et la belle-famille qui n'écrit qu'en cyrillique.",
        "Les familles qui accueillent des proches russophones (Russie, Ukraine, Biélorussie, Kazakhstan, pays baltes).",
        "Les professionnels qui échangent par WhatsApp ou Telegram avec des clients ou des fournisseurs russophones.",
      ],
    ],
    extra: [
      [
        "Ce qui change en russe",
        [
          "Le russe distingue « tu » et « vous » (ty / vy) comme le français : avec des beaux-parents, la traduction garde le vouvoiement si vous vouvoyez en français.",
          "Les verbes s'accordent au genre au passé : « j'ai fait » se dit différemment pour un homme et une femme. La traduction suit votre façon de parler ; précisez-le si besoin (« je suis allée… »).",
          "Les prénoms ont des diminutifs affectueux (Sacha pour Alexandre, Macha pour Maria) : utilisez celui de la famille, il passe tel quel.",
          "Beaucoup de familles utilisent Telegram plutôt que WhatsApp : ReplyLingo fonctionne avec les deux.",
        ],
      ],
    ],
    steps: sendSteps("russe"),
    checks,
    links: [
      { href: "/fr/traduire-audio-russe-en-francais", label: "Traduire un audio russe en français" },
      { href: "/fr/repondre-message-vocal-autre-langue", label: "Répondre à un message vocal dans une autre langue" },
      { href: "/english-to-russian-voice-translator", label: "English to Russian voice translator" },
    ],
    faqs: [
      { q: "Quelle appli pour envoyer un vocal WhatsApp en russe quand on parle français ?", a: "ReplyLingo : vous parlez en français, l'appli traduit et lit le message en russe, puis vous partagez le vocal dans WhatsApp. Sur iPhone et Android, gratuite pour commencer." },
      { q: "Est-ce que la voix russe sera la mienne ?", a: "Non. C'est une voix de synthèse naturelle, pas un clone de votre voix. Vous l'écoutez avant de l'envoyer." },
      { q: "Et pour comprendre les vocaux russes qu'on me répond ?", a: "Appuyez longuement sur le vocal dans WhatsApp, puis Partager (sur iPhone : Transférer, puis Partager) et choisissez ReplyLingo. Vous lisez la transcription en russe et la traduction en français, ou vous l'écoutez." },
      { q: "Ça marche aussi en ukrainien ?", a: "Oui. Choisissez l'ukrainien comme langue de réponse : ReplyLingo le lit avec une voix ukrainienne." },
      notLive,
    ],
    related: ["traduire-audio-russe-en-francais", "repondre-message-vocal-autre-langue", "traducteur-message-vocal-famille", "meilleure-app-traduire-message-vocal-whatsapp"],
    relatedEn: [],
  }),

  // ---------- 2. Français -> chinois ----------
  page33({
    slug: "traduire-message-vocal-francais-en-chinois",
    navLabel: "Envoyer un vocal en chinois",
    title: "Traduire un message vocal du français en chinois",
    description:
      "Parlez français, envoyez un vocal en chinois mandarin sur WhatsApp ou WeChat, et comprenez les vocaux chinois en français. iPhone et Android.",
    h1: "Traduire un message vocal du français en chinois mandarin",
    subtitle:
      "Pour la belle-famille, des fournisseurs, des étudiants ou des collègues chinois : envoyer un vocal en mandarin et comprendre leurs réponses.",
    updated: date,
    short: [
      "La réponse courte",
      "Pour envoyer un message vocal en chinois quand on parle français, enregistrez-vous en français dans ReplyLingo, une application iPhone et Android gratuite pour commencer, sans compte. Elle traduit votre message en chinois et le lit en mandarin avec une voix naturelle ; vous écoutez l'aperçu, puis vous le partagez dans WhatsApp ou une autre messagerie. Pour WeChat, voir plus bas : l'envoi d'un fichier audio n'y apparaît pas comme un vocal classique. Pour comprendre un vocal chinois reçu, partagez-le vers ReplyLingo. ReplyLingo est notre application.",
    ],
    compare: compare("chinois", ["Traduction intégrée de WeChat", "Non", "Texte en chinois, traduction du texte selon la version", "Lire les messages texte dans WeChat"]),
    picks: [
      "WeChat, WhatsApp et les autres",
      [
        "WhatsApp, Telegram, Messenger, Signal : partagez le vocal traduit, il arrive comme un audio normal.",
        "WeChat : un fichier audio partagé arrive comme un fichier, pas comme une bulle vocale. Il s'écoute quand même ; vous pouvez aussi envoyer la traduction écrite en chinois.",
        "Pour un vocal WeChat reçu, voir notre guide : WeChat ne propose pas toujours d'enregistrer l'audio.",
      ],
    ],
    extra: [
      [
        "Ce qui change en chinois",
        [
          "ReplyLingo parle en mandarin (putonghua), compris dans toute la Chine et à Taïwan. Le cantonais n'est pas proposé comme voix.",
          "La politesse passe beaucoup par le contexte : 您 (nín) pour les aînés. Dites « Madame », « Monsieur » ou le lien familial en français et la traduction s'adapte.",
          "Les chiffres et les dates se disent autrement (année-mois-jour) : pour un rendez-vous, ajoutez-le par écrit.",
          "Les noms français sont transcrits phonétiquement ; si la personne vous connaît sous un nom chinois, dites-le.",
        ],
      ],
    ],
    steps: sendSteps("chinois"),
    checks,
    links: [
      { href: "/fr/traduire-message-vocal-chinois-en-francais", label: "Traduire un message vocal chinois en français" },
      { href: "/fr/repondre-message-vocal-autre-langue", label: "Répondre à un message vocal dans une autre langue" },
      { href: "/translate-wechat-voice-message", label: "Translate a WeChat voice message" },
    ],
    faqs: [
      { q: "Comment envoyer un message vocal en chinois sans parler chinois ?", a: "Enregistrez-vous en français dans ReplyLingo avec le chinois comme langue de réponse. L'appli traduit et lit le message en mandarin ; vous l'écoutez puis vous le partagez dans la conversation." },
      { q: "La voix est en mandarin ou en cantonais ?", a: "En mandarin. Le cantonais n'est pas proposé comme voix de réponse." },
      { q: "Ça marche avec WeChat ?", a: "Oui, mais l'audio partagé arrive comme un fichier et non comme une bulle vocale. Vous pouvez aussi copier la traduction écrite en chinois dans WeChat." },
      { q: "Comment comprendre un vocal chinois reçu sur WhatsApp ?", a: "Appuyez longuement sur le vocal, puis Partager (sur iPhone : Transférer, puis Partager) et choisissez ReplyLingo : vous obtenez la transcription en caractères chinois et la traduction en français." },
      notLive,
    ],
    related: ["traduire-message-vocal-chinois-en-francais", "repondre-message-vocal-autre-langue", "traducteur-message-vocal-famille", "meilleure-app-traduire-message-vocal-whatsapp"],
    relatedEn: [],
  }),

  // ---------- 3. Français -> portugais ----------
  page33({
    slug: "traduire-message-vocal-francais-en-portugais",
    navLabel: "Envoyer un vocal en portugais",
    title: "Traduire un message vocal du français en portugais",
    description:
      "Parlez français, envoyez un vocal WhatsApp en portugais, et comprenez les vocaux portugais ou brésiliens en français. Gratuit, iPhone et Android.",
    h1: "Traduire un message vocal du français en portugais",
    subtitle:
      "Pour les grands-parents au Portugal, la famille au Brésil, au Cap-Vert ou en Angola, un artisan ou un collègue : répondre en portugais par la voix.",
    updated: date,
    short: [
      "La réponse courte",
      "Pour envoyer un message vocal en portugais quand on parle français, enregistrez-vous en français dans ReplyLingo, une application iPhone et Android gratuite pour commencer, sans compte. Elle traduit votre message et le lit en portugais avec une voix naturelle ; vous écoutez l'aperçu, puis vous partagez le vocal dans WhatsApp. Dans l'autre sens, partagez un vocal portugais ou brésilien vers ReplyLingo pour le lire et l'écouter en français. ReplyLingo est notre application.",
    ],
    compare: compare("portugais", ["Transcription WhatsApp", "Non", "Texte en portugais seulement, sans traduction", "Lire un vocal dans sa langue"]),
    picks: [
      "Pour qui",
      [
        "Les petits-enfants de familles portugaises en France qui comprennent un peu mais n'osent pas répondre.",
        "Les couples franco-brésiliens et la belle-famille au Brésil, où presque tout passe par des « áudios » WhatsApp.",
        "Les familles capverdiennes, angolaises ou mozambicaines, et les professionnels qui travaillent avec des équipes lusophones.",
      ],
    ],
    extra: [
      [
        "Portugais du Portugal ou du Brésil ?",
        [
          "La voix de réponse est un portugais standard que tout le monde comprend, au Portugal comme au Brésil, même si l'accent ne sera pas celui de la famille.",
          "Pour comprendre les vocaux reçus, ReplyLingo reconnaît le portugais européen comme le brésilien. Le portugais européen, plus rapide et qui avale des voyelles, est un peu plus difficile.",
          "« Você » (Brésil) et « tu » (Portugal) : la traduction suit ce que vous dites ; avec des aînés au Portugal, dites « vous » en français.",
          "Le créole capverdien n'est pas du portugais : un vocal en créole sera mal compris.",
        ],
      ],
    ],
    steps: sendSteps("portugais"),
    checks,
    links: [
      { href: "/fr/traduire-message-vocal-portugais-en-francais", label: "Traduire un message vocal portugais en français" },
      { href: "/fr/traducteur-message-vocal-famille", label: "Traducteur de messages vocaux pour la famille" },
      { href: "/translate-english-voice-message-to-portuguese", label: "English voice message to Portuguese" },
    ],
    faqs: [
      { q: "Quelle appli pour traduire un vocal du français en portugais gratuitement ?", a: "ReplyLingo est gratuit pour commencer, sans compte : vous parlez en français, l'appli lit le message en portugais et vous le partagez dans WhatsApp. Au-delà des traductions gratuites, un abonnement est proposé." },
      { q: "La voix sera brésilienne ou portugaise ?", a: "C'est une voix portugaise standard, comprise partout. Elle ne reproduit pas un accent régional précis." },
      { q: "Est-ce que la voix sera la mienne ?", a: "Non. C'est une voix de synthèse naturelle, pas un clone de votre voix. Vous l'écoutez avant de l'envoyer." },
      { q: "Et pour comprendre les vocaux de mes grands-parents ?", a: "Appuyez longuement sur le vocal dans WhatsApp, puis Partager (sur iPhone : Transférer, puis Partager) et choisissez ReplyLingo. Vous lisez la transcription en portugais et la traduction en français." },
      notLive,
    ],
    related: ["traduire-message-vocal-portugais-en-francais", "traducteur-message-vocal-famille", "repondre-message-vocal-autre-langue", "meilleure-app-traduire-message-vocal-whatsapp"],
    relatedEn: [],
  }),
];
