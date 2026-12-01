import { pairs12 } from "../batch12/build";
import { uiFr } from "../batch12/fr";
import { B19_DATE } from "./build";

// Batch 19 (français), 1 décembre 2026 : italien -> français. Page non listée sur /fr (règle du propriétaire).
export const frB19 = pairs12(
  { ...uiFr, updated: "Dernière mise à jour : 1 décembre 2026" },
  [
    {
      slug: "traduire-audio-italien-en-francais",
      l: "italien",
      lThe: "l'italien",
      navLabel: "Traduire un audio italien en français",
      title: "Traducteur vocal italien français pour WhatsApp",
      description:
        "Traduisez un vocal WhatsApp en italien vers le français : partagez-le avec ReplyLingo, lisez et écoutez, puis répondez à voix haute en italien.",
      h1: "Comment traduire un audio italien en français",
      subtitle:
        "Un vocal en italien d'un proche, d'un hôte ou d'un client. Voici comment le lire et l'écouter en français, puis répondre en italien.",
      whyTitle: "L'italien parlé : proche du français, mais rapide",
      why: [
        "L'italien écrit se devine souvent quand on parle français. À l'oral, c'est plus difficile : le débit est rapide, les mots s'enchaînent, et des mots qui se ressemblent n'ont pas toujours le même sens. Dans un vocal, il n'y a aucun texte à relire.",
        "ReplyLingo détecte automatiquement l'italien et travaille directement sur le son. Un accent régional marqué, du dialecte, de l'argot ou du bruit de fond font baisser la précision, comme avec toute reconnaissance vocale.",
      ],
      who: [
        "Les familles et amis avec des proches en Italie ou en Suisse italienne.",
        "Les voyageurs qui échangent avec un hôte, un loueur ou un artisan italien.",
        "Les entreprises et indépendants qui travaillent avec des clients ou fournisseurs italiens.",
        "Les personnes qui apprennent l'italien et veulent vérifier qu'elles ont bien compris.",
      ],
      faqs: [
        {
          q: "Existe-t-il une application pour traduire un vocal italien en français ?",
          a: "Oui. ReplyLingo, sur iPhone et Android, traduit les vocaux en italien reçus sur WhatsApp, Telegram ou toute application qui permet de partager de l'audio, les lit en français et vous laisse répondre à voix haute en italien.",
        },
        {
          q: "Comprend-il les accents et les dialectes italiens ?",
          a: "Il détecte l'italien automatiquement. Avec un fort accent ou un dialecte, la précision peut baisser : confirmez les informations importantes avec l'expéditeur.",
        },
        {
          q: "Peut-on faire l'inverse, du français vers l'italien ?",
          a: "Oui. La réponse que vous enregistrez en français est traduite et prononcée en italien par une voix de synthèse.",
        },
      ],
    },
  ],
  B19_DATE,
).map((p) => ({ ...p, unlisted: true }));
