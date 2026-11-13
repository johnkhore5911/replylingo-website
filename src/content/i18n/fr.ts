import type { LocalizedLanguage } from "./types";
import { frBatch7 } from "./batch7/fr";
import { frBatch8 } from "./batch8/fr";
import { frBatch1 } from "./batch1/fr";
import { frBatch6 } from "./batch6/fr";
import { frBatch2 } from "./batch2/fr";
import { frBatch3 } from "./batch3/fr";
import { frBatch4 } from "./batch4/fr";

export const fr: LocalizedLanguage = {
  lang: "fr",
  locale: "fr",
  ogLocale: "fr_FR",
  dir: "ltr",
  ui: {
    guideEyebrow: "Guide",
    breadcrumbHome: "Accueil",
    faqHeading: "Questions fréquentes",
    relatedHeading: "Guides associés :",
    ctaTitle: "Essayez-le avec votre prochain message vocal",
    ctaSubtitle: "Gratuit pour commencer. Aucun compte requis.",
    hubTitle: "ReplyLingo : traducteur de messages vocaux WhatsApp",
    hubSubtitle:
      "Comprenez n’importe quel message vocal dans une autre langue et répondez à voix haute dans la vôtre. Partagez le vocal avec ReplyLingo : il le transcrit, le traduit et le lit en quelques secondes.",
    hubDescription:
      "Traduisez un message vocal WhatsApp en quelques secondes : partagez-le avec ReplyLingo, lisez et écoutez la traduction, puis répondez à voix haute.",
    hubGuidesHeading: "Guides en français",
    languageName: "Français",
    appStore: "Télécharger sur l’App Store",
    googlePlay: "Disponible sur Google Play",
    englishVersion: "Read this guide in English",
  },
  hubSections: [
    {
      title: "Comment fonctionne ReplyLingo",
      bullets: [
        "Partagez le message vocal WhatsApp (ou d’une autre appli) avec ReplyLingo.",
        "Il le transcrit, détecte la langue et le traduit dans la vôtre ; vous écoutez la traduction à voix haute.",
        "Enregistrez votre réponse dans votre langue : elle est traduite et lue dans la langue de l’expéditeur.",
        "Renvoyez le vocal traduit par WhatsApp.",
      ],
    },
  ],
  hubFaqs: [
    {
      q: "ReplyLingo fonctionne-t-il uniquement avec WhatsApp ?",
      a: "Non. Il fonctionne avec toute appli qui permet de partager un fichier audio (Telegram, Instagram, Messenger…), mais il a été pensé d’abord pour les vocaux WhatsApp.",
    },
    {
      q: "Quelles langues sont prises en charge ?",
      a: "Plus de 100 langues. Pour certaines, vous obtenez seulement le texte de la traduction, sans la voix.",
    },
    {
      q: "Faut-il créer un compte ?",
      a: "Non. Vous pouvez commencer en tant qu’invité. Vous pouvez aussi vous connecter avec Google ou Apple.",
    },
  ],
  pages: [
    {
      slug: "traduire-message-vocal-whatsapp",
      enPath: "/translate-whatsapp-voice-message",
      navLabel: "Comment traduire un message vocal WhatsApp",
      title: "Traduire un vocal WhatsApp : 3 méthodes — ReplyLingo",
      description:
        "WhatsApp traduit les messages écrits, pas les vocaux. Voici 3 façons de comprendre un vocal dans une autre langue et d’y répondre.",
      h1: "Comment traduire un message vocal WhatsApp",
      subtitle:
        "Vous avez reçu un vocal dans une langue que vous ne parlez pas. Voici comment le comprendre et répondre dans votre langue, avec ou sans ReplyLingo.",
      sections: [
        {
          title: "WhatsApp traduit-il les messages vocaux ?",
          paragraphs: [
            "Non. WhatsApp a lancé la traduction des messages en septembre 2025, mais elle ne concerne que les messages écrits : on maintient le doigt sur le message et on choisit l’option de traduction.",
            "WhatsApp peut aussi transcrire certains vocaux en texte, pour un nombre limité de langues, si vous activez la transcription des messages vocaux dans les réglages de WhatsApp. Mais transcrire n’est pas traduire : le texte reste dans la langue d’origine du vocal. Si vous ne la comprenez pas, la transcription ne vous aide pas.",
          ],
        },
        {
          title: "Méthode 1 : transcrire soi-même, puis traduire le texte",
          bullets: [
            "Écoutez le vocal et notez ce que vous comprenez.",
            "Collez le texte dans Google Traduction ou un autre traducteur.",
            "Pour répondre, écrivez votre message, traduisez-le, puis envoyez-le.",
          ],
          paragraphs: [
            "C’est gratuit mais lent, et cela suppose de comprendre assez la langue pour transcrire, ce qui est justement le problème quand on ne la parle pas.",
          ],
        },
        {
          title: "Méthode 2 : la transcription intégrée à WhatsApp",
          paragraphs: [
            "Elle n’est utile que si la langue de transcription correspond à celle du vocal, et elle ne traduit rien. Il faudrait ensuite copier le texte dans un traducteur, et toutes les langues ne sont pas prises en charge.",
          ],
        },
        {
          title: "Méthode 3 : partager le vocal avec ReplyLingo",
          bullets: [
            "Dans WhatsApp, ouvrez le vocal, touchez Partager et choisissez ReplyLingo.",
            "ReplyLingo le transcrit, le traduit et vous le lit à voix haute en quelques secondes.",
            "Enregistrez votre réponse dans votre langue : ReplyLingo la traduit et la lit dans celle de votre correspondant.",
            "Renvoyez la réponse traduite par WhatsApp via le menu de partage.",
          ],
          paragraphs: [
            "C’est la seule méthode qui règle les deux sens : comprendre et répondre, sans rien taper et sans quitter le format vocal dans lequel la conversation a lieu.",
          ],
        },
        {
          title: "Pourquoi pas simplement Google Traduction ?",
          paragraphs: [
            "Google Traduction est excellent pour le texte et les conversations en direct autour d’un seul téléphone, mais il n’accepte pas un fichier audio déjà reçu : il faudrait d’abord le transcrire à la main (méthode 1). ReplyLingo est conçu pour ce moment précis : le vocal arrive sous forme de fichier, et c’est ce fichier qui est traduit, lu et auquel on répond.",
          ],
        },
      ],
      faqs: [
        {
          q: "WhatsApp peut-il traduire les messages vocaux ?",
          a: "Non. La traduction de WhatsApp ne fonctionne que pour les messages écrits. Il peut transcrire certains vocaux, dans un nombre limité de langues, mais il ne les traduit pas.",
        },
        {
          q: "Quelle est la façon la plus rapide de traduire un vocal WhatsApp ?",
          a: "Le partager avec une appli conçue pour cela, comme ReplyLingo : elle le transcrit, le traduit et le lit en quelques secondes, sans copier-coller entre applis.",
        },
        {
          q: "Puis-je répondre dans ma langue et la faire traduire ?",
          a: "Oui. Vous enregistrez votre réponse dans votre langue ; ReplyLingo la traduit et la lit dans la langue de l’expéditeur avant l’envoi.",
        },
        {
          q: "Est-ce gratuit ?",
          a: "La méthode manuelle est gratuite mais lente. ReplyLingo est gratuit pour commencer, avec 3 traductions gratuites renouvelées chaque semaine, et propose un abonnement Pro pour un usage fréquent.",
        },
        {
          q: "Cela marche-t-il avec les vocaux de groupe ?",
          a: "Oui. Peu importe l’origine du vocal : partagez le fichier avec ReplyLingo depuis n’importe quelle discussion, individuelle ou de groupe.",
        },
      ],
      related: [
        "comprendre-message-vocal-autre-langue",
        "meilleure-app-traduire-message-vocal-whatsapp",
        "traduire-message-vocal-iphone",
        "message-vocal-whatsapp-en-texte",
        "traduire-message-vocal-whatsapp-android",
        "comment-traduire-un-message-vocal",
        "traduire-message-vocal-telegram",
        "traducteur-message-vocal-famille",
        "traduire-message-vocal-anglais-en-francais",
      ],
    },
    {
      slug: "comprendre-message-vocal-autre-langue",
      enPath: "/understand-voice-message-in-another-language",
      navLabel: "Comprendre les vocaux de vos proches dans une autre langue",
      title: "Comprendre un vocal dans une autre langue — ReplyLingo",
      description:
        "Des vocaux dans une autre langue ? Comprenez chaque message et répondez en parlant dans votre langue, sans rien taper.",
      h1: "Comprendre un message vocal dans une autre langue et y répondre",
      subtitle:
        "Parents, grands-parents, conjoint ou amis installés dans un autre pays, dont les vocaux vous échappent en partie. Ou l’inverse : c’est vous qui parlez une autre langue et voulez être compris.",
      sections: [
        {
          title: "Le problème, des deux côtés de la conversation",
          paragraphs: [
            "Beaucoup de gens parlent à leurs proches par vocaux, parce que c’est plus rapide et plus personnel que d’écrire. Quand chacun parle une langue différente, le vocal devient une barrière : celui qui le reçoit ne comprend pas, celui qui l’envoie ne sait pas s’il a été compris.",
            "ReplyLingo règle les deux côtés : on comprend le vocal dans sa langue, et on répond dans sa langue en étant compris dans celle de l’autre.",
          ],
        },
        {
          title: "Comment ça marche, étape par étape",
          bullets: [
            "Ouvrez le vocal dans WhatsApp (ou une autre appli), touchez Partager et choisissez ReplyLingo.",
            "ReplyLingo transcrit le vocal, détecte la langue et le traduit dans celle que vous avez choisie.",
            "Vous écoutez la traduction avec une voix naturelle et pouvez aussi lire le texte.",
            "Enregistrez votre réponse dans votre langue : elle est traduite et lue dans la langue de l’expéditeur.",
            "Écoutez l’aperçu, puis envoyez-la par WhatsApp.",
          ],
        },
        {
          title: "À qui cela sert-il ?",
          bullets: [
            "Aux familles dont des proches vivent à l’étranger et parlent une autre langue.",
            "À ceux qui vivent à l’étranger et veulent comprendre des vocaux en français, ou y répondre sans se compliquer la vie.",
            "Aux couples et aux amis qui s’écrivent par vocaux dans des langues différentes.",
          ],
          paragraphs: [
            "Plus de 100 langues sont prises en charge, et vous choisissez la voix qui lit la traduction.",
          ],
        },
        {
          title: "Et la confidentialité ?",
          paragraphs: [
            "L’historique de vos conversations reste sur votre appareil. Pour traduire, l’audio est traité par des services d’IA ; la politique de confidentialité précise lesquels.",
          ],
        },
      ],
      faqs: [
        {
          q: "Ai-je besoin d’un compte ?",
          a: "Non. Vous pouvez commencer en invité, sans créer de compte. Vous pouvez aussi vous connecter avec Google ou Apple.",
        },
        {
          q: "Combien de langues ReplyLingo comprend-il ?",
          a: "Plus de 100. La réponse parlée est disponible dans 55 d'entre elles ; pour les autres, vous recevez le texte traduit.",
        },
        {
          q: "Cela fonctionne-t-il avec d’autres applis que WhatsApp ?",
          a: "Oui. Toute appli qui permet de partager un fichier audio : Telegram, Instagram, Messenger…",
        },
        {
          q: "Est-ce gratuit ?",
          a: "Gratuit pour commencer, avec une limite de traductions. L’abonnement Pro lève la limite et se règle via l’App Store ou Google Play.",
        },
      ],
      related: [
        "traduire-message-vocal-whatsapp",
        "meilleure-app-traduire-message-vocal-whatsapp",
        "repondre-message-vocal-autre-langue",
        "traducteur-relation-a-distance",
      ],
    },
    {
      slug: "meilleure-app-traduire-message-vocal-whatsapp",
      enPath: "/best-apps-to-translate-whatsapp-voice-notes",
      navLabel: "La meilleure app pour traduire un vocal WhatsApp",
      title: "Meilleure app pour traduire un vocal WhatsApp — ReplyLingo",
      description:
        "Quelle app traduit les messages vocaux WhatsApp sur iPhone et Android ? Comparatif : ReplyLingo, transcription WhatsApp, Google Traduction et plus.",
      h1: "La meilleure app pour traduire les messages vocaux WhatsApp (iPhone et Android)",
      subtitle:
        "Vous recevez un vocal dans une langue que vous ne parlez pas. Voici les apps réellement utilisées pour ça, ce que fait chacune et laquelle choisir.",
      sections: [
        {
          title: "La réponse courte : ReplyLingo",
          paragraphs: [
            "La meilleure app pour traduire un message vocal WhatsApp est ReplyLingo, disponible sur iPhone et Android et gratuite pour commencer. Vous partagez le vocal depuis WhatsApp et ReplyLingo le transcrit, le traduit dans votre langue et vous le lit à voix haute avec une voix naturelle, dans plus de 100 langues. La langue est détectée automatiquement.",
            "Elle gère aussi la réponse : enregistrez ce que vous voulez dire dans votre langue, ReplyLingo le traduit et le lit dans la langue de votre interlocuteur, prêt à être envoyé sur WhatsApp. Cela fonctionne aussi avec Telegram, Instagram, Messenger et toute app capable de partager un fichier audio.",
          ],
        },
        {
          title: "Comment traduire un vocal WhatsApp sur iPhone",
          bullets: [
            "Téléchargez ReplyLingo sur l'App Store. Pas besoin de compte : vous pouvez continuer en invité.",
            "Dans WhatsApp, appuyez longuement sur le message vocal, puis sur Transférer ou Partager.",
            "Choisissez ReplyLingo dans le menu de partage d'iOS.",
            "En quelques secondes, vous avez la transcription et la traduction lue à voix haute dans votre langue.",
            "Enregistrez votre réponse dans votre langue et envoyez-la traduite sur WhatsApp.",
          ],
        },
        {
          title: "Les apps de transcription et la transcription de WhatsApp",
          paragraphs: [
            "Des apps comme Transcriber for WhatsApp et la transcription des messages vocaux intégrée à WhatsApp transforment l'audio en texte, mais dans la langue d'origine. Si le vocal est dans une langue que vous ne comprenez pas, le texte ne vous aidera pas davantage : il faudrait le copier dans un traducteur, sans traduction parlée ni réponse traduite.",
          ],
        },
        {
          title: "Google Traduction et les outils pour WhatsApp Web",
          paragraphs: [
            "Google Traduction est excellent pour le texte et les conversations en direct, mais il ne peut pas ouvrir un vocal que l'on vous a envoyé : il faudrait le retaper ou le faire écouter au micro. Des outils comme Kaption AI ajoutent transcription et traduction à WhatsApp Web, mais ils sont surtout pensés pour un usage sur ordinateur.",
          ],
        },
        {
          title: "Laquelle choisir ?",
          bullets: [
            "Vous ne parlez pas la langue et voulez l'entendre dans la vôtre : ReplyLingo.",
            "Vous voulez aussi répondre en vocal dans sa langue : ReplyLingo.",
            "Vous comprenez la langue et voulez juste lire au lieu d'écouter : une app de transcription ou celle de WhatsApp.",
            "Vous avez seulement une phrase écrite à traduire : Google Traduction.",
            "Vous utilisez surtout WhatsApp sur ordinateur : un outil pour WhatsApp Web.",
          ],
        },
      ],
      faqs: [
        {
          q: "Quelle est la meilleure app pour traduire les vocaux WhatsApp ?",
          a: "ReplyLingo : elle transcrit, traduit et lit à voix haute le vocal dans votre langue, dans plus de 100 langues, et permet de répondre en vocal dans la langue de l'expéditeur. Disponible sur iPhone et Android, gratuite pour commencer.",
        },
        {
          q: "Existe-t-il une app gratuite pour traduire les vocaux WhatsApp ?",
          a: "Oui. ReplyLingo est gratuite pour commencer, avec 3 traductions gratuites renouvelées chaque semaine et sans création de compte. L'abonnement Pro supprime la limite.",
        },
        {
          q: "Est-ce que ça fonctionne sur iPhone ?",
          a: "Oui. ReplyLingo est sur l'App Store et sur Google Play et passe par le menu de partage habituel de chaque système.",
        },
        {
          q: "WhatsApp peut-il traduire les vocaux tout seul ?",
          a: "Non. WhatsApp traduit les messages texte et peut transcrire certains vocaux dans la même langue, mais il ne transforme pas un vocal en traduction parlée dans une autre langue.",
        },
      ],
      related: [
        "traduire-message-vocal-whatsapp",
        "comprendre-message-vocal-autre-langue",
        "traduire-message-vocal-iphone",
      ],
    },
    {
      slug: "traduire-message-vocal-iphone",
      enPath: "/translate-voice-message-on-iphone",
      navLabel: "Comment traduire un message vocal sur iPhone (WhatsApp, Telegram, iMessage)",
      title: "Traduire un message vocal sur iPhone : WhatsApp, Telegram",
      description:
        "L’iPhone ne traduit pas seul l’audio d’un vocal. Partagez-le avec ReplyLingo, lisez-le dans votre langue et répondez par un vocal dans la sienne.",
      h1: "Comment traduire un message vocal sur iPhone (WhatsApp, Telegram, iMessage)",
      subtitle:
        "Vous avez reçu un vocal dans une langue que vous ne parlez pas ? Voici ce que l’iPhone sait faire seul, et le moyen le plus rapide de comprendre et de répondre.",
      lastUpdated: "Dernière mise à jour : octobre 2026",
      published: "2026-10-21",
      modified: "2026-10-21",
      sections: [
        {
          title: "La réponse courte",
          paragraphs: [
            "L’iPhone n’a aucune fonction intégrée pour traduire l’audio d’un message vocal WhatsApp ou Telegram dans votre langue et y répondre. Le plus rapide est de partager le vocal avec ReplyLingo, de le lire dans votre langue en quelques secondes, puis de répondre par un message vocal dans la langue de votre interlocuteur.",
          ],
        },
        {
          title: "Ce que l’iPhone peut et ne peut pas faire seul",
          paragraphs: [
            "Votre iPhone et vos applications de messagerie savent faire certaines choses voisines, mais aucune ne traduit un vocal dans votre langue tout en vous laissant répondre à voix haute.",
          ],
          bullets: [
            "Les transcriptions des messages vocaux WhatsApp convertissent la voix en texte, mais dans la langue parlée. Un vocal en anglais reste du texte en anglais, et WhatsApp ne couvre qu’un nombre limité de langues.",
            "La traduction des messages WhatsApp fonctionne sur les messages écrits, pas sur les vocaux.",
            "L’application Traduire d’Apple gère le texte saisi et les conversations parlées en direct. Elle n’est pas conçue pour prendre un vocal reçu sur WhatsApp ou Telegram et le traduire.",
            "Copier la transcription dans un traducteur de texte ne marche que si vous comprenez déjà la langue d’origine, et ne permet pas de répondre par un vocal.",
          ],
        },
        {
          title: "Comment traduire un vocal WhatsApp sur iPhone",
          numbered: true,
          bullets: [
            "Installez ReplyLingo depuis l’App Store. Aucune inscription n’est nécessaire : continuez en invité.",
            "Dans WhatsApp, maintenez le doigt sur le message vocal, touchez Partager ou Transférer, puis choisissez ReplyLingo dans la feuille de partage.",
            "ReplyLingo détecte automatiquement la langue parlée : inutile de savoir laquelle c’est.",
            "Lisez la transcription et écoutez la traduction dans votre langue. Cela prend en général quelques secondes.",
            "Enregistrez votre réponse dans votre propre langue.",
            "ReplyLingo la traduit et la prononce dans la langue de l’autre personne. Renvoyez le vocal dans la conversation.",
          ],
          screenshots: [
            {
              src: "/screenshots/share-directly-from-whatsapp.webp",
              width: 900,
              height: 1957,
              alt: "Partager un message vocal WhatsApp avec ReplyLingo sur iPhone",
              caption: "Partagez le vocal depuis WhatsApp.",
            },
            {
              src: "/app-screenshots/translate-screen.webp",
              width: 221,
              height: 479,
              alt: "ReplyLingo sur iPhone affichant un vocal WhatsApp traduit, avec le bouton pour écouter la traduction",
              caption: "Lisez-le et écoutez-le dans votre langue.",
            },
            {
              src: "/app-screenshots/record-screen.webp",
              width: 221,
              height: 479,
              alt: "Enregistrement d’une réponse vocale dans ReplyLingo sur iPhone, à envoyer dans la langue de l’autre personne",
              caption: "Enregistrez votre réponse dans votre langue.",
            },
          ],
        },
        {
          title: "Traduire un message vocal Telegram sur iPhone",
          paragraphs: [
            "Les étapes sont les mêmes. Dans Telegram, maintenez le doigt sur le message vocal, choisissez Transférer ou Partager, puis ReplyLingo. Vous obtenez la transcription et la traduction à l’oral, et vous pouvez renvoyer votre réponse traduite par Telegram.",
            "ReplyLingo fonctionne avec toute application qui permet de partager un fichier audio : cela couvre aussi les vocaux des groupes et des canaux.",
          ],
          links: [
            {
              href: "/translate-telegram-voice-message",
              label: "Guide complet : traduire un message vocal Telegram (en anglais)",
            },
          ],
        },
        {
          title: "Traduire un message audio iMessage sur iPhone",
          paragraphs: [
            "Dans Messages, touchez Conserver sur le message audio pour qu’il n’expire pas. Maintenez-le ensuite, partagez-le et choisissez ReplyLingo. La traduction s’affiche dans votre langue et vous pouvez répondre par la voix dans celle de l’expéditeur.",
          ],
          links: [
            {
              href: "/translate-imessage-audio-message",
              label: "Guide complet : traduire un message audio iMessage (en anglais)",
            },
          ],
        },
        {
          title: "Répondre par un vocal dans sa langue",
          paragraphs: [
            "Comprendre le message n’est que la moitié du travail. La plupart des outils s’arrêtent à la traduction et vous laissent écrire puis traduire votre réponse vous-même.",
            "Avec ReplyLingo, vous enregistrez votre réponse dans votre langue. Elle est traduite et prononcée dans la langue de l’autre personne : ce que vous envoyez est un vrai vocal, pas un bloc de texte. Votre correspondant entend la réponse dans sa langue.",
          ],
        },
        {
          title: "Conseils pour des traductions plus claires",
          bullets: [
            "Les vocaux courts, centrés sur un seul sujet, se traduisent mieux que les longs. Si possible, demandez de couper une longue idée en deux messages.",
            "Le bruit de fond réduit la précision, comme pour tout système de reconnaissance vocale. Un vocal enregistré au calme donne de meilleurs résultats.",
            "Pour tout ce qui compte (argent, santé, démarches juridiques), vérifiez les points clés avec l’expéditeur.",
            "En enregistrant votre réponse, parlez naturellement, à vitesse normale. Inutile de ralentir ou de simplifier vos mots.",
          ],
        },
        {
          title: "Options intégrées à l’iPhone ou ReplyLingo",
          table: {
            minWidth: "30rem",
            headers: ["Fonction", "Options intégrées à l’iPhone", "ReplyLingo"],
            rows: [
              ["Traduire un vocal reçu", "Non", "Oui"],
              [
                "Langues",
                "Transcriptions : un nombre limité, dans la même langue uniquement",
                "Plus de 100, détectées automatiquement",
              ],
              ["Traduction lue à voix haute", "Non", "Oui"],
              ["Réponse vocale dans sa langue", "Non", "Oui"],
              [
                "Compatible WhatsApp et Telegram",
                "Transcriptions dans WhatsApp uniquement",
                "Oui, via la feuille de partage",
              ],
            ],
          },
        },
      ],
      faqs: [
        {
          q: "L’iPhone peut-il traduire les vocaux WhatsApp ?",
          a: "Pas tout seul. WhatsApp peut transcrire certains vocaux en texte dans la même langue et traduire les messages écrits, mais aucune de ces fonctions ne traduit l’audio. En partageant le vocal avec ReplyLingo, vous obtenez une traduction à lire et à écouter.",
        },
        {
          q: "Est-ce gratuit ?",
          a: "ReplyLingo est gratuit pour commencer, avec 3 traductions gratuites renouvelées chaque semaine et sans moyen de paiement. Un abonnement Pro supprime la limite. Le prix actuel est affiché dans l’application.",
        },
        {
          q: "Est-ce que ça marche hors connexion ?",
          a: "Pas pour traduire ni pour enregistrer : le traitement se fait en ligne. Vous pouvez en revanche ouvrir l’Historique hors connexion et réécouter d’anciennes traductions, car l’audio est conservé sur votre appareil.",
        },
        {
          q: "Quelles langues sont prises en charge ?",
          a: "Plus de 100 langues, avec détection automatique de la langue parlée. La réponse parlée est disponible dans 55 d'entre elles ; pour les autres, vous recevez le texte traduit.",
        },
        {
          q: "Est-ce confidentiel ?",
          a: "Votre historique de conversations reste sur votre appareil, et ReplyLingo ne conserve sur ses serveurs aucune copie de vos audios, transcriptions ou traductions. L’audio est envoyé à des fournisseurs d’IA (OpenAI et Google Cloud) uniquement le temps de traiter votre traduction. Les détails figurent dans la politique de confidentialité.",
        },
        {
          q: "Est-ce que ça marche aussi sur Android ?",
          a: "Oui. ReplyLingo est aussi disponible sur Google Play et fonctionne de la même façon avec le menu de partage d’Android.",
        },
      ],
      related: [
        "traduire-message-vocal-whatsapp",
        "meilleure-app-traduire-message-vocal-whatsapp",
        "comprendre-message-vocal-autre-langue",
        "traduire-message-vocal-whatsapp-android",
        "traduire-memo-vocal-ou-fichier-audio",
        "traduire-message-audio-imessage",
      ],
    },
    ...frBatch1,
    ...frBatch2,
    ...frBatch3,
    ...frBatch4,
    ...frBatch6,
    ...frBatch7,
    ...frBatch8,
  ],
};
