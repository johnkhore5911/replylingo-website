import type { LocalizedPage } from "../types";

// SEO batch 16 (26 Nov 2026): free-app pages for the languages that did not have one yet
// (Search Console shows "free voice translator" searches in es, fr, it, nl and ar).
// Twins of /free-voice-message-translator-app. Facts match that page: 3 free translations a week,
// guest start without payment details, free-plan replies end with a short spoken ReplyLingo tag,
// Pro removes the limit, prices are never listed.

export const B16_DATE = "2026-11-26";

type Free = {
  slug: string;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  updated: string;
  howToName: string;
  steps: string[];
  shortTitle: string;
  short: string;
  getTitle: string;
  get: string[];
  startTitle: string;
  otherTitle: string;
  other: string[];
  proTitle: string;
  pro: string;
  pricingLabel: string;
  faqLabel: string;
  faqs: { q: string; a: string }[];
};

function free(f: Free): LocalizedPage {
  return {
    slug: f.slug,
    enPath: "/free-voice-message-translator-app",
    navLabel: f.navLabel,
    title: f.title,
    description: f.description,
    h1: f.h1,
    subtitle: f.subtitle,
    lastUpdated: f.updated,
    published: B16_DATE,
    modified: B16_DATE,
    howTo: { name: f.howToName, steps: f.steps },
    sections: [
      { title: f.shortTitle, paragraphs: [f.short] },
      { title: f.getTitle, bullets: f.get },
      { title: f.startTitle, numbered: true, bullets: f.steps },
      { title: f.otherTitle, bullets: f.other },
      {
        title: f.proTitle,
        paragraphs: [f.pro],
        links: [
          { href: "/pricing", label: f.pricingLabel, en: "/pricing" },
          { href: "/faq", label: f.faqLabel, en: "/faq" },
        ],
      },
    ],
    faqs: f.faqs,
    related: [],
    relatedEn: ["/translate-whatsapp-voice-message", "/best-apps-to-translate-whatsapp-voice-notes", "/pricing", "/faq"],
  };
}

export const FREE16: Record<string, LocalizedPage> = {
  es: free({
    slug: "app-gratis-para-traducir-audios",
    navLabel: "App gratis para traducir audios",
    title: "App gratis para traducir audios de WhatsApp",
    description:
      "¿Hay una app gratis para traducir audios? ReplyLingo: 3 traducciones gratis a la semana, sin cuenta, en iPhone y Android, en más de 100 idiomas.",
    h1: "¿Hay una app gratis para traducir audios de WhatsApp?",
    subtitle: "Qué obtienes gratis, qué es de pago y qué otras opciones gratuitas existen. Sin rodeos y sin obligarte a crear una cuenta.",
    updated: "Última actualización: 26 de noviembre de 2026",
    howToName: "Cómo traducir un audio gratis con ReplyLingo",
    steps: [
      "Instala ReplyLingo desde la App Store o Google Play y continúa como invitado.",
      "En WhatsApp, mantén pulsado el audio y toca Compartir.",
      "Elige ReplyLingo en el menú de compartir.",
      "Lee la traducción y escúchala. Con Mostrar original ves el texto en el idioma hablado.",
      "Si quieres contestar, graba en tu idioma, revisa la vista previa y comparte la respuesta en el mismo chat.",
    ],
    shortTitle: "La respuesta corta",
    short:
      "Sí. ReplyLingo es gratis para empezar en iPhone y Android: 3 traducciones gratis a la semana, sin cuenta y sin datos de pago. Detecta el idioma sola, traduce a más de 100 idiomas, lee la traducción en voz alta y te deja responder con tu voz (con voz hablada en 55 idiomas). Quien traduce a diario puede pasarse a Pro, que quita el límite. ReplyLingo es nuestra app.",
    getTitle: "Lo que tienes gratis",
    get: [
      "3 traducciones que se renuevan cada semana, sin datos de pago.",
      "Detección automática del idioma, texto original y traducción leída en voz alta.",
      "Respuesta de voz en el idioma de la otra persona. En el plan gratis, la respuesta grabada termina con un breve aviso hablado de ReplyLingo; Pro lo quita.",
      "Empiezas como invitado: entrar con Apple o Google es opcional.",
      "Un historial de tus traducciones que se queda en tu teléfono.",
    ],
    startTitle: "Cómo empezar gratis",
    otherTitle: "Otras opciones gratuitas",
    other: [
      "Escribir lo que oyes y pegarlo en Google Traductor: gratis, pero lento, y necesitas entender parte del idioma.",
      "Las transcripciones de WhatsApp: gratis, pero solo texto en el mismo idioma, sin traducir.",
      "Google Traductor o Microsoft Translator: gratis para texto y conversaciones, pero no abren un audio compartido desde el chat.",
    ],
    proTitle: "Cuándo merece la pena Pro",
    pro: "Las 3 traducciones semanales bastan para probar la app con mensajes reales. Si hablas a menudo con alguien en otro idioma, necesitarás más. Pro quita el límite. El precio actual aparece en la app antes de suscribirte y no se cobra nada si no lo decides.",
    pricingLabel: "Precios y plan gratis",
    faqLabel: "Preguntas frecuentes",
    faqs: [
      { q: "¿La app es realmente gratis?", a: "Empezar es gratis: 3 traducciones a la semana, sin cuenta ni datos de pago. Si necesitas más, puedes suscribirte a Pro. Solo se cobra si tú decides suscribirte." },
      { q: "¿Tengo que crear una cuenta?", a: "No. Puedes empezar como invitado. Entrar con Apple o Google es opcional." },
      { q: "¿Qué pasa cuando se acaban las traducciones gratis?", a: "Se renuevan cada semana. Si necesitas más, Pro quita el límite." },
      { q: "¿Funciona en iPhone y Android?", a: "Sí. ReplyLingo está en la App Store y en Google Play y funciona desde el menú de compartir." },
    ],
  }),
  fr: free({
    slug: "application-gratuite-traduire-message-vocal",
    navLabel: "Application gratuite pour traduire un vocal",
    title: "Application gratuite pour traduire un message vocal",
    description:
      "Existe-t-il une application gratuite pour traduire un vocal ? ReplyLingo : 3 traductions gratuites par semaine, sans compte, iPhone et Android.",
    h1: "Existe-t-il une application gratuite pour traduire un message vocal ?",
    subtitle: "Ce que vous avez gratuitement, ce qui est payant et les autres solutions gratuites. Sans détour et sans compte obligatoire.",
    updated: "Dernière mise à jour : 26 novembre 2026",
    howToName: "Traduire un vocal gratuitement avec ReplyLingo",
    steps: [
      "Installez ReplyLingo depuis l'App Store ou Google Play et continuez en invité.",
      "Dans WhatsApp, maintenez appuyé le vocal et touchez Partager.",
      "Choisissez ReplyLingo dans le menu de partage.",
      "Lisez et écoutez la traduction. Avec Afficher l'original, vous voyez le texte dans la langue parlée.",
      "Pour répondre, enregistrez-vous dans votre langue, vérifiez l'aperçu et partagez la réponse dans la conversation.",
    ],
    shortTitle: "La réponse courte",
    short:
      "Oui. ReplyLingo est gratuit pour commencer sur iPhone et Android : 3 traductions gratuites par semaine, sans compte ni coordonnées de paiement. L'application détecte la langue, traduit vers plus de 100 langues, lit la traduction à voix haute et vous laisse répondre avec votre voix (réponse parlée dans 55 langues). Pour un usage quotidien, l'abonnement Pro supprime la limite. ReplyLingo est notre application.",
    getTitle: "Ce que vous avez gratuitement",
    get: [
      "3 traductions renouvelées chaque semaine, sans coordonnées de paiement.",
      "Détection automatique de la langue, texte original et traduction lue à voix haute.",
      "Réponse vocale dans la langue de votre correspondant. Avec la version gratuite, la réponse enregistrée se termine par une courte mention parlée de ReplyLingo ; Pro la retire.",
      "Démarrage en invité : la connexion avec Apple ou Google est facultative.",
      "Un historique de vos traductions qui reste sur votre téléphone.",
    ],
    startTitle: "Comment commencer gratuitement",
    otherTitle: "Les autres solutions gratuites",
    other: [
      "Taper ce que vous entendez puis le coller dans Google Traduction : gratuit mais lent, et il faut déjà comprendre un peu la langue.",
      "La transcription de WhatsApp : gratuite, mais seulement du texte dans la même langue, sans traduction.",
      "Google Traduction ou Microsoft Traducteur : gratuits pour le texte et les conversations, mais ils n'ouvrent pas un vocal partagé depuis la discussion.",
    ],
    proTitle: "Quand Pro devient utile",
    pro: "Les 3 traductions hebdomadaires suffisent pour essayer l'application sur de vrais messages. Si vous échangez souvent avec quelqu'un dans une autre langue, il vous en faudra plus. Pro supprime la limite. Le prix actuel est affiché dans l'application avant l'abonnement et rien n'est débité sans votre accord.",
    pricingLabel: "Tarifs et offre gratuite",
    faqLabel: "Questions fréquentes",
    faqs: [
      { q: "L'application est-elle vraiment gratuite ?", a: "Le démarrage est gratuit : 3 traductions par semaine, sans compte ni paiement. Si vous en voulez plus, vous pouvez prendre Pro. Vous n'êtes débité que si vous vous abonnez." },
      { q: "Faut-il créer un compte ?", a: "Non. Vous pouvez commencer en invité. La connexion avec Apple ou Google est facultative." },
      { q: "Que se passe-t-il quand les traductions gratuites sont épuisées ?", a: "Elles reviennent chaque semaine. Pour en avoir davantage, Pro supprime la limite." },
      { q: "Est-ce que ça marche sur iPhone et Android ?", a: "Oui. ReplyLingo est sur l'App Store et Google Play et fonctionne depuis le menu de partage." },
    ],
  }),
  it: free({
    slug: "app-gratis-per-tradurre-messaggi-vocali",
    navLabel: "App gratis per tradurre i vocali",
    title: "App gratis per tradurre messaggi vocali WhatsApp",
    description:
      "C'è un'app gratis per tradurre i vocali? ReplyLingo: 3 traduzioni gratis a settimana, senza account, per iPhone e Android, in oltre 100 lingue.",
    h1: "Esiste un'app gratis per tradurre i messaggi vocali di WhatsApp?",
    subtitle: "Cosa ottieni gratis, cosa si paga e quali altre strade gratuite ci sono. In modo chiaro e senza obbligo di account.",
    updated: "Ultimo aggiornamento: 26 novembre 2026",
    howToName: "Tradurre un vocale gratis con ReplyLingo",
    steps: [
      "Installa ReplyLingo dall'App Store o da Google Play e continua come ospite.",
      "In WhatsApp tieni premuto il vocale e tocca Condividi.",
      "Scegli ReplyLingo nel menu di condivisione.",
      "Leggi e ascolta la traduzione. Con Mostra originale vedi il testo nella lingua parlata.",
      "Se vuoi rispondere, registra nella tua lingua, controlla l'anteprima e condividi la risposta nella chat.",
    ],
    shortTitle: "La risposta breve",
    short:
      "Sì. ReplyLingo è gratis per iniziare su iPhone e Android: 3 traduzioni gratis a settimana, senza account e senza dati di pagamento. L'app riconosce la lingua, traduce in oltre 100 lingue, legge la traduzione ad alta voce e ti permette di rispondere a voce (risposta parlata in 55 lingue). Chi traduce ogni giorno può passare a Pro, che toglie il limite. ReplyLingo è la nostra app.",
    getTitle: "Cosa hai gratis",
    get: [
      "3 traduzioni che si rinnovano ogni settimana, senza dati di pagamento.",
      "Riconoscimento automatico della lingua, testo originale e traduzione letta ad alta voce.",
      "Risposta vocale nella lingua dell'altra persona. Nel piano gratuito la risposta registrata termina con un breve avviso parlato di ReplyLingo; Pro lo rimuove.",
      "Inizi come ospite: l'accesso con Apple o Google è facoltativo.",
      "Una cronologia delle traduzioni che resta sul telefono.",
    ],
    startTitle: "Come iniziare gratis",
    otherTitle: "Altre strade gratuite",
    other: [
      "Scrivere ciò che senti e incollarlo in Google Traduttore: gratis ma lento, e devi già capire un po' la lingua.",
      "La trascrizione di WhatsApp: gratis, ma solo testo nella stessa lingua, senza traduzione.",
      "Google Traduttore o Microsoft Traduttore: gratis per testo e conversazioni, ma non aprono un vocale condiviso dalla chat.",
    ],
    proTitle: "Quando conviene Pro",
    pro: "Le 3 traduzioni settimanali bastano per provare l'app con messaggi veri. Se parli spesso con qualcuno in un'altra lingua te ne serviranno di più. Pro toglie il limite. Il prezzo attuale è mostrato nell'app prima di abbonarti e non viene addebitato nulla se non lo decidi tu.",
    pricingLabel: "Prezzi e piano gratuito",
    faqLabel: "Domande frequenti",
    faqs: [
      { q: "L'app è davvero gratis?", a: "Iniziare è gratis: 3 traduzioni a settimana, senza account né pagamento. Se te ne servono di più puoi abbonarti a Pro. Paghi solo se scegli di abbonarti." },
      { q: "Devo creare un account?", a: "No. Puoi iniziare come ospite. L'accesso con Apple o Google è facoltativo." },
      { q: "Cosa succede quando finiscono le traduzioni gratis?", a: "Si rinnovano ogni settimana. Se ne servono di più, Pro toglie il limite." },
      { q: "Funziona su iPhone e Android?", a: "Sì. ReplyLingo è su App Store e Google Play e funziona dal menu di condivisione." },
    ],
  }),
  nl: free({
    slug: "gratis-app-spraakberichten-vertalen",
    navLabel: "Gratis app om spraakberichten te vertalen",
    title: "Gratis app om spraakberichten te vertalen",
    description:
      "Is er een gratis app om spraakberichten te vertalen? ReplyLingo: 3 gratis vertalingen per week, zonder account, voor iPhone en Android.",
    h1: "Is er een gratis app om WhatsApp-spraakberichten te vertalen?",
    subtitle: "Wat je gratis krijgt, wat geld kost en welke andere gratis manieren er zijn. Eerlijk en zonder verplicht account.",
    updated: "Laatst bijgewerkt: 26 november 2026",
    howToName: "Gratis een spraakbericht vertalen met ReplyLingo",
    steps: [
      "Installeer ReplyLingo uit de App Store of Google Play en ga door als gast.",
      "Houd in WhatsApp het spraakbericht ingedrukt en tik op Delen.",
      "Kies ReplyLingo in het deelmenu.",
      "Lees en beluister de vertaling. Met Origineel tonen zie je de tekst in de gesproken taal.",
      "Wil je antwoorden? Spreek in je eigen taal, controleer het voorbeeld en deel het antwoord in de chat.",
    ],
    shortTitle: "Het korte antwoord",
    short:
      "Ja. ReplyLingo is gratis om te beginnen op iPhone en Android: 3 gratis vertalingen per week, zonder account en zonder betaalgegevens. De app herkent de taal zelf, vertaalt naar meer dan 100 talen, leest de vertaling voor en laat je met je stem antwoorden (gesproken in 55 talen). Wie dagelijks vertaalt, kan overstappen op Pro, dat de limiet opheft. ReplyLingo is onze eigen app.",
    getTitle: "Dit krijg je gratis",
    get: [
      "3 vertalingen die elke week vernieuwen, zonder betaalgegevens.",
      "Automatische taalherkenning, de originele tekst en een voorgelezen vertaling.",
      "Antwoorden met je stem in de taal van de ander. In de gratis versie eindigt een opgenomen antwoord met een korte gesproken ReplyLingo-melding; Pro haalt die weg.",
      "Je start als gast: inloggen met Apple of Google is optioneel.",
      "Een geschiedenis van je vertalingen die op je telefoon blijft.",
    ],
    startTitle: "Zo begin je gratis",
    otherTitle: "Andere gratis manieren",
    other: [
      "Uittypen wat je hoort en in Google Translate plakken: gratis maar traag, en je moet de taal al een beetje verstaan.",
      "De transcriptie van WhatsApp: gratis, maar alleen tekst in dezelfde taal, niet vertaald.",
      "Google Translate of Microsoft Translator: gratis voor tekst en gesprekken, maar ze openen geen spraakbericht dat je uit de chat deelt.",
    ],
    proTitle: "Wanneer Pro handig is",
    pro: "De 3 wekelijkse vertalingen zijn genoeg om de app met echte berichten te proberen. Praat je vaak met iemand in een andere taal, dan heb je er meer nodig. Pro heft de limiet op. De actuele prijs staat in de app voordat je je abonneert en er wordt niets afgeschreven zonder jouw keuze.",
    pricingLabel: "Prijzen en gratis versie",
    faqLabel: "Veelgestelde vragen",
    faqs: [
      { q: "Is de app echt gratis?", a: "Beginnen is gratis: 3 vertalingen per week, zonder account of betaling. Heb je meer nodig, dan kun je Pro nemen. Je betaalt alleen als je zelf een abonnement neemt." },
      { q: "Moet ik een account maken?", a: "Nee. Je kunt als gast beginnen. Inloggen met Apple of Google is optioneel." },
      { q: "Wat gebeurt er als de gratis vertalingen op zijn?", a: "Ze vernieuwen elke week. Wil je meer, dan heft Pro de limiet op." },
      { q: "Werkt het op iPhone en Android?", a: "Ja. ReplyLingo staat in de App Store en Google Play en werkt via het deelmenu." },
    ],
  }),
  ar: free({
    slug: "tatbiq-majani-li-tarjamat-rasael-sawtiya",
    navLabel: "تطبيق مجاني لترجمة الرسائل الصوتية",
    title: "تطبيق مجاني لترجمة الرسائل الصوتية في واتساب",
    description:
      "هل يوجد تطبيق مجاني لترجمة الرسائل الصوتية؟ ReplyLingo: ثلاث ترجمات مجانية أسبوعيًا، دون حساب، على آيفون وأندرويد، بأكثر من 100 لغة.",
    h1: "هل يوجد تطبيق مجاني لترجمة رسائل واتساب الصوتية؟",
    subtitle: "ما الذي تحصل عليه مجانًا، وما المدفوع، وما الطرق المجانية الأخرى. بوضوح ودون إلزامك بإنشاء حساب.",
    updated: "آخر تحديث: 26 نوفمبر 2026",
    howToName: "ترجمة رسالة صوتية مجانًا باستخدام ReplyLingo",
    steps: [
      "ثبّت ReplyLingo من App Store أو Google Play واختر المتابعة كضيف.",
      "في واتساب اضغط مطولًا على الرسالة الصوتية ثم اضغط مشاركة.",
      "اختر ReplyLingo من قائمة المشاركة.",
      "اقرأ الترجمة واستمع إليها. يُظهر لك خيار عرض النص الأصلي الكلام بلغته الأصلية.",
      "إذا أردت الرد، سجّل بلغتك وراجع المعاينة ثم شارك الرد في المحادثة نفسها.",
    ],
    shortTitle: "الإجابة المختصرة",
    short:
      "نعم. تطبيق ReplyLingo مجاني للبدء على آيفون وأندرويد: ثلاث ترجمات مجانية كل أسبوع، دون حساب ودون بيانات دفع. يتعرف التطبيق على اللغة تلقائيًا، ويترجم إلى أكثر من 100 لغة، ويقرأ الترجمة بصوت مسموع، ويتيح لك الرد بصوتك (الرد المنطوق متاح في 55 لغة). ومن يترجم يوميًا يمكنه الاشتراك في Pro الذي يزيل الحد. ReplyLingo تطبيقنا.",
    getTitle: "ما تحصل عليه مجانًا",
    get: [
      "ثلاث ترجمات تتجدد كل أسبوع دون بيانات دفع.",
      "تعرّف تلقائي على اللغة، والنص الأصلي، وترجمة مقروءة بصوت مسموع.",
      "رد صوتي بلغة الطرف الآخر. في النسخة المجانية ينتهي الرد المسجل بإشارة صوتية قصيرة إلى ReplyLingo، ويزيلها اشتراك Pro.",
      "تبدأ كضيف، وتسجيل الدخول عبر Apple أو Google اختياري.",
      "سجل لترجماتك يبقى على هاتفك.",
    ],
    startTitle: "كيف تبدأ مجانًا",
    otherTitle: "طرق مجانية أخرى",
    other: [
      "كتابة ما تسمعه ولصقه في ترجمة Google: مجانية لكنها بطيئة، وتحتاج إلى فهم جزء من اللغة.",
      "تفريغ الرسائل الصوتية في واتساب: مجاني لكنه نص باللغة نفسها دون ترجمة.",
      "ترجمة Google أو مترجم Microsoft: مجانيان للنصوص والمحادثات، لكنهما لا يفتحان رسالة صوتية تشاركها من المحادثة.",
    ],
    proTitle: "متى يكون Pro مفيدًا",
    pro: "تكفي الترجمات الثلاث الأسبوعية لتجربة التطبيق على رسائل حقيقية. إذا كنت تتحدث كثيرًا مع شخص بلغة أخرى فستحتاج إلى المزيد. يزيل Pro الحد، ويظهر السعر الحالي داخل التطبيق قبل الاشتراك، ولا يُخصم أي مبلغ دون قرارك.",
    pricingLabel: "الأسعار والخطة المجانية",
    faqLabel: "الأسئلة الشائعة",
    faqs: [
      { q: "هل التطبيق مجاني فعلًا؟", a: "البدء مجاني: ثلاث ترجمات أسبوعيًا دون حساب أو دفع. إن احتجت إلى المزيد يمكنك الاشتراك في Pro، ولا يُخصم شيء إلا إذا اشتركت." },
      { q: "هل أحتاج إلى إنشاء حساب؟", a: "لا. يمكنك البدء كضيف، وتسجيل الدخول عبر Apple أو Google اختياري." },
      { q: "ماذا يحدث عند انتهاء الترجمات المجانية؟", a: "تتجدد كل أسبوع. وإن احتجت إلى أكثر يزيل Pro الحد." },
      { q: "هل يعمل على آيفون وأندرويد؟", a: "نعم. ReplyLingo متاح في App Store وGoogle Play ويعمل من قائمة المشاركة." },
    ],
  }),
  pl: free({
    slug: "darmowa-aplikacja-do-tlumaczenia-wiadomosci-glosowych",
    navLabel: "Darmowa aplikacja do tłumaczenia głosówek",
    title: "Darmowa aplikacja do tłumaczenia wiadomości głosowych",
    description:
      "Czy jest darmowa aplikacja do tłumaczenia głosówek? ReplyLingo: 3 darmowe tłumaczenia tygodniowo, bez konta, na iPhone'a i Androida.",
    h1: "Czy istnieje darmowa aplikacja do tłumaczenia wiadomości głosowych z WhatsApp?",
    subtitle: "Co dostajesz za darmo, co jest płatne i jakie są inne darmowe sposoby. Jasno i bez obowiązkowego konta.",
    updated: "Ostatnia aktualizacja: 26 listopada 2026",
    howToName: "Jak za darmo przetłumaczyć głosówkę w ReplyLingo",
    steps: [
      "Zainstaluj ReplyLingo z App Store lub Google Play i wybierz Kontynuuj jako gość.",
      "W WhatsApp przytrzymaj wiadomość głosową i stuknij Udostępnij.",
      "Wybierz ReplyLingo w menu udostępniania.",
      "Przeczytaj i odsłuchaj tłumaczenie. Pokaż oryginał wyświetla tekst w języku nagrania.",
      "Aby odpowiedzieć, nagraj się w swoim języku, sprawdź podgląd i udostępnij odpowiedź w czacie.",
    ],
    shortTitle: "Krótka odpowiedź",
    short:
      "Tak. ReplyLingo można zacząć używać za darmo na iPhonie i Androidzie: 3 darmowe tłumaczenia tygodniowo, bez konta i bez danych płatności. Aplikacja sama rozpoznaje język, tłumaczy na ponad 100 języków, czyta tłumaczenie na głos i pozwala odpowiedzieć głosem (mówiona odpowiedź w 55 językach). Kto tłumaczy codziennie, może przejść na Pro, które usuwa limit. ReplyLingo to nasza aplikacja.",
    getTitle: "Co dostajesz za darmo",
    get: [
      "3 tłumaczenia odnawiane co tydzień, bez danych płatności.",
      "Automatyczne rozpoznawanie języka, tekst oryginału i tłumaczenie czytane na głos.",
      "Odpowiedź głosową w języku rozmówcy. W wersji darmowej nagrana odpowiedź kończy się krótką mówioną informacją o ReplyLingo; Pro ją usuwa.",
      "Start jako gość: logowanie przez Apple lub Google jest opcjonalne.",
      "Historię tłumaczeń, która zostaje na Twoim telefonie.",
    ],
    startTitle: "Jak zacząć za darmo",
    otherTitle: "Inne darmowe sposoby",
    other: [
      "Przepisanie tego, co słyszysz, i wklejenie do Tłumacza Google: za darmo, ale powoli, i trzeba już trochę rozumieć język.",
      "Transkrypcja w WhatsApp: za darmo, ale tylko tekst w tym samym języku, bez tłumaczenia.",
      "Tłumacz Google lub Microsoft Translator: darmowe do tekstu i rozmów, ale nie otworzą głosówki udostępnionej z czatu.",
    ],
    proTitle: "Kiedy warto Pro",
    pro: "3 tłumaczenia tygodniowo wystarczą, żeby sprawdzić aplikację na prawdziwych wiadomościach. Jeśli często rozmawiasz z kimś w innym języku, potrzebujesz więcej. Pro usuwa limit. Aktualna cena jest widoczna w aplikacji przed subskrypcją i nic nie zostanie pobrane bez Twojej decyzji.",
    pricingLabel: "Cennik i darmowy plan",
    faqLabel: "Częste pytania",
    faqs: [
      { q: "Czy aplikacja naprawdę jest darmowa?", a: "Początek jest darmowy: 3 tłumaczenia tygodniowo, bez konta i płatności. Jeśli potrzebujesz więcej, możesz wykupić Pro. Płacisz tylko wtedy, gdy zdecydujesz się na subskrypcję." },
      { q: "Czy muszę zakładać konto?", a: "Nie. Możesz zacząć jako gość. Logowanie przez Apple lub Google jest opcjonalne." },
      { q: "Co się dzieje po wykorzystaniu darmowych tłumaczeń?", a: "Odnawiają się co tydzień. Jeśli potrzebujesz więcej, Pro usuwa limit." },
      { q: "Czy działa na iPhonie i Androidzie?", a: "Tak. ReplyLingo jest w App Store i Google Play i działa z menu udostępniania." },
    ],
  }),
  uk: free({
    slug: "bezkoshtovnyi-dodatok-dlia-perekladu-holosovykh",
    navLabel: "Безкоштовний застосунок для перекладу голосових",
    title: "Безкоштовний перекладач голосових повідомлень",
    description:
      "Чи є безкоштовний застосунок для перекладу голосових? ReplyLingo: 3 безкоштовні переклади на тиждень, без акаунта, для iPhone та Android.",
    h1: "Чи є безкоштовний застосунок для перекладу голосових повідомлень у WhatsApp?",
    subtitle: "Що ви отримуєте безкоштовно, що платне і які ще є безкоштовні способи. Чесно й без обов'язкового акаунта.",
    updated: "Останнє оновлення: 26 листопада 2026",
    howToName: "Як безкоштовно перекласти голосове в ReplyLingo",
    steps: [
      "Встановіть ReplyLingo з App Store або Google Play і продовжіть як гість.",
      "У WhatsApp затисніть голосове повідомлення й натисніть «Поділитися».",
      "Виберіть ReplyLingo в меню поширення.",
      "Прочитайте й прослухайте переклад. Кнопка Show original показує текст мовою запису.",
      "Щоб відповісти, запишіть себе своєю мовою, перевірте попередній перегляд і надішліть відповідь у той самий чат.",
    ],
    shortTitle: "Коротка відповідь",
    short:
      "Так. ReplyLingo можна почати використовувати безкоштовно на iPhone та Android: 3 безкоштовні переклади щотижня, без акаунта й платіжних даних. Застосунок сам визначає мову, перекладає понад 100 мовами, читає переклад уголос і дає змогу відповісти голосом (озвучення відповіді 55 мовами). Для щоденного використання є Pro, який знімає обмеження. ReplyLingo — наш застосунок. Інтерфейс застосунку поки що не перекладено українською, але перекладати українською та з української можна.",
    getTitle: "Що ви отримуєте безкоштовно",
    get: [
      "3 переклади, які поновлюються щотижня, без платіжних даних.",
      "Автоматичне визначення мови, оригінальний текст і переклад, прочитаний уголос.",
      "Голосову відповідь мовою співрозмовника. У безкоштовній версії записана відповідь закінчується короткою голосовою згадкою про ReplyLingo; Pro її прибирає.",
      "Старт як гість: вхід через Apple або Google необов'язковий.",
      "Історію перекладів, яка зберігається на вашому телефоні.",
    ],
    startTitle: "Як почати безкоштовно",
    otherTitle: "Інші безкоштовні способи",
    other: [
      "Набрати почуте й вставити в Google Перекладач: безкоштовно, але повільно, і треба вже трохи розуміти мову.",
      "Розшифрування у WhatsApp: безкоштовно, але лише текст тією самою мовою, без перекладу.",
      "Google Перекладач або Microsoft Translator: безкоштовні для тексту й розмов, але не відкривають голосове, яким ви ділитеся з чату.",
    ],
    proTitle: "Коли варто взяти Pro",
    pro: "3 переклади на тиждень достатні, щоб випробувати застосунок на справжніх повідомленнях. Якщо ви часто спілкуєтеся з кимось іншою мовою, знадобиться більше. Pro знімає обмеження. Актуальну ціну показано в застосунку до оформлення, і без вашого рішення нічого не списується.",
    pricingLabel: "Ціни та безкоштовний план",
    faqLabel: "Часті запитання",
    faqs: [
      { q: "Застосунок справді безкоштовний?", a: "Почати можна безкоштовно: 3 переклади на тиждень без акаунта й оплати. Якщо треба більше, можна оформити Pro. Гроші списуються лише тоді, коли ви самі підписалися." },
      { q: "Чи потрібен акаунт?", a: "Ні. Можна почати як гість. Вхід через Apple або Google необов'язковий." },
      { q: "Що буде, коли безкоштовні переклади закінчаться?", a: "Вони поновлюються щотижня. Якщо треба більше, Pro знімає обмеження." },
      { q: "Чи працює на iPhone та Android?", a: "Так. ReplyLingo є в App Store та Google Play і працює через меню поширення." },
    ],
  }),
};
