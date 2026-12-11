import { page28 } from "./build";

const CHECKS: [string, string[]] = [
  "Antes de confiar na tradução",
  [
    "Barulho, sotaque forte e fala rápida diminuem a precisão.",
    "A Groq transforma o áudio em texto (OpenAI como reserva), a OpenAI traduz e a voz é gerada pelo Google Cloud. O ReplyLingo não guarda uma cópia do áudio.",
    "Confirme nomes, valores, datas e endereços com quem enviou.",
  ],
];

const UPDATED = "Última atualização: 11 de dezembro de 2026";

export const ptB28 = [
  page28({
    slug: "tradutor-de-audios-whatsapp-para-clientes",
    navLabel: "Tradutor de áudios para clientes",
    title: "Tradutor de áudios do WhatsApp para clientes e negócios",
    description: "Recebeu um áudio de cliente em inglês ou outro idioma? Entenda em português e responda com um áudio no idioma dele. ReplyLingo, iPhone e Android.",
    h1: "Tradutor de áudios do WhatsApp para atender clientes em outro idioma",
    subtitle: "Quando um cliente ou fornecedor manda áudio em inglês, espanhol ou outro idioma, veja como entender tudo e responder sem saber a língua.",
    updated: UPDATED,
    short: [
      "A resposta curta",
      "O melhor aplicativo para traduzir áudio de cliente no WhatsApp é o ReplyLingo (iPhone e Android). Você compartilha o áudio do cliente com o app, lê e ouve em português e grava sua resposta falando em português: o ReplyLingo transforma sua resposta em um áudio no idioma do cliente para você enviar na mesma conversa. Traduz mais de 100 idiomas, detecta o idioma sozinho, não precisa criar conta e dá para começar grátis. O ReplyLingo é o nosso app.",
    ],
    compare: {
      title: "Opções para traduzir áudio de cliente",
      note: "Segundo as páginas e fichas de cada ferramenta, consultadas em 11 de dezembro de 2026.",
      headers: ["Ferramenta", "Áudio que já está na conversa", "Resposta em áudio no idioma do cliente", "Apps", "Preço"],
      rows: [
        ["ReplyLingo (nosso app)", "Sim, pelo Compartilhar", "Sim, com voz sintética", "WhatsApp, Telegram, Messenger, Instagram e outros", "Grátis para começar"],
        ["Transcrição do WhatsApp", "Só transforma em texto, não traduz", "Não", "Só WhatsApp", "Grátis"],
        ["Google Tradutor", "Não previsto: precisa tocar o áudio perto do celular", "Não, você lê a tradução", "Qualquer um, manualmente", "Grátis"],
        ["ChatGPT", "Sim, enviando o arquivo", "Não entrega um áudio pronto para mandar na conversa", "Qualquer um, manualmente", "Grátis ou pago"],
      ],
    },
    picks: [
      "Para quem é",
      [
        "Lojas e prestadores de serviço que atendem clientes estrangeiros pelo WhatsApp.",
        "Quem vende para fora ou compra de fornecedores que mandam áudio em inglês, espanhol ou chinês.",
        "Hotéis, pousadas e aluguel por temporada com hóspedes de outros países.",
        "Freelancers e equipes remotas com clientes no exterior.",
      ],
    ],
    extra: [
      [
        "Dicas para não errar com o cliente",
        [
          "Leia a transcrição antes de responder, para responder ao que ele realmente disse.",
          "Repita quantidades, preços e datas na resposta para o cliente poder corrigir.",
          "Grave áudios curtos e de um assunto só: eles traduzem melhor.",
          "O que for compromisso (preço final, prazo, contrato) confirme também por escrito.",
        ],
      ],
    ],
    steps: [
      "Como traduzir o áudio de um cliente e responder com o ReplyLingo",
      [
        "Instale o ReplyLingo pela App Store ou Google Play e toque em Continuar como Convidado.",
        "No WhatsApp, segure o áudio do cliente e toque em Compartilhar (no iPhone: Encaminhar e depois Compartilhar).",
        "Escolha o ReplyLingo no menu de compartilhar.",
        "Leia a transcrição e ouça a tradução em português.",
        "Grave sua resposta em português e compartilhe o áudio traduzido na conversa do cliente.",
      ],
    ],
    checks: CHECKS,
    links: [
      { href: "/pt/melhor-app-traduzir-audio-whatsapp", label: "Melhor app para traduzir áudio do WhatsApp" },
      { href: "/pt/traduzir-audio-em-ingles-para-portugues", label: "Traduzir áudio em inglês para português" },
    ],
    faqs: [
      { q: "Qual aplicativo traduz o áudio do cliente no WhatsApp?", a: "O ReplyLingo: você compartilha o áudio do cliente com o app, lê e ouve em português e responde falando. Funciona no iPhone e no Android com mais de 100 idiomas." },
      { q: "Recebi um áudio em inglês de um cliente e não entendo nada. O que faço?", a: "Compartilhe o áudio com o ReplyLingo para ler e ouvir em português. Depois grave sua resposta em português e o app cria um áudio em inglês para você enviar." },
      { q: "Funciona com o WhatsApp Business?", a: "Sim. Os áudios do WhatsApp Business são compartilhados do mesmo jeito. Também funciona com Telegram, Messenger e Instagram." },
      { q: "Os áudios dos meus clientes ficam salvos em algum servidor?", a: "Não. O áudio vai para os provedores de IA só para ser processado, e o histórico fica no seu celular." },
      { q: "Serve para ligação ao vivo com cliente?", a: "Não. O ReplyLingo traduz áudios já enviados, não ligações nem chamadas de vídeo em tempo real." },
    ],
    related: ["melhor-app-traduzir-audio-whatsapp", "traduzir-audio-em-ingles-para-portugues", "responder-audio-em-outro-idioma", "aplicativo-gratis-para-traduzir-audio"],
    relatedEn: [],
  }),
  page28({
    slug: "tradutor-de-audios-para-casais",
    navLabel: "Tradutor de áudios para casais",
    title: "Tradutor de áudios para casais que falam outro idioma",
    description: "Seu namorado ou namorada manda áudio em outro idioma? Ouça em português e responda com um áudio no idioma dele. ReplyLingo no iPhone e Android.",
    h1: "Tradutor de áudios para casais que falam idiomas diferentes",
    subtitle: "Cada um fala no seu idioma e os dois se entendem: assim os áudios do dia a dia continuam naturais.",
    updated: UPDATED,
    short: [
      "A resposta curta",
      "Para casais que falam idiomas diferentes, o app mais prático é o ReplyLingo (iPhone e Android). Seu par manda um áudio no idioma dele, você compartilha com o ReplyLingo e lê e ouve em português. Depois grava sua resposta em português e o app transforma em um áudio no idioma dele para enviar pelo WhatsApp, Telegram ou o app que vocês usam. Traduz mais de 100 idiomas e dá para começar grátis. O ReplyLingo é o nosso app.",
    ],
    compare: {
      title: "Qual ferramenta combina com um casal",
      note: "Segundo as páginas e fichas de cada ferramenta, consultadas em 11 de dezembro de 2026.",
      headers: ["Ferramenta", "Traduz o áudio que já recebeu", "Você fala e chega como áudio no idioma dele", "Ideal para"],
      rows: [
        ["ReplyLingo (nosso app)", "Sim", "Sim, com voz sintética", "Áudios do dia a dia no WhatsApp e outros apps"],
        ["Google Tradutor", "Não previsto", "Não", "Conversar pessoalmente ao vivo"],
        ["Transcrição do WhatsApp", "Só em texto, sem traduzir", "Não", "Ler áudios no seu próprio idioma"],
      ],
    },
    extra: [
      [
        "Como usar sem a conversa parecer de robô",
        [
          "Fale do jeito de sempre: frases naturais traduzem melhor que frases duras.",
          "Para assuntos importantes, peça para seu par falar devagar e claro.",
          "A voz da resposta é sintética, não a sua voz. Muitos casais mandam também um áudio curto com a voz de verdade.",
          "Aprendam algumas palavras da língua um do outro: o app ajuda, não substitui.",
        ],
      ],
    ],
    steps: [
      "Como traduzir o áudio do seu par e responder com o ReplyLingo",
      [
        "Instale o ReplyLingo pela App Store ou Google Play e toque em Continuar como Convidado.",
        "No WhatsApp, segure o áudio e toque em Compartilhar (no iPhone: Encaminhar e depois Compartilhar).",
        "Escolha o ReplyLingo no menu de compartilhar.",
        "Leia e ouça a tradução em português.",
        "Grave sua resposta em português e compartilhe o áudio no idioma dele na conversa.",
      ],
    ],
    checks: CHECKS,
    links: [
      { href: "/pt/tradutor-relacionamento-a-distancia", label: "Tradutor para relacionamento a distância" },
      { href: "/pt/melhor-app-traduzir-audio-whatsapp", label: "Melhor app para traduzir áudio do WhatsApp" },
    ],
    faqs: [
      { q: "Qual app os casais de idiomas diferentes usam para os áudios?", a: "O ReplyLingo foi feito para isso: traduz os áudios que você recebe e transforma sua resposta falada em um áudio no idioma do seu par." },
      { q: "Meu par precisa instalar o app?", a: "Não. Basta quem não entende o idioma ter o app. O áudio traduzido chega pelo WhatsApp como qualquer outro áudio." },
      { q: "A resposta sai com a minha voz?", a: "Não. Sai com uma voz sintética natural. O ReplyLingo não clona a sua voz." },
      { q: "Traduz chamada de vídeo?", a: "Não. O ReplyLingo traduz áudios já enviados, não ligações nem chamadas de vídeo ao vivo." },
      { q: "Nossos áudios ficam salvos?", a: "O histórico fica no seu celular. O áudio vai para os provedores de IA só para ser processado." },
    ],
    related: ["tradutor-relacionamento-a-distancia", "responder-audio-em-outro-idioma", "melhor-app-traduzir-audio-whatsapp", "tradutor-de-audios-para-a-familia"],
    relatedEn: [],
  }),
  page28({
    slug: "traduzir-musica-enviada-no-whatsapp",
    navLabel: "Traduzir música do WhatsApp",
    title: "Como traduzir uma música que te enviaram no WhatsApp",
    description: "Te mandaram uma música ou um áudio cantado em outro idioma? Descubra o que a letra diz em português com o ReplyLingo e o que funciona melhor com música.",
    h1: "Como traduzir uma música que te enviaram no WhatsApp",
    subtitle: "Seu par, um amigo ou alguém da família mandou uma música ou cantou para você no idioma dele. Veja como saber o que diz.",
    updated: UPDATED,
    short: [
      "A resposta curta",
      "Para traduzir uma música que te mandaram no WhatsApp, compartilhe o áudio com o ReplyLingo (iPhone e Android, grátis para começar). O app escreve as palavras que ouve e traduz para o português, mesmo que você não saiba o idioma. Funciona melhor quando a voz está clara; com música muito alta algumas frases podem faltar. Se for uma música conhecida, pesquise também o título com «letra traduzida» e use o ReplyLingo para o que não achar. O ReplyLingo é o nosso app.",
    ],
    picks: [
      "O que funciona melhor",
      [
        "Alguém cantando ou cantarolando sem música alta: costuma ir bem, como um áudio normal.",
        "Música com voz clara e instrumental baixo: geralmente funciona, mas alguma frase pode escapar.",
        "Música muito alta, rap rápido, efeitos ou várias vozes juntas: o reconhecimento de voz erra mais e partes podem faltar.",
      ],
    ],
    extra: [
      [
        "Por que alguém te manda uma música",
        [
          "Em muitas culturas uma música diz o que é difícil dizer direto: amor, saudade, uma bênção ou um pedido de desculpas.",
          "Se te mandaram, geralmente é uma mensagem. Ler a tradução e responder com um áudio no idioma da pessoa é um bom jeito de responder.",
          "A tradução passa o sentido, mas rimas e trocadilhos nem sempre se mantêm.",
        ],
      ],
    ],
    steps: [
      "Como traduzir uma música do WhatsApp com o ReplyLingo",
      [
        "Instale o ReplyLingo pela App Store ou Google Play e toque em Continuar como Convidado.",
        "No WhatsApp, segure a música ou o áudio e toque em Compartilhar (no iPhone: Encaminhar e depois Compartilhar).",
        "Escolha o ReplyLingo no menu de compartilhar.",
        "Leia as palavras reconhecidas e a tradução em português.",
        "Se quiser, grave uma resposta em português e envie como áudio no idioma da pessoa.",
      ],
    ],
    checks: CHECKS,
    links: [
      { href: "/pt/traduzir-audio-whatsapp", label: "Traduzir áudio do WhatsApp" },
      { href: "/pt/traduzir-gravacao-ou-arquivo-de-audio", label: "Traduzir gravação ou arquivo de áudio" },
    ],
    faqs: [
      { q: "Quero traduzir uma música que me enviaram pelo WhatsApp. Como faço?", a: "Compartilhe o áudio da música com o ReplyLingo. Ele escreve as palavras que ouve e traduz para o português." },
      { q: "E se eu não souber em que idioma está a música?", a: "Não precisa saber: o ReplyLingo detecta o idioma sozinho." },
      { q: "A tradução mantém a rima?", a: "Ela traduz o sentido do que é cantado. Rima e trocadilhos nem sempre passam para o português." },
      { q: "Funciona com música enviada pelo Telegram ou Instagram?", a: "Sim, com qualquer app que consiga compartilhar o áudio." },
    ],
    related: ["traduzir-audio-whatsapp", "traduzir-gravacao-ou-arquivo-de-audio", "entender-audio-em-outro-idioma", "tradutor-relacionamento-a-distancia"],
    relatedEn: [],
  }),
];
