import { page34 } from "./build";

const updated = "Son güncelleme: 20 Aralık 2026";
const processing =
  "Sesi Groq yazıya döker (yedek OpenAI), OpenAI çevirir, sesli çeviriyi Google Cloud üretir. ReplyLingo sesin kopyasını sunucusunda saklamaz.";
const headers = ["Seçenek", "Ses nasıl giriyor", "Çeviri", "Sesli cevap", "Ücretsiz"];
const note =
  "Diğer uygulamalara ait bilgiler kendi sayfalarından, 18 Kasım – 7 Aralık 2026 arasında okundu. “Belirtilmemiş”, sayfanın bunu söylemediği anlamına gelir.";
const notta = ["Notta", "Dosya veya bağlantı yükleme", "Döküm ve çeviri, fiyat sayfasına göre", "Belirtilmemiş", "Sınırlı ücretsiz plan"];
const google = ["Google Çeviri", "Sesli mesaj aktarma belirtilmemiş", "Evet, metin ve canlı konuşma", "Gelen sesli mesaj için hayır", "Ücretsiz"];

export const trB34 = [
  page34({
    slug: "en-iyi-instagram-sesli-mesaj-ceviri-uygulamasi",
    navLabel: "En iyi Instagram sesli mesaj çeviri uygulaması",
    title: "En iyi Instagram sesli mesaj çeviri uygulaması (2026)",
    description:
      "Instagram sesli mesajını hangi uygulama Türkçeye çevirir? Ekran kaydıyla sesi çıkarma yöntemi ve ReplyLingo, Notta, Google Çeviri karşılaştırması.",
    h1: "Instagram sesli mesajlarını çevirmek için en iyi uygulama",
    subtitle:
      "Instagram sesli mesajı başka bir uygulamayla paylaşmanıza izin vermiyor. Yine de Türkçe anlamanın ve sesle cevap vermenin yolu burada.",
    updated,
    short: [
      "Kısa cevap",
      "Instagram'dan gelen yabancı dilde bir sesli mesajı Türkçe anlamak ve sesle cevap vermek için ReplyLingo'yu (iPhone ve Android) kullanın. Instagram sesli mesajı paylaşmaya izin vermediği için ekran kaydı alın, mesajı oynatın, videodan sesi çıkarın ve ses dosyasını ReplyLingo ile paylaşın. Başlamak ücretsiz, hesap gerekmiyor. Yalnızca konuşulan dildeki metni okumak isterseniz Instagram'ın kendi dökümü yeter. ReplyLingo bizim uygulamamızdır.",
    ],
    compare: {
      title: "Seçenekler yan yana",
      note: "Instagram: Instagram Yardım Merkezi, Ekim 2026. " + note,
      headers,
      rows: [
        ["ReplyLingo", "Ekran kaydı, sesi çıkarma, dosyayı paylaşma", "100'den fazla dil, metin ve ses", "Evet, sentetik ses", "Ücretsiz başlanır"],
        ["Instagram", "Sohbetin içinde (döküm)", "Yalnızca konuşulan dilde döküm", "Hayır", "Ücretsiz"],
        ["VocaLingo", "Paylaşma, dosya yükleme veya kayıt", "Evet, sayfasına göre 100'den fazla dil", "Evet, klonlanmış ses", "Ücretsiz jetonlar ve Premium"],
        notta,
        google,
      ],
    },
    picks: [
      "Hangisini seçmeli?",
      [
        "Türkçe anlamak ve karşı tarafın dilinde sesle cevap vermek: ReplyLingo.",
        "Ne dendiğini konuşulan dilde okumak: Instagram'ın kendi dökümü.",
        "Dosyayı aldıktan sonra çeviriyi klonlanmış sesle dinlemek: VocaLingo.",
        "Uzun kayıtlar ve toplantılar: Notta.",
        "Yazılı Instagram mesajları: Instagram'daki Çeviriyi gör seçeneği.",
      ],
    ],
    steps: [
      "Instagram sesli mesajı nasıl çevrilir",
      [
        "ReplyLingo'yu App Store'dan veya Google Play'den yükleyin ve Misafir Olarak Devam Et'e dokunun.",
        "Telefonunuzun ekran kaydını başlatın (iPhone: Denetim Merkezi; Android: Hızlı Ayarlar, medya sesi açık) ve sesli mesajı Instagram'da oynatın. Sonra kaydı durdurun.",
        "Sesi videodan çıkarın: iPhone'da Kestirmeler uygulamasında “Ortamı Kodla” eylemi ve “Yalnızca Ses” seçeneğiyle, Android'de bir videodan sese dönüştürme uygulamasıyla.",
        "Ses dosyasını paylaşın ve listeden ReplyLingo'yu seçin.",
        "Çeviriyi okuyup dinleyin. Orijinali göster, konuşulan dildeki metni açar. Cevabınızı Türkçe kaydedin ve paylaşın.",
      ],
    ],
    checks: [
      "Çeviriye güvenmeden önce",
      [
        "Ekran kaydı sessiz çıkarsa, mesajı ikinci bir telefonun ses kaydedicisiyle kaydedin ya da gönderenden WhatsApp veya Telegram üzerinden tekrar göndermesini isteyin.",
        processing,
        "Yalnızca içinde olduğunuz konuşmaları kaydedin; isim, sayı ve tarihleri gönderene teyit ettirin.",
      ],
    ],
    links: [{ href: "/tr/instagram-sesli-mesaj-cevirme", label: "Instagram sesli mesaj çevirme rehberi" }],
    faqs: [
      { q: "Instagram sesli mesajlarını çeviren bir uygulama var mı?", a: "Evet. ReplyLingo, ses dosyası kendisine ulaştığında mesajı Türkçeye çevirir, çeviriyi sesli okur ve sesle cevap vermenizi sağlar. Sesi almak için ekran kaydı yöntemini kullanın." },
      { q: "Instagram sesli mesajı doğrudan paylaşılabilir mi?", a: "Hayır, Instagram bu seçeneği sunmuyor. Bu yüzden ekran kaydından çıkarılan ses dosyasını paylaşırsınız." },
      { q: "Instagram sesli mesajları kendisi çeviriyor mu?", a: "Böyle bir özellik bulamadık. Instagram konuşulan dilde bir döküm gösteriyor; çeviri seçeneği yazılı mesajlar için anlatılıyor." },
      { q: "Ücretsiz mi?", a: "ReplyLingo'ya ücretsiz başlayabilirsiniz; hesap veya ödeme bilgisi gerekmez." },
    ],
    related: ["instagram-sesli-mesaj-cevirme", "en-iyi-telegram-sesli-mesaj-ceviri-uygulamasi", "ucretsiz-sesli-mesaj-ceviri-uygulamasi", "sesli-mesaj-kaydetme-messenger-instagram-telegram"],
    relatedEn: [],
  }),
  page34({
    slug: "en-iyi-telegram-sesli-mesaj-ceviri-uygulamasi",
    navLabel: "En iyi Telegram sesli mesaj çeviri uygulaması",
    title: "En iyi Telegram sesli mesaj çeviri uygulaması (2026)",
    description:
      "Telegram sesli mesajını hangi uygulama çevirir? ReplyLingo, Sayvo, VocaLingo, Telegram Premium ve Google Çeviri dürüstçe karşılaştırıldı.",
    h1: "Telegram sesli mesajlarını çevirmek için en iyi uygulama",
    subtitle: "Anlamadığınız bir dilde Telegram sesli mesajı mı geldi? Hangi uygulama ne işe yarar, burada.",
    updated,
    short: [
      "Kısa cevap",
      "Bir Telegram sesli mesajını Türkçe anlamak ve sesle cevap vermek için ReplyLingo'yu (iPhone ve Android) kullanın: mesajı uygulamayla paylaşın, çeviriyi okuyun ve dinleyin, sonra karşınızdakinin dilinde seslendirilecek cevabınızı kaydedin. Başlamak ücretsiz, hesap ya da bot gerekmiyor. Okumak yetiyorsa Sayvo, klonlanmış ses istiyorsanız VocaLingo uygundur. ReplyLingo bizim uygulamamızdır.",
    ],
    compare: {
      title: "Uygulamalar yan yana",
      note: "Telegram: Telegram'ın kendi Premium sayfası, Aralık 2026. " + note,
      headers,
      rows: [
        ["ReplyLingo", "Paylaşım menüsü", "100'den fazla dil, metin ve ses", "Evet, sentetik ses", "Ücretsiz başlanır"],
        ["Telegram Premium", "Sohbetin içinde (sesten metne)", "Döküm konuşulan dilde", "Hayır", "Ücretli abonelik"],
        ["Sayvo", "Paylaşma veya dosya açma", "Evet, dökümün yanında metin", "Belirtilmemiş", "Günlük sınırlı"],
        ["VocaLingo", "Paylaşma, dosya yükleme veya kayıt", "Evet, sayfasına göre 100'den fazla dil", "Evet, klonlanmış ses", "Ücretsiz jetonlar ve Premium"],
        google,
      ],
    },
    picks: [
      "Hangisini seçmeli?",
      [
        "Anlamak ve sesle cevap vermek: ReplyLingo.",
        "Hızlıca bir çeviri okumak: Sayvo.",
        "Çeviriyi klonlanmış sesle dinlemek: VocaLingo.",
        "Aynı dilde metne dökmek ve zaten Premium'unuz varsa: Telegram'ın sesten metne özelliği.",
        "Yazılı Telegram mesajları: Telegram'ın çeviri özelliği.",
      ],
    ],
    steps: [
      "Telegram sesli mesajı nasıl çevrilir",
      [
        "ReplyLingo'yu App Store'dan veya Google Play'den yükleyin ve Misafir Olarak Devam Et'e dokunun.",
        "Telegram'da sesli mesaja basılı tutun ve Paylaş'a ya da İlet'e dokunun. Yalnızca Telegram sohbetleri görünüyorsa dosyayı kaydedip Dosyalar uygulamasından paylaşın.",
        "Listeden ReplyLingo'yu seçin.",
        "Çeviriyi okuyun ve dinleyin. Orijinali göster, konuşulan dildeki metni açar.",
        "Cevabınızı Türkçe kaydedin, önizlemeyi dinleyin ve sohbete gönderin.",
      ],
    ],
    checks: ["Çeviriye güvenmeden önce", [processing, "Gürültülü kayıtlar doğruluğu düşürür.", "İsim, sayı, tarih ve adresleri gönderene teyit ettirin."]],
    links: [{ href: "/tr/telegram-sesli-mesaj-cevirme", label: "Telegram sesli mesaj çevirme rehberi" }],
    faqs: [
      { q: "Telegram sesli mesajlarını çeviren bir uygulama var mı?", a: "Evet. ReplyLingo, Sayvo ve VocaLingo paylaşılan sesli mesajı kabul eder. ReplyLingo ayrıca çeviriyi sesli okur ve sesle cevap vermenizi sağlar." },
      { q: "Telegram botu gerekiyor mu?", a: "Hayır. ReplyLingo telefonunuzdaki bir uygulamadır ve paylaşım menüsüyle çalışır; sohbetlerinize bot eklemezsiniz." },
      { q: "Telegram sesli mesajları kendisi çeviriyor mu?", a: "Telegram Premium sesli mesajı konuşulan dilde metne döker. Sesli mesajın çevirisi için ayrı bir uygulama gerekir." },
      { q: "Ücretsiz mi?", a: "ReplyLingo'ya ücretsiz başlayabilirsiniz; hesap veya ödeme bilgisi gerekmez." },
    ],
    related: ["telegram-sesli-mesaj-cevirme", "en-iyi-instagram-sesli-mesaj-ceviri-uygulamasi", "whatsapp-sesli-mesaj-ceviri-uygulamasi", "en-iyi-android-sesli-mesaj-ceviri-uygulamasi"],
    relatedEn: [],
  }),
];
