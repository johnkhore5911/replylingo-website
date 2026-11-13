import type { LocalizedPage } from "../types";

// Batch 7 (Portuguese, Brazil): voice translator, multilingual voicemail greeting, WhatLingo alternative.
// In-app labels ("Gravar", "Mostrar original") come from ReplyLingo-Mobile/src/locales/pt/common.json.

const U = "Atualizado: novembro de 2026";

export const ptBatch7: LocalizedPage[] = [
  {
    slug: "tradutor-de-voz",
    enPath: "/voice-translator-app",
    navLabel: "Tradutor de voz: traduza áudios e responda falando",
    title: "Tradutor de voz: app para áudios em 100+ idiomas",
    description:
      "Tradutor de voz para iPhone e Android: traduz um áudio para o seu idioma e responde com voz no dele. 100+ idiomas, 3 traduções grátis por semana.",
    h1: "Tradutor de voz: entenda um áudio e responda no idioma dele",
    subtitle:
      "Um tradutor de voz que trabalha com os áudios que você já recebe: ele ouve, traduz, lê o resultado em voz alta e fala sua resposta no idioma da outra pessoa.",
    lastUpdated: U,
    published: "2026-11-06",
    modified: "2026-11-06",
    howTo: {
      name: "Como usar um tradutor de voz com um áudio",
      steps: [
        "Instale o ReplyLingo pela App Store ou Google Play e continue como convidado.",
        "No chat, mantenha o áudio pressionado, toque em Compartilhar e escolha o ReplyLingo.",
        "Leia a transcrição e ouça a tradução no seu idioma.",
        "Grave sua resposta no seu idioma e ouça a prévia traduzida.",
        "Envie o áudio traduzido para o mesmo chat pelo menu de compartilhamento.",
      ],
    },
    sections: [
      {
        title: "Resposta rápida",
        paragraphs: [
          "O ReplyLingo é um tradutor de voz para iPhone e Android: você compartilha um áudio com o app e, em poucos segundos, lê e ouve no seu idioma. Depois grava a resposta falando no seu idioma e o app a diz no idioma do outro; ele traduz para mais de 100 idiomas e a resposta falada existe em 55.",
        ],
      },
      {
        title: "Como usar, passo a passo",
        numbered: true,
        bullets: [
          "Instale o ReplyLingo pela App Store ou Google Play. Você pode continuar como convidado.",
          "No WhatsApp ou em outro chat, mantenha o áudio pressionado, toque em Compartilhar e escolha o ReplyLingo.",
          "O app detecta o idioma falado. Leia a transcrição e ouça a tradução; em Mostrar original você vê o texto como foi dito.",
          "Grave a resposta naturalmente, sem falar devagar nem simplificar.",
          "Ouça a prévia da voz traduzida e envie para o chat por Compartilhar.",
          "Para começar você a conversa, abra a aba Gravar, escolha o idioma do destinatário e fale.",
        ],
      },
      {
        title: "O que cobre e o que não cobre",
        table: {
          headers: ["Você quer…", "ReplyLingo", "Alternativa comum"],
          minWidth: "34rem",
          rows: [
            ["Entender um áudio recebido", "Sim, você o compartilha com o app", "Digitar à mão e usar um tradutor de texto"],
            ["Responder com um áudio", "Sim, no idioma do remetente (voz em 55 idiomas)", "Responder por escrito"],
            ["Interpretar uma conversa ao vivo", "Não é a função dele", "O modo conversa de um tradutor geral"],
            ["Traduzir uma ligação enquanto acontece", "Não", "Não é suportado pelo ReplyLingo"],
          ],
        },
      },
      {
        title: "Limites que vale conhecer",
        bullets: [
          "A voz da tradução é sintética: não é uma gravação da sua própria voz.",
          "Funciona melhor com áudios de até cerca de três minutos; se forem mais longos, traduzem-se os três primeiros.",
          "Ruído de fundo reduz a precisão. Confira nomes, números e endereços.",
          "É preciso internet para traduzir e gravar; o Histórico pode ser ouvido offline.",
        ],
        links: [
          { href: "/pt/precos", label: "Preços e teste grátis" },
          { href: "/pt/idiomas-suportados", label: "Idiomas suportados" },
        ],
      },
    ],
    faqs: [
      {
        q: "Qual é o melhor tradutor de voz para áudios do WhatsApp?",
        a: "Depende do que você precisa. Para entender um áudio recebido e responder com outro áudio no idioma do remetente, o ReplyLingo foi feito para isso. Para interpretar uma conversa ao vivo, um tradutor geral com modo conversa serve melhor.",
      },
      {
        q: "Ele traduz minha voz enquanto falo?",
        a: "Ele traduz uma mensagem gravada: você fala, para e recebe o áudio traduzido para ouvir e enviar. Não é um intérprete para uma conversa que está acontecendo naquele instante.",
      },
      {
        q: "A outra pessoa precisa do app?",
        a: "Não. Ela recebe um áudio comum no idioma dela, no chat que já usa. Só você precisa do ReplyLingo.",
      },
      {
        q: "É grátis?",
        a: "Você pode começar grátis, com 3 traduções grátis que renovam toda semana. A assinatura Pro remove o limite e novos assinantes têm 3 dias de teste grátis; o preço atual aparece no app.",
      },
    ],
    related: ["como-traduzir-um-audio", "responder-audio-em-outro-idioma", "traduzir-audio-whatsapp"],
  },
  {
    slug: "mensagem-de-caixa-postal-em-varios-idiomas",
    enPath: "/multilingual-voicemail-greeting",
    navLabel: "Mensagem de caixa postal em vários idiomas",
    title: "Mensagem de caixa postal em vários idiomas — ReplyLingo",
    description:
      "Como criar uma saudação de caixa postal em vários idiomas: grave no seu, escolha o idioma e receba o áudio traduzido. Sem precisar falar outras línguas.",
    h1: "Como criar uma mensagem de caixa postal em vários idiomas",
    subtitle:
      "Você fala só o seu idioma. O ReplyLingo transforma a mensagem em um áudio em cada idioma escolhido, pronto para compartilhar.",
    lastUpdated: U,
    published: "2026-11-06",
    modified: "2026-11-06",
    howTo: {
      name: "Como criar uma saudação de caixa postal em vários idiomas",
      steps: [
        "Escreva a saudação no seu idioma: quem você é, quando retorna a ligação, outro contato.",
        "Abra a aba Gravar do ReplyLingo e escolha o primeiro idioma de destino.",
        "Grave a saudação no seu idioma e ouça a prévia traduzida.",
        "Compartilhe o áudio em um lugar onde possa guardá-lo, como Arquivos ou e-mail.",
        "Repita para cada idioma e confira como sua operadora ou central aceita uma saudação.",
      ],
    },
    sections: [
      {
        title: "Resposta rápida",
        paragraphs: [
          "Para ter uma mensagem de caixa postal em vários idiomas, grave o texto no seu idioma na aba Gravar do ReplyLingo, escolha o idioma de destino e ouça o áudio traduzido; depois repita com o próximo idioma e compartilhe cada arquivo. O app cria o áudio, mas poder enviá-lo como saudação depende da sua operadora ou da sua central telefônica.",
        ],
      },
      {
        title: "O que dá e o que não dá para fazer",
        bullets: [
          "Você obtém a saudação falada nos idiomas com resposta em voz (55), sem falá-los.",
          "Você sempre grava no seu idioma: uma gravação não é reaproveitada para vários idiomas. Escolha o idioma, grave e repita para o próximo.",
          "O ReplyLingo não altera sua caixa postal. Algumas operadoras e centrais aceitam um arquivo de áudio; outras só gravam por ligação.",
          "A voz é sintética, não a sua.",
        ],
      },
      {
        title: "Passo a passo",
        numbered: true,
        bullets: [
          "Escreva uma saudação curta: seu nome ou empresa, quando retorna e o que a pessoa deve fazer. Textos curtos se traduzem melhor.",
          "No ReplyLingo, abra Gravar e escolha no seletor o idioma da primeira versão.",
          "Toque para começar a gravar e leia a saudação em ritmo normal, no seu idioma.",
          "Aguarde alguns segundos e ouça a prévia da voz traduzida.",
          "Se algo soar estranho, grave de novo. Ouça duas vezes números e nomes.",
          "Compartilhe o áudio em Arquivos, e-mail ou outro app para guardá-lo e passe ao próximo idioma.",
        ],
      },
      {
        title: "Como colocar na sua caixa postal",
        paragraphs: [
          "Veja primeiro as configurações de caixa postal da operadora ou da central. Se aceitarem um arquivo de áudio, use o que você salvou. Se só gravarem por ligação, o ReplyLingo não consegue inserir o áudio por você; pergunte ao fornecedor se há envio de arquivo.",
          "Uma única saudação falando vários idiomas em sequência exigiria juntar os áudios em um só arquivo, o que o ReplyLingo não faz. Algumas centrais oferecem uma saudação por idioma ou um menu de idiomas.",
        ],
        links: [
          { href: "/pt/tradutor-de-voz", label: "Tradutor de voz: como funciona" },
          { href: "/pt/idiomas-suportados", label: "Idiomas suportados" },
        ],
      },
    ],
    faqs: [
      {
        q: "Posso gravar a saudação uma vez e tê-la em outros idiomas?",
        a: "Você grava no seu idioma a cada vez. Para cada idioma extra, escolhe-o em Gravar, diz a mesma saudação e recebe o áudio traduzido. Você nunca precisa falar os outros idiomas.",
      },
      {
        q: "O ReplyLingo altera minha caixa postal?",
        a: "Não. Ele gera o áudio. Usá-lo como saudação depende do que a sua operadora ou central aceita.",
      },
      {
        q: "Em quais idiomas a saudação pode ser falada?",
        a: "O ReplyLingo traduz para mais de 100 idiomas e a voz está disponível em 55. Nos demais você recebe só o texto traduzido.",
      },
      {
        q: "É grátis?",
        a: "Você pode testar com 3 traduções grátis que renovam toda semana. A assinatura Pro remove o limite e novos assinantes têm 3 dias de teste grátis.",
      },
    ],
    related: ["tradutor-de-voz", "responder-audio-em-outro-idioma", "idiomas-suportados"],
  },
  {
    slug: "alternativa-ao-whatlingo",
    enPath: "/whatlingo-alternative",
    navLabel: "Alternativa ao WhatLingo",
    title: "Alternativa ao WhatLingo: ReplyLingo para áudios",
    description:
      "Procurando uma alternativa ao WhatLingo? Comparação honesta: o que cada app faz com áudios, como se responde e quanto dura o teste grátis.",
    h1: "Alternativa ao WhatLingo: quando o ReplyLingo é a melhor escolha",
    subtitle:
      "Os dois apps ajudam com o WhatsApp em outro idioma. A diferença está em como você responde, e é isso que decide.",
    lastUpdated: U,
    note: "Os dados do concorrente vêm da nossa comparação de outubro de 2026 e podem ter mudado. Confira na App Store.",
    published: "2026-11-06",
    modified: "2026-11-06",
    sections: [
      {
        title: "Resposta rápida",
        paragraphs: [
          "O ReplyLingo é uma alternativa ao WhatLingo se você quer responder a um áudio com outro áudio: grava no seu idioma e o app diz no dele. O WhatLingo é um app de tradução de chat e, pela nossa comparação de outubro de 2026, as respostas são digitadas; se você lê e digita mais, ele pode servir melhor.",
        ],
      },
      {
        title: "Lado a lado",
        table: {
          headers: ["", "ReplyLingo", "WhatLingo"],
          minWidth: "36rem",
          rows: [
            ["Ideal para", "Áudios nos dois sentidos", "Traduzir chats digitando"],
            ["Traduz áudios recebidos", "Sim", "Sim"],
            ["Resposta em áudio no idioma dele", "Sim (voz em 55 idiomas)", "Não, as respostas são digitadas"],
            ["Idiomas", "Traduz para mais de 100", "Veja a página na App Store"],
            ["Teste grátis", "3 dias para novos assinantes, mais 3 traduções grátis que renovam toda semana", "7 dias (outubro de 2026)"],
          ],
        },
      },
      {
        title: "Quem deve escolher qual",
        bullets: [
          "ReplyLingo, se família, parceiro(a) ou colegas mandam áudios e você quer responder falando no idioma deles.",
          "WhatLingo, se você lê e digita mais e quer mensagens de chat traduzidas.",
          "Na dúvida, teste os dois: ambos têm um jeito gratuito de começar.",
        ],
      },
      {
        title: "Onde o ReplyLingo fica devendo",
        bullets: [
          "Ele trata mensagens de voz gravadas, não ligações ao vivo.",
          "A resposta falada usa voz sintética, não a sua.",
          "O Pro é pago depois do teste; o preço atual aparece no app.",
        ],
        links: [
          { href: "/replylingo-vs-whatlingo-vs-transcriber-for-whatsapp", label: "Comparação completa: ReplyLingo, WhatLingo, Transcriber e Owll (em inglês)" },
          { href: "/pt/melhor-app-traduzir-audio-whatsapp", label: "O melhor app para traduzir áudios do WhatsApp" },
        ],
      },
    ],
    faqs: [
      {
        q: "Qual é uma boa alternativa ao WhatLingo?",
        a: "Para responder com áudio, o ReplyLingo: você grava no seu idioma e o app diz no do outro. Para traduzir chats digitando, o WhatLingo pode continuar sendo a melhor opção.",
      },
      {
        q: "O WhatLingo responde com áudio?",
        a: "Na nossa comparação de outubro de 2026, as respostas do WhatLingo eram digitadas. Veja a página dele na App Store para os recursos atuais.",
      },
      {
        q: "O ReplyLingo é mais barato que o WhatLingo?",
        a: "Não listamos preços aqui porque mudam por país e plano. Cada app mostra o seu na App Store antes da assinatura.",
      },
      {
        q: "Funciona com o WhatsApp?",
        a: "Sim. Mantenha um áudio do WhatsApp pressionado, toque em Compartilhar e escolha o ReplyLingo. Também funciona com o Telegram e qualquer app que compartilhe arquivo de áudio.",
      },
    ],
    related: ["tradutor-de-voz", "responder-audio-em-outro-idioma", "melhor-app-traduzir-audio-whatsapp"],
  },
];
