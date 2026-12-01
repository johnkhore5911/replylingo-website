import { page19 } from "./build";

// Lote 19 (português do Brasil), 1 de dezembro de 2026. Rótulos do app: ReplyLingo-Mobile/src/locales/pt/common.json.
// Fatos sobre outros apps: as mesmas fontes de batch17/en.ts (18 a 27/11); Instagram: Central de Ajuda (outubro de 2026).
const updated = "Última atualização: 1 de dezembro de 2026";
const headers = ["App", "Como o áudio entra", "Tradução", "Resposta falada", "Grátis"];

const android = page19({
  slug: "melhor-app-android-traduzir-audios",
  navLabel: "Melhor app Android para traduzir áudios",
  title: "Melhor app Android para traduzir áudio do WhatsApp",
  description:
    "Qual é o melhor app Android para traduzir áudios? ReplyLingo, VocaLingo, Sayvo, Hearless e Google Tradutor comparados com honestidade.",
  h1: "Melhor app para traduzir áudios no Android",
  subtitle: "Chegou um áudio em outro idioma no seu celular Android. Veja qual app serve para cada situação.",
  updated,
  short: [
    "A resposta curta",
    "Para entender um áudio do WhatsApp no Android e responder por voz, use o ReplyLingo: você compartilha o áudio com o app, lê e ouve a tradução e grava uma resposta que sai falada no idioma da outra pessoa. São 3 traduções grátis por semana, sem conta. Escolha o Hearless se só quer o texto do que foi dito, o VocaLingo se quer a voz clonada e o Sayvo se basta ler a tradução. O ReplyLingo é nosso app.",
  ],
  compare: {
    title: "Os apps lado a lado",
    note: "Os dados dos outros apps vêm das páginas deles, lidas entre 18 e 27 de novembro de 2026. “Não informado” significa que a página não diz. Confira a loja antes de pagar.",
    headers,
    rows: [
      ["ReplyLingo", "Menu Compartilhar", "Mais de 100 idiomas, texto e voz", "Sim, 55 idiomas, voz sintética", "3 por semana"],
      ["VocaLingo", "Compartilhar, enviar arquivo ou gravar", "Sim, mais de 100 idiomas segundo a página", "Sim, voz clonada", "Tokens grátis e Premium, com detalhes diferentes entre as páginas"],
      ["Sayvo", "Compartilhar ou abrir arquivo", "Sim, texto ao lado da transcrição", "Não informado", "Com limites diários"],
      ["Hearless", "Áudio para texto", "Não descrita na página", "Não", "Primeiros 2 minutos, depois pacotes"],
      ["Google Tradutor", "Importação de áudio não informada; você digita, fala ou toca o som", "Sim, texto e conversa", "Não para áudio recebido", "Grátis"],
    ],
  },
  picks: [
    "Qual escolher?",
    [
      "Entender e responder por voz: ReplyLingo.",
      "Só passar o áudio para texto: Hearless.",
      "Ouvir a tradução em voz clonada: VocaLingo.",
      "Só ler uma tradução rápida: Sayvo.",
      "Texto digitado e conversa ao vivo: Google Tradutor.",
    ],
  ],
  steps: [
    "Como traduzir um áudio no Android",
    [
      "Instale o ReplyLingo pelo Google Play e toque em Continuar como Convidado.",
      "No WhatsApp, pressione e segure o áudio e toque em Compartilhar.",
      "Escolha o ReplyLingo na lista de apps.",
      "Leia a tradução e ouça. Em Mostrar original você vê o texto no idioma falado.",
      "Grave sua resposta no seu idioma, confira a prévia e compartilhe de volta na conversa.",
    ],
  ],
  checks: [
    "Antes de confiar na tradução",
    [
      "Áudios com mais de 3 minutos são cortados: o ReplyLingo traduz os primeiros 3 minutos e avisa.",
      "O áudio é processado pela OpenAI e pelo Google Cloud. O ReplyLingo não guarda cópia no servidor.",
      "No plano grátis, a resposta gravada termina com um aviso falado curto do ReplyLingo; o Pro remove.",
      "Confirme nomes, números, datas e endereços com quem enviou.",
    ],
  ],
  links: [
    { href: "/translate-whatsapp-voice-message-android", label: "Passo a passo no Android", en: "/translate-whatsapp-voice-message-android" },
    { href: "/pricing", label: "Preços e plano grátis", en: "/pricing" },
  ],
  faqs: [
    { q: "Qual app Android traduz áudio do WhatsApp?", a: "ReplyLingo, VocaLingo e Sayvo aceitam um áudio compartilhado. O ReplyLingo lê a tradução em voz alta e deixa você responder por voz no idioma da outra pessoa." },
    { q: "Existe um app grátis para Android?", a: "O ReplyLingo dá 3 traduções grátis por semana, sem conta e sem dados de pagamento. O Google Tradutor é grátis, mas é preciso digitar ou tocar o áudio." },
    { q: "Funciona em Samsung, Motorola e Xiaomi?", a: "O ReplyLingo está no Google Play e usa o menu de compartilhamento normal do Android." },
    { q: "O WhatsApp traduz áudio sozinho no Android?", a: "Não. Ele transcreve alguns idiomas para texto no mesmo idioma, sem traduzir." },
  ],
  related: ["melhor-app-traduzir-audios-do-instagram", "traduzir-audio-whatsapp-android", "melhor-app-traduzir-audio-whatsapp", "melhor-app-iphone-traduzir-audios"],
  relatedEn: ["/free-voice-message-translator-app"],
});

const instagram = page19({
  slug: "melhor-app-traduzir-audios-do-instagram",
  enPath: "/best-app-to-translate-instagram-voice-messages",
  navLabel: "Melhor app para traduzir áudios do Instagram",
  title: "Melhor app para traduzir áudio do Instagram (2026)",
  description:
    "Qual app traduz áudio do Instagram? O que o Instagram faz sozinho, como tirar o áudio do direct e cinco opções comparadas.",
  h1: "Melhor app para traduzir áudios do Instagram",
  subtitle: "O Instagram transcreve o áudio, mas não traduz. Veja qual app ajuda e o passo que não dá para pular.",
  updated,
  short: [
    "A resposta curta",
    "Para entender um áudio do direct no seu idioma e responder por voz, use o ReplyLingo (iPhone e Android, 3 traduções grátis por semana, sem conta). A Central de Ajuda do Instagram não descreve botão para compartilhar ou salvar um áudio recebido, então peça para a pessoa reenviar pelo WhatsApp ou Telegram, ou grave o áudio enquanto ele toca, e compartilhe com o ReplyLingo. Nós criamos o ReplyLingo.",
  ],
  compare: {
    title: "As opções lado a lado",
    note: "Instagram: Central de Ajuda, outubro de 2026. Outros apps: páginas deles, entre 18 e 27 de novembro de 2026. “Não informado” significa que a página não diz.",
    headers,
    rows: [
      ["ReplyLingo", "Reenvio pelo WhatsApp ou Telegram, ou uma gravação", "Mais de 100 idiomas, texto e voz", "Sim, 55 idiomas, voz sintética", "3 por semana"],
      ["O próprio Instagram", "Já está na conversa (Ver transcrição)", "Só transcrição no idioma falado", "Não", "Grátis"],
      ["VocaLingo", "Compartilhar, enviar arquivo ou gravar", "Sim, mais de 100 idiomas segundo a página", "Sim, voz clonada", "Tokens grátis e Premium"],
      ["Voiser", "Compartilhar, enviar arquivo ou link", "Transcrição traduzida para mais de 120 idiomas", "Não informado", "Minutos de teste, depois PRO"],
      ["Google Tradutor", "Importação de áudio não informada", "Sim, texto e conversa", "Não para áudio recebido", "Grátis"],
    ],
  },
  picks: [
    "Qual escolher?",
    [
      "Traduzir e responder por voz: ReplyLingo.",
      "Só ler as palavras no idioma original: a transcrição do Instagram.",
      "Ouvir a tradução em voz clonada, já com o arquivo: VocaLingo.",
      "Gravações longas com transcrição pesquisável: Voiser.",
      "Mensagens digitadas: a opção de traduzir do Instagram.",
    ],
  ],
  steps: [
    "Como traduzir um áudio do Instagram",
    [
      "Instale o ReplyLingo pela App Store ou Google Play e toque em Continuar como Convidado.",
      "Peça o reenvio pelo WhatsApp ou Telegram, ou grave o áudio com o gravador do celular em um lugar silencioso.",
      "Toque em Compartilhar no áudio ou na gravação e escolha o ReplyLingo.",
      "Leia a transcrição e ouça a tradução no seu idioma.",
      "Grave sua resposta, confira a prévia e compartilhe o áudio traduzido.",
    ],
  ],
  checks: [
    "Antes de confiar na tradução",
    [
      "Uma gravação feita do alto-falante pega ruído e a precisão cai.",
      "O ReplyLingo traduz os primeiros 3 minutos de um áudio mais longo.",
      "Grave apenas conversas das quais você participa e respeite a privacidade de quem enviou.",
      "O áudio é processado pela OpenAI e pelo Google Cloud, sem cópia guardada no servidor do ReplyLingo.",
    ],
  ],
  links: [{ href: "/translate-instagram-voice-message", label: "Passo a passo para o Instagram", en: "/translate-instagram-voice-message" }],
  faqs: [
    { q: "Existe app para traduzir áudio do Instagram?", a: "Sim. O ReplyLingo traduz quando o áudio chega até ele, reenviado pelo WhatsApp ou Telegram ou gravado enquanto toca. Ele lê a tradução em voz alta e permite responder por voz." },
    { q: "Dá para compartilhar o áudio direto do Instagram?", a: "A Central de Ajuda do Instagram não descreve essa opção, então não conte com ela em nenhum app." },
    { q: "O Instagram traduz áudio?", a: "Não encontramos isso. Ele mostra a transcrição no idioma falado, e a tradução é descrita para mensagens de texto." },
    { q: "É grátis?", a: "O ReplyLingo dá 3 traduções grátis por semana, sem conta. O Pro tira o limite." },
  ],
  related: ["melhor-app-android-traduzir-audios", "traduzir-audio-do-instagram", "melhor-app-traduzir-audio-whatsapp"],
  relatedEn: ["/free-voice-message-translator-app", "/pricing"],
});

export const ptB19 = [android, instagram];
