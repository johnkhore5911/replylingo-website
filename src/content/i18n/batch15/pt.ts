import { batch15 } from "./build";

// Lote 15 (português do Brasil), 25 de novembro de 2026. Rótulos do app: ReplyLingo-Mobile/src/locales/pt/common.json
// Fatos sobre outros apps: as próprias páginas deles (VocaLingo 20/11, Microsoft Translator e Hearless 24/11/2026).
export const ptB15 = batch15("Última atualização: 25 de novembro de 2026", [
  {
    slug: "aplicativo-para-traduzir-audio-do-whatsapp-comparacao",
    navLabel: "Aplicativo para traduzir áudio do WhatsApp: 5 opções",
    title: "Aplicativo para traduzir áudio do WhatsApp: 5 opções",
    description:
      "Qual aplicativo traduz áudio do WhatsApp? ReplyLingo, VocaLingo, Microsoft Tradutor, Google Tradutor e apps de transcrição comparados com honestidade.",
    h1: "Aplicativo para traduzir áudio do WhatsApp: 5 opções comparadas",
    subtitle:
      "Chegou um áudio em um idioma que você não entende e você procura um aplicativo para isso. Veja o que as cinco opções mais comuns realmente fazem e para quem serve cada uma.",
    howToName: "Como traduzir um áudio do WhatsApp com um aplicativo",
    steps: [
      "Instale o ReplyLingo pela App Store ou Google Play. Não precisa de conta.",
      "No WhatsApp, pressione e segure o áudio e toque em Compartilhar.",
      "Escolha o ReplyLingo no menu de compartilhamento.",
      "Leia a tradução e ouça. Em Mostrar original você vê a transcrição no idioma falado.",
      "Grave sua resposta no seu idioma, confira a prévia e compartilhe de volta no WhatsApp.",
    ],
    relatedEn: [
      "/best-apps-to-translate-whatsapp-voice-notes",
      "/replylingo-vs-vocalingo",
      "/replylingo-vs-microsoft-translator",
      "/google-translate-vs-replylingo-voice-messages",
    ],
    sections: [
      {
        title: "A resposta curta",
        paragraphs: [
          "Se você quer traduzir um áudio do WhatsApp direto da conversa e responder por voz, use um aplicativo que aparece no menu de compartilhamento: ReplyLingo ou VocaLingo. Nós criamos o ReplyLingo, por isso abaixo dizemos exatamente onde os outros são melhores. O ReplyLingo funciona no iPhone e no Android, começa de graça com 3 traduções por semana, não exige conta e traduz para mais de 100 idiomas. O VocaLingo, por sua vez, responde com a sua voz clonada.",
          "Se você entende o idioma e só quer ler, basta uma transcrição. Se quer traduzir uma frase digitada ou uma conversa ao vivo, o Google Tradutor e o Microsoft Tradutor são a escolha certa.",
        ],
      },
      {
        title: "As cinco opções lado a lado",
        paragraphs: [
          "Os dados dos outros apps vêm das páginas deles (VocaLingo em 20 de novembro, Microsoft Tradutor e Hearless em 24 de novembro de 2026). “Não informado” significa que a página não diz nada sobre isso. Os apps mudam, então confira a loja antes de assinar.",
        ],
        table: {
          headers: ["Aplicativo", "Áudio direto do WhatsApp", "Traduz para outro idioma", "Resposta por voz", "Custo"],
          minWidth: "44rem",
          rows: [
            ["ReplyLingo", "Sim, pelo Compartilhar", "Sim, mais de 100 idiomas (voz em 55)", "Sim, com voz sintética", "Grátis para começar (3 por semana), Pro sem limite"],
            ["VocaLingo", "Sim, pelo Compartilhar", "Sim", "Sim, com a sua voz clonada", "Pela própria ajuda, sem franquia mensal grátis; tokens e Premium"],
            ["Microsoft Tradutor", "Não informado", "Texto, voz e imagens, mais de 100 idiomas", "Não, feito para conversas", "Grátis"],
            ["Google Tradutor", "Não, é preciso digitar ou tocar o áudio perto do microfone", "Sim, para texto e conversas ao vivo", "Não", "Grátis"],
            ["Apps de transcrição (transcrição do WhatsApp, Transcriber for WhatsApp, Hearless)", "Em geral sim", "Não, só texto no idioma falado", "Não", "Varia; Hearless: Android, primeiros 2 minutos grátis"],
          ],
        },
      },
      {
        title: "Qual escolher?",
        bullets: [
          "Você não entende o áudio e quer ler e ouvir no seu idioma: ReplyLingo ou VocaLingo.",
          "Você não quer configurar nada (sem conta, sem compra): ReplyLingo. Você começa como convidado.",
          "Você quer que a resposta soe como você, com a sua própria voz: VocaLingo. O ReplyLingo fala com uma voz sintética.",
          "Você entende o idioma e só quer ler: a transcrição do WhatsApp ou um app de transcrição.",
          "Você quer traduzir uma frase ou uma conversa, não um áudio recebido: Google Tradutor ou Microsoft Tradutor.",
        ],
      },
      {
        title: "Como fazer com o ReplyLingo",
        numbered: true,
        bullets: [
          "Instale o ReplyLingo pela App Store ou Google Play e comece como convidado.",
          "No WhatsApp, pressione e segure o áudio, toque em Compartilhar e escolha o ReplyLingo.",
          "Leia e ouça a tradução. O idioma é detectado automaticamente e Mostrar original exibe a transcrição.",
          "Grave sua resposta no seu idioma, confira a prévia e compartilhe o áudio traduzido de volta na conversa.",
        ],
      },
      {
        title: "Antes de confiar na tradução",
        bullets: [
          "Áudios com mais de 3 minutos são cortados: o ReplyLingo traduz os primeiros 3 minutos.",
          "O áudio é enviado a serviços de IA para ser traduzido (OpenAI e Google Cloud). O ReplyLingo não guarda cópia em servidor, e o histórico fica no seu celular.",
          "Nomes, números e endereços são o que mais erra: confirme com quem enviou.",
        ],
        links: [
          { href: "/are-voice-message-translator-apps-safe", label: "Apps que traduzem áudio são seguros?", en: "/are-voice-message-translator-apps-safe" },
          { href: "/replylingo-vs-vocalingo", label: "ReplyLingo e VocaLingo em detalhe", en: "/replylingo-vs-vocalingo" },
        ],
      },
    ],
    faqs: [
      {
        q: "Qual aplicativo traduz áudio do WhatsApp?",
        a: "O ReplyLingo e o VocaLingo traduzem um áudio que você compartilha do WhatsApp e deixam você responder por voz. O ReplyLingo é grátis para começar e não exige conta; o VocaLingo responde com a sua voz clonada. O Google Tradutor e o Microsoft Tradutor não abrem um áudio compartilhado da conversa.",
      },
      {
        q: "O WhatsApp traduz áudios sozinho?",
        a: "Não. O WhatsApp consegue transcrever áudios em alguns idiomas para texto no mesmo idioma, mas não traduz para outro idioma. Para isso você precisa de um aplicativo à parte.",
      },
      {
        q: "Funciona no iPhone e no Android?",
        a: "Sim. O ReplyLingo está na App Store e no Google Play e funciona pelo menu de compartilhamento de cada sistema.",
      },
      {
        q: "Como descobrir o idioma de um áudio?",
        a: "O ReplyLingo detecta o idioma falado automaticamente e mostra para você. Não é preciso escolher antes.",
      },
      {
        q: "Quem está por trás desta comparação?",
        a: "Nós criamos o ReplyLingo. Por isso dizemos o que cada app faz melhor e marcamos como “não informado” o que as páginas deles não dizem, em vez de afirmar algo.",
      },
    ],
  },
  {
    slug: "aplicativo-gratis-para-traduzir-audio",
    enPath: "/free-voice-message-translator-app",
    navLabel: "Aplicativo grátis para traduzir áudio",
    title: "Aplicativo grátis para traduzir áudio do WhatsApp",
    description:
      "Existe aplicativo grátis para traduzir áudio? ReplyLingo: 3 traduções grátis por semana, sem conta, para iPhone e Android, em mais de 100 idiomas.",
    h1: "Existe um aplicativo grátis para traduzir áudio do WhatsApp?",
    subtitle:
      "O que você ganha de graça, o que é pago e quais são os caminhos gratuitos alternativos. Sem enrolação e sem exigir conta.",
    howToName: "Como traduzir um áudio de graça com o ReplyLingo",
    steps: [
      "Instale o ReplyLingo pela App Store ou Google Play e comece sem conta.",
      "Abra o áudio no WhatsApp ou em outro app e toque em Compartilhar.",
      "Escolha o ReplyLingo no menu de compartilhamento.",
      "Leia a tradução e ouça.",
      "Se quiser responder: fale no seu idioma, confira a prévia e compartilhe de volta.",
    ],
    relatedEn: ["/free-voice-message-translator-app", "/pricing", "/translate-whatsapp-voice-message", "/faq"],
    sections: [
      {
        title: "A resposta curta",
        paragraphs: [
          "Sim. O ReplyLingo é grátis para começar no iPhone e no Android: 3 traduções grátis por semana, sem conta e sem dados de pagamento. O app detecta o idioma sozinho, traduz para mais de 100 idiomas, lê a tradução em voz alta e deixa você responder por voz (falada em 55 idiomas). Quem traduz todo dia pode assinar o Pro, que tira o limite. Nós criamos o ReplyLingo.",
        ],
      },
      {
        title: "O que você tem de graça",
        bullets: [
          "3 traduções que se renovam toda semana, sem dados de pagamento.",
          "Detecção automática do idioma, transcrição com Mostrar original e a tradução lida em voz alta.",
          "Resposta por voz no idioma de quem enviou. No plano grátis, a resposta gravada termina com um aviso falado curto do ReplyLingo; o Pro remove esse aviso.",
          "Começo como convidado: entrar com Apple ou Google é opcional.",
          "Um histórico das suas traduções que fica no seu celular.",
        ],
      },
      {
        title: "Como começar de graça",
        numbered: true,
        bullets: [
          "Instale o ReplyLingo pela App Store ou Google Play e comece como convidado.",
          "No WhatsApp, pressione e segure o áudio, toque em Compartilhar e escolha o ReplyLingo.",
          "Leia e ouça a tradução.",
          "Responda por voz e compartilhe a resposta de volta na conversa.",
        ],
      },
      {
        title: "Outros caminhos gratuitos",
        bullets: [
          "Digitar o que você ouve e colar no Google Tradutor: de graça, mas lento, e você precisa entender um pouco do idioma.",
          "Transcrição do WhatsApp: de graça, mas só texto no mesmo idioma, sem tradução.",
          "Microsoft Tradutor ou Google Tradutor: de graça para texto e conversas, mas não abrem um áudio compartilhado da conversa.",
        ],
      },
      {
        title: "Quando vale o Pro",
        paragraphs: [
          "As 3 traduções semanais bastam para testar o app com mensagens reais. Se você conversa com alguém em outro idioma com frequência, vai precisar de mais. O Pro tira o limite. O preço atual aparece no app antes de assinar, e nada é cobrado se você não decidir assinar.",
        ],
        links: [
          { href: "/pricing", label: "Preços e plano grátis", en: "/pricing" },
          { href: "/faq", label: "Perguntas frequentes", en: "/faq" },
        ],
      },
    ],
    faqs: [
      {
        q: "O aplicativo é mesmo grátis?",
        a: "O começo é grátis: 3 traduções por semana, sem conta e sem dados de pagamento. Quem precisa de mais pode assinar o Pro. Só há cobrança se você decidir assinar.",
      },
      {
        q: "Preciso criar uma conta?",
        a: "Não. Você pode começar como convidado. Entrar com Apple ou Google é opcional.",
      },
      {
        q: "O que acontece quando as traduções grátis acabam?",
        a: "Elas se renovam toda semana. Se precisar de mais, o Pro tira o limite.",
      },
      {
        q: "O app grátis funciona no iPhone?",
        a: "Sim. O ReplyLingo é grátis para começar na App Store e no Google Play. A tradução funciona pelo menu de compartilhamento.",
      },
    ],
  },
]);
