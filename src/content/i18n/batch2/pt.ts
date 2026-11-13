import type { LocalizedPage } from "../types";

// SEO batch 2 (outubro de 2026): páginas por plataforma e versões locais de três guias em inglês.
// Escritas de forma nativa, não traduzidas palavra por palavra.
const WA = "/pt/traduzir-audio-whatsapp";
const REPLY = "/pt/responder-audio-em-outro-idioma";
const links = (...extra: { href: string; label: string }[]) => [
  { href: WA, label: "Como traduzir áudio do WhatsApp" },
  { href: REPLY, label: "Como responder a um áudio em outro idioma" },
  ...extra,
];

export const ptBatch2: LocalizedPage[] = [
  {
    slug: "traduzir-audio-do-instagram",
    enPath: "/translate-instagram-voice-message",
    navLabel: "Como traduzir um áudio do Instagram",
    title: "Traduzir áudio do Instagram (DM) — ReplyLingo",
    description:
      "O Instagram transcreve o áudio, mas não traduz. O que funciona de verdade e como traduzir um áudio do Instagram com o ReplyLingo.",
    h1: "Como traduzir um áudio do Instagram",
    subtitle:
      "O Instagram consegue mostrar o texto de um áudio nas mensagens diretas, mas só no idioma falado. Veja o que o app oferece e como conseguir a tradução.",
    lastUpdated: "Última atualização: outubro de 2026",
    note: "Com base na Central de Ajuda do Instagram, consultada em outubro de 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Como traduzir um áudio do Instagram com o ReplyLingo",
      steps: [
        "Instale o ReplyLingo pela App Store ou pelo Google Play e continue como convidado.",
        "Peça para a pessoa reenviar o áudio pelo WhatsApp ou Telegram, ou toque o áudio no Instagram com o volume alto.",
        "Se for tocar, grave em um lugar silencioso com o app de gravação de voz do iPhone (Voice Memos) ou com o gravador do Android.",
        "Abra a mensagem ou a gravação, toque em Compartilhar e escolha o ReplyLingo.",
        "Leia a tradução, ouça no seu idioma e, se quiser, grave a resposta.",
      ],
    },
    sections: [
      {
        title: "Resposta curta",
        paragraphs: [
          "Sim, com um desvio. O Instagram não traduz áudios por conta própria e a Central de Ajuda dele não descreve nenhum botão para salvar ou compartilhar um áudio recebido, então o ReplyLingo precisa receber o som como arquivo. Peça para a pessoa mandar de novo pelo WhatsApp ou Telegram, ou grave o áudio com o gravador do celular enquanto ele toca e compartilhe essa gravação.",
        ],
      },
      {
        title: "O que o Instagram faz com os áudios",
        bullets: [
          "Transcrição: abaixo do áudio há um botão de transcrição (na versão em inglês, «View transcription»). Ele mostra o texto no mesmo idioma em que se falou.",
          "Tradução: a opção de traduzir (segure uma mensagem) é descrita pelo Instagram para mensagens de texto, no iPhone e no Android. Sobre áudios, não diz nada.",
          "Salvar ou compartilhar: não achamos na Central de Ajuda nenhuma forma de salvar um áudio recebido nem de enviá-lo a outro app. Extensões de navegador e «baixadores» da internet não são recurso do Instagram, por isso não os recomendamos.",
        ],
      },
      {
        title: "No iPhone: grave o áudio enquanto toca",
        numbered: true,
        bullets: [
          "Abra a conversa do Instagram e toque o áudio com o volume alto.",
          "Grave com o app de gravação de voz do iPhone (Voice Memos), em um ambiente silencioso e com o celular perto do alto-falante.",
          "No app de gravação, toque na gravação, depois no botão Mais e em Compartilhar.",
          "Escolha o ReplyLingo e aguarde alguns segundos: aparecem o texto e a tradução.",
        ],
      },
      {
        title: "No Android: grave o áudio enquanto toca",
        numbered: true,
        bullets: [
          "Toque o áudio no Instagram com o volume alto.",
          "Grave em um lugar tranquilo com o gravador do celular, como o Google Recorder ou o Samsung Voice Recorder, ou com um segundo celular.",
          "Mantenha a gravação pressionada e toque em Compartilhar (no Google Recorder: Compartilhar arquivo, depois Áudio).",
          "Escolha o ReplyLingo; a tradução chega em poucos segundos.",
        ],
      },
      {
        title: "O mais fácil: peça para mandar de novo",
        paragraphs: [
          "Se a pessoa também usa WhatsApp ou Telegram, peça a mesma mensagem por lá. Basta segurar o áudio, tocar em Compartilhar e escolher o ReplyLingo, e a qualidade é melhor do que a de uma gravação feita pelo alto-falante.",
        ],
      },
      {
        title: "O que isso não resolve",
        bullets: [
          "Uma gravação pelo alto-falante capta o barulho do ambiente, então nomes, números e endereços podem sair errados. Confirme os detalhes importantes com quem enviou.",
          "O ReplyLingo funciona melhor com áudios de uns três minutos. Um arquivo maior é cortado em três minutos ou recusado, dependendo do formato.",
          "A transcrição do Instagram, sem tradução, não ajuda se você não lê aquele idioma.",
          "Grave só conversas de que você participa e não espalhe áudios de outras pessoas.",
        ],
      },
      {
        title: "Depois da tradução",
        paragraphs: [
          "Quando entender a mensagem, responda por voz no seu idioma e envie a tradução de volta.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "O Instagram consegue traduzir uma mensagem de voz?",
        a: "Não encontramos esse recurso. A opção de traduzir é descrita para mensagens de texto; nos áudios, o Instagram oferece uma transcrição no idioma original.",
      },
      {
        q: "O Instagram transcreve os áudios?",
        a: "Sim. Abaixo do áudio aparece um botão de transcrição. O texto vem no mesmo idioma do áudio, e a Central de Ajuda não lista os idiomas aceitos.",
      },
      {
        q: "Dá para baixar ou salvar um áudio do Instagram?",
        a: "A Central de Ajuda do Instagram não descreve essa opção para mensagens recebidas. O caminho mais seguro é pedir ao remetente que envie pelo WhatsApp ou Telegram.",
      },
      {
        q: "Gravar o áudio pelo alto-falante é suficiente?",
        a: "Em geral sim, se estiver em silêncio e perto da fonte. A precisão é menor do que com um arquivo compartilhado diretamente.",
      },
      {
        q: "Funciona no iPhone e no Android?",
        a: "Sim. O ReplyLingo está na App Store e no Google Play e recebe o áudio pelo menu normal de compartilhamento.",
      },
    ],
    related: [
      "como-traduzir-um-audio",
      "traduzir-audio-whatsapp",
      "traduzir-audio-do-messenger",
      "traduzir-gravacao-ou-arquivo-de-audio",
    ],
  },
  {
    slug: "traduzir-audio-do-messenger",
    enPath: "/translate-messenger-voice-message",
    navLabel: "Como traduzir um áudio do Messenger",
    title: "Traduzir áudio do Messenger — ReplyLingo",
    description:
      "O Messenger transcreve áudios só no idioma original. O que ele oferece e como traduzir uma mensagem de voz do Messenger com o ReplyLingo.",
    h1: "Como traduzir um áudio do Messenger",
    subtitle:
      "O Messenger tem uma função de transcrição, mas não traduz. Veja o que ela cobre e como entender um áudio em um idioma que você não conhece.",
    lastUpdated: "Última atualização: outubro de 2026",
    note: "Com base na Central de Ajuda do Messenger, consultada em outubro de 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Como traduzir um áudio do Messenger com o ReplyLingo",
      steps: [
        "Instale o ReplyLingo pela App Store ou pelo Google Play e continue como convidado.",
        "Peça ao remetente que mande o áudio de novo pelo WhatsApp ou Telegram, ou como arquivo de áudio.",
        "Se não der, toque o áudio no Messenger e grave com o gravador do celular em um lugar silencioso.",
        "Toque em Compartilhar na mensagem ou na gravação e escolha o ReplyLingo.",
        "Leia a tradução, ouça e, se quiser, grave uma resposta.",
      ],
    },
    sections: [
      {
        title: "Resposta curta",
        paragraphs: [
          "Sim, com um desvio. O Messenger consegue transcrever um áudio recebido (segure a mensagem e escolha transcrever), mas não traduz, e a ajuda dele não descreve como salvar o áudio ou compartilhá-lo com outros apps. Para traduzir com o ReplyLingo você precisa do som como arquivo: peça pelo WhatsApp ou Telegram, ou grave com o gravador enquanto toca.",
        ],
      },
      {
        title: "O que o Messenger faz com os áudios",
        bullets: [
          "Transcrição: segure um áudio recebido e escolha a opção de transcrever (em inglês «Transcribe»). O texto aparece abaixo da mensagem e só você vê. A função está sendo liberada aos poucos, então pode ainda não aparecer.",
          "Idiomas: a lista na ajuda do Messenger inclui, entre outros, português, inglês, espanhol, francês, alemão, italiano, polonês, turco, holandês e russo. O ucraniano não estava na lista quando conferimos.",
          "Privacidade: a Meta informa que o áudio que você transcreve é compartilhado com a Meta, inclusive em conversas com criptografia de ponta a ponta.",
          "Encaminhar: segure a mensagem, escolha More e depois Forward (encaminhar). Isso envia só para outra conversa do Messenger e não dá um arquivo de áudio.",
          "Salvar no celular: não encontramos um artigo da ajuda do Messenger sobre salvar um áudio recebido.",
        ],
      },
      {
        title: "No iPhone",
        numbered: true,
        bullets: [
          "Toque o áudio no Messenger com o volume alto.",
          "Grave com o app de gravação de voz do iPhone (Voice Memos) em um ambiente silencioso.",
          "No app de gravação, toque na gravação, em Mais e em Compartilhar.",
          "Escolha o ReplyLingo. Em poucos segundos você vê texto e tradução.",
        ],
      },
      {
        title: "No Android",
        numbered: true,
        bullets: [
          "Toque o áudio no Messenger com o volume alto.",
          "Grave com um app de gravação, como o Google Recorder ou o Samsung Voice Recorder.",
          "Mantenha a gravação pressionada e toque em Compartilhar (no Google Recorder: Compartilhar arquivo, depois Áudio).",
          "Escolha o ReplyLingo para receber a transcrição e a tradução.",
        ],
      },
      {
        title: "Limites",
        bullets: [
          "Gravar pelo alto-falante acrescenta ruído; confirme números, nomes e endereços com o remetente.",
          "Arquivos com mais de uns três minutos são cortados em três minutos ou recusados, dependendo do formato.",
          "No iPhone, o ReplyLingo recebe um arquivo por vez.",
          "As mensagens de áudio do Messenger não estão disponíveis para todas as contas, então os passos podem variar no seu celular.",
        ],
      },
      {
        title: "Transcrição ou tradução?",
        paragraphs: [
          "Se você lê o idioma da outra pessoa, a transcrição do Messenger pode bastar. Se não, um texto no mesmo idioma ajuda pouco. O ReplyLingo escreve o que foi dito, traduz para o seu idioma e lê em voz alta, e ainda transforma a sua resposta em um áudio no idioma do remetente.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "O Messenger traduz mensagens de voz?",
        a: "Não. O Messenger transcreve áudios em alguns idiomas, mas a ajuda dele não descreve tradução. O texto vem no idioma do áudio.",
      },
      {
        q: "Onde fica o botão de transcrever no Messenger?",
        a: "Segure um áudio recebido e escolha a opção de transcrever. A Meta diz que a função está sendo liberada aos poucos e não cobre todos os idiomas.",
      },
      {
        q: "Dá para salvar um áudio do Messenger?",
        a: "Não encontramos esse artigo na ajuda. Encaminhar mantém a mensagem dentro do Messenger. O mais seguro é pedir por outro app ou gravar a reprodução.",
      },
      {
        q: "A transcrição do Messenger entende português?",
        a: "Sim, o português está na lista de idiomas da ajuda do Messenger, embora a função não esteja disponível para todo mundo.",
      },
      {
        q: "É privado?",
        a: "O histórico fica no seu dispositivo e o ReplyLingo não guarda cópias em servidores. O áudio vai para a OpenAI e o Google Cloud só durante o processamento.",
      },
    ],
    related: [
      "como-traduzir-um-audio",
      "traduzir-audio-whatsapp",
      "traduzir-audio-do-instagram",
      "traduzir-audio-do-viber",
    ],
  },
  {
    slug: "traduzir-audio-do-viber",
    enPath: "/translate-viber-voice-message",
    navLabel: "Como traduzir um áudio do Viber",
    title: "Traduzir áudio do Viber — ReplyLingo",
    description:
      "O Viber traduz texto, mas não áudios. Como tirar um áudio do Viber e traduzir com o ReplyLingo, por exemplo do ucraniano ou do romeno.",
    h1: "Como traduzir um áudio do Viber",
    subtitle:
      "O Viber é muito usado no Leste Europeu, mas não tem botão para traduzir áudios. Veja o que ele oferece e como resolver.",
    lastUpdated: "Última atualização: outubro de 2026",
    note: "Com base na Central de Ajuda do Viber, consultada em outubro de 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Como traduzir um áudio do Viber com o ReplyLingo",
      steps: [
        "Instale o ReplyLingo pela App Store ou pelo Google Play e continue como convidado.",
        "Tire o áudio do Viber: peça que reenviem pelo WhatsApp ou Telegram, ou procure o arquivo na pasta de mídia do Viber no computador.",
        "Passe o arquivo para o celular, por exemplo por e-mail ou nuvem.",
        "Abra o arquivo, toque em Compartilhar e escolha o ReplyLingo.",
        "Leia a transcrição, ouça a tradução e, se quiser, grave uma resposta.",
      ],
    },
    sections: [
      {
        title: "Resposta curta",
        paragraphs: [
          "Sim, com um desvio. O Viber traduz mensagens de texto, não áudios, e a Central de Ajuda dele não traz uma opção para salvar ou compartilhar uma mensagem de voz no celular. O caminho mais seguro é pedir que reenviem pelo WhatsApp ou Telegram, ou copiar o arquivo da pasta de mídia do Viber no computador e compartilhar com o ReplyLingo.",
        ],
      },
      {
        title: "O que o Viber faz com os áudios",
        bullets: [
          "Tradução: segure uma mensagem e escolha a opção de traduzir. O Viber diz que só você vê a tradução, mas não cita mensagens de voz.",
          "Voz para texto: assinantes do Viber Plus podem transcrever um áudio recebido com o ícone no balão. Segundo o Viber, por enquanto só no iOS, com conexão à internet, até 7.000 caracteres e nos idiomas do ditado do iOS. O texto continua no idioma original.",
          "Menu no celular: a ajuda do Viber lista opções como responder, copiar, encaminhar, traduzir, fixar e apagar. Baixar e salvar como (Download, Save as) são descritos para o Viber no computador.",
          "No computador: o Viber informa que fotos, vídeos e mensagens de voz recebidos ficam numa pasta mostrada nas configurações. Arquivos que você não abre são apagados após 14 dias.",
        ],
      },
      {
        title: "Opção 1: o arquivo do Viber no computador",
        numbered: true,
        bullets: [
          "No computador, abra o Viber e toque o áudio para ele baixar.",
          "Nas configurações do Viber, veja qual pasta de mídia aparece e procure o arquivo novo.",
          "Envie o arquivo para o celular por e-mail ou nuvem e abra.",
          "Toque em Compartilhar e escolha o ReplyLingo.",
        ],
      },
      {
        title: "Opção 2: peça por outro app",
        numbered: true,
        bullets: [
          "Peça à pessoa que mande o mesmo áudio pelo WhatsApp ou Telegram, ou como arquivo de áudio.",
          "Segure a mensagem, toque em Compartilhar e escolha o ReplyLingo.",
        ],
      },
      {
        title: "Opção 3: grave a reprodução",
        numbered: true,
        bullets: [
          "Toque o áudio no Viber com o volume alto.",
          "Grave com o app de gravação de voz do iPhone (Voice Memos), ou com o Google Recorder ou Samsung Voice Recorder no Android.",
          "Abra a gravação, toque em Compartilhar (no app do iPhone, primeiro em Mais) e escolha o ReplyLingo.",
        ],
      },
      {
        title: "Um caso típico: colega da Ucrânia ou da Romênia",
        paragraphs: [
          "Você trabalha com um colega da Ucrânia ou da Romênia que manda áudios pelo Viber no idioma dele. A transcrição do Viber Plus daria só texto em ucraniano ou romeno. Com o áudio no ReplyLingo, você recebe o texto, a tradução para o português e uma resposta que você fala em português e chega para ele no idioma dele.",
        ],
      },
      {
        title: "O que não funciona",
        bullets: [
          "O Viber não documenta o formato de áudio das mensagens de voz. Se o ReplyLingo não abrir o arquivo do computador, use a opção 2 ou 3.",
          "A gravação pelo alto-falante capta ruído: confirme nomes, valores e datas com o remetente.",
          "O ReplyLingo funciona com áudios de uns três minutos; os mais longos são cortados ou recusados.",
          "A voz para texto do Viber Plus é paga, não existe em todos os países e não traduz.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "O Viber consegue traduzir mensagens de voz?",
        a: "O Viber tem uma opção para traduzir mensagens, mas a ajuda não diz que ela funciona com áudios. O Viber Plus oferece, no iOS, uma transcrição no idioma original.",
      },
      {
        q: "O Viber transcreve áudios?",
        a: "Sim, como recurso do Viber Plus e, segundo a ajuda, por enquanto só no iOS. Você toca no ícone do balão. Precisa de internet e o limite é de 7.000 caracteres.",
      },
      {
        q: "Dá para salvar um áudio do Viber?",
        a: "No celular, a ajuda do Viber não mostra opção de salvar áudios. No computador, as mensagens de voz recebidas vão para uma pasta mostrada nas configurações.",
      },
      {
        q: "O ReplyLingo entende ucraniano ou romeno?",
        a: "O ReplyLingo aceita mais de 100 idiomas e detecta sozinho o idioma do áudio. A resposta falada está disponível em 55 deles; nos demais você recebe o texto traduzido.",
      },
      {
        q: "É privado?",
        a: "O histórico fica no seu dispositivo e o ReplyLingo não guarda cópias em servidores. O áudio vai para a OpenAI e o Google Cloud só durante o processamento. Uma cópia do áudio no celular ou no computador fica fora do Viber.",
      },
    ],
    related: [
      "como-traduzir-um-audio",
      "traduzir-audio-whatsapp",
      "traduzir-audio-do-signal",
      "traduzir-audio-do-telegram",
    ],
  },
  {
    slug: "traduzir-audio-do-signal",
    enPath: "/translate-signal-voice-message",
    navLabel: "Como traduzir um áudio do Signal",
    title: "Traduzir áudio do Signal — ReplyLingo",
    description:
      "O Signal permite salvar um áudio, mas não traduz. Salve e compartilhe com o ReplyLingo para ler e ouvir no seu idioma.",
    h1: "Como traduzir um áudio do Signal",
    subtitle:
      "O Signal não tem botão de tradução, mas deixa você salvar o som. Aqui estão os passos exatos no iPhone e no Android e um aviso sobre privacidade.",
    lastUpdated: "Última atualização: outubro de 2026",
    note: "Com base na central de ajuda do Signal, consultada em outubro de 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Como traduzir um áudio do Signal com o ReplyLingo",
      steps: [
        "Instale o ReplyLingo pela App Store ou pelo Google Play e continue como convidado.",
        "No Signal, abra a conversa, toque no nome do contato e vá à lista de mídia, na aba de áudio.",
        "Escolha o áudio e salve: no iPhone com o ícone de compartilhar e Save Audio, no Android com os três pontos e Save.",
        "Abra o arquivo salvo no app Arquivos, toque em Compartilhar e escolha o ReplyLingo.",
        "Leia a transcrição, ouça a tradução e, se quiser, grave uma resposta.",
      ],
    },
    sections: [
      {
        title: "Resposta curta",
        paragraphs: [
          "Sim. O Signal não traduz mensagens de voz, mas pela lista de mídia da conversa você pode salvar o som e depois compartilhar o arquivo com o ReplyLingo. No iPhone isso é feito pelo ícone de compartilhar e Save Audio; no Android, pelo menu de três pontos e Save.",
        ],
      },
      {
        title: "O que o Signal oferece para áudios",
        paragraphs: [
          "A central de ajuda do Signal explica como ver e salvar mídia e arquivos, incluindo mensagens de voz. Ela não cita transcrição nem tradução de áudios, então primeiro é preciso tirar o som do app.",
        ],
      },
      {
        title: "No iPhone",
        numbered: true,
        bullets: [
          "Abra a conversa e toque no nome do contato para entrar nas configurações do chat.",
          "Escolha All Media e a aba Audio.",
          "Selecione o áudio, toque no ícone de compartilhar e escolha Save Audio. Mais rápido: segure a mensagem na conversa, toque no ícone de compartilhar e escolha Save Items.",
          "Abra o áudio salvo no app Arquivos, toque em Compartilhar e escolha o ReplyLingo.",
        ],
      },
      {
        title: "No Android",
        numbered: true,
        bullets: [
          "Abra a conversa, toque no nome do contato e depois em Shared media.",
          "Vá em Audio e abra a mensagem de voz.",
          "Toque no botão de três pontos e depois em Save.",
          "Abra o arquivo salvo no seu app de arquivos, toque em Compartilhar e escolha o ReplyLingo.",
        ],
      },
      {
        title: "Um aviso sobre privacidade",
        paragraphs: [
          "As conversas do Signal têm criptografia de ponta a ponta. Um áudio salvo é um arquivo comum no celular, fora do Signal, e ao compartilhá-lo com o ReplyLingo o som vai para a OpenAI e o Google Cloud durante a transcrição e a tradução. Depois disso o ReplyLingo não guarda cópia em servidores e o histórico fica no seu dispositivo, mas se o conteúdo for muito sensível, pense antes de compartilhar.",
        ],
      },
      {
        title: "O que não funciona",
        bullets: [
          "O Signal não informa em que formato salva o som. Se o arquivo não abrir, peça a mensagem pelo WhatsApp ou Telegram.",
          "O ReplyLingo funciona com áudios de uns três minutos; os mais longos são cortados ou recusados.",
          "No iPhone o app recebe um arquivo por vez.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "O Signal traduz mensagens de voz?",
        a: "Não. A central de ajuda do Signal não descreve tradução nem transcrição de áudios. Salve o som e traduza com o ReplyLingo.",
      },
      {
        q: "Como salvo um áudio no Signal?",
        a: "iPhone: configurações do chat, All Media, Audio, selecionar, ícone de compartilhar e Save Audio. Android: nome do contato, Shared media, Audio, abrir, três pontos e Save.",
      },
      {
        q: "É seguro traduzir conversas privadas do Signal?",
        a: "Um áudio salvo fica fora da criptografia do Signal e o som vai para a OpenAI e o Google Cloud durante a tradução. Não compartilhe nada que não deva ser processado assim.",
      },
      {
        q: "Posso responder por voz no idioma da outra pessoa?",
        a: "Sim. Grave a resposta no ReplyLingo, ouça a prévia traduzida e compartilhe o áudio na conversa do Signal.",
      },
    ],
    related: [
      "como-traduzir-um-audio",
      "traduzir-audio-whatsapp",
      "traduzir-audio-do-telegram",
      "traduzir-gravacao-ou-arquivo-de-audio",
    ],
  },
  {
    slug: "traduzir-gravacao-ou-arquivo-de-audio",
    enPath: "/translate-audio-file-or-voice-memo",
    navLabel: "Como traduzir uma gravação de voz ou arquivo de áudio",
    title: "Traduzir gravação de voz ou arquivo de áudio",
    description:
      "Traduza uma gravação curta do app de gravação, do gravador ou um arquivo de áudio recebido por e-mail no iPhone e no Android. Formatos e limites.",
    h1: "Como traduzir uma gravação de voz ou um arquivo de áudio",
    subtitle:
      "Uma gravação do iPhone, do gravador do Android, um anexo de e-mail ou um arquivo do celular pode ser compartilhado direto com o ReplyLingo. Veja como e quais são os limites.",
    lastUpdated: "Última atualização: outubro de 2026",
    note: "Com base nas páginas de ajuda da Apple, do Google e da Samsung, consultadas em outubro de 2026.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Como traduzir uma gravação ou arquivo de áudio com o ReplyLingo",
      steps: [
        "Instale o ReplyLingo pela App Store ou pelo Google Play e continue como convidado.",
        "Ache a gravação: no app de gravação de voz ou em Arquivos no iPhone, ou no seu gravador ou em Arquivos no Android.",
        "Toque em Compartilhar e escolha o ReplyLingo. No iPhone, um arquivo por vez.",
        "Aguarde alguns segundos para detectar o idioma, transcrever e traduzir.",
        "Leia o texto, ouça a tradução e, se quiser, grave uma resposta.",
      ],
    },
    sections: [
      {
        title: "Resposta curta",
        paragraphs: [
          "Sim. Abra a gravação no app de gravação de voz, em Arquivos ou no seu gravador, toque em Compartilhar e escolha o ReplyLingo: em poucos segundos você tem a transcrição e a tradução no seu idioma. O app foi feito para trechos curtos, de uns três minutos, e uma gravação maior do iPhone precisa ser encurtada antes.",
        ],
      },
      {
        title: "No iPhone",
        numbered: true,
        bullets: [
          "Abra o app de gravação de voz (Voice Memos) e toque na gravação que quer traduzir.",
          "Toque no botão Mais e depois em Compartilhar.",
          "Toque em Opções e escolha a variante que cria um único arquivo .m4a (em inglês, Rendered).",
          "Escolha o ReplyLingo na folha de compartilhamento.",
          "Para um arquivo do app Arquivos ou um anexo de e-mail: abra, toque em Compartilhar e escolha o ReplyLingo.",
        ],
      },
      {
        title: "No Android",
        numbered: true,
        bullets: [
          "Google Recorder: mantenha a gravação pressionada, toque em Compartilhar arquivo, escolha Áudio e depois o ReplyLingo.",
          "Samsung Voice Recorder: mantenha a gravação pressionada, toque em Compartilhar, escolha o arquivo de voz (Voice file) e o ReplyLingo. Os nomes do menu variam conforme o modelo.",
          "Arquivo do app de arquivos ou de um e-mail: abra, toque em Compartilhar e escolha o ReplyLingo.",
        ],
      },
      {
        title: "Formatos e limites",
        bullets: [
          "O ReplyLingo recebe arquivos de áudio compartilhados de outros apps: no Android, de qualquer app que compartilhe som; no iPhone, um arquivo por vez.",
          "Duração: uns três minutos. WAV, MP3 e Ogg mais longos são traduzidos até os três primeiros minutos. Um .m4a mais longo, que é o formato do iPhone, é recusado com um aviso para ficar abaixo de três minutos, então encurte antes.",
          "Para encurtar no iPhone, abra a gravação no app de gravação de voz e use a edição.",
          "Tamanho: arquivos maiores que uns 15 MB não são aceitos.",
          "Não serve para reuniões nem aulas. O ReplyLingo foi feito para mensagens de voz e gravações curtas.",
        ],
      },
      {
        title: "O que o seu celular já faz",
        paragraphs: [
          "O app de gravação do iPhone 12 ou mais novo pode transcrever uma gravação em uma lista limitada de idiomas e não em todos os países, e o Google Recorder oferece transcrição nos Pixel compatíveis. Os dois dão texto no idioma original e não traduzem, que é justamente o que o ReplyLingo acrescenta.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Posso traduzir uma gravação de voz do iPhone?",
        a: "Sim. Abra a gravação, toque em Mais, Compartilhar e escolha o ReplyLingo. Se passar de três minutos, encurte antes.",
      },
      {
        q: "Quais formatos de áudio funcionam?",
        a: "O ReplyLingo aceita arquivos de áudio compartilhados de outros apps, como o .m4a do iPhone, MP3, WAV e o Ogg do WhatsApp. Um formato ilegível pode ser recusado.",
      },
      {
        q: "Qual o tamanho máximo da gravação?",
        a: "Uns três minutos. Com WAV, MP3 e Ogg, os três primeiros minutos são traduzidos; um .m4a mais longo precisa ser encurtado.",
      },
      {
        q: "Dá para traduzir um arquivo de áudio que chegou por e-mail ou está em Arquivos?",
        a: "Sim. Abra o arquivo, toque em Compartilhar e escolha o ReplyLingo. No iPhone, um arquivo por vez.",
      },
      {
        q: "O app de gravação do iPhone traduz?",
        a: "Não. Nos iPhones compatíveis ele mostra uma transcrição no idioma da gravação. A tradução e a versão falada vêm do ReplyLingo.",
      },
    ],
    related: [
      "como-traduzir-um-audio",
      "traduzir-audio-no-iphone",
      "traduzir-audio-whatsapp",
      "traduzir-audio-do-signal",
    ],
  },
  {
    slug: "traduzir-audio-do-telegram",
    enPath: "/translate-telegram-voice-message",
    navLabel: "Como traduzir um áudio do Telegram",
    title: "Traduzir áudio do Telegram — ReplyLingo",
    description:
      "O Telegram traduz texto, não áudios. Compartilhe a mensagem de voz do Telegram com o ReplyLingo e responda por voz no seu idioma.",
    h1: "Como traduzir um áudio do Telegram",
    subtitle:
      "Recebeu um áudio no Telegram em russo, chinês ou outro idioma que você não fala? Este é o jeito mais rápido de entender e responder.",
    lastUpdated: "Última atualização: outubro de 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Como traduzir um áudio do Telegram",
      steps: [
        "Instale o ReplyLingo pela App Store ou pelo Google Play.",
        "Abra a conversa do Telegram com o áudio.",
        "Segure a mensagem de voz e escolha encaminhar ou compartilhar.",
        "Escolha o ReplyLingo no menu de compartilhamento.",
        "Leia a transcrição e ouça a tradução no seu idioma.",
        "Grave a resposta no seu idioma e envie de volta o áudio traduzido pelo Telegram.",
      ],
    },
    sections: [
      {
        title: "Resposta curta",
        paragraphs: [
          "Para traduzir um áudio do Telegram, compartilhe-o com o ReplyLingo no iPhone ou no Android. O ReplyLingo transcreve a voz, traduz para o seu idioma e lê a tradução em voz alta em poucos segundos, e depois deixa você gravar uma resposta para enviar de volta.",
        ],
      },
      {
        title: "Por que áudios do Telegram são chatos de traduzir",
        paragraphs: [
          "O Telegram sabe traduzir mensagens escritas, mas um áudio é um arquivo de som: antes de traduzir qualquer coisa, alguém precisa transformar a voz em texto. Na mão, isso é digitar o que você ouve e colar num tradutor, o que só funciona se você já entende quase tudo.",
          "A transcrição sozinha também não basta: um texto em russo continua sendo um texto em russo. O que você precisa é da voz escrita, traduzida e lida em um passo só.",
        ],
      },
      {
        title: "Passo a passo",
        numbered: true,
        bullets: [
          "Instale o ReplyLingo pela App Store ou pelo Google Play e continue como convidado.",
          "No Telegram, segure o áudio e escolha encaminhar ou compartilhar.",
          "Escolha o ReplyLingo no menu de compartilhamento do celular.",
          "O ReplyLingo detecta o idioma sozinho, então você não precisa saber qual é.",
          "Leia o texto e ouça a tradução.",
          "Grave a resposta em português: o app traduz e fala no idioma da outra pessoa. Envie de volta pelo Telegram.",
        ],
      },
      {
        title: "Grupos e canais",
        paragraphs: [
          "O ReplyLingo só precisa do arquivo de áudio, então uma mensagem de conversa privada, grupo ou canal funciona igual, desde que o Telegram deixe encaminhar ou compartilhar. Num grupo movimentado, traduza só as que importam para você: cada uma conta no limite do plano gratuito.",
        ],
      },
      {
        title: "Dicas",
        bullets: [
          "Áudios curtos e de um assunto só são traduzidos com mais clareza. Peça para dividir um raciocínio longo em duas mensagens.",
          "Áudios de até uns três minutos funcionam melhor; os mais longos são cortados em três minutos.",
          "O barulho de fundo reduz a precisão de qualquer reconhecimento de voz.",
          "Em assuntos importantes, como dinheiro, saúde ou contratos, confirme os detalhes com o remetente.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Existe um app para traduzir áudios do Telegram?",
        a: "Sim. O ReplyLingo para iPhone e Android traduz áudios do Telegram e de qualquer app de onde dê para compartilhar um arquivo de som.",
      },
      {
        q: "O Telegram traduz mensagens de voz sozinho?",
        a: "As ferramentas de tradução do Telegram são para texto. Um áudio precisa antes virar texto. O ReplyLingo faz transcrição, tradução e leitura em um passo só.",
      },
      {
        q: "Quais idiomas são aceitos?",
        a: "Mais de 100, com detecção automática do idioma falado. A resposta falada está disponível em 55 deles; nos demais você recebe o texto traduzido.",
      },
      {
        q: "É grátis?",
        a: "Você pode começar de graça, com 3 traduções grátis que renovam toda semana. A assinatura Pro remove o limite.",
      },
      {
        q: "Funciona offline?",
        a: "Traduzir e gravar, não, porque o processamento é online. As traduções anteriores podem ser ouvidas offline no Histórico.",
      },
    ],
    related: [
      "como-traduzir-um-audio",
      "traduzir-audio-whatsapp",
      "traduzir-audio-do-signal",
      "traduzir-audio-do-messenger",
    ],
  },
  {
    slug: "traduzir-audio-do-imessage",
    enPath: "/translate-imessage-audio-message",
    navLabel: "Como traduzir uma mensagem de áudio do iMessage",
    title: "Traduzir mensagem de áudio do iMessage no iPhone",
    description:
      "Traduza uma mensagem de áudio do app Mensagens do iPhone: compartilhe com o ReplyLingo, leia no seu idioma e responda por voz no dele.",
    h1: "Como traduzir uma mensagem de áudio do iMessage no iPhone",
    subtitle:
      "Mandaram um áudio no Mensagens em um idioma que você não conhece? Veja como entender e responder, direto no seu iPhone.",
    lastUpdated: "Última atualização: outubro de 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Como traduzir uma mensagem de áudio do iMessage",
      steps: [
        "Baixe o ReplyLingo na App Store e continue como convidado.",
        "No Mensagens, toque no botão para manter o áudio (em inglês, Keep) para ele não expirar.",
        "Segure a mensagem de áudio e compartilhe.",
        "Escolha o ReplyLingo na folha de compartilhamento do iOS.",
        "Leia a transcrição e ouça a tradução no seu idioma.",
        "Grave a resposta no seu idioma e compartilhe o áudio traduzido na conversa.",
      ],
    },
    sections: [
      {
        title: "Resposta curta",
        paragraphs: [
          "Para traduzir uma mensagem de áudio do iMessage, compartilhe-a do app Mensagens com o ReplyLingo no seu iPhone. O ReplyLingo transcreve, traduz para o seu idioma e lê em voz alta em poucos segundos, e a sua resposta você grava no seu idioma e ela chega para a outra pessoa no dela.",
        ],
      },
      {
        title: "Por que o iPhone não faz isso sozinho",
        paragraphs: [
          "Uma mensagem de áudio do iMessage é um arquivo de som: o primeiro passo é transformar a voz em texto, o segundo é traduzir. Sem um app para isso, você teria que digitar o que ouve e colar num tradutor, e mesmo assim não conseguiria responder por voz no idioma dele.",
        ],
      },
      {
        title: "Passo a passo",
        numbered: true,
        bullets: [
          "Baixe o ReplyLingo na App Store. Não precisa de conta: continue como convidado.",
          "No Mensagens, se aparecer o botão para manter o áudio (Keep), toque nele para a mensagem não sumir.",
          "Segure a mensagem de áudio e compartilhe.",
          "Escolha o ReplyLingo na folha de compartilhamento do iOS.",
          "Leia o texto e ouça a tradução.",
          "Grave a resposta em português. O ReplyLingo traduz e fala no idioma da outra pessoa, e você compartilha o áudio na conversa.",
        ],
      },
      {
        title: "Para os áudios não sumirem",
        paragraphs: [
          "Por padrão, o iPhone pode apagar mensagens de áudio pouco depois de você ouvi-las, se não forem mantidas. Para mantê-las automaticamente, vá em Ajustes, depois Mensagens, e na parte das mensagens de áudio defina a expiração como Nunca. Assim você consegue traduzir um áudio mais tarde, e não só logo que ele chega.",
        ],
      },
      {
        title: "Um exemplo",
        paragraphs: [
          "Você tem um iPhone e um amigo nos Estados Unidos manda áudios de iMessage em inglês. Você compartilha com o ReplyLingo e lê em português; quando responde, a sua mensagem em português chega para ele em inglês.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Existe um app para traduzir áudios do iMessage?",
        a: "Sim. O ReplyLingo para iPhone traduz mensagens de áudio do app Mensagens quando você compartilha pela folha do iOS, e deixa você responder por voz no idioma do remetente.",
      },
      {
        q: "Por que minha mensagem de áudio sumiu?",
        a: "O iPhone pode apagar mensagens de áudio pouco depois de ouvidas, se não forem mantidas. Defina a expiração como Nunca em Ajustes, em Mensagens.",
      },
      {
        q: "Quais idiomas são aceitos?",
        a: "Mais de 100, detectados automaticamente.",
      },
      {
        q: "É grátis?",
        a: "Você pode começar de graça, com 3 traduções grátis que renovam toda semana. A assinatura Pro remove o limite.",
      },
    ],
    related: [
      "traduzir-audio-no-iphone",
      "como-traduzir-um-audio",
      "traduzir-gravacao-ou-arquivo-de-audio",
      "traduzir-audio-do-telegram",
    ],
  },
  {
    slug: "tradutor-de-audios-para-a-familia",
    enPath: "/voice-message-translator-for-family",
    navLabel: "Tradutor de áudios para a família",
    title: "Tradutor de áudios para a família — ReplyLingo",
    description:
      "Avós, pais ou primos mandam áudios em um idioma que você domina pouco? Traduza com o ReplyLingo e responda por voz no idioma deles.",
    h1: "Tradutor de áudios para a família: perto apesar da língua",
    subtitle:
      "Pais, avós ou parentes em outro país mandam áudios em um idioma que você não fala direito. Veja como manter o contato, cada um no seu idioma.",
    lastUpdated: "Última atualização: outubro de 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Como entender os áudios da sua família em outro idioma",
      steps: [
        "Peça para a família continuar mandando áudios como sempre. Eles não precisam instalar nada.",
        "Instale o ReplyLingo pela App Store ou pelo Google Play e continue como convidado.",
        "No WhatsApp, segure o áudio, toque em Compartilhar e escolha o ReplyLingo.",
        "Leia o texto e ouça a tradução.",
        "Grave a resposta no seu idioma e envie o áudio traduzido pelo WhatsApp.",
      ],
    },
    sections: [
      {
        title: "Resposta curta",
        paragraphs: [
          "Sim, você pode entender os áudios da sua família em outro idioma sem mudar nada no jeito deles. Eles mandam as mensagens como sempre; você compartilha com o ReplyLingo, lê e ouve a tradução e grava uma resposta que chega para eles no idioma deles.",
        ],
      },
      {
        title: "Uma situação comum em famílias com raízes em outro país",
        paragraphs: [
          "A avó que mora no Japão ou na Itália grava áudios no idioma dela, e os netos que cresceram no Brasil entendem só uma parte. Ou o contrário: seus pais se mudaram e você fala pouco o idioma do novo país. Todo mundo manda áudio do mesmo jeito, porque é assim que se conversa no dia a dia.",
          "Digitar num tradutor resolve coisas curtas, mas perde o mais importante de um áudio de família: a voz da sua mãe ou do seu avô, o tom e o carinho.",
        ],
      },
      {
        title: "Como entra na rotina",
        bullets: [
          "A família manda o áudio como sempre, sem app novo e sem mudar nada do lado deles.",
          "Você compartilha com o ReplyLingo e em poucos segundos tem o texto e a tradução em voz.",
          "Você responde falando no seu idioma, como faria com eles.",
          "O ReplyLingo traduz a resposta e fala no idioma deles, e você envia pelo WhatsApp.",
        ],
      },
      {
        title: "Bom saber",
        bullets: [
          "O ReplyLingo funciona com áudios de uns três minutos; os mais longos são cortados em três minutos.",
          "Em assuntos importantes, como consulta médica, dinheiro ou documentos, confirme os detalhes com o seu familiar.",
          "É assíncrono, como os próprios áudios: ninguém precisa estar livre no mesmo horário.",
          "O histórico fica no seu celular, na aba Histórico, caso queira voltar a uma mensagem especial.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Meus pais ou avós precisam instalar alguma coisa?",
        a: "Não. Só você precisa do ReplyLingo. Eles continuam mandando áudios pelo WhatsApp como sempre.",
      },
      {
        q: "Funciona se minha avó tem sotaque forte ou fala em dialeto?",
        a: "O ReplyLingo detecta o idioma sozinho e aceita mais de 100, mas sotaque muito marcado ou barulho podem reduzir a precisão. Confirme os detalhes importantes com o remetente.",
      },
      {
        q: "É privado? São conversas de família.",
        a: "O histórico fica no seu dispositivo e o ReplyLingo não guarda cópias em servidores. O áudio vai para a OpenAI e o Google Cloud só durante o processamento.",
      },
      {
        q: "Qual o tamanho máximo de um áudio?",
        a: "O ideal é até uns três minutos. Um áudio mais longo é traduzido desde o começo, até os três minutos, e o app avisa.",
      },
      {
        q: "É grátis?",
        a: "Você pode começar de graça, com 3 traduções grátis que renovam toda semana. A assinatura Pro remove o limite.",
      },
    ],
    related: [
      "traduzir-audio-whatsapp",
      "responder-audio-em-outro-idioma",
      "entender-audio-em-outro-idioma",
      "tradutor-relacionamento-a-distancia",
    ],
  },
];
