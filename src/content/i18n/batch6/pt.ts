import type { LocalizedPage } from "../types";
import { languagesPage, N, V } from "./build";

const G1 = "traduzir-audio-whatsapp";

export const ptBatch6: LocalizedPage[] = [
  {
    slug: "precos",
    enPath: "/pricing",
    navLabel: "Preços e teste grátis",
    title: "Preços do ReplyLingo: créditos grátis e teste de 3 dias",
    description:
      "O ReplyLingo é grátis para começar, com 3 créditos. O Pro tem 3 dias de teste grátis e plano mensal ou anual. O preço varia por país e aparece no app.",
    h1: "Preços do ReplyLingo: créditos grátis, teste grátis e planos",
    subtitle:
      "O que é grátis, o que o Pro acrescenta, como funciona o teste de 3 dias e como cancelar. Sem pegadinhas.",
    lastUpdated: "Última atualização: novembro de 2026",
    note: "Não colocamos valores aqui de propósito: o preço varia por país e o app sempre mostra o valor antes de você assinar.",
    published: "2026-11-02",
    modified: "2026-11-02",
    sections: [
      {
        title: "A resposta curta",
        paragraphs: [
          "O ReplyLingo é grátis para começar: você ganha 3 créditos gratuitos assim que instala, sem precisar cadastrar cartão. Para continuar traduzindo sem limite, existe o ReplyLingo Pro, uma assinatura mensal ou anual que começa com 3 dias de teste grátis para quem tem direito. O preço varia por país e aparece no app antes de você assinar.",
        ],
      },
      {
        title: "O que é grátis",
        paragraphs: [
          "Todo mundo começa com 3 créditos gratuitos. É uma cota única, que não renova todo mês, e você pode usá-la como convidado ou com sua conta Google ou Apple.",
        ],
        bullets: [
          "Um áudio que você compartilha com o ReplyLingo gasta meio crédito, então os créditos grátis dão para traduzir até 6 áudios.",
          "Uma resposta que você grava gasta um crédito, porque ela é traduzida e falada no idioma da outra pessoa.",
          "Os créditos grátis incluem tudo: detecção do idioma, transcrição, tradução, tradução em voz alta e resposta por voz.",
        ],
      },
      {
        title: "ReplyLingo Pro: teste grátis, plano mensal e plano anual",
        paragraphs: [
          "O Pro tira o limite de créditos para você traduzir e responder quanto quiser. Há dois planos, cobrados pela App Store ou pelo Google Play:",
        ],
        bullets: [
          "Mensal: cobrado todo mês. O mais flexível se você só precisa por um tempo.",
          "Anual: cobrado uma vez por ano. O app mostra o equivalente mensal e quanto você economiza em relação a pagar mês a mês.",
          "Teste grátis de 3 dias: ao iniciar o Pro, novos assinantes elegíveis têm 3 dias de acesso completo antes da primeira cobrança. O app mostra a data exata em que o teste termina e o preço que passa a valer depois.",
        ],
      },
      {
        title: "Por que o preço muda de país para país",
        paragraphs: [
          "A Apple e o Google definem o preço de cada assinatura na moeda de cada país, com os impostos locais incluídos. Por isso não colocamos um número aqui: o preço da tela de assinatura do app é o que será cobrado, junto com o período de cobrança, antes de você confirmar qualquer coisa.",
        ],
      },
      {
        title: "Como cancelar e o que acontece depois",
        numbered: true,
        bullets: [
          "iPhone: abra Ajustes, toque no seu nome, depois em Assinaturas, escolha ReplyLingo e toque em Cancelar assinatura.",
          "Android: abra o Google Play, toque na foto do perfil, depois em Pagamentos e assinaturas > Assinaturas, escolha ReplyLingo e toque em Cancelar assinatura.",
          "Para não ser cobrado depois do teste, cancele antes da data de término mostrada no app. Se cancelar durante o teste, você mantém o Pro até ele acabar.",
        ],
        paragraphs: [
          "Pagamentos e reembolsos são feitos pela Apple ou pelo Google, não diretamente pelo ReplyLingo: o pedido de reembolso vai para a loja em que você comprou. Apagar o app não cancela a assinatura.",
        ],
      },
      {
        title: "Grátis e Pro em resumo",
        paragraphs: [
          "Grátis: 3 créditos no total, sem dados de pagamento, todas as funções. Pro: sem limite de créditos, 3 dias de teste se for elegível e depois plano mensal ou anual, que dá para cancelar a qualquer momento nas configurações da loja. No plano grátis, a resposta que você grava termina com uma breve assinatura falada do ReplyLingo; o Pro remove isso.",
        ],
      },
    ],
    faqs: [
      {
        q: "O ReplyLingo é grátis?",
        a: "Para começar, sim: 3 créditos grátis sem dados de pagamento, o suficiente para testar com áudios de verdade. O Pro tira o limite.",
      },
      {
        q: "Quanto custa o ReplyLingo Pro?",
        a: "Depende do país. A Apple e o Google definem o preço na moeda local, e o app mostra o valor exato do plano mensal e do anual antes de você assinar.",
      },
      {
        q: "Existe teste grátis?",
        a: "Sim. Novos assinantes elegíveis ganham 3 dias de teste grátis do Pro. O app mostra quando ele termina e qual preço vale depois; se você cancelar nas configurações da loja antes do fim, não paga nada.",
      },
      {
        q: "Plano mensal ou anual: qual compensa?",
        a: "O mensal serve para um período curto ou para experimentar. O anual compensa se você usa com frequência, porque o app mostra um equivalente mensal menor e a economia.",
      },
      {
        q: "Os créditos grátis expiram ou renovam?",
        a: "São uma cota única e não renovam. Quando acabam, o app sugere o Pro.",
      },
      {
        q: "Como cancelo o teste ou a assinatura?",
        a: "Nas configurações do celular: Ajustes > seu nome > Assinaturas no iPhone, ou Google Play > Pagamentos e assinaturas > Assinaturas no Android. Cancele antes do fim do teste para evitar a primeira cobrança.",
      },
      {
        q: "Posso pedir reembolso?",
        a: "Os pagamentos são processados pela Apple ou pelo Google, então o reembolso é pedido a eles. O ReplyLingo não consegue reembolsar diretamente uma compra feita na loja.",
      },
    ],
    related: ["perguntas-frequentes", "idiomas-suportados", G1],
  },
  languagesPage({
    slug: "idiomas-suportados",
    navLabel: "Idiomas suportados",
    title: "Idiomas do ReplyLingo: lista completa por região",
    description: `A lista completa dos ${N} idiomas do ReplyLingo por região: do espanhol e do árabe ao hindi, punjabi, ucraniano e suaíli.`,
    h1: "Idiomas suportados pelo ReplyLingo",
    subtitle: `Os ${N} idiomas que você pode escolher no app, organizados por região.`,
    lastUpdated: "Última atualização: novembro de 2026",
    howTitle: "Como os idiomas funcionam no ReplyLingo",
    howBullets: [
      `A lista do ReplyLingo tem ${N} idiomas, e você pode escolher qualquer um como o seu idioma ou o da sua resposta. O idioma de um áudio recebido é detectado sozinho, então você nunca precisa informá-lo.`,
      "Você escolhe o idioma em que quer ler e ouvir as traduções: nas configurações do app, na versão em português, ele se chama “Idioma Preferido para Tradução”.",
      "Ao responder, você fala no seu idioma e o ReplyLingo traduz e fala no idioma de quem escreveu para você, que já foi detectado.",
      `A resposta falada está disponível em ${V} idiomas; nos outros ${N - V} você recebe a tradução escrita (“Só resposta em texto” no app).`,
      "Idiomas com poucos recursos têm uma pequena etiqueta “Beta” no app: a transcrição e a tradução podem ser menos precisas.",
      "A precisão é melhor em idiomas muito falados e com áudio limpo, e varia em idiomas menos comuns e em sotaques ou dialetos muito marcados.",
    ],
    textOnlyLabel: "Só texto:",
    regionTitles: {
      europe: "Europa",
      middleEast: "Oriente Médio",
      southAsia: "Sul da Ásia",
      eastAsia: "Leste da Ásia",
      southeastAsia: "Sudeste Asiático",
      africa: "África",
      centralAsia: "Ásia Central",
      americasOceania: "Américas e Oceania",
    },
    otherTitle: "E os idiomas que não estão na lista?",
    otherParagraphs: [
      "A lista acima é a que você pode selecionar no app. Os áudios recebidos são reconhecidos automaticamente e às vezes podem estar em outros idiomas ou variantes regionais, mas não há garantia: teste com um áudio real usando seus 3 créditos grátis antes de confiar.",
      "Os menus e botões do próprio app estão traduzidos em 20 idiomas, um conjunto menor que o dos idiomas de voz acima.",
    ],
    faqs: [
      {
        q: "Quantos idiomas o ReplyLingo suporta?",
        a: `O seletor de idiomas do app tem ${N}. Os áudios recebidos são detectados automaticamente, e alguns idiomas fora da lista também podem funcionar.`,
      },
      {
        q: "Preciso escolher o idioma do áudio?",
        a: "Não. O ReplyLingo detecta o idioma falado. Você só escolhe o idioma em que quer ler e ouvir.",
      },
      {
        q: "Tem hindi e punjabi?",
        a: "Sim. Hindi, punjabi, bengali, guzerate, marati, tâmil, telugo, canarês, malaiala e urdu estão na lista.",
      },
      {
        q: "Todos os idiomas são lidos em voz alta?",
        a: `Nem todos. A resposta falada está disponível em ${V} idiomas; nos outros ${N - V} você recebe a tradução escrita.`,
      },
      {
        q: "O árabe é suportado, inclusive os dialetos?",
        a: "O árabe está na lista. Dialetos são mais difíceis para qualquer sistema de reconhecimento de voz, então os resultados variam e vale conferir nomes e números.",
      },
    ],
    related: ["precos", "perguntas-frequentes", G1],
  }),
  {
    slug: "perguntas-frequentes",
    enPath: "/faq",
    navLabel: "Perguntas frequentes",
    title: "FAQ do ReplyLingo: preço, privacidade, apps, precisão",
    description:
      "20 respostas sobre o ReplyLingo: se é grátis, privacidade, apps compatíveis, precisão, uso offline, reembolso e como compartilhar um áudio.",
    h1: "Perguntas frequentes sobre o ReplyLingo: 20 respostas",
    subtitle: "Preço, privacidade, apps compatíveis, precisão e como compartilhar um áudio.",
    lastUpdated: "Última atualização: novembro de 2026",
    published: "2026-11-02",
    modified: "2026-11-02",
    sections: [
      {
        title: "A resposta curta",
        paragraphs: [
          "O ReplyLingo é um app para iPhone e Android que traduz áudios: você compartilha o áudio do WhatsApp, do Telegram ou de outro app, e ele transcreve, traduz e lê em voz alta no seu idioma, depois traduz a resposta que você gravar para o idioma de quem enviou. É grátis para começar, com 3 créditos e sem dados de pagamento.",
        ],
      },
      {
        title: "Como compartilhar um áudio com o ReplyLingo",
        numbered: true,
        bullets: [
          "Instale o ReplyLingo pela App Store ou pelo Google Play e continue como convidado.",
          "No WhatsApp ou no Telegram, mantenha o áudio pressionado.",
          "Toque em Compartilhar (no iPhone pode aparecer primeiro Encaminhar e depois o ícone de compartilhar).",
          "Escolha o ReplyLingo no menu de compartilhamento. No Android, o app aparece no menu de compartilhar para áudio.",
          "Aguarde alguns segundos e leia e ouça a tradução. Com “Mostrar original” você vê o texto no idioma falado.",
        ],
      },
      {
        title: "Para saber mais",
        paragraphs: [
          "Os custos estão na página de preços, a lista completa de idiomas na página de idiomas, e o guia passo a passo traz capturas de tela.",
        ],
      },
    ],
    faqs: [
      {
        q: "O que é o ReplyLingo?",
        a: "O ReplyLingo é um app para iPhone e Android que traduz áudios. Ele transcreve uma mensagem de voz, traduz para o seu idioma, lê em voz alta e deixa você responder por voz no idioma de quem enviou.",
      },
      {
        q: "O ReplyLingo é grátis?",
        a: "Para começar, sim: 3 créditos grátis sem dados de pagamento. Um áudio compartilhado gasta meio crédito e uma resposta gravada, um. O Pro tira o limite.",
      },
      {
        q: "Existe teste grátis?",
        a: "Sim. Novos assinantes do Pro elegíveis ganham 3 dias de teste grátis. O app mostra quando ele termina e qual preço vale depois.",
      },
      {
        q: "Quanto custa o Pro?",
        a: "O preço varia por país e aparece no app, tanto o plano mensal quanto o anual, antes de você assinar.",
      },
      {
        q: "Como cancelo o teste grátis ou a assinatura?",
        a: "Nas configurações da loja: Ajustes > seu nome > Assinaturas no iPhone, ou Google Play > Pagamentos e assinaturas > Assinaturas no Android. Cancele antes do fim do teste para não ser cobrado.",
      },
      {
        q: "Posso pedir reembolso?",
        a: "Os pagamentos passam pela Apple ou pelo Google, então o reembolso é pedido à loja em que você comprou. O ReplyLingo não consegue reembolsar diretamente uma compra da loja.",
      },
      {
        q: "Com quais apps o ReplyLingo funciona?",
        a: "Com qualquer app que permita compartilhar um arquivo de áudio: WhatsApp, Telegram, Signal, Messenger, Instagram, iMessage, Viber e outros. Ele foi pensado principalmente para os áudios do WhatsApp.",
      },
      {
        q: "Como compartilho um áudio no iPhone?",
        a: "Mantenha o áudio pressionado no WhatsApp ou no Telegram, toque em Compartilhar ou Encaminhar e escolha o ReplyLingo no menu de compartilhamento. Em uma mensagem de áudio do iMessage, toque primeiro em Manter para ela não expirar.",
      },
      {
        q: "Como compartilho um áudio no Android?",
        a: "Mantenha o áudio pressionado, toque em Compartilhar e escolha o ReplyLingo no menu de compartilhamento do Android. O ReplyLingo aceita arquivos de áudio compartilhados de outros apps.",
      },
      {
        q: "Quais idiomas são suportados?",
        a: `A lista de idiomas do app tem ${N}, entre eles espanhol, árabe, hindi, punjabi, russo, ucraniano, chinês e suaíli. A lista completa está na página de idiomas.`,
      },
      {
        q: "Preciso saber em que idioma está o áudio?",
        a: "Não. O ReplyLingo detecta o idioma falado automaticamente.",
      },
      {
        q: "Qual a precisão da tradução?",
        a: "É boa com voz clara em idiomas muito falados. Barulho, música, várias pessoas falando ao mesmo tempo e dialetos marcados reduzem a precisão, e nomes, números e endereços são o que mais erra. Confira o que for importante, como dinheiro, saúde ou assuntos jurídicos.",
      },
      {
        q: "Funciona offline?",
        a: "Não. Traduzir e gravar precisam de internet, porque o processamento é feito online. Você ainda pode abrir o Histórico offline e ouvir de novo traduções salvas no aparelho.",
      },
      {
        q: "Meus dados são privados?",
        a: "Áudio e texto são enviados por uma conexão segura a provedores de IA (OpenAI e, para a voz, Google Cloud) apenas para fazer a tradução que você pediu. O ReplyLingo não guarda em servidor uma cópia do seu histórico de conversas: ele fica no seu aparelho. Os detalhes estão na política de privacidade.",
      },
      {
        q: "Preciso de conta?",
        a: "Não. Você pode continuar como convidado ou entrar com Google ou Apple. Dá para excluir a conta pelo app ou pela página de exclusão de conta.",
      },
      {
        q: "Qual a duração máxima de um áudio?",
        a: "Até cerca de 3 minutos funciona melhor. Nos mais longos, os primeiros 3 minutos são traduzidos e o app avisa.",
      },
      {
        q: "Posso responder por voz no idioma da outra pessoa?",
        a: "Sim. Você grava a resposta no seu idioma, ouve a prévia e o ReplyLingo a devolve como áudio no idioma de quem escreveu. A voz é sintética, não a sua.",
      },
      {
        q: "Posso ler o texto de um áudio?",
        a: "Sim. Você recebe a tradução escrita, “Mostrar original” exibe a transcrição no idioma falado e no Histórico dá para copiar a transcrição.",
      },
      {
        q: "Ele traduz ligações ao vivo?",
        a: "Não. O ReplyLingo foi feito para áudios e arquivos de áudio que você compartilha ou grava, um de cada vez, não para chamadas ao vivo.",
      },
      {
        q: "O WhatsApp traduz áudios sozinho?",
        a: "Não. O WhatsApp traduz mensagens de texto e pode transcrever alguns áudios no mesmo idioma, mas não traduz o áudio. Compartilhar o áudio com o ReplyLingo preenche essa lacuna.",
      },
    ],
    related: ["precos", "idiomas-suportados", G1],
  },
];
