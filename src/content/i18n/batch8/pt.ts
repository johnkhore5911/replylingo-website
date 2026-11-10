import type { LocalizedPage } from "../types";
import { appPages, type AppsBundle } from "./apps";

// Batch 8 (português do Brasil): Snapchat, Discord, LINE e WeChat. Escritas de forma nativa.
// Rótulos do app ("Compartilhar", "Mostrar original", "Gravar") de ReplyLingo-Mobile/src/locales/pt/common.json.

const B: AppsBundle = {
  lang: "pt",
  updated: "Atualizado em novembro de 2026",
  note: "Com base na ajuda pública e em guias consultados em novembro de 2026. Os menus mudam entre versões, então confira o seu app.",
  howToName: (n) => `Como traduzir um áudio do ${n} com o ReplyLingo`,
  howToSteps: (n) => [
    "Instale o ReplyLingo pela App Store ou Google Play e continue como convidado.",
    `Peça para a pessoa reenviar o áudio pelo WhatsApp ou Telegram, ou toque o áudio no ${n} com o volume alto e grave com o gravador do celular.`,
    "Abra a mensagem ou a gravação, toque em Compartilhar e escolha o ReplyLingo.",
    "Leia a transcrição, toque em Mostrar original para ver o texto no idioma falado e ouça a tradução no seu idioma.",
    "Toque em Gravar, diga sua resposta no seu idioma, ouça a prévia traduzida e envie pelo menu de compartilhar.",
  ],
  shortTitle: "Resposta curta",
  ownTitle: (n) => `O que o ${n} faz com áudios`,
  stepsTitle: "Passos",
  routeA: {
    heading: "O mais fácil: peça para reenviarem",
    items: [
      "Peça para a pessoa mandar a mesma mensagem como áudio do WhatsApp ou do Telegram, ou como arquivo de áudio.",
      "Pressione e segure o áudio lá, toque em Compartilhar e escolha o ReplyLingo.",
      "O ReplyLingo detecta o idioma, transcreve a mensagem e toca a tradução.",
    ],
  },
  routeB: (n) => ({
    heading: "Senão, grave enquanto toca",
    items: [
      `Abra a conversa do ${n} e toque o áudio com o volume alto, em um lugar silencioso.`,
      "Grave com o app Gravador de Voz no iPhone, ou com o gravador do seu Android (por exemplo, Google Recorder ou o Gravador de Voz da Samsung).",
      "Abra a gravação, toque em Compartilhar e escolha o ReplyLingo.",
      "Leia a transcrição, toque em Mostrar original para ver o texto no idioma falado e ouça a tradução.",
    ],
  }),
  limitsTitle: "O que não funciona bem",
  limits: [
    "Uma gravação feita pelo alto-falante também capta o barulho do ambiente e perde precisão. Nomes, números e endereços são os primeiros a errar, então confirme com quem enviou.",
    "O ReplyLingo funciona melhor com áudios de cerca de três minutos. Se o áudio for mais longo, os três primeiros minutos são traduzidos.",
    "A tradução falada usa uma voz sintética, não a voz de quem enviou nem a sua.",
    "Grave apenas conversas de que você participa e não compartilhe áudios de outras pessoas.",
  ],
  replyTitle: "Responda no idioma dela",
  reply: (n) =>
    `Toque em Gravar no ReplyLingo, escolha o idioma da outra pessoa e diga sua resposta no seu. O ReplyLingo traduz e fala no idioma dela (resposta falada em 55 idiomas, texto nos demais). Ouça a prévia e envie o áudio pelo menu de compartilhar para o app que vocês usam; WhatsApp e Telegram aceitam, e o ${n} pode não aceitar, então confira antes.`,
  shortTail:
    "Depois o ReplyLingo detecta o idioma, transcreve o áudio e lê a tradução em voz alta em poucos segundos, em mais de 100 idiomas, e você pode responder falando em 55 deles.",
  faqsGeneric: [
    {
      q: "Funciona no iPhone e no Android?",
      a: "Sim. O ReplyLingo está na App Store e no Google Play, e tanto o reenvio quanto a gravação funcionam nos dois.",
    },
    {
      q: "Quais idiomas ele entende?",
      a: "O ReplyLingo traduz entre mais de 100 idiomas e detecta sozinho o idioma da mensagem. A resposta falada existe em 55 deles; nos outros você recebe o texto traduzido.",
    },
    {
      q: "É grátis para começar?",
      a: "Sim. Você começa com 3 créditos grátis, sem cartão. Um áudio compartilhado custa meio crédito e uma resposta gravada custa um; o plano Pro tira o limite.",
    },
  ],
  waLabel: "Como traduzir um áudio do WhatsApp",
  replyLabel: "Como responder a um áudio em outro idioma",
  howLabel: "Como traduzir um áudio",
  waSlug: "traduzir-audio-whatsapp",
  replySlug: "responder-audio-em-outro-idioma",
  howSlug: "como-traduzir-um-audio",
  apps: {
    snapchat: {
      name: "Snapchat",
      slug: "traduzir-audio-do-snapchat",
      navLabel: "Como traduzir um áudio do Snapchat",
      title: "Traduzir um áudio do Snapchat — ReplyLingo",
      description:
        "O Snapchat não traduz notas de voz do chat. O que o app oferece e como traduzir um áudio do Snapchat com o ReplyLingo no iPhone ou Android.",
      h1: "Como traduzir um áudio do Snapchat",
      subtitle:
        "No Snapchat dá para mandar notas de voz em uma conversa, mas não achamos como traduzi-las dentro do app. Veja o que funciona hoje.",
      short:
        "Sim, com um jeitinho. O Snapchat não traduz notas de voz por conta própria e não conseguimos confirmar um botão de salvar ou compartilhar para as recebidas, então o ReplyLingo precisa receber o áudio como arquivo: peça para reenviarem como áudio do WhatsApp ou Telegram, ou grave com o gravador do celular enquanto toca e compartilhe a gravação com o ReplyLingo.",
      own: [
        "Envio: você pode gravar e mandar uma nota de voz em uma conversa do Snapchat, e a outra pessoa ouve ali mesmo.",
        "Tradução e transcrição: nas fontes que consultamos não há opção de traduzir ou transcrever notas de voz do chat.",
        "Salvar ou compartilhar: não conseguimos confirmar uma opção de salvar, baixar ou compartilhar uma nota recebida. Ferramentas da internet que dizem extrair o áudio do Snapchat não são recursos do app e não as recomendamos.",
      ],
      faqs: [
        {
          q: "O Snapchat consegue traduzir uma nota de voz?",
          a: "Até onde vimos, não. As notas de voz do chat tocam como áudio e não achamos tradução nem transcrição embutidas. O ReplyLingo traduz assim que o áudio chega a ele como arquivo.",
        },
        {
          q: "Posso salvar uma nota de voz do Snapchat para compartilhar?",
          a: "Não conseguimos confirmar um jeito embutido de salvar ou compartilhar. Peça para reenviarem pelo WhatsApp ou Telegram, ou grave enquanto toca.",
        },
      ],
    },
    discord: {
      name: "Discord",
      slug: "traduzir-audio-do-discord",
      navLabel: "Como traduzir um áudio do Discord",
      title: "Traduzir um áudio do Discord — ReplyLingo",
      description:
        "As mensagens de voz do Discord não têm botão de traduzir. O que o Discord oferece e como traduzir um áudio do Discord com o ReplyLingo.",
      h1: "Como traduzir uma mensagem de voz do Discord",
      subtitle:
        "As mensagens de voz do Discord tocam no canal ou na conversa privada, mas não há botão de traduzir. Veja o que o Discord faz e como conseguir a tradução.",
      short:
        "Sim, com um jeitinho. O Discord não traduz mensagens de voz por conta própria e, até onde conseguimos confirmar, o app de celular não tem botão embutido para baixá-las, então peça para reenviarem como áudio do WhatsApp ou Telegram ou como arquivo de áudio, ou grave com o gravador do celular enquanto toca e compartilhe a gravação com o ReplyLingo.",
      own: [
        "Envio: o Discord tem mensagens de voz, gravadas pelo botão do microfone ao lado da caixa de texto, que os outros ouvem no chat.",
        "Tradução: não achamos nenhum recurso de tradução ou transcrição para mensagens de voz do Discord.",
        "Salvar: no fórum de suporte do Discord há pedidos por uma opção de download, e guias online tiram o arquivo pelas ferramentas de desenvolvedor do navegador. Isso não é um recurso oficial e não o recomendamos. Já um arquivo de áudio anexado a uma mensagem é diferente: dá para baixar e compartilhar como qualquer anexo.",
      ],
      faqs: [
        {
          q: "O Discord traduz mensagens de voz?",
          a: "Até onde vimos, não. O Discord toca o áudio, mas não oferece tradução nem texto para mensagens de voz. O ReplyLingo traduz assim que o áudio chega a ele como arquivo.",
        },
        {
          q: "Como levo uma mensagem de voz do Discord para o ReplyLingo?",
          a: "Peça para reenviarem como áudio do WhatsApp ou Telegram ou como arquivo de áudio anexado, ou grave enquanto toca. Depois compartilhe com o ReplyLingo.",
        },
      ],
    },
    line: {
      name: "LINE",
      slug: "traduzir-audio-do-line",
      navLabel: "Como traduzir um áudio do LINE",
      title: "Traduzir um áudio do LINE — ReplyLingo",
      description:
        "O LINE não tem botão para traduzir mensagens de voz. O que o LINE oferece e como traduzir um áudio do LINE com o ReplyLingo no iPhone ou Android.",
      h1: "Como traduzir uma mensagem de voz do LINE",
      subtitle:
        "As mensagens de voz do LINE são muito usadas no Japão, em Taiwan e na Tailândia, mas não achamos tradução embutida. Veja como traduzir uma.",
      short:
        "Sim. O LINE não traduz mensagens de voz por conta própria; alguns guias descrevem salvá-las pelo Keep (pressione a mensagem, escolha Keep e salve no aparelho), e se a sua versão mostrar essa opção você pode compartilhar o arquivo salvo com o ReplyLingo. Se não, peça para reenviarem como áudio do WhatsApp ou Telegram, ou grave com o gravador do celular enquanto toca.",
      own: [
        "Envio: você grava uma mensagem de voz com o botão do microfone em uma conversa do LINE e a outra pessoa ouve ali.",
        "Tradução e transcrição: não achamos na ajuda do LINE nenhuma opção de traduzir ou transcrever mensagens de voz recebidas.",
        "Salvar: guias descrevem pressionar a mensagem, escolher Keep e depois salvar no aparelho, ou salvar pelo LINE no computador. Não conseguimos confirmar isso na ajuda do LINE e os menus mudam entre versões, então teste no seu app antes de contar com isso.",
      ],
      faqs: [
        {
          q: "O LINE traduz mensagens de voz?",
          a: "Até onde vimos, não. O LINE toca as mensagens de voz, mas não achamos tradução nem texto para as recebidas. Compartilhe o áudio com o ReplyLingo para ler e ouvir no seu idioma.",
        },
        {
          q: "Posso salvar uma mensagem de voz do LINE no celular?",
          a: "Guias falam de Keep e depois salvar no aparelho, mas não conseguimos confirmar na ajuda do LINE. Se a opção não aparecer, peça um reenvio ou grave a mensagem enquanto toca.",
        },
      ],
    },
    wechat: {
      name: "WeChat",
      slug: "traduzir-audio-do-wechat",
      navLabel: "Como traduzir um áudio do WeChat",
      title: "Traduzir um áudio do WeChat — ReplyLingo",
      description:
        "O WeChat converte mensagem de voz em texto, mas não traduz. O que o WeChat oferece e como traduzir um áudio do WeChat com o ReplyLingo.",
      h1: "Como traduzir uma mensagem de voz do WeChat",
      subtitle:
        "O WeChat consegue converter uma mensagem de voz em texto, mas em um idioma só e sem traduzir. Veja o que ele oferece e como conseguir a tradução.",
      short:
        "Sim, com um jeitinho. O WeChat não traduz mensagens de voz por conta própria e não conseguimos confirmar um jeito oficial de salvar uma recebida como arquivo de áudio, então peça para reenviarem como áudio do WhatsApp ou Telegram, ou grave com o gravador do celular enquanto toca e compartilhe a gravação com o ReplyLingo.",
      own: [
        "De voz para texto: a Central de Ajuda do WeChat descreve converter uma mensagem de voz em texto enquanto você grava, no idioma definido na sua conta. É voz para texto em um idioma, não tradução.",
        "Mensagens recebidas: guias mencionam uma opção de converter em texto nas mensagens recebidas, mas não conseguimos confirmar na ajuda do WeChat, e o texto continua no idioma falado.",
        "Salvar: não conseguimos confirmar um jeito oficial de salvar uma mensagem de voz recebida como arquivo. Guias citam formatos como AMR ou SILK, que muitos apps não abrem, mais um motivo para usar o reenvio ou a gravação.",
      ],
      faqs: [
        {
          q: "O WeChat traduz uma mensagem de voz?",
          a: "Até onde vimos, não. A ajuda do WeChat descreve converter a mensagem de voz em texto no idioma da sua conta. O ReplyLingo traduz para o seu idioma e lê em voz alta.",
        },
        {
          q: "Posso salvar uma mensagem de voz do WeChat?",
          a: "Não conseguimos confirmar um jeito oficial de salvar uma recebida. Peça para reenviarem pelo WhatsApp ou Telegram, ou grave enquanto toca.",
        },
      ],
    },
  },
};

export const ptBatch8: LocalizedPage[] = appPages(B);
