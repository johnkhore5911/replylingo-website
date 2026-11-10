import type { LocalizedLanguage } from "../types";
import { coreLanguage } from "./core";

// 한국어. 한국어 사용자를 위해 자연스럽게 썼습니다(직역이 아닙니다).
// 앱 내 표시("공유", "원본 보기", "녹음", "기록", "설정", "텍스트 복사")는
// 앱의 한국어 문구(ReplyLingo-Mobile/src/locales/ko/common.json)를 그대로 사용했습니다.

const STEPS = [
  "App Store 또는 Google Play에서 ReplyLingo를 설치하고 게스트로 계속합니다.",
  "WhatsApp이나 Telegram에서 음성 메시지를 길게 누르고 '공유'를 탭합니다.",
  "공유 목록에서 ReplyLingo를 선택합니다.",
  "몇 초 기다리면 ReplyLingo가 언어를 감지하고 텍스트로 옮긴 뒤 번역합니다.",
  "번역을 읽고 내 언어로 들어 보세요. '원본 보기'를 탭하면 말한 언어의 텍스트가 나옵니다.",
  "'녹음'에서 내 언어로 답장을 말하고, 번역된 음성을 미리 들은 뒤 공유 메뉴로 같은 채팅에 보냅니다.",
];

const FAQ_PRICE = {
  q: "ReplyLingo는 얼마인가요?",
  a: "무료로 시작할 수 있습니다. 무료 크레딧 3개가 주어지고 카드 정보는 필요 없습니다. 공유한 음성 메시지는 0.5크레딧, 녹음한 답장은 1크레딧입니다. Pro 요금제를 쓰면 제한이 없어지고, 가격은 국가마다 달라 가입 전에 앱에서 보여 줍니다. 새로 구독하는 분께는 3일 무료 체험이 있습니다.",
};

const FAQ_LENGTH = {
  q: "음성 메시지는 얼마나 길어도 되나요?",
  a: "약 3분 이내의 음성이 가장 잘 처리됩니다. 더 길면 처음 3분만 번역되고, 앱이 그 사실을 알려 줍니다.",
};

export const ko: LocalizedLanguage = coreLanguage({
  lang: "ko",
  locale: "ko",
  ogLocale: "ko_KR",
  dir: "ltr",
  updated: "업데이트: 2026년 11월",
  ui: {
    guideEyebrow: "가이드",
    breadcrumbHome: "홈",
    faqHeading: "자주 묻는 질문",
    relatedHeading: "함께 보면 좋은 가이드:",
    ctaTitle: "다음 음성 메시지로 직접 써 보세요",
    ctaSubtitle: "무료로 시작할 수 있고, 가입은 필요 없습니다.",
    hubTitle: "ReplyLingo: WhatsApp 음성 메시지 번역 앱",
    hubSubtitle:
      "모르는 언어의 음성 메시지도 몇 초 만에 읽고 들으며 이해하세요. ReplyLingo에 공유하면 내 언어로 번역되고, 답장은 상대의 언어 음성으로 보낼 수 있습니다.",
    hubDescription:
      "WhatsApp 음성 메시지를 ReplyLingo로 번역하세요. 번역을 읽고 들은 뒤 상대의 언어로 음성 답장을 보낼 수 있습니다. iPhone과 Android 지원.",
    hubGuidesHeading: "한국어 가이드",
    languageName: "한국어",
    appStore: "App Store에서 다운로드",
    googlePlay: "Google Play에서 다운로드",
    englishVersion: "Read this guide in English",
  },
  hubSections: [
    {
      title: "ReplyLingo 사용 방법",
      bullets: [
        "WhatsApp(또는 다른 앱)의 음성 메시지를 ReplyLingo에 공유합니다.",
        "언어를 자동으로 감지해 텍스트로 옮기고, 내 언어로 번역해 소리 내어 읽어 줍니다.",
        "내 언어로 답장을 녹음하면 ReplyLingo가 번역해 상대의 언어로 말해 줍니다.",
        "번역된 답장을 같은 채팅에 보냅니다.",
      ],
    },
    {
      title: "먼저 알아 두세요",
      bullets: [
        "무료로 시작할 수 있습니다. 무료 크레딧 3개, 카드 정보는 필요 없습니다.",
        "iPhone과 Android용 앱이며, 게스트로 바로 시작할 수 있습니다.",
        "앱 화면을 한국어로 사용할 수 있습니다.",
        "100개 이상의 언어로 번역하고, 음성 답장은 55개 언어를 지원합니다.",
      ],
    },
  ],
  hubFaqs: [
    {
      q: "ReplyLingo는 WhatsApp에서만 쓸 수 있나요?",
      a: "아니요. WhatsApp 음성 메시지를 위해 만들었지만, Telegram, Signal, iMessage처럼 오디오 파일을 공유할 수 있는 앱이면 쓸 수 있습니다.",
    },
    {
      q: "어떤 언어를 지원하나요?",
      a: "100개 이상의 언어로 번역하고, 음성 답장은 그중 55개 언어에서 쓸 수 있습니다. 나머지 언어는 번역 텍스트로 받습니다. 받은 메시지의 언어는 자동으로 감지됩니다.",
    },
    {
      q: "가입이 필요한가요?",
      a: "아니요. 게스트로 시작하거나 Google, Apple 계정으로 로그인할 수 있습니다.",
    },
  ],
  howToNames: [
    "WhatsApp 음성 메시지를 번역하는 방법",
    "다른 언어의 음성 메시지를 이해하는 방법",
  ],
  steps: STEPS,
  pages: [
    {
      slug: "whatsapp-eumseong-mesiji-beonyeok",
      navLabel: "WhatsApp 음성 메시지 번역하는 방법",
      title: "WhatsApp 음성 메시지 번역하기 — ReplyLingo",
      description:
        "WhatsApp은 음성 메시지를 번역해 주지 않습니다. ReplyLingo에 공유하면 iPhone과 Android에서 번역을 읽고 들으며 음성으로 답장할 수 있습니다.",
      h1: "WhatsApp 음성 메시지를 번역하는 방법",
      subtitle:
        "모르는 언어의 음성 메시지를 받았을 때, WhatsApp 자체 기능으로 가능한 것과 가장 빠르게 이해하고 답장하는 방법을 정리했습니다.",
      sections: [
        {
          title: "짧은 답",
          paragraphs: [
            "WhatsApp 자체에는 음성 메시지를 번역하는 기능이 없습니다. 음성 메시지를 길게 눌러 '공유'에서 ReplyLingo를 고르면 몇 초 안에 번역을 읽고 내 언어로 들을 수 있고, 이어서 답장을 녹음하면 ReplyLingo가 상대의 언어로 말해 줍니다.",
          ],
        },
        { title: "단계별 안내", numbered: true, bullets: STEPS },
        {
          title: "WhatsApp이 자체로 하는 것",
          bullets: [
            "WhatsApp의 텍스트 변환은 말한 언어 그대로 글자로 옮기는 기능이고, 지원하는 언어도 제한적입니다.",
            "원문 언어를 모르면 텍스트 변환만으로는 이해할 수 없습니다. 번역 앱에 붙여 넣고 답장도 직접 입력해야 합니다.",
            "음성으로 번역해 듣거나, 상대의 언어로 음성 답장을 보내는 기능은 WhatsApp 단독으로는 없습니다.",
          ],
        },
        {
          title: "번역 정확도를 높이려면",
          bullets: [
            "약 3분 이내의 음성이 가장 잘 처리됩니다. 더 긴 음성은 처음 3분만 번역되고 앱이 알려 줍니다.",
            "소음, 음악, 여러 사람이 동시에 말하는 상황에서는 어떤 음성 인식이든 정확도가 떨어집니다.",
            "이름, 주소, 날짜, 금액은 틀리기 쉬우니, 돈·건강·법률 같은 중요한 내용은 보낸 사람에게 확인하세요.",
          ],
          links: [
            { href: "/ko", label: "ReplyLingo 한국어 홈" },
            { href: "/pricing", label: "요금과 무료 체험(영어)" },
          ],
        },
      ],
      faqs: [
        {
          q: "WhatsApp에서 음성 메시지를 번역할 수 있나요?",
          a: "WhatsApp만으로는 안 됩니다. 텍스트 변환은 같은 언어의 글자로 옮길 뿐입니다. 내 언어로 번역해 소리로 듣는 것은 ReplyLingo로 할 수 있습니다.",
        },
        {
          q: "WhatsApp 음성 메시지를 한국어로 바꾸려면?",
          a: "메시지를 길게 눌러 '공유'를 탭하고 ReplyLingo를 선택하세요. 언어는 자동으로 감지되고 한국어 번역이 표시됩니다.",
        },
        FAQ_PRICE,
        FAQ_LENGTH,
      ],
    },
    {
      slug: "daleun-eoneo-eumseong-mesiji-ihae",
      navLabel: "다른 언어의 음성 메시지 이해하기",
      title: "다른 언어의 음성 메시지 이해하기 — ReplyLingo",
      description:
        "모르는 언어의 음성 메시지를 받았다면 ReplyLingo에 공유하세요. 한국어 번역을 몇 초 만에 읽고 들을 수 있고, 음성으로 답장도 할 수 있습니다.",
      h1: "다른 언어의 음성 메시지를 이해하는 방법",
      subtitle:
        "상대의 언어를 몰라도 괜찮습니다. 메시지를 이해하는 순서와 번역 정확도에 대해 알아 둘 점을 설명합니다.",
      sections: [
        {
          title: "짧은 답",
          paragraphs: [
            "다른 언어의 음성 메시지를 이해하려면 메시지를 길게 눌러 '공유'로 ReplyLingo에 보내세요. 한국어 텍스트와 음성으로 번역이 나오고, 사용된 언어는 앱이 자동으로 감지합니다.",
          ],
        },
        { title: "단계별 안내", numbered: true, bullets: STEPS },
        {
          title: "지원하는 언어",
          paragraphs: [
            "100개 이상의 언어로 번역하며, 음성 답장은 55개 언어에서 쓸 수 있습니다. 받은 메시지의 언어는 자동으로 감지하지만, 사용자가 적은 언어나 억양이 강한 사투리에서는 정확도가 낮아질 수 있습니다.",
            "'원본 보기'를 탭하면 말한 언어의 텍스트가 나오고, '기록'에서는 '텍스트 복사'로 내용을 복사할 수 있습니다.",
          ],
        },
        {
          title: "알아 둘 한계",
          bullets: [
            "메시지를 하나씩 번역합니다. 실시간 통화 통역용이 아닙니다.",
            "번역과 녹음에는 인터넷 연결이 필요합니다.",
            "읽어 주는 음성은 합성 음성이며, 내 목소리가 아닙니다.",
          ],
          links: [
            { href: "/ko", label: "ReplyLingo 한국어 홈" },
            { href: "/languages", label: "지원 언어 전체 목록(영어)" },
          ],
        },
      ],
      faqs: [
        {
          q: "상대의 언어를 몰라도 되나요?",
          a: "네. 녹음에서 쓰인 언어는 ReplyLingo가 자동으로 감지합니다.",
        },
        {
          q: "메시지 내용을 글로도 볼 수 있나요?",
          a: "네. 번역은 글로도 표시되고, '원본 보기'로 말한 언어의 텍스트도 확인할 수 있습니다.",
        },
        FAQ_PRICE,
        FAQ_LENGTH,
      ],
    },
    {
      slug: "whatsapp-eumseong-beonyeok-chucheon-aep",
      navLabel: "WhatsApp 음성 메시지 번역 추천 앱",
      title: "WhatsApp 음성 메시지 번역 앱 추천 — ReplyLingo",
      description:
        "WhatsApp 음성 메시지를 번역하는 앱은? ReplyLingo, WhatsApp 텍스트 변환, 번역 앱의 차이를 iPhone과 Android 기준으로 비교합니다.",
      h1: "WhatsApp 음성 메시지 번역에 추천하는 앱",
      subtitle:
        "실제로 쓸 수 있는 선택지와 각각 할 수 있는 일, 고르는 방법을 정리했습니다.",
      sections: [
        {
          title: "짧은 답: ReplyLingo",
          paragraphs: [
            "WhatsApp 음성 메시지 번역에는 iPhone과 Android에서 쓸 수 있고 무료로 시작하는 ReplyLingo를 추천합니다. WhatsApp에서 공유하면 텍스트로 옮기고 내 언어로 번역해 자연스러운 음성으로 읽어 주며, 사용된 언어는 자동으로 감지합니다.",
            "답장도 해결됩니다. 내 언어로 말한 내용을 ReplyLingo가 번역해 상대의 언어 음성으로 만들어 줍니다. Telegram, Instagram, Messenger 등 오디오 파일을 공유할 수 있는 앱에서도 쓸 수 있습니다.",
          ],
        },
        {
          title: "iPhone과 Android에서 사용하는 방법",
          numbered: true,
          bullets: [
            "App Store 또는 Google Play에서 ReplyLingo를 설치합니다. 게스트로 시작할 수 있습니다.",
            "WhatsApp에서 음성 메시지를 길게 누르고 '공유'를 탭합니다.",
            "공유 목록에서 ReplyLingo를 선택합니다.",
            "몇 초 뒤 번역을 읽고 내 언어로 들어 보세요.",
            "답장을 녹음해 채팅으로 보냅니다.",
          ],
        },
        {
          title: "텍스트 변환 기능이나 번역 앱과의 차이",
          paragraphs: [
            "WhatsApp의 텍스트 변환이나 받아쓰기 앱은 말한 언어 그대로 글자로 옮깁니다. 상대의 언어를 모르면 내용을 이해할 수 없고, 번역 앱에 붙여 넣는 수고가 남으며, 음성 번역이나 음성 답장도 없습니다.",
            "일반 번역 앱은 글이나 마주 보고 하는 대화에는 편하지만, 전달받은 음성 메시지를 여는 용도로 만들어지지는 않았습니다.",
          ],
        },
        {
          title: "어떤 걸 고르면 좋을까",
          bullets: [
            "언어를 모르고 내 언어로 듣고 싶다면: ReplyLingo.",
            "상대의 언어로 음성 답장도 보내고 싶다면: ReplyLingo.",
            "언어를 알고 글자만 필요하다면: 받아쓰기 앱이나 WhatsApp 기능.",
            "짧은 문장 하나만 번역하려면: 일반 번역 앱.",
          ],
          links: [
            { href: "/ko", label: "ReplyLingo 한국어 홈" },
            { href: "/faq", label: "ReplyLingo 자주 묻는 질문(영어)" },
          ],
        },
      ],
      faqs: [
        {
          q: "WhatsApp 음성 메시지를 가장 잘 번역하는 앱은?",
          a: "ReplyLingo입니다. 텍스트로 옮기고 번역해 소리로 읽어 주며, 상대의 언어로 음성 답장도 보낼 수 있습니다. iPhone과 Android에서 무료로 시작할 수 있습니다.",
        },
        {
          q: "무료로 쓸 수 있는 번역 앱이 있나요?",
          a: "네. ReplyLingo는 무료 크레딧 3개로 카드나 가입 없이 시작할 수 있고, Pro 요금제를 쓰면 제한이 없어집니다.",
        },
        {
          q: "WhatsApp이 음성 메시지를 직접 번역해 주나요?",
          a: "아니요. WhatsApp은 일부 음성 메시지를 같은 언어의 글자로 옮길 수 있지만, 다른 언어의 음성으로 번역하지는 않습니다.",
        },
        {
          q: "iPhone에서도 쓸 수 있나요?",
          a: "네. App Store와 Google Play에서 받을 수 있으며 기본 공유 메뉴로 사용합니다.",
        },
      ],
    },
  ],
});
