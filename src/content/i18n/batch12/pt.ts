import { pairs12, type Pair12, type Ui12 } from "./build";

// Batch 12 (português), 21 de novembro de 2026. Rótulos do app conferidos em ReplyLingo-Mobile/src/locales/pt/common.json.
const ui: Ui12 = {
  updated: "Última atualização: 21 de novembro de 2026",
  shortTitle: "A resposta curta",
  stepsTitle: "Passo a passo",
  replyTitle: "Como responder sem saber o idioma",
  whoTitle: "Para quem serve",
  tipsTitle: "Dicas para uma tradução mais clara",
  short: (p) =>
    `Para traduzir um áudio de ${p.l} para o português, compartilhe o áudio do WhatsApp ou do Telegram com o ReplyLingo, um app para iPhone e Android que começa grátis. O app detecta ${p.lThe}, escreve o que foi dito, traduz para o português e lê em voz alta. Depois você grava sua resposta em português e o ReplyLingo fala em ${p.l}, pronta para enviar na mesma conversa.`,
  steps: (p) => [
    "Instale o ReplyLingo pela App Store ou pelo Google Play e continue como convidado.",
    "Em Configurações, abra Idioma Preferido para Tradução e escolha português, se ainda não estiver selecionado.",
    `No WhatsApp ou no Telegram, segure o áudio em ${p.l} e toque em Compartilhar.`,
    "Escolha o ReplyLingo no menu de compartilhamento.",
    "Leia a tradução em português e ouça. Com Mostrar original você vê o texto no idioma falado.",
    "Grave sua resposta em português. O ReplyLingo traduz e fala no idioma de quem escreveu. Envie de volta pelo menu de compartilhamento, na mesma conversa.",
  ],
  howTo: (p) => `Traduzir um áudio de ${p.l} para o português com o ReplyLingo`,
  reply: (p) =>
    `Você não precisa saber ${p.l} para responder. Grave a resposta em português, o ReplyLingo traduz e fala em ${p.l} com uma voz gerada por computador, e você pode ouvir antes de enviar. A voz não é uma gravação sua. Se a resposta tiver número, data ou endereço, confira de novo antes de mandar.`,
  tips: [
    "Se o áudio for muito longo, peça para dividir em trechos de um ou dois minutos: o ReplyLingo traduz os três primeiros minutos e avisa.",
    "Uma gravação em lugar silencioso funciona melhor do que uma com música ou barulho de rua.",
    "Se o assunto for dinheiro, saúde ou questão jurídica, confirme o essencial com quem enviou.",
  ],
  faqs: (p) => [
    {
      q: `O WhatsApp traduz áudios de ${p.l} para o português?`,
      a: "Sozinho, não. O WhatsApp consegue transcrever alguns áudios no mesmo idioma, só para uma lista limitada de idiomas, mas não traduz. Um tradutor de texto também não ajuda se você não tem o texto. Com o ReplyLingo você tem a transcrição e a tradução em uma só etapa.",
    },
    {
      q: "Quanto custa?",
      a: "O ReplyLingo começa grátis, com 3 traduções gratuitas que se renovam toda semana e sem dados de pagamento. O plano Pro tira o limite. O preço atual aparece no app.",
    },
    {
      q: "Qual a duração máxima do áudio?",
      a: "O ReplyLingo funciona melhor com áudios de até uns três minutos. Se for mais longo, ele traduz os três primeiros minutos e o app avisa.",
    },
    {
      q: "E a minha privacidade?",
      a: "O histórico das suas conversas fica no seu aparelho, e o ReplyLingo não guarda nos servidores uma cópia dos seus áudios, transcrições ou traduções. O áudio é enviado a provedores de IA (OpenAI e Google Cloud) apenas enquanto a tradução é processada. Os detalhes estão na política de privacidade.",
    },
  ],
  baseRelated: ["traduzir-audio-whatsapp", "responder-audio-em-outro-idioma", "como-traduzir-um-audio"],
  relatedEn: ["/translate-whatsapp-voice-message", "/reply-to-voice-message-in-another-language", "/pricing", "/languages"],
};

const pairs: Pair12[] = [
  {
    slug: "traduzir-audio-de-espanhol-para-portugues",
    l: "espanhol",
    lThe: "o espanhol",
    navLabel: "Traduzir um áudio de espanhol para português",
    title: "Traduzir áudio de espanhol para português — ReplyLingo",
    description:
      "Traduza um áudio do WhatsApp em espanhol para o português: compartilhe com o ReplyLingo, leia e ouça em português e responda com voz em espanhol.",
    h1: "Como traduzir um áudio do WhatsApp de espanhol para português",
    subtitle:
      "Espanhol e português se parecem tanto que enganam: você pega metade da frase e perde o resto. Assim você entende tudo e responde no idioma deles.",
    whyTitle: "Por que o espanhol falado engana quem fala português",
    why: [
      "Escrito, o espanhol se deixa ler bem para quem fala português. Falado é outra história: a velocidade, a pronúncia do s, do d e do j e as palavras que parecem iguais mas significam outra coisa (os falsos amigos) fazem você entender a ideia geral e errar o detalhe. Num áudio, você não consegue reler.",
      "O ReplyLingo detecta o espanhol sozinho, seja da Espanha, do México, da Argentina ou de outro país, sem que você escolha a variante. Com fala muito rápida, gírias, sotaque forte ou barulho de fundo a precisão cai, como em qualquer reconhecimento de voz, e nomes de pessoas, endereços e valores são o que mais vale conferir.",
    ],
    who: [
      "Quem trabalha, estuda ou namora com alguém da Argentina, do Paraguai, do Uruguai, do Chile, da Colômbia, da Venezuela ou de outro país hispânico.",
      "Equipes, clientes e fornecedores que se falam por áudio em espanhol.",
      "Quem mora na fronteira ou recebe imigrantes hispânicos e troca mensagens de voz no dia a dia.",
      "Quem estuda espanhol e quer conferir se entendeu direito.",
    ],
    faqs: [
      {
        q: "Existe app para traduzir áudio de espanhol para português?",
        a: "Sim. O ReplyLingo, para iPhone e Android, traduz áudios em espanhol do WhatsApp, do Telegram e de qualquer app que permita compartilhar áudio, lê em português e deixa você responder com voz em espanhol.",
      },
      {
        q: "Não dá para entender espanhol sem traduzir?",
        a: "Dá para entender o geral, mas os falsos amigos e a fala rápida escondem detalhes importantes, como um horário, um valor ou uma negação. Com a tradução completa e Mostrar original você sabe exatamente o que foi dito.",
      },
      {
        q: "Funciona com espanhol de países diferentes?",
        a: "O ReplyLingo detecta o espanhol automaticamente. A precisão pode variar conforme o sotaque, a velocidade da fala e o ruído, então confirme com quem enviou os dados importantes.",
      },
    ],
  },
  {
    slug: "traduzir-audio-de-frances-para-portugues",
    l: "francês",
    lThe: "o francês",
    navLabel: "Traduzir um áudio de francês para português",
    title: "Traduzir áudio de francês para português — ReplyLingo",
    description:
      "Traduza um áudio do WhatsApp em francês para o português: compartilhe com o ReplyLingo, leia e ouça em português e responda com voz em francês.",
    h1: "Como traduzir um áudio do WhatsApp de francês para português",
    subtitle:
      "Chegou um áudio em francês e as palavras passam todas coladas. Assim você lê e ouve em português e responde sem escrever em francês.",
    whyTitle: "O francês falado: por que é difícil acompanhar",
    why: [
      "Mesmo quem estudou francês ou lê com facilidade tropeça num áudio: as palavras se ligam umas às outras, muitas letras finais não são pronunciadas e o ritmo rápido faz várias palavras soarem como uma só. Num áudio você não consegue parar numa palavra nem reler.",
      "O ReplyLingo detecta o francês automaticamente, seja da França, da Bélgica, da Suíça, do Canadá ou da África, sem que você escolha a variante. Com fala muito rápida, gírias, mistura de idiomas na mesma frase, sotaque forte ou barulho de fundo a precisão cai, como em qualquer reconhecimento de voz. Nomes, endereços e valores são o que mais vale conferir.",
    ],
    who: [
      "Famílias e amigos com alguém na França, na Suíça, na Bélgica, no Canadá ou em países africanos de língua francesa.",
      "Quem vive, estuda ou trabalha num país francófono e troca áudios com colegas e vizinhos.",
      "Empresas e profissionais que atendem clientes ou fornecedores de língua francesa.",
      "Quem estuda francês e quer conferir se entendeu direito.",
    ],
    faqs: [
      {
        q: "Existe app para traduzir áudio de francês para português?",
        a: "Sim. O ReplyLingo, para iPhone e Android, traduz áudios em francês do WhatsApp, do Telegram e de qualquer app que permita compartilhar áudio, lê em português e deixa você responder com voz em francês.",
      },
      {
        q: "Funciona com o francês do Canadá, da Bélgica ou da África?",
        a: "O ReplyLingo detecta o francês automaticamente, sem que você escolha a variante. A precisão pode variar conforme o sotaque, a velocidade da fala e o ruído, então confirme com quem enviou os dados importantes.",
      },
      {
        q: "Preciso saber francês para responder?",
        a: "Não. Você grava a resposta em português e o ReplyLingo traduz e fala em francês. A voz é gerada por computador, não é uma gravação sua.",
      },
    ],
  },
  {
    slug: "traduzir-audio-de-ucraniano-para-portugues",
    l: "ucraniano",
    lThe: "o ucraniano",
    navLabel: "Traduzir um áudio de ucraniano para português",
    title: "Traduzir áudio de ucraniano para português — ReplyLingo",
    description:
      "Traduza um áudio do WhatsApp em ucraniano para o português: compartilhe com o ReplyLingo, leia e ouça em português e responda com voz em ucraniano.",
    h1: "Como traduzir um áudio do WhatsApp de ucraniano para português",
    subtitle:
      "Um áudio em ucraniano, em alfabeto cirílico e numa língua que você não conhece. Assim você lê e ouve em português e responde no idioma da pessoa.",
    whyTitle: "O ucraniano falado e o alfabeto cirílico",
    why: [
      "O ucraniano usa o alfabeto cirílico e tem sons e palavras que não lembram o português, então não dá para adivinhar de ouvido nem copiar um texto para um tradutor: num áudio não existe texto. Só depois de transcrito o áudio pode ser traduzido.",
      "O ReplyLingo detecta o ucraniano automaticamente e trabalha com o som, então você não precisa ler nem escrever em cirílico. Muita gente alterna entre ucraniano e russo na mesma conversa, e essa mistura, junto com fala rápida, sotaque forte ou barulho de fundo, pode reduzir a precisão, como em qualquer reconhecimento de voz. Confira nomes, endereços e valores com quem enviou.",
    ],
    who: [
      "Famílias, vizinhos e amigos com alguém da Ucrânia, aqui ou lá.",
      "Escolas, igrejas, ONGs e voluntários que acolhem famílias ucranianas e recebem mensagens de voz.",
      "Empregadores, colegas de trabalho e proprietários que falam com pessoas de língua ucraniana.",
      "Quem estuda ucraniano e quer conferir se entendeu direito.",
    ],
    faqs: [
      {
        q: "Existe app para traduzir áudio de ucraniano para português?",
        a: "Sim. O ReplyLingo, para iPhone e Android, traduz áudios em ucraniano do WhatsApp, do Telegram e de qualquer app que permita compartilhar áudio, lê em português e deixa você responder com voz em ucraniano.",
      },
      {
        q: "Preciso saber ler o alfabeto cirílico?",
        a: "Não. Um áudio é som, e o ReplyLingo entrega a tradução em português como texto e em voz, sem que você precise ler ou escrever em cirílico.",
      },
      {
        q: "Funciona se a pessoa mistura ucraniano e russo?",
        a: "O ReplyLingo detecta o idioma automaticamente, mas a mistura de idiomas na mesma frase pode reduzir a precisão. Para o que for importante, confirme com quem enviou.",
      },
    ],
  },
];

export const ptB12 = pairs12(ui, pairs);
