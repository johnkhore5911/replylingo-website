import { page26 } from "./build";

export const ptB26 = [
  page26({
    slug: "replylingo-vs-chattune",
    enPath: "/replylingo-vs-chattune",
    navLabel: "ReplyLingo vs ChatTune",
    title: "ReplyLingo vs ChatTune: qual app traduz melhor os áudios?",
    description: "ReplyLingo ou ChatTune para traduzir áudios do WhatsApp: iPhone ou Android, como cada um funciona, idiomas, anúncios e privacidade, segundo as lojas.",
    h1: "ReplyLingo vs ChatTune para traduzir áudios do WhatsApp",
    subtitle: "Os dois traduzem áudios do WhatsApp e deixam você responder com um áudio traduzido. Funcionam de jeitos bem diferentes.",
    updated: "Última atualização: 9 de dezembro de 2026",
    short: [
      "Resposta rápida",
      "Escolha o ReplyLingo se você usa iPhone, recebe áudios também pelo Telegram, Messenger ou Instagram, ou conversa com alguém em um dos 100+ idiomas dele: você compartilha o áudio com o app, ouve em português e responde falando para a pessoa receber um áudio no idioma dela. Escolha o ChatTune se você usa Android, só WhatsApp e quer ver as traduções por cima da conversa: ele precisa da permissão de Acessibilidade do Android, pode mostrar anúncios e funciona offline com pacotes de idioma. O ReplyLingo é o nosso app.",
    ],
    compare: {
      title: "ReplyLingo e ChatTune lado a lado",
      note: "Segundo a página do ChatTune no Google Play (versão 1.0.130), consultada em 9 de dezembro de 2026.",
      headers: ["", "ReplyLingo (nosso app)", "ChatTune"],
      rows: [
        ["Plataformas", "iPhone e Android", "Android 9 ou superior"],
        ["Apps de mensagem", "Qualquer app que compartilhe áudio", "WhatsApp"],
        ["Como recebe o áudio", "Pelo Compartilhar, um por vez", "Camada sobre a tela do WhatsApp (Acessibilidade)"],
        ["Resposta como áudio traduzido", "Sim", "Sim"],
        ["Traduz mensagens escritas dentro da conversa", "Não", "Sim"],
        ["Idiomas", "100+", "33 na lista"],
        ["Offline", "Não", "Sim, com pacotes baixados"],
        ["Conta", "Não precisa", "Não precisa"],
      ],
    },
    picks: [
      "Qual combina com você",
      [
        "Você tem iPhone: ReplyLingo. O ChatTune está no Google Play para Android.",
        "Os áudios chegam pelo Telegram, Messenger, Instagram, Signal ou Viber: ReplyLingo. A página do ChatTune diz que os recursos são pensados para o WhatsApp.",
        "Você não quer dar permissão de Acessibilidade para um app ler a sua tela: o ReplyLingo só vê os áudios que você compartilha.",
        "Você quer traduzir também as mensagens escritas dentro do WhatsApp enquanto rola a conversa: ChatTune.",
        "Precisa traduzir sem internet no Android: o modo no aparelho do ChatTune. O ReplyLingo precisa de conexão.",
      ],
    ],
    steps: [
      "Como traduzir um áudio do WhatsApp e responder com o ReplyLingo",
      [
        "Instale o ReplyLingo pela App Store ou Google Play e toque em Continuar como convidado.",
        "No WhatsApp, segure o áudio e toque em Compartilhar (no iPhone: Encaminhar e depois Compartilhar).",
        "Escolha o ReplyLingo no menu de compartilhamento.",
        "Leia e ouça a tradução em português.",
        "Grave a sua resposta em português e compartilhe o áudio traduzido na conversa.",
      ],
    ],
    checks: [
      "Antes de confiar na tradução",
      [
        "Barulho, sotaques fortes e fala rápida diminuem a precisão.",
        "O Groq transcreve o áudio (OpenAI como reserva), a OpenAI traduz e a voz é gerada pelo Google Cloud. O ReplyLingo não guarda cópia do áudio.",
        "Confirme nomes, números, datas e endereços com quem enviou.",
      ],
    ],
    links: [
      { href: "https://play.google.com/store/apps/details?id=com.avenzasoft.chattune", label: "ChatTune no Google Play" },
      { href: "/pt/replylingo-vs-vocalingo", label: "ReplyLingo vs VocaLingo" },
    ],
    faqs: [
      { q: "O ChatTune funciona no iPhone?", a: "Ele está no Google Play para Android 9 ou superior. O ReplyLingo funciona no iPhone e no Android." },
      { q: "O ChatTune traduz áudios do Telegram ou Messenger?", a: "A página dele diz que os recursos são pensados para o WhatsApp. O ReplyLingo traduz áudios de qualquer app que consiga compartilhá-los." },
      { q: "Por que o ChatTune pede permissão de Acessibilidade?", a: "Ele usa essa permissão para ler a tela do WhatsApp e colocar as traduções sobre as mensagens. O ReplyLingo não precisa dela porque você compartilha cada áudio." },
      { q: "Os dois respondem com áudio traduzido?", a: "Sim. Nos dois você grava no seu idioma e envia um áudio no idioma da outra pessoa." },
      { q: "Qual tem mais idiomas?", a: "O ChatTune lista 33 idiomas. O ReplyLingo traduz mais de 100." },
    ],
    related: ["replylingo-vs-vocalingo", "melhor-app-traduzir-audio-whatsapp", "aplicativo-para-traduzir-audio-do-whatsapp-comparacao", "melhor-app-android-traduzir-audios"],
    relatedEn: [],
  }),
];
