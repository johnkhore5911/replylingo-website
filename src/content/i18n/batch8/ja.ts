import type { LocalizedLanguage } from "../types";
import { coreLanguage } from "./core";

// 日本語。日本語話者向けに自然な表現で書いています(直訳ではありません)。
// アプリ内ラベル(「共有」「元の音声を表示」「録音」「履歴」「設定」「文字起こしをコピー」)は
// アプリ自身の日本語文言(ReplyLingo-Mobile/src/locales/ja/common.json)をそのまま使っています。

const STEPS = [
  "App StoreまたはGoogle PlayからReplyLingoをインストールし、ゲストとして続けます。",
  "WhatsAppやTelegramでボイスメッセージを長押しして、「共有」をタップします。",
  "共有先の一覧からReplyLingoを選びます。",
  "数秒待つと、ReplyLingoが言語を判定し、文字起こしをして翻訳します。",
  "翻訳を読み、自分の言語で音声を聞きます。「元の音声を表示」をタップすると、話された言語の文字が表示されます。",
  "「録音」で自分の言語の返信を吹き込み、翻訳後の音声をプレビューして、共有メニューから同じチャットに送ります。",
];

const FAQ_PRICE = {
  q: "ReplyLingoはいくらですか?",
  a: "無料で始められます。無料クレジットが3つ付き、カード情報は不要です。共有したボイスメッセージは0.5クレジット、録音した返信は1クレジットです。Proプランで上限がなくなり、料金は国によって異なるため申し込み前にアプリ内で表示されます。新規の方には3日間の無料期間があります。",
};

const FAQ_LENGTH = {
  q: "どのくらいの長さのボイスメッセージまで翻訳できますか?",
  a: "約3分までの音声が最も安定します。それより長い場合は最初の3分が翻訳され、その旨がアプリに表示されます。",
};

export const ja: LocalizedLanguage = coreLanguage({
  lang: "ja",
  locale: "ja",
  ogLocale: "ja_JP",
  dir: "ltr",
  updated: "更新:2026年11月",
  ui: {
    guideEyebrow: "ガイド",
    breadcrumbHome: "ホーム",
    faqHeading: "よくある質問",
    relatedHeading: "関連ガイド:",
    ctaTitle: "次のボイスメッセージで試してみましょう",
    ctaSubtitle: "無料で始められます。アカウント登録は不要です。",
    hubTitle: "ReplyLingo:WhatsAppのボイスメッセージ翻訳アプリ",
    hubSubtitle:
      "知らない言語のボイスメッセージも、数秒で読んで聞いて理解できます。ReplyLingoに共有するだけで、自分の言語の翻訳が届き、返信は相手の言語の音声で送れます。",
    hubDescription:
      "WhatsAppのボイスメッセージをReplyLingoで翻訳。翻訳を読んで聞いて、相手の言語の音声で返信できます。iPhoneとAndroidに対応。",
    hubGuidesHeading: "日本語のガイド",
    languageName: "日本語",
    appStore: "App Storeでダウンロード",
    googlePlay: "Google Playで手に入れよう",
    englishVersion: "Read this guide in English",
  },
  hubSections: [
    {
      title: "ReplyLingoの使い方",
      bullets: [
        "WhatsApp(または別のアプリ)のボイスメッセージをReplyLingoに共有します。",
        "言語を自動で判定し、文字起こしをして、あなたの言語に翻訳し、音声で読み上げます。",
        "自分の言語で返信を録音すると、ReplyLingoが翻訳して相手の言語で話してくれます。",
        "翻訳された返信を同じチャットに送ります。",
      ],
    },
    {
      title: "最初に知っておきたいこと",
      bullets: [
        "無料で始められます。無料クレジットは3つで、カード情報は不要です。",
        "iPhoneとAndroid用のアプリです。ゲストとしてすぐに使い始められます。",
        "アプリの画面は日本語で表示できます。",
        "100以上の言語に翻訳でき、音声での返信は55の言語に対応しています。",
      ],
    },
  ],
  hubFaqs: [
    {
      q: "ReplyLingoはWhatsApp専用ですか?",
      a: "いいえ。WhatsAppのボイスメッセージ向けに作られていますが、Telegram、Signal、iMessageなど、音声ファイルを共有できるアプリなら使えます。",
    },
    {
      q: "対応言語は?",
      a: "100以上の言語に翻訳でき、音声での返信は55の言語で使えます。それ以外の言語では翻訳テキストが表示されます。届いたメッセージの言語は自動で判定されます。",
    },
    {
      q: "登録は必要ですか?",
      a: "いいえ。ゲストとして始めることも、GoogleやAppleでログインすることもできます。",
    },
  ],
  howToNames: [
    "WhatsAppのボイスメッセージを翻訳する方法",
    "外国語のボイスメッセージを理解する方法",
  ],
  steps: STEPS,
  pages: [
    {
      slug: "whatsapp-boisu-messeji-honyaku",
      navLabel: "WhatsAppのボイスメッセージを翻訳する方法",
      title: "WhatsAppのボイスメッセージを翻訳 — ReplyLingo",
      description:
        "WhatsAppにはボイスメッセージの翻訳機能がありません。ReplyLingoに共有すれば、iPhoneでもAndroidでも翻訳を読んで聞き、音声で返信できます。",
      h1: "WhatsAppのボイスメッセージを翻訳する方法",
      subtitle:
        "知らない言語のボイスメッセージが届いたとき、WhatsApp自体にできることと、すばやく理解して返信する方法をまとめました。",
      sections: [
        {
          title: "結論",
          paragraphs: [
            "WhatsApp自体にはボイスメッセージを翻訳する機能がありません。ボイスメッセージを長押しして「共有」からReplyLingoを選ぶと、数秒で翻訳を読んで、自分の言語で聞くことができます。そのまま返信を録音すれば、ReplyLingoが相手の言語で話してくれます。",
          ],
        },
        { title: "手順", numbered: true, bullets: STEPS },
        {
          title: "WhatsAppにできること",
          bullets: [
            "WhatsAppの文字起こしは、話した言語のまま文字にする機能で、対応する言語は限られています。",
            "言語がわからない場合、文字起こしだけでは内容を理解できません。翻訳アプリに貼り付けて、返信も自分で打つ必要があります。",
            "音声での翻訳や、相手の言語での音声返信はWhatsApp単体ではできません。",
          ],
        },
        {
          title: "翻訳の精度を上げるコツ",
          bullets: [
            "約3分以内の音声が最も安定します。長い音声は最初の3分が翻訳され、アプリに表示されます。",
            "雑音、音楽、複数人の同時の会話は、どの音声認識でも精度が下がります。",
            "名前、住所、日付、金額は誤りやすいので、重要な内容(お金、健康、法律)は送り主に確認してください。",
          ],
          links: [
            { href: "/ja", label: "ReplyLingo 日本語トップ" },
            { href: "/pricing", label: "料金と無料期間(英語)" },
          ],
        },
      ],
      faqs: [
        {
          q: "WhatsAppでボイスメッセージを翻訳できますか?",
          a: "WhatsAppだけではできません。文字起こしは同じ言語の文字にするだけです。自分の言語への翻訳と音声の読み上げはReplyLingoで行えます。",
        },
        {
          q: "WhatsAppのボイスメッセージを日本語にするには?",
          a: "メッセージを長押しして「共有」をタップし、ReplyLingoを選びます。言語は自動で判定され、日本語の翻訳が表示されます。",
        },
        FAQ_PRICE,
        FAQ_LENGTH,
      ],
    },
    {
      slug: "gaikokugo-boisu-messeji-rikai",
      navLabel: "外国語のボイスメッセージを理解する方法",
      title: "外国語のボイスメッセージを理解する — ReplyLingo",
      description:
        "知らない言語のボイスメッセージが届いたら、ReplyLingoに共有。日本語の翻訳を数秒で読んで聞けて、そのまま音声で返信もできます。",
      h1: "外国語のボイスメッセージを理解する方法",
      subtitle:
        "相手の言語を知らなくても大丈夫です。メッセージを理解する手順と、翻訳の精度について知っておきたいことを説明します。",
      sections: [
        {
          title: "結論",
          paragraphs: [
            "外国語のボイスメッセージを理解するには、メッセージを長押しして「共有」からReplyLingoに送ります。日本語の文字と音声で翻訳が届き、話されている言語はアプリが自動で判定します。",
          ],
        },
        { title: "手順", numbered: true, bullets: STEPS },
        {
          title: "対応している言語",
          paragraphs: [
            "100以上の言語に翻訳でき、音声での返信は55の言語で使えます。届いたメッセージの言語は自動で判定されますが、少数言語や強い方言では精度が下がることがあります。",
            "「元の音声を表示」をタップすると話された言語の文字が表示され、「履歴」では「文字起こしをコピー」でテキストをコピーできます。",
          ],
        },
        {
          title: "知っておきたい制限",
          bullets: [
            "翻訳は1件ずつです。通話をリアルタイムで通訳する用途には向きません。",
            "翻訳と録音にはインターネット接続が必要です。",
            "読み上げは合成音声で、あなた自身の声ではありません。",
          ],
          links: [
            { href: "/ja", label: "ReplyLingo 日本語トップ" },
            { href: "/languages", label: "対応言語の一覧(英語)" },
          ],
        },
      ],
      faqs: [
        {
          q: "相手の言語を知らなくても使えますか?",
          a: "はい。話されている言語はReplyLingoが自動で判定します。",
        },
        {
          q: "メッセージの文章も読めますか?",
          a: "はい。翻訳は文字でも表示され、「元の音声を表示」で話された言語の文字も確認できます。",
        },
        FAQ_PRICE,
        FAQ_LENGTH,
      ],
    },
    {
      slug: "whatsapp-boisu-honyaku-osusume-apuri",
      navLabel: "WhatsAppボイスメッセージ翻訳のおすすめアプリ",
      title: "WhatsAppボイスメッセージ翻訳アプリのおすすめ",
      description:
        "WhatsAppのボイスメッセージを翻訳できるアプリは? ReplyLingo、WhatsAppの文字起こし、翻訳アプリの違いを、iPhoneとAndroid向けに比べます。",
      h1: "WhatsAppのボイスメッセージ翻訳におすすめのアプリ",
      subtitle:
        "実際に使える選択肢と、それぞれにできること、選び方をまとめました。",
      sections: [
        {
          title: "結論:ReplyLingo",
          paragraphs: [
            "WhatsAppのボイスメッセージの翻訳には、iPhoneとAndroidで使え、無料で始められるReplyLingoがおすすめです。WhatsAppから共有すると、文字起こしをして自分の言語に翻訳し、自然な声で読み上げます。話されている言語は自動で判定されます。",
            "返信にも対応しています。自分の言語で話した内容をReplyLingoが翻訳し、相手の言語の音声にします。Telegram、Instagram、Messengerなど、音声ファイルを共有できるアプリでも使えます。",
          ],
        },
        {
          title: "iPhone・Androidでの使い方",
          numbered: true,
          bullets: [
            "App StoreまたはGoogle PlayからReplyLingoをインストールします。ゲストで始められます。",
            "WhatsAppでボイスメッセージを長押しして、「共有」をタップします。",
            "共有先からReplyLingoを選びます。",
            "数秒後に、翻訳を読んで自分の言語で聞きます。",
            "返信を録音して、チャットに送り返します。",
          ],
        },
        {
          title: "文字起こし機能や翻訳アプリとの違い",
          paragraphs: [
            "WhatsAppの文字起こしや文字起こしアプリは、話した言語のまま文字にします。相手の言語がわからないと内容は理解できず、翻訳アプリに貼り付ける手間が残り、音声での翻訳や返信もありません。",
            "一般的な翻訳アプリは、文字や対面の会話には便利ですが、転送されたボイスメッセージを開く用途には作られていません。",
          ],
        },
        {
          title: "選び方",
          bullets: [
            "言語がわからず、自分の言語で聞きたい場合:ReplyLingo。",
            "相手の言語で音声返信もしたい場合:ReplyLingo。",
            "言語がわかり、文字だけ欲しい場合:文字起こしアプリやWhatsAppの機能。",
            "短い文章を1つ訳したい場合:一般的な翻訳アプリ。",
          ],
          links: [
            { href: "/ja", label: "ReplyLingo 日本語トップ" },
            { href: "/faq", label: "ReplyLingoのよくある質問(英語)" },
          ],
        },
      ],
      faqs: [
        {
          q: "WhatsAppのボイスメッセージを翻訳するおすすめのアプリは?",
          a: "ReplyLingoです。文字起こし、翻訳、読み上げを行い、相手の言語で音声返信もできます。iPhoneとAndroidに対応し、無料で始められます。",
        },
        {
          q: "無料の翻訳アプリはありますか?",
          a: "はい。ReplyLingoは無料クレジット3つで、カードや登録なしで始められます。Proプランで上限がなくなります。",
        },
        {
          q: "WhatsApp自体でボイスメッセージを翻訳できますか?",
          a: "できません。WhatsAppは一部のボイスメッセージを同じ言語で文字にできますが、別の言語の音声に翻訳することはできません。",
        },
        {
          q: "iPhoneでも使えますか?",
          a: "はい。App StoreとGoogle Playで提供されており、通常の共有メニューから使えます。",
        },
      ],
    },
  ],
});
