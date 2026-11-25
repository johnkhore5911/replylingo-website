import { batch15 } from "./build";

// Toplu 15 (Türkçe), 25 Kasım 2026. Uygulamadaki etiketler: ReplyLingo-Mobile/src/locales/tr/common.json
// Diğer uygulamaların bilgileri: kendi sayfaları (VocaLingo 20.11, Microsoft Translator ve Hearless 24.11.2026).
export const trB15 = batch15("Son güncelleme: 25 Kasım 2026", [
  {
    slug: "whatsapp-sesli-mesaj-ceviri-uygulamalari-karsilastirma",
    navLabel: "WhatsApp sesli mesaj çeviri uygulaması: 5 seçenek",
    title: "WhatsApp sesli mesaj çeviri uygulaması: 5 seçenek",
    description:
      "WhatsApp sesli mesajını hangi uygulama çevirir? ReplyLingo, VocaLingo, Microsoft Çeviri, Google Çeviri ve döküm uygulamaları dürüstçe karşılaştırıldı.",
    h1: "WhatsApp sesli mesaj çeviri uygulaması: 5 seçenek karşılaştırması",
    subtitle:
      "Anlamadığınız bir dilde sesli mesaj geldi ve bunun için uygulama arıyorsunuz. En yaygın beş yolun gerçekte neyi yaptığı ve kime uyduğu burada.",
    howToName: "WhatsApp sesli mesajını uygulamayla çevirme",
    steps: [
      "ReplyLingo'yu App Store veya Google Play'den yükleyin. Hesap gerekmez.",
      "WhatsApp'ta sesli mesaja basılı tutun ve Paylaş'a dokunun.",
      "Paylaşım menüsünden ReplyLingo'yu seçin.",
      "Çeviriyi okuyun ve dinleyin. Orijinali göster ile konuşulan dildeki metni görürsünüz.",
      "Yanıtınızı kendi dilinizde kaydedin, önizlemeyi kontrol edin ve WhatsApp'a geri paylaşın.",
    ],
    relatedEn: [
      "/best-apps-to-translate-whatsapp-voice-notes",
      "/replylingo-vs-vocalingo",
      "/replylingo-vs-microsoft-translator",
      "/google-translate-vs-replylingo-voice-messages",
    ],
    sections: [
      {
        title: "Kısa cevap",
        paragraphs: [
          "WhatsApp sesli mesajını doğrudan sohbetten çevirip sesli yanıt vermek istiyorsanız, paylaşım menüsünde görünen bir uygulama kullanın: ReplyLingo veya VocaLingo. ReplyLingo'yu biz yapıyoruz, bu yüzden aşağıda diğerlerinin nerede daha iyi olduğunu açıkça yazıyoruz. ReplyLingo iPhone ve Android'de çalışır, haftada 3 çeviriyle ücretsiz başlar, hesap istemez ve 100'den fazla dile çevirir. VocaLingo ise klonlanmış sesinizle yanıt verir.",
          "Dili anlıyor ve sadece okumak istiyorsanız döküm yeterlidir. Yazdığınız bir cümleyi ya da yüz yüze konuşmayı çevirmek istiyorsanız Google Çeviri ve Microsoft Çeviri doğru seçimdir.",
        ],
      },
      {
        title: "Beş seçenek yan yana",
        paragraphs: [
          "Diğer uygulamaların bilgileri kendi sayfalarından alındı (VocaLingo 20 Kasım, Microsoft Çeviri ve Hearless 24 Kasım 2026). “Belirtilmemiş”, sayfanın bu konuda bir şey söylemediği anlamına gelir. Uygulamalar değişir, satın almadan önce mağaza sayfasına bakın.",
        ],
        table: {
          headers: ["Uygulama", "Sesli mesaj doğrudan WhatsApp'tan", "Başka dile çevirir", "Sesli yanıt", "Maliyet"],
          minWidth: "44rem",
          rows: [
            ["ReplyLingo", "Evet, Paylaş ile", "Evet, 100'den fazla dil (sesli 55)", "Evet, sentetik sesle", "Başlangıç ücretsiz (haftada 3), Pro sınırsız"],
            ["VocaLingo", "Evet, Paylaş ile", "Evet", "Evet, klonlanmış sesinizle", "Kendi yardım sayfasına göre aylık ücretsiz hak yok; token ve Premium"],
            ["Microsoft Çeviri", "Belirtilmemiş", "Metin, konuşma ve görsel, 100+ dil", "Hayır, konuşmalar için", "Ücretsiz"],
            ["Google Çeviri", "Hayır, yazmanız ya da mikrofonun yanında çalmanız gerekir", "Evet, metin ve canlı konuşmada", "Hayır", "Ücretsiz"],
            ["Döküm uygulamaları (WhatsApp dökümü, Transcriber for WhatsApp, Hearless)", "Genellikle evet", "Hayır, sadece konuşulan dilde metin", "Hayır", "Değişir; Hearless: Android, ilk 2 dakika ücretsiz"],
          ],
        },
      },
      {
        title: "Hangisi size uyar?",
        bullets: [
          "Sesli mesajı anlamıyor ve kendi dilinizde okuyup dinlemek istiyorsunuz: ReplyLingo veya VocaLingo.",
          "Kurulumla uğraşmak istemiyorsunuz (hesap yok, satın alma yok): ReplyLingo. Misafir olarak başlarsınız.",
          "Yanıtınızın kendi sesiniz gibi çıkmasını istiyorsunuz: VocaLingo. ReplyLingo sentetik bir sesle konuşur.",
          "Dili anlıyor ve sadece okumak istiyorsunuz: WhatsApp dökümü veya bir döküm uygulaması.",
          "Gelen sesli mesajı değil, bir cümleyi ya da konuşmayı çevirmek istiyorsunuz: Google Çeviri veya Microsoft Çeviri.",
        ],
      },
      {
        title: "ReplyLingo ile nasıl yapılır?",
        numbered: true,
        bullets: [
          "ReplyLingo'yu App Store veya Google Play'den yükleyin ve misafir olarak başlayın.",
          "WhatsApp'ta sesli mesaja basılı tutun, Paylaş'a dokunun ve ReplyLingo'yu seçin.",
          "Çeviriyi okuyun ve dinleyin. Dil otomatik algılanır, Orijinali göster ile metni görürsünüz.",
          "Yanıtınızı kendi dilinizde kaydedin, önizlemeyi kontrol edin ve çevrilmiş sesi sohbete geri paylaşın.",
        ],
      },
      {
        title: "Çeviriye güvenmeden önce",
        bullets: [
          "3 dakikadan uzun sesli mesajlar kısaltılır: ReplyLingo ilk 3 dakikayı çevirir.",
          "Ses, çeviri için yapay zekâ hizmetlerine gönderilir (OpenAI ve Google Cloud). ReplyLingo sunucuda kopya tutmaz, geçmiş telefonunuzda kalır.",
          "İsimler, sayılar ve adresler en kolay yanlış çıkan yerlerdir: göndereni teyit edin.",
        ],
        links: [
          { href: "/are-voice-message-translator-apps-safe", label: "Sesli mesaj çeviri uygulamaları güvenli mi?", en: "/are-voice-message-translator-apps-safe" },
          { href: "/replylingo-vs-vocalingo", label: "ReplyLingo ve VocaLingo ayrıntılı", en: "/replylingo-vs-vocalingo" },
        ],
      },
    ],
    faqs: [
      {
        q: "WhatsApp sesli mesajını hangi uygulama çevirir?",
        a: "ReplyLingo ve VocaLingo, WhatsApp'tan paylaştığınız sesli mesajı çevirir ve sesli yanıt vermenizi sağlar. ReplyLingo ücretsiz başlar ve hesap istemez; VocaLingo klonlanmış sesinizle yanıt verir. Google Çeviri ve Microsoft Çeviri sohbetten paylaşılan bir sesli mesajı açmaz.",
      },
      {
        q: "WhatsApp sesli mesajları kendisi çevirir mi?",
        a: "Hayır. WhatsApp bazı dillerde sesli mesajı aynı dilde metne dökebilir, ancak başka bir dile çevirmez. Bunun için ayrı bir uygulama gerekir.",
      },
      {
        q: "iPhone ve Android'de çalışır mı?",
        a: "Evet. ReplyLingo App Store ve Google Play'de bulunur ve her sistemin paylaşım menüsüyle çalışır.",
      },
      {
        q: "Sesli mesajın dilini nasıl anlarım?",
        a: "ReplyLingo konuşulan dili otomatik algılar ve size gösterir. Önceden seçmeniz gerekmez.",
      },
      {
        q: "Bu karşılaştırmanın arkasında kim var?",
        a: "ReplyLingo'yu biz yapıyoruz. Bu yüzden her uygulamanın neyi daha iyi yaptığını yazıyoruz ve sayfalarının söylemediği şeyleri iddia etmek yerine “belirtilmemiş” diye işaretliyoruz.",
      },
    ],
  },
  {
    slug: "ucretsiz-sesli-mesaj-ceviri-uygulamasi",
    enPath: "/free-voice-message-translator-app",
    navLabel: "Ücretsiz sesli mesaj çeviri uygulaması",
    title: "Ücretsiz sesli mesaj çeviri uygulaması",
    description:
      "Ücretsiz sesli mesaj çeviri uygulaması var mı? ReplyLingo: haftada 3 ücretsiz çeviri, hesap yok, iPhone ve Android, 100'den fazla dil.",
    h1: "Ücretsiz bir sesli mesaj çeviri uygulaması var mı?",
    subtitle:
      "Ücretsiz neler alırsınız, neler ücretlidir ve ücretsiz alternatif yollar nelerdir. Açıkça ve hesap zorunluluğu olmadan.",
    howToName: "ReplyLingo ile sesli mesajı ücretsiz çevirme",
    steps: [
      "ReplyLingo'yu App Store veya Google Play'den yükleyin ve hesapsız başlayın.",
      "Sesli mesajı WhatsApp'ta veya başka bir uygulamada açın ve Paylaş'a dokunun.",
      "Paylaşım menüsünden ReplyLingo'yu seçin.",
      "Çeviriyi okuyun ve dinleyin.",
      "Yanıt vermek isterseniz kendi dilinizde konuşun, önizlemeyi kontrol edin ve geri paylaşın.",
    ],
    relatedEn: ["/free-voice-message-translator-app", "/pricing", "/translate-whatsapp-voice-message", "/faq"],
    sections: [
      {
        title: "Kısa cevap",
        paragraphs: [
          "Evet. ReplyLingo iPhone ve Android'de ücretsiz başlar: haftada 3 ücretsiz çeviri, hesap ve ödeme bilgisi gerekmez. Uygulama dili kendisi algılar, 100'den fazla dile çevirir, çeviriyi sesli okur ve sesli yanıt vermenizi sağlar (55 dilde seslendirme). Her gün çeviri yapanlar sınırı kaldıran Pro'ya geçebilir. ReplyLingo'yu biz yapıyoruz.",
        ],
      },
      {
        title: "Ücretsiz neler alırsınız",
        bullets: [
          "Her hafta yenilenen 3 çeviri, ödeme bilgisi gerekmeden.",
          "Otomatik dil algılama, Orijinali göster ile metin ve sesli okunan çeviri.",
          "Gönderenin dilinde sesli yanıt. Ücretsiz planda kaydettiğiniz yanıtın sonuna kısa bir sesli ReplyLingo ibaresi eklenir, Pro bunu kaldırır.",
          "Misafir olarak başlangıç: Apple veya Google ile giriş isteğe bağlıdır.",
          "Çevirilerinizin telefonunuzda kalan bir geçmişi.",
        ],
      },
      {
        title: "Ücretsiz nasıl başlanır?",
        numbered: true,
        bullets: [
          "ReplyLingo'yu App Store veya Google Play'den yükleyin ve misafir olarak başlayın.",
          "WhatsApp'ta sesli mesaja basılı tutun, Paylaş'a dokunun ve ReplyLingo'yu seçin.",
          "Çeviriyi okuyun ve dinleyin.",
          "Sesli yanıt verin ve yanıtı sohbete geri paylaşın.",
        ],
      },
      {
        title: "Diğer ücretsiz yollar",
        bullets: [
          "Duyduğunuzu yazıp Google Çeviri'ye yapıştırmak: ücretsiz ama yavaş, ayrıca dili biraz anlamanız gerekir.",
          "WhatsApp dökümü: ücretsiz ama sadece aynı dilde metin, çeviri yok.",
          "Microsoft Çeviri veya Google Çeviri: metin ve konuşmalar için ücretsiz, ancak sohbetten paylaşılan sesli mesajı açmazlar.",
        ],
      },
      {
        title: "Pro ne zaman mantıklı?",
        paragraphs: [
          "Haftalık 3 çeviri, uygulamayı gerçek mesajlarla denemeye yeter. Başka dilde biriyle düzenli yazışıyorsanız daha fazlasına ihtiyaç duyarsınız. Pro sınırı kaldırır. Güncel fiyat abonelikten önce uygulamada gösterilir ve siz karar vermedikçe ücret alınmaz.",
        ],
        links: [
          { href: "/pricing", label: "Fiyatlar ve ücretsiz plan", en: "/pricing" },
          { href: "/faq", label: "Sık sorulan sorular", en: "/faq" },
        ],
      },
    ],
    faqs: [
      {
        q: "Uygulama gerçekten ücretsiz mi?",
        a: "Başlangıç ücretsizdir: haftada 3 çeviri, hesap ve ödeme bilgisi yok. Daha fazlasına ihtiyacınız olursa Pro'ya abone olabilirsiniz. Yalnızca abone olmaya karar verirseniz ücret alınır.",
      },
      {
        q: "Hesap açmam gerekir mi?",
        a: "Hayır. Misafir olarak başlayabilirsiniz. Apple veya Google ile giriş isteğe bağlıdır.",
      },
      {
        q: "Ücretsiz çevirilerim bitince ne olur?",
        a: "Her hafta yenilenirler. Daha fazlası gerekirse Pro sınırı kaldırır.",
      },
      {
        q: "Ücretsiz sürüm iPhone'da da çalışır mı?",
        a: "Evet. ReplyLingo App Store ve Google Play'de ücretsiz başlar. Çeviri paylaşım menüsüyle çalışır.",
      },
    ],
  },
]);
