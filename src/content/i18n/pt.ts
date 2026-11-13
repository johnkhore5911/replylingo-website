import type { LocalizedLanguage } from "./types";
import { ptBatch7 } from "./batch7/pt";
import { ptBatch8 } from "./batch8/pt";
import { ptBatch1 } from "./batch1/pt";
import { ptBatch6 } from "./batch6/pt";
import { ptBatch2 } from "./batch2/pt";
import { ptBatch3 } from "./batch3/pt";

export const pt: LocalizedLanguage = {
  lang: "pt",
  locale: "pt-BR",
  ogLocale: "pt_BR",
  dir: "ltr",
  ui: {
    guideEyebrow: "Guia",
    breadcrumbHome: "Início",
    faqHeading: "Perguntas frequentes",
    relatedHeading: "Guias relacionados:",
    ctaTitle: "Teste no próximo áudio que você receber",
    ctaSubtitle: "Grátis para começar. Não precisa de conta.",
    hubTitle: "ReplyLingo em português — traduza áudios do WhatsApp",
    hubSubtitle:
      "Entenda qualquer áudio em outro idioma e responda na sua língua, em segundos. Compartilhe o áudio com o ReplyLingo e ele transcreve, traduz e fala a tradução para você.",
    hubDescription:
      "O ReplyLingo traduz áudios do WhatsApp com IA no iPhone e no Android. Receba o áudio, ouça a tradução e responda por voz no idioma da outra pessoa.",
    hubGuidesHeading: "Guias em português",
    languageName: "Português",
    appStore: "Baixar na App Store",
    googlePlay: "Disponível no Google Play",
    englishVersion: "Read this guide in English",
  },
  hubSections: [
    {
      title: "Como o ReplyLingo funciona",
      bullets: [
        "Compartilhe o áudio do WhatsApp (ou de outro app) com o ReplyLingo.",
        "Ele transcreve, detecta o idioma e traduz para a sua língua, e você ouve a tradução falada.",
        "Grave sua resposta na sua língua: ela é traduzida e falada no idioma de quem enviou.",
        "Envie o áudio traduzido de volta pelo WhatsApp.",
      ],
    },
  ],
  hubFaqs: [
    {
      q: "O ReplyLingo funciona só com o WhatsApp?",
      a: "Não. Funciona com qualquer app que permita compartilhar um arquivo de áudio, como Telegram, Instagram e Messenger, mas foi pensado para áudios do WhatsApp.",
    },
    {
      q: "Quais idiomas são aceitos?",
      a: "Mais de 100 idiomas. Em alguns deles você recebe só o texto da tradução, sem a voz.",
    },
    {
      q: "Preciso criar uma conta?",
      a: "Não. Dá para começar como convidado. Também é possível entrar com Google ou Apple.",
    },
  ],
  pages: [
    {
      slug: "traduzir-audio-whatsapp",
      enPath: "/translate-whatsapp-voice-message",
      navLabel: "Como traduzir áudio do WhatsApp",
      title: "Como traduzir áudio do WhatsApp — ReplyLingo",
      description:
        "O WhatsApp só traduz mensagens de texto, não áudios. Veja 3 formas reais de entender um áudio em outro idioma e responder na sua língua, passo a passo.",
      h1: "Como traduzir um áudio do WhatsApp",
      subtitle:
        "Recebeu um áudio em um idioma que você não fala? Veja como entender o que foi dito e responder na sua língua, com ou sem o ReplyLingo.",
      sections: [
        {
          title: "O WhatsApp traduz áudios?",
          paragraphs: [
            "Não. O WhatsApp lançou a tradução de mensagens em setembro de 2025, mas ela só funciona para mensagens de texto: basta manter o dedo na mensagem e escolher a opção de traduzir, em conversas individuais, grupos e canais.",
            "O WhatsApp também pode transcrever alguns áudios em texto, em um conjunto limitado de idiomas, se você ativar a transcrição de mensagens de voz nas configurações do WhatsApp. Mas transcrever não é traduzir: o texto sai no mesmo idioma em que o áudio foi gravado. Se você não entende esse idioma, a transcrição não ajuda.",
            "Ou seja, para um áudio em um idioma que você não entende, é preciso outra solução.",
          ],
        },
        {
          title: "Método 1: transcrever você mesmo e traduzir o texto",
          bullets: [
            "Ouça o áudio e digite o que entender, do jeito que der.",
            "Cole o texto no Google Tradutor ou em outro tradutor de texto.",
            "Leia a tradução e, para responder, escreva sua resposta, traduza e envie.",
          ],
          paragraphs: [
            "É grátis, mas lento, e só funciona se você já entende o idioma o bastante para transcrevê-lo, justamente o que falta quando você não o fala.",
          ],
        },
        {
          title: "Método 2: a transcrição integrada do WhatsApp",
          paragraphs: [
            "Só serve se o idioma da transcrição for o mesmo idioma em que o áudio foi gravado, e ela não traduz. Você ainda teria que copiar o texto para um tradutor, e nem todos os idiomas são aceitos.",
          ],
        },
        {
          title: "Método 3: compartilhar o áudio com o ReplyLingo",
          bullets: [
            "No WhatsApp, abra o áudio, toque em Compartilhar e escolha o ReplyLingo.",
            "O ReplyLingo transcreve, traduz e fala a tradução para você em segundos.",
            "Grave sua resposta na sua língua: o ReplyLingo traduz e fala no idioma de quem enviou.",
            "Envie a resposta traduzida de volta pelo WhatsApp, pela tela de compartilhamento.",
          ],
          paragraphs: [
            "É o único dos três métodos que resolve os dois lados: entender e também responder, sem digitar nada e sem sair do formato de áudio em que a conversa já acontece.",
          ],
        },
        {
          title: "E o Google Tradutor?",
          paragraphs: [
            "O Google Tradutor é ótimo para texto e para conversas ao vivo com o celular no meio das duas pessoas, mas ele não recebe um arquivo de áudio que alguém já mandou para você. Você teria que transcrever à mão primeiro, que é o método 1. O ReplyLingo foi feito para esse momento: o áudio chega como arquivo, e é esse arquivo que é traduzido, falado e respondido.",
          ],
        },
      ],
      faqs: [
        {
          q: "O WhatsApp traduz mensagens de voz?",
          a: "Não. A tradução do WhatsApp funciona só em mensagens de texto. Ele pode transcrever alguns áudios em texto, em um número limitado de idiomas, mas não traduz.",
        },
        {
          q: "Qual a forma mais rápida de traduzir um áudio do WhatsApp?",
          a: "Compartilhar o áudio com um app feito para isso, como o ReplyLingo. Ele transcreve, traduz e fala a mensagem para você em segundos, sem copiar e colar em outro tradutor.",
        },
        {
          q: "Posso responder na minha língua e a resposta ser traduzida?",
          a: "Sim, com o ReplyLingo. Você grava a resposta no seu idioma, e ela é traduzida e falada no idioma de quem enviou, antes de você mandar.",
        },
        {
          q: "Traduzir áudio do WhatsApp é grátis?",
          a: "O método manual (transcrever e colar em um tradutor de texto) é grátis, mas lento. O ReplyLingo é grátis para começar, com 3 traduções grátis que renovam toda semana, e tem assinatura Pro para quem usa com frequência.",
        },
        {
          q: "Funciona com áudios de grupos?",
          a: "Sim. O método é o mesmo, não importa de onde veio o áudio. Compartilhe o arquivo com o ReplyLingo a partir de qualquer conversa, individual ou em grupo.",
        },
        {
          q: "“Áudio” e “mensagem de voz” são a mesma coisa no WhatsApp?",
          a: "Sim. O ReplyLingo trata os dois do mesmo jeito: compartilhe o áudio, e ele é transcrito, traduzido e falado para você.",
        },
      ],
      related: [
        "entender-audio-em-outro-idioma",
        "melhor-app-traduzir-audio-whatsapp",
        "traduzir-audio-no-iphone",
        "audio-do-whatsapp-para-texto",
        "traduzir-audio-whatsapp-android",
        "como-traduzir-um-audio",
        "traduzir-audio-do-telegram",
        "tradutor-de-audios-para-a-familia",
        "traduzir-audio-em-ingles-para-portugues",
      ],
    },
    {
      slug: "entender-audio-em-outro-idioma",
      enPath: "/understand-voice-message-in-another-language",
      navLabel: "Entender o áudio de um familiar em outro idioma e responder",
      title: "Entender áudios em outro idioma — ReplyLingo",
      description:
        "Tem família ou amigos que falam outro idioma e mandam áudios? Veja como entender cada áudio e responder por voz, na sua língua, sem digitar nada.",
      h1: "Entender áudios em outro idioma e responder por voz",
      subtitle:
        "Pais, avós, parentes ou amigos que moram em outro país e mandam áudios que você não entende por completo. Ou o contrário: você é quem fala outro idioma e quer ser entendido.",
      sections: [
        {
          title: "O problema dos dois lados da conversa",
          paragraphs: [
            "Muita gente se comunica com a família por áudio, porque é mais rápido e mais pessoal do que digitar. Quando cada lado fala um idioma diferente, o áudio vira uma barreira: quem recebe não entende, e quem envia não sabe se foi compreendido.",
            "O ReplyLingo resolve os dois lados. Quem recebe entende o áudio na própria língua, e quem responde fala na própria língua e é entendido na língua do outro.",
          ],
        },
        {
          title: "Como funciona, passo a passo",
          bullets: [
            "Abra o áudio no WhatsApp (ou em outro app), toque em Compartilhar e escolha o ReplyLingo.",
            "O ReplyLingo transcreve o áudio, detecta o idioma e traduz para o idioma que você escolheu.",
            "Você ouve a tradução falada por uma voz natural e também pode ler o texto.",
            "Grave sua resposta na sua língua. O ReplyLingo traduz e fala no idioma de quem enviou.",
            "Ouça a prévia e envie o áudio traduzido de volta pelo WhatsApp.",
          ],
        },
        {
          title: "Para quem é útil",
          bullets: [
            "Quem tem parentes no exterior que falam outro idioma.",
            "Quem mora fora do Brasil e quer entender áudios em português, ou responder em português sem se atrapalhar.",
            "Casais e amigos que se falam por áudio em idiomas diferentes.",
          ],
          paragraphs: [
            "Vozes e idiomas: são mais de 100 idiomas, e você escolhe a voz que fala a tradução.",
          ],
        },
        {
          title: "E a privacidade?",
          paragraphs: [
            "O histórico das suas conversas fica no seu aparelho. Para traduzir, o áudio é processado por serviços de IA e a política de privacidade explica quais. Você pode ler os detalhes na página de privacidade do site.",
          ],
        },
      ],
      faqs: [
        {
          q: "Preciso de conta para usar?",
          a: "Não. Você pode começar como convidado, sem criar conta. Também é possível entrar com Google ou Apple.",
        },
        {
          q: "Quantos idiomas o ReplyLingo entende?",
          a: "Mais de 100 idiomas. Alguns idiomas podem trazer apenas o texto da tradução, sem a voz.",
        },
        {
          q: "Funciona com outros apps além do WhatsApp?",
          a: "Sim. Qualquer app que permita compartilhar um arquivo de áudio, como Telegram, Instagram ou Messenger, funciona do mesmo jeito.",
        },
        {
          q: "É grátis?",
          a: "É grátis para começar, com um limite de traduções. A assinatura Pro remove o limite e é cobrada pela App Store ou pelo Google Play.",
        },
      ],
      related: [
        "traduzir-audio-whatsapp",
        "melhor-app-traduzir-audio-whatsapp",
        "responder-audio-em-outro-idioma",
        "tradutor-relacionamento-a-distancia",
      ],
    },
    {
      slug: "melhor-app-traduzir-audio-whatsapp",
      enPath: "/best-apps-to-translate-whatsapp-voice-notes",
      navLabel: "O melhor app para traduzir áudios do WhatsApp",
      title: "Melhor app para traduzir áudio do WhatsApp — ReplyLingo",
      description:
        "Qual app traduz áudios do WhatsApp no iPhone e no Android? Comparamos ReplyLingo, a transcrição do WhatsApp, o Google Tradutor e outras opções.",
      h1: "O melhor app para traduzir áudios do WhatsApp (iPhone e Android)",
      subtitle:
        "Chegou um áudio num idioma que você não fala. Estes são os apps que as pessoas usam de verdade, o que cada um faz e qual escolher.",
      sections: [
        {
          title: "A resposta curta: ReplyLingo",
          paragraphs: [
            "O melhor app para traduzir áudios do WhatsApp é o ReplyLingo, disponível para iPhone e Android e grátis para começar. Você compartilha o áudio do WhatsApp e o ReplyLingo transcreve, traduz para o seu idioma e lê em voz alta com uma voz natural, em mais de 100 idiomas. O idioma é detectado automaticamente.",
            "Ele também resolve a resposta: você grava o que quer dizer no seu idioma e o ReplyLingo traduz e fala no idioma de quem te mandou o áudio, pronto para enviar pelo WhatsApp. Funciona do mesmo jeito com Telegram, Instagram, Messenger e qualquer app que compartilhe um arquivo de áudio.",
          ],
        },
        {
          title: "Como traduzir um áudio do WhatsApp no iPhone",
          bullets: [
            "Baixe o ReplyLingo na App Store. Não precisa criar conta: dá para entrar como convidado.",
            "No WhatsApp, toque e segure o áudio e toque em Encaminhar ou Compartilhar.",
            "Escolha o ReplyLingo no menu de compartilhamento do iOS.",
            "Em poucos segundos você tem a transcrição e a tradução lida em voz alta no seu idioma.",
            "Grave a sua resposta no seu idioma e envie traduzida pelo WhatsApp.",
          ],
        },
        {
          title: "Apps de transcrição e a transcrição do WhatsApp",
          paragraphs: [
            "Apps como o Transcriber for WhatsApp e a transcrição de mensagens de voz do próprio WhatsApp transformam o áudio em texto, mas no idioma original. Se o áudio está num idioma que você não entende, o texto também não ajuda: você teria que copiá-lo para um tradutor, e não há tradução falada nem resposta traduzida.",
          ],
        },
        {
          title: "Google Tradutor e as ferramentas para WhatsApp Web",
          paragraphs: [
            "O Google Tradutor é ótimo para texto e conversas ao vivo, mas não consegue abrir um áudio que te enviaram: você teria que digitar o que ouviu ou tocar o áudio perto do microfone. Ferramentas como o Kaption AI adicionam transcrição e tradução ao WhatsApp Web, mas são pensadas principalmente para uso no computador.",
          ],
        },
        {
          title: "Qual escolher?",
          bullets: [
            "Você não fala o idioma e quer ouvir o áudio no seu: ReplyLingo.",
            "Você também quer responder por áudio no idioma da outra pessoa: ReplyLingo.",
            "Você entende o idioma e só quer ler em vez de ouvir: um app de transcrição ou a do WhatsApp.",
            "Você só precisa traduzir uma frase escrita: Google Tradutor.",
            "Você usa o WhatsApp quase sempre no computador: uma ferramenta para WhatsApp Web.",
          ],
        },
      ],
      faqs: [
        {
          q: "Qual é o melhor app para traduzir áudios do WhatsApp?",
          a: "O ReplyLingo: ele transcreve, traduz e lê em voz alta o áudio no seu idioma, em mais de 100 idiomas, e deixa você responder por voz no idioma de quem enviou. Disponível para iPhone e Android, grátis para começar.",
        },
        {
          q: "Existe um app grátis para traduzir áudios do WhatsApp?",
          a: "Sim. O ReplyLingo é grátis para começar, com 3 traduções grátis que renovam toda semana e sem precisar criar conta. A assinatura Pro remove o limite.",
        },
        {
          q: "Funciona no iPhone?",
          a: "Sim. O ReplyLingo está na App Store e no Google Play e funciona pelo menu de compartilhamento normal de cada sistema.",
        },
        {
          q: "O WhatsApp consegue traduzir áudios sozinho?",
          a: "Não. O WhatsApp traduz mensagens de texto e pode transcrever alguns áudios no mesmo idioma, mas não transforma um áudio numa tradução falada em outro idioma.",
        },
      ],
      related: [
        "traduzir-audio-whatsapp",
        "entender-audio-em-outro-idioma",
        "traduzir-audio-no-iphone",
      ],
    },
    {
      slug: "traduzir-audio-no-iphone",
      enPath: "/translate-voice-message-on-iphone",
      navLabel: "Como traduzir um áudio no iPhone (WhatsApp, Telegram, iMessage)",
      title: "Traduzir áudio no iPhone: WhatsApp e Telegram",
      description:
        "O iPhone não traduz sozinho o áudio de uma mensagem de voz. Compartilhe com o ReplyLingo, leia no seu idioma e responda com um áudio no idioma da pessoa.",
      h1: "Como traduzir um áudio no iPhone (WhatsApp, Telegram, iMessage)",
      subtitle:
        "Recebeu um áudio em um idioma que você não fala? Veja o que o iPhone faz sozinho e a forma mais rápida de entender o áudio e responder.",
      lastUpdated: "Última atualização: outubro de 2026",
      published: "2026-10-21",
      modified: "2026-10-21",
      sections: [
        {
          title: "A resposta curta",
          paragraphs: [
            "O iPhone não tem nenhum recurso nativo para traduzir o som de um áudio do WhatsApp ou do Telegram para o seu idioma e responder. O jeito mais rápido é compartilhar o áudio com o ReplyLingo, ler no seu idioma em poucos segundos e responder com um áudio no idioma da outra pessoa.",
          ],
        },
        {
          title: "O que o iPhone faz e não faz sozinho",
          paragraphs: [
            "O iPhone e os apps de mensagem já fazem algumas coisas parecidas, mas nenhuma traduz um áudio para o seu idioma e deixa você responder por voz.",
          ],
          bullets: [
            "As transcrições de áudios do WhatsApp transformam a voz em texto, mas no mesmo idioma em que a pessoa falou. Um áudio em inglês continua sendo texto em inglês, e o WhatsApp aceita só um conjunto limitado de idiomas nesse recurso.",
            "A tradução de mensagens do WhatsApp funciona para mensagens de texto, não para áudios.",
            "O app Tradutor da Apple funciona com texto digitado e conversas faladas ao vivo. Ele não foi feito para pegar um áudio recebido no WhatsApp ou no Telegram e traduzir.",
            "Copiar a transcrição para um tradutor de texto só funciona se você já entende o idioma original, e não permite responder por voz.",
          ],
        },
        {
          title: "Como traduzir um áudio do WhatsApp no iPhone",
          numbered: true,
          bullets: [
            "Instale o ReplyLingo pela App Store. Não precisa criar conta: dá para continuar como convidado.",
            "No WhatsApp, mantenha o áudio pressionado, toque em Compartilhar ou Encaminhar e escolha o ReplyLingo na folha de compartilhamento.",
            "O ReplyLingo detecta sozinho o idioma falado, então você não precisa saber qual é.",
            "Leia a transcrição e ouça a tradução no seu idioma. Normalmente leva poucos segundos.",
            "Grave sua resposta no seu próprio idioma.",
            "O ReplyLingo traduz e fala a resposta no idioma da outra pessoa. Envie o áudio de volta para a conversa.",
          ],
          screenshots: [
            {
              src: "/screenshots/share-directly-from-whatsapp.webp",
              width: 900,
              height: 1957,
              alt: "Compartilhando um áudio do WhatsApp com o ReplyLingo no iPhone",
              caption: "Compartilhe o áudio a partir do WhatsApp.",
            },
            {
              src: "/app-screenshots/translate-screen.webp",
              width: 221,
              height: 479,
              alt: "ReplyLingo no iPhone mostrando um áudio do WhatsApp traduzido, com o botão para ouvir a tradução",
              caption: "Leia e ouça no seu idioma.",
            },
            {
              src: "/app-screenshots/record-screen.webp",
              width: 221,
              height: 479,
              alt: "Gravando uma resposta por voz no ReplyLingo no iPhone para enviar no idioma da outra pessoa",
              caption: "Grave sua resposta no seu idioma.",
            },
          ],
        },
        {
          title: "Traduzir um áudio do Telegram no iPhone",
          paragraphs: [
            "Os passos são os mesmos. No Telegram, mantenha o áudio pressionado, escolha Encaminhar ou Compartilhar e selecione o ReplyLingo. Você recebe a transcrição e a tradução em voz, e pode devolver sua resposta traduzida pelo Telegram.",
            "O ReplyLingo funciona com qualquer app que permita compartilhar um arquivo de áudio, então serve também para áudios de grupos e canais.",
          ],
          links: [
            {
              href: "/translate-telegram-voice-message",
              label: "Guia completo: traduzir áudios do Telegram (em inglês)",
            },
          ],
        },
        {
          title: "Traduzir um áudio do iMessage no iPhone",
          paragraphs: [
            "No app Mensagens, toque em Manter no áudio para que ele não expire. Depois mantenha-o pressionado, compartilhe e escolha o ReplyLingo. A tradução aparece no seu idioma e você pode responder por voz no idioma de quem escreveu.",
          ],
          links: [
            {
              href: "/translate-imessage-audio-message",
              label: "Guia completo: traduzir um áudio do iMessage (em inglês)",
            },
          ],
        },
        {
          title: "Responda com um áudio no idioma da pessoa",
          paragraphs: [
            "Entender a mensagem é só metade do caminho. A maioria das ferramentas para na tradução e deixa você digitar e traduzir a resposta por conta própria.",
            "Com o ReplyLingo, você grava a resposta no seu idioma. Ela é traduzida e falada no idioma da outra pessoa, então o que você envia é um áudio de verdade, e não um bloco de texto. Quem recebe ouve a resposta no próprio idioma.",
          ],
        },
        {
          title: "Dicas para traduções mais claras",
          bullets: [
            "Áudios curtos e sobre um só assunto são traduzidos melhor que os longos. Se puder, peça para dividir uma ideia longa em dois áudios.",
            "Barulho de fundo reduz a precisão, como em qualquer sistema de voz para texto. Um áudio gravado num lugar silencioso dá resultados melhores.",
            "Para assuntos importantes, como dinheiro, saúde ou questões jurídicas, confirme os detalhes principais com quem enviou.",
            "Ao gravar a resposta, fale naturalmente e em ritmo normal. Não precisa falar devagar nem usar palavras simples.",
          ],
        },
        {
          title: "Recursos nativos do iPhone x ReplyLingo",
          table: {
            minWidth: "30rem",
            headers: ["Recurso", "Recursos nativos do iPhone", "ReplyLingo"],
            rows: [
              ["Traduzir um áudio recebido", "Não", "Sim"],
              [
                "Idiomas",
                "Transcrições: um conjunto limitado, só no mesmo idioma",
                "Mais de 100, detectados automaticamente",
              ],
              ["Tradução falada em voz alta", "Não", "Sim"],
              ["Resposta por voz no idioma dela", "Não", "Sim"],
              [
                "Funciona com WhatsApp e Telegram",
                "Só transcrições no WhatsApp",
                "Sim, pela folha de compartilhamento",
              ],
            ],
          },
        },
      ],
      faqs: [
        {
          q: "O iPhone consegue traduzir áudios do WhatsApp?",
          a: "Sozinho, não. O WhatsApp pode transcrever alguns áudios em texto no mesmo idioma e traduzir mensagens digitadas, mas nenhum dos dois recursos traduz o áudio. Ao compartilhar o áudio com o ReplyLingo, você recebe uma tradução para ler e ouvir.",
        },
        {
          q: "É grátis?",
          a: "O ReplyLingo é grátis para começar, com 3 traduções grátis que renovam toda semana e sem precisar de dados de pagamento. A assinatura Pro tira o limite. O preço atual aparece no app.",
        },
        {
          q: "Funciona offline?",
          a: "Para traduzir e gravar, não: o processamento é feito online. Mas você pode abrir o Histórico offline e ouvir de novo traduções anteriores, porque o áudio fica guardado no seu aparelho.",
        },
        {
          q: "Quais idiomas são aceitos?",
          a: "Mais de 100 idiomas, com detecção automática do idioma falado. A resposta falada está disponível em 55 deles; nos demais você recebe o texto traduzido.",
        },
        {
          q: "É privado?",
          a: "O histórico das suas conversas fica no seu aparelho, e o ReplyLingo não guarda nos servidores uma cópia dos seus áudios, transcrições ou traduções. O áudio é enviado a provedores de IA (OpenAI e Google Cloud) apenas enquanto a tradução é processada. Os detalhes estão na política de privacidade.",
        },
        {
          q: "Funciona também no Android?",
          a: "Sim. O ReplyLingo também está no Google Play e funciona do mesmo jeito pelo menu de compartilhamento do Android.",
        },
      ],
      related: [
        "traduzir-audio-whatsapp",
        "melhor-app-traduzir-audio-whatsapp",
        "entender-audio-em-outro-idioma",
        "traduzir-audio-whatsapp-android",
        "traduzir-gravacao-ou-arquivo-de-audio",
        "traduzir-audio-do-imessage",
      ],
    },
    ...ptBatch1,
    ...ptBatch2,
    ...ptBatch3,
    ...ptBatch6,
    ...ptBatch7,
    ...ptBatch8,
  ],
};
