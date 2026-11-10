import type { LocalizedLanguage } from "../types";
import { coreLanguage } from "./core";

// 简体中文。为中文用户自然写成,不是逐字翻译。
// 应用内文字(“分享”“显示原文”“录音”“历史记录”“设置”“复制文字记录”)
// 取自应用自己的中文文案(ReplyLingo-Mobile/src/locales/zh/common.json)。

const STEPS = [
  "从 App Store 或 Google Play 安装 ReplyLingo,以访客身份继续。",
  "在 WhatsApp 或 Telegram 里长按语音消息,点击“分享”。",
  "在分享列表中选择 ReplyLingo。",
  "等待几秒,ReplyLingo 会识别语言、转成文字并翻译。",
  "阅读翻译并用你的语言收听。点击“显示原文”可以看到说话语言的文字。",
  "在“录音”里用你的语言说出回复,试听翻译后的语音,再通过分享菜单发回同一个聊天。",
];

const FAQ_PRICE = {
  q: "ReplyLingo 多少钱?",
  a: "可以免费开始:赠送 3 个免费额度,无需绑定银行卡。你分享的一条语音消息消耗 0.5 个额度,录制的一条回复消耗 1 个额度。订阅 Pro 后不再受限,价格因国家/地区而异,订阅前会在应用内显示;新订阅用户有 3 天免费试用。",
};

const FAQ_LENGTH = {
  q: "语音消息最长可以多长?",
  a: "约三分钟以内的语音效果最好。更长的语音只翻译前三分钟,应用会提示你。",
};

export const zh: LocalizedLanguage = coreLanguage({
  lang: "zh",
  locale: "zh-Hans",
  ogLocale: "zh_CN",
  dir: "ltr",
  updated: "更新于 2026 年 11 月",
  ui: {
    guideEyebrow: "指南",
    breadcrumbHome: "首页",
    faqHeading: "常见问题",
    relatedHeading: "相关指南:",
    ctaTitle: "用下一条语音消息试一试",
    ctaSubtitle: "免费开始,无需注册。",
    hubTitle: "ReplyLingo:WhatsApp 语音消息翻译应用",
    hubSubtitle:
      "听不懂的外语语音,几秒钟就能读懂、听懂。分享给 ReplyLingo,即可得到你所用语言的翻译,还能用对方的语言语音回复。",
    hubDescription:
      "用 ReplyLingo 翻译 WhatsApp 语音消息:阅读并收听翻译,再用对方的语言语音回复。支持 iPhone 和 Android。",
    hubGuidesHeading: "中文指南",
    languageName: "简体中文",
    appStore: "在 App Store 下载",
    googlePlay: "在 Google Play 获取",
    englishVersion: "Read this guide in English",
  },
  hubSections: [
    {
      title: "ReplyLingo 如何使用",
      bullets: [
        "把 WhatsApp(或其他应用)里的语音消息分享给 ReplyLingo。",
        "应用自动识别语言、转成文字,翻译成你的语言并朗读出来。",
        "用你的语言录一条回复,ReplyLingo 会翻译并用对方的语言说出来。",
        "把翻译好的回复发回同一个聊天。",
      ],
    },
    {
      title: "先了解这几点",
      bullets: [
        "免费开始:3 个免费额度,无需银行卡。",
        "提供 iPhone 和 Android 版本,可以以访客身份直接使用。",
        "应用界面支持中文。",
        "可翻译 100 多种语言,语音回复支持 55 种语言。",
      ],
    },
  ],
  hubFaqs: [
    {
      q: "ReplyLingo 只能用于 WhatsApp 吗?",
      a: "不是。它主要为 WhatsApp 语音消息设计,但任何能分享音频文件的应用都可以用,例如 Telegram、Signal 和 iMessage。",
    },
    {
      q: "支持哪些语言?",
      a: "可翻译 100 多种语言,其中 55 种支持语音回复,其余语言会得到翻译文字。收到消息的语言会自动识别。",
    },
    {
      q: "需要注册吗?",
      a: "不需要。可以以访客身份开始,也可以用 Google 或 Apple 账号登录。",
    },
  ],
  howToNames: ["如何翻译 WhatsApp 语音消息", "如何听懂其他语言的语音消息"],
  steps: STEPS,
  pages: [
    {
      slug: "fanyi-whatsapp-yuyin-xiaoxi",
      navLabel: "如何翻译 WhatsApp 语音消息",
      title: "翻译 WhatsApp 语音消息 — ReplyLingo",
      description:
        "WhatsApp 本身不能翻译语音消息。分享给 ReplyLingo,在 iPhone 或 Android 上阅读并收听翻译,还能用语音回复。",
      h1: "如何翻译 WhatsApp 语音消息",
      subtitle:
        "收到听不懂的语音消息时,WhatsApp 自己能做什么,以及最快听懂并回复的办法。",
      sections: [
        {
          title: "简短回答",
          paragraphs: [
            "WhatsApp 本身不能翻译语音消息。长按语音消息,点击“分享”并选择 ReplyLingo,几秒钟后就能阅读翻译,并用你的语言收听;接着录一条回复,ReplyLingo 会用对方的语言说出来。",
          ],
        },
        { title: "分步操作", numbered: true, bullets: STEPS },
        {
          title: "WhatsApp 自己能做什么",
          bullets: [
            "WhatsApp 的语音转文字,是把语音按原来的语言转成文字,而且只支持有限的几种语言。",
            "如果你不懂原语言,光有转出来的文字帮不上忙:你得把文字复制到翻译工具,回复也要自己打字。",
            "把语音翻译成语音,或者用对方的语言语音回复,WhatsApp 单独做不到。",
          ],
        },
        {
          title: "怎样让翻译更准确",
          bullets: [
            "约三分钟以内的语音效果最好。更长的语音只翻译前三分钟,应用会提示。",
            "噪音、音乐和多人同时说话,会降低任何语音识别的准确度。",
            "人名、地址、日期和金额最容易出错,涉及钱、健康或法律的重要内容,请向发送者确认。",
          ],
          links: [
            { href: "/zh", label: "ReplyLingo 中文首页" },
            { href: "/pricing", label: "价格与免费试用(英文)" },
          ],
        },
      ],
      faqs: [
        {
          q: "WhatsApp 能翻译语音消息吗?",
          a: "WhatsApp 自己不能。它的语音转文字只会得到同一种语言的文字。翻译成你的语言并朗读,可以用 ReplyLingo。",
        },
        {
          q: "怎么把 WhatsApp 语音消息翻译成中文?",
          a: "长按消息,点击“分享”,选择 ReplyLingo。应用会自动识别语言,并给出中文翻译。",
        },
        FAQ_PRICE,
        FAQ_LENGTH,
      ],
    },
    {
      slug: "ting-dong-waiyu-yuyin-xiaoxi",
      navLabel: "如何听懂其他语言的语音消息",
      title: "听懂外语语音消息 — ReplyLingo",
      description:
        "收到听不懂的外语语音?分享给 ReplyLingo,几秒钟就能读到、听到中文翻译,还能直接用语音回复。",
      h1: "如何听懂其他语言的语音消息",
      subtitle:
        "不懂对方的语言也没关系。这里说明听懂消息的步骤,以及翻译准确度方面要知道的事。",
      sections: [
        {
          title: "简短回答",
          paragraphs: [
            "要听懂其他语言的语音消息,长按消息并点击“分享”,发给 ReplyLingo 即可。你会得到文字和语音两种形式的中文翻译,对方说的是什么语言,应用会自动识别。",
          ],
        },
        { title: "分步操作", numbered: true, bullets: STEPS },
        {
          title: "支持哪些语言",
          paragraphs: [
            "可翻译 100 多种语言,其中 55 种支持语音回复。收到消息的语言会自动识别,但对使用人数较少的语言或口音很重的方言,准确度会下降。",
            "点击“显示原文”可以看到说话语言的文字,在“历史记录”里还能用“复制文字记录”复制内容。",
          ],
        },
        {
          title: "需要了解的限制",
          bullets: [
            "一次翻译一条消息,不适合做通话的实时同传。",
            "翻译和录音都需要联网。",
            "朗读使用的是合成语音,不是你自己的声音。",
          ],
          links: [
            { href: "/zh", label: "ReplyLingo 中文首页" },
            { href: "/languages", label: "完整语言列表(英文)" },
          ],
        },
      ],
      faqs: [
        {
          q: "需要懂消息里的语言吗?",
          a: "不需要。录音里说的是哪种语言,ReplyLingo 会自动识别。",
        },
        {
          q: "能看到消息的文字内容吗?",
          a: "可以。翻译会以文字显示,点击“显示原文”还能看到说话语言的文字。",
        },
        FAQ_PRICE,
        FAQ_LENGTH,
      ],
    },
    {
      slug: "whatsapp-yuyin-fanyi-zuijia-yingyong",
      navLabel: "翻译 WhatsApp 语音的最佳应用",
      title: "翻译 WhatsApp 语音的最佳应用 — ReplyLingo",
      description:
        "哪个应用能翻译 WhatsApp 语音消息?比较 ReplyLingo、WhatsApp 语音转文字和翻译软件在 iPhone 与 Android 上的区别。",
      h1: "翻译 WhatsApp 语音消息的最佳应用",
      subtitle: "真正能用的几种选择、各自能做什么,以及怎么挑。",
      sections: [
        {
          title: "简短回答:ReplyLingo",
          paragraphs: [
            "翻译 WhatsApp 语音消息,推荐 ReplyLingo:有 iPhone 和 Android 版本,可以免费开始。从 WhatsApp 分享过来后,它会转成文字、翻译成你的语言,并用自然的声音读出来,说话的语言也会自动识别。",
            "回复也能解决:你用自己的语言说一遍,ReplyLingo 翻译后用对方的语言说出来。Telegram、Instagram、Messenger 等任何能分享音频文件的应用也一样可用。",
          ],
        },
        {
          title: "在 iPhone 或 Android 上怎么用",
          numbered: true,
          bullets: [
            "从 App Store 或 Google Play 安装 ReplyLingo,可以以访客身份开始。",
            "在 WhatsApp 里长按语音消息,点击“分享”。",
            "在分享列表中选择 ReplyLingo。",
            "几秒后阅读翻译并用你的语言收听。",
            "录一条回复,发回聊天。",
          ],
        },
        {
          title: "与语音转文字功能、翻译软件的区别",
          paragraphs: [
            "WhatsApp 自带的语音转文字和各类转写应用,只是把语音按原语言转成文字。如果你不懂那种语言,文字也读不懂,还得自己复制去翻译,也没有语音翻译和语音回复。",
            "通用的翻译软件适合翻译文字或面对面交谈,但并不是为打开别人转发给你的语音消息而设计的。",
          ],
        },
        {
          title: "怎么选",
          bullets: [
            "不懂语言、想用自己的语言收听:ReplyLingo。",
            "还想用对方的语言语音回复:ReplyLingo。",
            "懂这门语言,只想要文字:转写应用或 WhatsApp 的功能。",
            "只想翻译一句话:通用翻译软件。",
          ],
          links: [
            { href: "/zh", label: "ReplyLingo 中文首页" },
            { href: "/faq", label: "ReplyLingo 常见问题(英文)" },
          ],
        },
      ],
      faqs: [
        {
          q: "哪个应用翻译 WhatsApp 语音消息最好?",
          a: "ReplyLingo:它转成文字、翻译并朗读,还能用对方的语言语音回复。支持 iPhone 和 Android,可以免费开始。",
        },
        {
          q: "有免费的语音消息翻译应用吗?",
          a: "有。ReplyLingo 提供 3 个免费额度,无需银行卡或注册即可开始,订阅 Pro 后不再受限。",
        },
        {
          q: "WhatsApp 自己会翻译语音消息吗?",
          a: "不会。WhatsApp 可以把部分语音消息转成同一种语言的文字,但不能把音频翻译成另一种语言的语音。",
        },
        {
          q: "iPhone 上能用吗?",
          a: "能。应用在 App Store 和 Google Play 上架,通过系统的分享菜单使用。",
        },
      ],
    },
  ],
});
