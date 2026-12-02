import type { PrivacyDoc } from "./types";

export const pt: PrivacyDoc = {
  "title": "Privacidade do ReplyLingo: nunca guardamos sua voz",
  "description": "O ReplyLingo nunca guarda suas mensagens de voz e ninguém as ouve. O que é processado, quem recebe e o pouco que mantemos.",
  "h1": "Política de privacidade",
  "subtitle": "Resumindo: o ReplyLingo nunca guarda seus áudios, transcrições ou traduções, e ninguém ouve suas mensagens de voz. Aqui explicamos exatamente o que é processado, quem recebe, por quê, e o pouco que mantemos.",
  "updated": "Última atualização: dezembro de 2026",
  "languageLabel": "Idioma",
  "notice": "Esta tradução é oferecida por conveniência. Se houver alguma diferença, vale a versão em inglês.",
  "englishLinkLabel": "Ler a versão em inglês",
  "summary": {
    "heading": "Em resumo: nunca guardamos sua voz",
    "points": [
      {
        "lead": "Seu áudio é usado só para traduzir e depois é apagado. Ninguém o ouve.",
        "body": "Quando você compartilha ou grava uma mensagem de voz, o áudio segue por uma conexão criptografada até a Groq, que o transforma em texto (se a Groq estiver indisponível, a OpenAI faz isso). Depois, a OpenAI traduz o texto. Ninguém no ReplyLingo ouve seu áudio ou lê suas mensagens. A maioria das mensagens de voz é processada apenas na memória e nunca é salva. Arquivos com mais de 2 MB são enviados para um armazenamento privado e criptografado no Cloudflare R2 apenas porque são grandes demais para envio direto; eles são apagados assim que o processamento termina, com sucesso ou não, e uma limpeza automática remove qualquer resto em até 1 dia. A transcrição, a tradução e a voz gerada nunca são armazenadas em nossos servidores."
      },
      {
        "lead": "A voz é gerada a partir de texto, não da sua gravação.",
        "body": "Só o texto traduzido (nunca seu áudio) é enviado ao Google Cloud Text-to-Speech, ou à ElevenLabs para alguns idiomas como persa, zulu e irlandês, para criar a tradução falada, que volta direto para o seu celular."
      },
      {
        "lead": "Seu histórico fica no seu celular.",
        "body": "As conversas ficam guardadas apenas no seu aparelho. Não há cópia nos nossos servidores, então não há nada que possamos ler, vender ou perder."
      },
      {
        "lead": "Além dos dados básicos de login, só mantemos o uso, para evitar abusos.",
        "body": "Se você entra com Apple ou Google, mantemos seus dados básicos de login; convidados não têm nenhum. Além disso, guardamos apenas um contador: o ID da sua conta, quantas traduções gratuitas foram usadas, o status da assinatura e um identificador do aparelho em formato hash, para que os créditos gratuitos não sejam abusados. É só isso. Nada disso contém áudio, texto ou o que você disse. Se você excluir sua conta, nós a removemos junto com tudo o que está ligado a ela. Mantemos apenas o identificador de dispositivo em formato hash e o contador de uso gratuito, sem vínculo com você ou sua conta, e o removemos após 12 meses sem uso. Se você nos escrever por «Ajuda e feedback», também guardamos o texto dessa conversa (e o ID da sua conta) por 12 meses para podermos responder e depois o excluímos automaticamente."
      }
    ],
    "transparency": {
      "before": "Para total transparência: Groq, OpenAI, Google e ElevenLabs processam os dados para devolver o resultado segundo os próprios termos. O ReplyLingo ativou a retenção zero de dados (Zero Data Retention) da Groq, então a Groq não guarda seu áudio nem a transcrição. A OpenAI afirma que não treina seus modelos com dados da API e não retém o áudio enviado para transcrição; o texto enviado para tradução pode ser mantido por até 30 dias para monitoramento de abuso segundo seus termos padrão. O Google afirma que não registra o texto enviado ao Cloud Text-to-Speech. Veja ",
      "openaiLink": "os controles de dados da OpenAI",
      "between": " e ",
      "googleLink": "a política de registro de dados do Google",
      "after": ". As práticas deles são as que eles publicam em dezembro de 2026 e podem mudar."
    }
  },
  "sections": [
    {
      "title": "O que o ReplyLingo processa",
      "paragraphs": [
        "Somente quando você inicia uma tradução, o ReplyLingo processa os itens abaixo. Ele nunca grava em segundo plano nem sem uma ação sua. O acesso ao microfone é pedido pelo sistema operacional e você pode revogá-lo a qualquer momento nos ajustes do aparelho."
      ],
      "bullets": [
        "As gravações de voz que você faz no ReplyLingo e os áudios que compartilha de outro app",
        "A transcrição (texto) desse áudio",
        "O texto traduzido",
        "A tradução falada (voz gerada)"
      ]
    },
    {
      "title": "Quem recebe",
      "bullets": [
        "Groq: voz para texto, usada primeiro. Recebe seu áudio.",
        "OpenAI: detecção do idioma e tradução. Recebe a transcrição; recebe seu áudio só se a Groq estiver indisponível.",
        "Google Cloud: texto para voz. Recebe só o texto traduzido para criar o áudio falado. Em idiomas sem voz, nada é enviado.",
        "ElevenLabs: texto para voz para alguns idiomas (como persa, zulu e irlandês). Recebe só o texto traduzido.",
        "Cloudflare R2: armazenamento temporário para mensagens de voz com mais de 2 MB. Guarda o arquivo de áudio só até o fim do processamento; depois ele é apagado (limpeza automática em até 1 dia)."
      ],
      "paragraphs": [
        "Cada provedor processa os dados apenas para devolver o resultado da sua solicitação, sob seus próprios termos. Nenhum outro serviço recebe suas gravações, transcrições ou traduções."
      ]
    },
    {
      "title": "O que guardamos e por quanto tempo",
      "bullets": [
        "Transcrições, traduções e voz gerada: o ReplyLingo não as armazena. Elas existem só na memória enquanto sua solicitação é processada e nunca são gravadas em um banco de dados. Ninguém no ReplyLingo ouve seu áudio ou lê suas mensagens.",
        "Mensagens de voz com mais de 2 MB: ficam em um armazenamento privado no Cloudflare R2 só durante o processamento e são apagadas logo em seguida, com sucesso ou não. Uma regra automática apaga qualquer resto após 1 dia. Mensagens de voz menores nunca são armazenadas.",
        "Histórico de conversas: fica somente no seu aparelho até você apagá-lo, limpar os dados do app ou desinstalá-lo. Não é enviado ao ReplyLingo.",
        "Registros de uso (ID da conta, contadores de traduções, status da assinatura, um identificador do aparelho em hash e logs técnicos que contêm apenas o nome do provedor, o tempo e se deu certo): mantidos para aplicar os limites gratuitos e evitar abusos. Não contêm áudio nem texto.",
        "Registro antiabuso do dispositivo (um hash irreversível de um identificador do dispositivo, um contador de traduções gratuitas usadas nesse dispositivo e se um bônus promocional único já foi usado): usado apenas para aplicar os limites gratuitos e evitar abusos. Quando você exclui sua conta, ele é desvinculado dela e deixa de estar associado a você; não é usado para publicidade nem rastreamento e não é compartilhado. É excluído automaticamente após 12 meses sem uso.",
        "Dados da conta (nome e e-mail do login com Apple ou Google, se você usar): mantidos enquanto sua conta existir e apagados quando você a excluir.",
        "O único áudio nos servidores do ReplyLingo são nossas vozes de exemplo geradas previamente e o breve aviso “Sent with ReplyLingo”, nunca gravações de ninguém.",
        "Mensagens de «Ajuda e feedback» (o texto que você escolhe nos enviar em Configurações, nossas respostas, o ID da conta, a versão e o idioma do app): usadas apenas para responder a você e corrigir problemas, nunca para publicidade. Cada mensagem é excluída automaticamente 12 meses após ser escrita, e todas são excluídas imediatamente quando você exclui sua conta."
      ]
    },
    {
      "title": "Conta e uso",
      "paragraphs": [
        "Você pode usar o ReplyLingo como convidado ou entrar com Apple ou Google. Conta não é obrigatória.",
        "As traduções gratuitas são contadas por conta e por aparelho para que os créditos gratuitos não sejam abusados. Esse contador é tudo o que se guarda sobre o seu uso."
      ]
    },
    {
      "title": "Como seus dados são usados",
      "bullets": [
        "Converter fala em texto",
        "Traduzir mensagens entre idiomas",
        "Gerar traduções e respostas faladas",
        "Manter o histórico de conversas no seu aparelho"
      ],
      "paragraphs": [
        "Suas conversas nunca são usadas para publicidade, criação de perfis ou qualquer finalidade alheia."
      ]
    },
    {
      "title": "Suas escolhas e consentimento",
      "paragraphs": [
        "O ReplyLingo não consegue traduzir sem processamento por IA. Ao usar gravação, compartilhamento ou tradução, você é informado de que sua voz e seu texto são enviados à Groq, à OpenAI, ao Google Cloud e à ElevenLabs, como descrito acima, apenas para produzir a tradução ou a voz que você pediu.",
        "Você está no controle: nada é enviado a um provedor de IA a menos que você inicie uma tradução. Você pode revogar a permissão do microfone nos ajustes do aparelho, ou parar de usar os recursos de IA, a qualquer momento.",
        "Se você retirar o consentimento, o ReplyLingo deixa de enviar dados aos provedores de IA e os recursos que dependem deles (transcrição, tradução, voz) ficam indisponíveis até você concordar de novo. O histórico que já está no seu aparelho não é afetado."
      ]
    },
    {
      "title": "Apagando seus dados",
      "bullets": [
        "Histórico de conversas, áudio, transcrições e traduções: apague seu histórico no app, ou limpe os dados do app ou desinstale-o para remover tudo do aparelho.",
        "Conta: exclua sua conta no app, ou escreva para o e-mail abaixo para pedir a exclusão da sua conta e dos dados de login."
      ],
      "paragraphs": [
        "Como o ReplyLingo não mantém nenhuma cópia das suas conversas em servidor, não há dados de conversas para apagarmos. Os dados que a Groq, a OpenAI, o Google Cloud ou a ElevenLabs processam para atender uma solicitação seguem as políticas deles. Mensagens de voz grandes guardadas temporariamente no Cloudflare R2 já são apagadas logo após o processamento (em até 1 dia, no máximo). Quando sua conta é excluída, o registro da conta, os identificadores de login, o nome, o e-mail e qualquer feedback enviado são excluídos. Mantemos apenas o registro antiabuso do dispositivo descrito acima (um hash irreversível de um identificador do dispositivo e um contador de uso gratuito, sem vínculo com você ou sua conta), para que excluir e recriar uma conta não possa ser usado para obter uso gratuito novamente; ele é removido automaticamente após 12 meses sem uso."
      ]
    },
    {
      "title": "Análises",
      "paragraphs": [
        "Coletamos análises anônimas. Elas não contêm áudio, texto nem conteúdo de conversas e nunca são usadas para publicidade. Incluem:"
      ],
      "bullets": [
        "Versão do app",
        "Modelo do aparelho",
        "Registros de falhas",
        "Uso de recursos"
      ]
    },
    {
      "title": "Assinaturas",
      "paragraphs": [
        "As assinaturas são gerenciadas pelo RevenueCat e cobradas pela App Store ou pelo Google Play.",
        "O RevenueCat processa o status da assinatura necessário para gerenciar as compras. O ReplyLingo não recebe os dados do seu cartão de pagamento."
      ]
    },
    {
      "title": "Segurança",
      "paragraphs": [
        "Usamos práticas de segurança padrão do setor. Os dados enviados aos provedores de IA trafegam por conexões criptografadas. A maior parte do áudio é processada apenas na memória. Mensagens de voz com mais de 2 MB ficam por pouco tempo em um armazenamento privado e criptografado no Cloudflare R2, acessível só pelo nosso servidor, e são apagadas assim que o processamento termina (em até 1 dia, no máximo). Nada é gravado em banco de dados, então não existe gravação armazenada que possa vazar."
      ]
    },
    {
      "title": "Crianças",
      "paragraphs": [
        "O ReplyLingo não é destinado a crianças menores de 13 anos."
      ]
    }
  ],
  "contact": {
    "heading": "Contato",
    "email": "E-mail:",
    "phone": "Telefone:"
  }
};
