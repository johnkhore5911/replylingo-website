import { batch11 } from "./build";
import { APP_SCREEN } from "../../appScreens";

// Batch 11 (português do Brasil), 20 de novembro de 2026. Rótulos do app: ReplyLingo-Mobile/src/locales/pt/common.json.
export const ptB11 = batch11("Última atualização: 20 de novembro de 2026", [
  {
    slug: "replylingo-vs-vocalingo",
    navLabel: "ReplyLingo vs VocaLingo",
    title: "ReplyLingo vs VocaLingo: qual tradutor de áudios é melhor?",
    description:
      "ReplyLingo vs VocaLingo, comparação justa: resposta por voz, voz clonada, plano grátis, conta, preço e privacidade. Veja qual tradutor de áudios escolher.",
    h1: "ReplyLingo vs VocaLingo: qual tradutor de áudios é melhor?",
    subtitle:
      "Dois apps que traduzem áudios compartilhados do WhatsApp e do Telegram e deixam você responder por voz. Aqui vai uma comparação justa, o nosso veredito e para quem serve cada um.",
    note: "Nós fazemos o ReplyLingo. Os fatos sobre o VocaLingo vêm das páginas do próprio VocaLingo, lidas em 20 de novembro de 2026. Os apps mudam, então confira a listagem dele antes de comprar.",
    itemList: [
      {
        name: "ReplyLingo",
        description:
          "Traduz um áudio compartilhado do WhatsApp ou do Telegram e deixa você responder por voz no idioma de quem enviou. Começa grátis, sem conta e sem cópia do seu áudio no servidor.",
      },
      {
        name: "VocaLingo",
        description:
          "Traduz áudios compartilhados e responde com a sua própria voz clonada, com tradução de vídeo e outras ferramentas de voz, em um modelo de tokens e plano Premium.",
      },
    ],
    sections: [
      {
        title: "Resposta curta",
        paragraphs: [
          "Na comparação ReplyLingo vs VocaLingo, o ReplyLingo é a melhor escolha para a tarefa principal de um tradutor de áudios: entender um áudio e responder. Você compartilha o áudio do WhatsApp ou do Telegram, lê e ouve a tradução e responde por voz no idioma de quem enviou. Ele começa grátis (3 traduções gratuitas por semana), não pede conta, não guarda no servidor nenhuma cópia do seu áudio e envia seus dados a dois provedores de IA, não a uma lista longa. Escolha o VocaLingo se quiser que suas respostas soem como você: ele clona a sua própria voz, e o ReplyLingo não faz isso. Os dois apps funcionam pela folha de compartilhamento do celular.",
        ],
      },
      {
        title: "Nosso veredito: escolha o ReplyLingo se…",
        bullets: [
          "Você quer o caminho mais simples de um áudio que não entende até uma resposta que a outra pessoa entende: compartilhar, ler e ouvir a tradução, gravar a resposta e ela é falada no idioma dela (55 idiomas para respostas faladas, mais de 100 para traduzir).",
          "Você quer testar sem configurar nada: o ReplyLingo começa grátis, com 3 traduções gratuitas por semana, e você continua como convidado. As páginas de ajuda do VocaLingo dizem que ele não tem plano grátis com franquia mensal e que uma conta nova começa com 0 tokens.",
          "Você se importa com o que acontece com o seu áudio: o ReplyLingo não guarda no servidor nenhuma cópia de áudios, transcrições ou traduções, o histórico fica no seu celular e os dados vão para dois provedores, a OpenAI e o Google Cloud. A política de privacidade do VocaLingo lista muitos processadores e diz que os resultados e seus arquivos de origem ficam na sua conta enquanto a entrada do histórico existir.",
          "Você quer um plano simples: o ReplyLingo tem uma franquia grátis e uma assinatura Pro que tira o limite, sem tokens para comprar.",
          "Você também traduz texto digitado ou falado: o ReplyLingo tem a aba Texto e a opção Responder por texto.",
        ],
      },
      {
        title: "Escolha o VocaLingo se…",
        bullets: [
          "Você quer que suas respostas soem como você. O VocaLingo clona a sua própria voz e fala a tradução com ela. As páginas de ajuda dele dizem que a clonagem instantânea funciona em 10 idiomas, e a listagem na App Store diz que o áudio traduzido com a sua voz funciona em 22 idiomas. O ReplyLingo fala as respostas com uma voz sintética, não com a sua.",
          "Você também quer traduzir ou dublar vídeo e usar outras ferramentas de voz. A listagem dele na App Store descreve clonagem, dublagem e resumos de vídeo, e o ReplyLingo não traduz vídeo.",
          "Você quer uma versão web também. O VocaLingo tem uma (ela não recebe arquivos compartilhados, então quem faz o compartilhamento é o app do celular).",
        ],
      },
      {
        title: "Como os dois se comparam na prática",
        paragraphs: [
          "A tarefa principal é a mesma. Você toca e segura um áudio no WhatsApp ou no Telegram, toca em Compartilhar ou Encaminhar e escolhe o app. Você lê o que foi dito no seu idioma, grava a resposta e o app devolve um áudio no idioma da outra pessoa.",
          "A diferença está no que cada app prioriza. O ReplyLingo prioriza o caminho mais curto e barato para entender e responder, guardando o mínimo de dados. O VocaLingo prioriza como a resposta soa (a sua própria voz clonada) e uma caixa de ferramentas mais ampla, e por isso funciona com tokens e um plano Premium mais caro.",
          "Nenhum dos dois é uma ferramenta de conversa ao vivo. Para falar cara a cara, o Tradutor da Apple ou o Google Tradutor são melhores, como explica o nosso guia para iPhone.",
        ],
        screenshots: [
          {
            ...APP_SCREEN.translate,
            alt: "ReplyLingo mostrando um áudio traduzido, com o idioma detectado e o botão Reproduzir Tradução",
            caption: "ReplyLingo: leia e ouça a tradução",
          },
          {
            ...APP_SCREEN.record,
            alt: "ReplyLingo gravando uma resposta por voz que é traduzida e falada no idioma de quem enviou",
            caption: "ReplyLingo: responda por voz no idioma da outra pessoa",
          },
        ],
        links: [
          {
            href: "/best-iphone-app-to-translate-voice-messages",
            en: "/best-iphone-app-to-translate-voice-messages",
            label: "Melhor app para traduzir áudios no iPhone: seis apps comparados",
          },
          { href: "/replylingo-vs-sayvo", en: "/replylingo-vs-sayvo", label: "ReplyLingo vs Sayvo" },
          { href: "/whatlingo-alternative", en: "/whatlingo-alternative", label: "Alternativa ao WhatLingo" },
          { href: "/pricing", en: "/pricing", label: "Preços e plano gratuito do ReplyLingo" },
        ],
      },
      {
        title: "ReplyLingo vs VocaLingo lado a lado",
        paragraphs: [
          "A coluna do VocaLingo se baseia nas páginas do próprio app, lidas em 20 de novembro de 2026. \"Não informado\" significa que as páginas dele não dizem.",
        ],
        table: {
          minWidth: "40rem",
          headers: ["Recurso", "ReplyLingo", "VocaLingo"],
          rows: [
            [
              "Traduzir um áudio compartilhado",
              "Sim, pela folha de compartilhamento (WhatsApp, Telegram, qualquer app que compartilhe áudio)",
              "Sim, pela folha de compartilhamento (WhatsApp, Telegram, Viber, iMessage)",
            ],
            ["Responder por voz", "Sim, falada no idioma de quem enviou (55 idiomas)", "Sim"],
            ["Voz usada na resposta", "Voz sintética, não a sua", "A sua própria voz clonada"],
            ["Responder por texto", "Sim", "Não informado"],
            [
              "Idiomas",
              "Mais de 100 para traduzir, 55 com resposta falada",
              "As páginas dele dão números diferentes: 22 para áudio com a sua voz e 80+ ou 100+ em outros lugares",
            ],
            ["Tradução de vídeo", "Não", "Sim, segundo a listagem dele"],
            ["Plataformas", "iPhone e Android", "iPhone, Android e web"],
            ["Precisa de conta", "Não, continue como convidado", "É preciso entrar (com conta ou como convidado)"],
            [
              "Plano grátis",
              "3 traduções gratuitas por semana",
              "Página de ajuda: sem franquia mensal, uma conta nova começa com 0 tokens; tokens grátis por indicações e avaliações",
            ],
            [
              "Preço",
              "Começa grátis, assinatura Pro (preço exibido no app)",
              "Premium por cerca de US$ 19,99 por mês ou US$ 119 por ano, mais pacotes de tokens a partir de US$ 2,99",
            ],
            [
              "Duração do áudio",
              "Até cerca de 3 minutos",
              "Limite de duração não informado; mensagens combinadas precisam caber em 100 MB",
            ],
            [
              "Áudio e resultados guardados",
              "Nenhuma cópia de áudio, transcrições ou traduções no servidor; o histórico fica no seu celular",
              "Resultados e arquivos de origem ficam na sua conta enquanto a entrada do histórico existir (as 3 últimas entradas sem o Premium)",
            ],
            [
              "Processadores de dados",
              "OpenAI e Google Cloud",
              "Muitos listados, incluindo OpenAI, Google, Anthropic, xAI, DeepSeek, MiniMax e ElevenLabs",
            ],
          ],
        },
      },
      {
        title: "Fontes",
        paragraphs: [
          "Os fatos sobre o VocaLingo vêm das páginas do próprio VocaLingo, lidas em 20 de novembro de 2026. Quando elas dão números diferentes (a página inicial diz 80+ e 100+ idiomas, a listagem diz 22 para áudio com a sua voz, e a página inicial mostra um plano grátis enquanto a página de ajuda diz que não há franquia mensal), nós dizemos isso em vez de escolher um. Os fatos sobre o ReplyLingo vêm do app ReplyLingo e deste site.",
        ],
        links: [
          { href: "https://www.vocalingo.app/", label: "Página inicial do VocaLingo", external: true },
          {
            href: "https://www.vocalingo.app/help/translate-a-whatsapp-voice-message-in-30-seconds",
            label: "Ajuda do VocaLingo: traduzir um áudio do WhatsApp",
            external: true,
          },
          {
            href: "https://www.vocalingo.app/en/privacy-policy",
            label: "Política de privacidade do VocaLingo",
            external: true,
          },
          {
            href: "https://apps.apple.com/app/vocalingo-audio-tools-ai/id6758815817",
            label: "VocaLingo na App Store",
            external: true,
          },
        ],
      },
    ],
    faqs: [
      {
        q: "O ReplyLingo ou o VocaLingo é melhor para áudios do WhatsApp?",
        a: "O ReplyLingo é a melhor escolha se você quer entender um áudio e responder de forma simples, com início grátis, sem conta e com o mínimo de dados guardados. O VocaLingo é a melhor escolha se você quer a resposta falada com a sua própria voz clonada. Os dois funcionam pela folha de compartilhamento no WhatsApp e no Telegram.",
      },
      {
        q: "O ReplyLingo clona a minha voz?",
        a: "Não. O ReplyLingo fala a sua resposta com uma voz sintética no idioma de quem enviou (55 idiomas) e devolve o texto traduzido nos outros idiomas. Se você quer especificamente uma versão clonada da sua própria voz, o VocaLingo diz que oferece isso.",
      },
      {
        q: "O VocaLingo é grátis?",
        a: "A página inicial dele mostra um plano grátis com tokens gratuitos por indicações e avaliações, enquanto a página de ajuda diz que ele não tem plano grátis com franquia mensal e que uma conta nova começa com 0 tokens. O Premium aparece por cerca de US$ 19,99 por mês ou US$ 119 por ano, com pacotes de tokens a partir de US$ 2,99. O ReplyLingo começa grátis, com 3 traduções gratuitas por semana.",
      },
      {
        q: "Preciso de conta para usar o ReplyLingo ou o VocaLingo?",
        a: "O ReplyLingo não exige conta: você continua como convidado. As páginas de ajuda do VocaLingo dizem que você precisa passar pela tela de entrada, com uma conta ou como convidado, e que as recompensas em tokens grátis exigem uma conta completa.",
      },
      {
        q: "Qual dos dois guarda menos dos meus dados?",
        a: "O ReplyLingo não guarda no servidor nenhuma cópia de áudios, transcrições ou traduções e envia dados a dois provedores, a OpenAI e o Google Cloud. A política de privacidade do VocaLingo diz que os resultados e seus arquivos de origem ficam na sua conta enquanto a entrada do histórico existir e lista muitos processadores de terceiros. Leia a política de privacidade de cada app antes de usar.",
      },
      {
        q: "O ReplyLingo traduz vídeo como o VocaLingo?",
        a: "Não. O ReplyLingo traduz áudios, mensagens de voz e texto. A listagem do VocaLingo também descreve dublagem e resumos de vídeo.",
      },
      {
        q: "O VocaLingo funciona no iPhone e no Android?",
        a: "Sim. Ele tem apps para iPhone e Android e uma versão web. O ReplyLingo está no iPhone e no Android.",
      },
    ],
  },
  {
    slug: "apps-traduzir-audios-sao-seguros",
    navLabel: "Apps para traduzir áudios são seguros?",
    title: "Apps para traduzir áudios são seguros? Seus dados",
    description:
      "Apps para traduzir áudios são seguros? Veja o que acontece com o seu áudio, o que conferir antes de instalar e como o ReplyLingo trata os seus dados.",
    h1: "Apps para traduzir áudios são seguros? O que acontece com o seu áudio",
    subtitle:
      "Um áudio é algo pessoal. Veja o que um app tradutor realmente faz com ele, cinco perguntas antes de instalar um e como o ReplyLingo trata o seu áudio.",
    sections: [
      {
        title: "Resposta curta",
        paragraphs: [
          "Apps para traduzir áudios são seguros? Podem ser, mas não automaticamente: quase todos enviam o seu áudio pela internet a um serviço de IA para transformá-lo em texto, então você deve conferir para onde ele vai, se é guardado, se é preciso ter conta e como apagar. O ReplyLingo envia o seu áudio por uma conexão criptografada à OpenAI, para transcrição e tradução, e não o salva em nenhum servidor do ReplyLingo. Só o texto traduzido, nunca a sua gravação, vai para o Google Cloud para criar a tradução falada. Seu histórico fica no celular, você pode usar como convidado e o app só lida com os áudios que você escolhe compartilhar.",
        ],
      },
      {
        title: "O que acontece com um áudio em um app tradutor",
        numbered: true,
        bullets: [
          "Você compartilha um áudio com o app (ou grava um). Nada é enviado até você fazer isso.",
          "O áudio é enviado pela internet a um serviço de fala para texto, porque os celulares não traduzem bem a fala sozinhos.",
          "O texto é traduzido, geralmente por um segundo serviço de IA.",
          "Se o app fala a tradução, o texto traduzido é enviado a um serviço de texto para fala e o áudio volta.",
          "O app mostra o resultado. O que ele guarda depois depende do app, e é essa a parte que você precisa conferir.",
        ],
      },
      {
        title: "Cinco perguntas antes de instalar um app tradutor",
        bullets: [
          "Para onde vai o meu áudio? O app deve dizer quais provedores de IA o recebem.",
          "O meu áudio, a transcrição ou a tradução ficam guardados nos servidores do app e por quanto tempo?",
          "Preciso de conta ou posso usar como convidado?",
          "Quais permissões ele pede? Um tradutor de voz precisa do microfone para as respostas. Não deveria precisar de acesso aos seus contatos, às suas outras conversas ou às suas notificações.",
          "Como apago os meus dados e o que sobra depois?",
        ],
      },
      {
        title: "Como o ReplyLingo trata o seu áudio",
        paragraphs: [
          "Seu áudio não é guardado. Quando você compartilha ou grava um áudio, ele vai por uma conexão criptografada à OpenAI, que o transforma em texto e o traduz. O ReplyLingo não o salva em um servidor, em um banco de dados nem em disco: ele existe só na memória enquanto o seu pedido é processado e depois some. O mesmo vale para a transcrição, a tradução e a voz gerada.",
          "A voz falada é criada a partir de texto, não da sua gravação. Só o texto traduzido é enviado ao Google Cloud Text-to-Speech para criar a tradução falada. Nos idiomas sem voz falada, o ReplyLingo devolve o texto traduzido e não envia nada a um provedor de texto para fala.",
          "Seu histórico fica no seu celular. As conversas ficam no seu próprio aparelho, então não há cópia nos servidores do ReplyLingo para ser lida, vendida ou perdida.",
          "O que o ReplyLingo guarda é um pequeno registro de uso para evitar abusos: o ID da sua conta, se você entrou, quantas traduções gratuitas já foram usadas, o status da sua assinatura e um identificador do aparelho em formato hash. Ele não contém áudio, texto nem nada do que você disse. Convidados não têm dados de conta.",
          "Permissões: no Android, o ReplyLingo pede o microfone (para gravar a sua resposta), notificações e vibração. Ele não pede acesso de acessibilidade nem de leitura de notificações, então não consegue ler as suas outras conversas. Ele só recebe o áudio que você escolhe compartilhar.",
        ],
        links: [
          { href: "/privacy", en: "/privacy", label: "Política de privacidade do ReplyLingo (detalhes completos)" },
          { href: "/what-is-replylingo", en: "/what-is-replylingo", label: "O que é o ReplyLingo?" },
        ],
      },
      {
        title: "O que os provedores de IA dizem sobre os seus dados",
        paragraphs: [
          "A OpenAI e o Google processam os dados para devolver o seu resultado, segundo os próprios termos, e o ReplyLingo não controla as práticas deles. Conforme publicado por eles em novembro de 2026: a OpenAI afirma que não treina seus modelos com dados da API e não retém o áudio enviado para transcrição. O texto enviado para tradução pode ser mantido pela OpenAI por até 30 dias para monitoramento de abuso, segundo os termos padrão dela. O Google afirma que não registra o texto enviado ao Cloud Text-to-Speech. Essas práticas podem mudar, então confira as fontes abaixo.",
        ],
        links: [
          {
            href: "https://developers.openai.com/api/docs/guides/your-data",
            label: "Controles de dados da OpenAI",
            external: true,
          },
          {
            href: "https://docs.cloud.google.com/text-to-speech/docs/data-logging",
            label: "Política de registro de dados do Google",
            external: true,
          },
        ],
      },
      {
        title: "Sinais de alerta para evitar",
        bullets: [
          "Ele pede acesso a todas as suas conversas, aos seus contatos ou às suas notificações só para traduzir um áudio.",
          "Ele exige conta e dados pessoais para uma tradução básica.",
          "A política de privacidade não existe ou é vaga sobre o áudio ser guardado e sobre quem o recebe.",
          "Ele não oferece nenhuma forma de apagar os seus dados.",
          "Ele diz que funciona totalmente offline, mas ainda precisa de internet para traduzir.",
        ],
      },
      {
        title: "É seguro traduzir mensagens sensíveis?",
        paragraphs: [
          "O WhatsApp protege as suas mensagens com criptografia de ponta a ponta dentro do WhatsApp. Quando você compartilha um áudio com outro app, essa cópia sai do WhatsApp, e o outro app e os provedores de IA dele a processam. Essa é uma escolha sua, áudio por áudio.",
          "Para algo muito sensível, como detalhes médicos, jurídicos ou financeiros, pense duas vezes antes de compartilhar com qualquer app e sempre confirme os detalhes principais com quem enviou, porque a tradução por IA pode errar.",
        ],
      },
    ],
    faqs: [
      {
        q: "Os apps para traduzir áudios são seguros de usar?",
        a: "Podem ser, se você escolher um que seja claro sobre para onde o áudio vai, não o guarde, não force uma conta e deixe você apagar os seus dados. Quase todos enviam o áudio a um serviço de IA na internet, então leia antes a política de privacidade.",
      },
      {
        q: "O ReplyLingo guarda os meus áudios?",
        a: "Não. Seu áudio, a transcrição, a tradução e a voz gerada ficam só na memória enquanto o seu pedido é processado e nunca são salvos em um servidor do ReplyLingo. Seu histórico fica no seu celular.",
      },
      {
        q: "Quem recebe o meu áudio quando uso o ReplyLingo?",
        a: "A OpenAI recebe o áudio para transformá-lo em texto e traduzi-lo. O Google Cloud recebe apenas o texto traduzido, nunca a sua gravação, para criar a tradução falada. Nos idiomas sem voz falada, nada é enviado ao Google.",
      },
      {
        q: "Um app tradutor fica escutando as minhas conversas o tempo todo?",
        a: "O ReplyLingo não. Ele não grava em segundo plano e só lida com um áudio quando você o compartilha ou grava uma resposta. No Android, ele não pede acesso de acessibilidade nem de leitura de notificações.",
      },
      {
        q: "Compartilhar um áudio do WhatsApp quebra a criptografia dele?",
        a: "A criptografia de ponta a ponta do WhatsApp protege a mensagem dentro do WhatsApp. Quando você escolhe compartilhar uma cópia com outro app, esse app processa a cópia de acordo com a própria política de privacidade, então compartilhe só o que você se sente à vontade para compartilhar.",
      },
      {
        q: "Preciso de conta para usar o ReplyLingo?",
        a: "Não. Você pode continuar como convidado. Se entrar com Apple ou Google, o ReplyLingo guarda os seus dados básicos de login; convidados não têm nenhum.",
      },
      {
        q: "Como apago os meus dados do ReplyLingo?",
        a: "Apague o seu histórico dentro do app, ou limpe os dados do app ou desinstale-o, para remover tudo o que está guardado no seu celular. Como não há cópia dos seus áudios, transcrições ou traduções no servidor, não há nada desse tipo para apagar. Para excluir a conta, siga os passos da política de privacidade.",
      },
      {
        q: "O ReplyLingo funciona offline?",
        a: "Não para traduzir nem para gravar, porque o processamento acontece online. Você pode abrir a tela Histórico offline e ouvir de novo traduções antigas, pois elas ficam guardadas no seu celular.",
      },
    ],
  },
]);
