import type { LocalizedPage } from "../types";
import { languagesPage, N, V } from "./build";

const G1 = "whatsapp-sesli-mesaj-cevirme";

export const trBatch6: LocalizedPage[] = [
  {
    slug: "fiyatlandirma",
    enPath: "/pricing",
    navLabel: "Fiyatlar ve ücretsiz deneme",
    title: "ReplyLingo Fiyatları: Ücretsiz Kredi, 3 Gün Deneme",
    description:
      "ReplyLingo 3 ücretsiz krediyle başlar. Pro, 3 günlük ücretsiz denemeyle başlar, sonra aylık veya yıllık olur. Fiyat ülkeye göre değişir.",
    h1: "ReplyLingo fiyatları: ücretsiz kredi, ücretsiz deneme ve planlar",
    subtitle:
      "Neyin ücretsiz olduğu, Pro'nun ne eklediği, 3 günlük denemenin nasıl işlediği ve nasıl iptal edeceğiniz. Sürpriz yok.",
    lastUpdated: "Son güncelleme: Kasım 2026",
    note: "Burada bilerek tutar yazmıyoruz: fiyat ülkeye göre değişir ve uygulama abone olmadan önce her zaman gösterir.",
    published: "2026-11-02",
    modified: "2026-11-02",
    sections: [
      {
        title: "Kısa cevap",
        paragraphs: [
          "ReplyLingo ücretsiz başlar: kurar kurmaz 3 ücretsiz kredi alırsınız ve kart bilgisi girmeniz gerekmez. Sonrasında sınırsız çeviri için ReplyLingo Pro var; uygun yeni aboneler için 3 günlük ücretsiz denemeyle başlayan aylık veya yıllık bir abonelik. Fiyat ülkeye göre değişir ve abone olmadan önce uygulamada gösterilir.",
        ],
      },
      {
        title: "Neler ücretsiz",
        paragraphs: [
          "Herkes 3 ücretsiz krediyle başlar. Bu tek seferlik bir haktır, her ay yenilenmez; misafir olarak ya da Google veya Apple hesabınızla kullanabilirsiniz.",
        ],
        bullets: [
          "ReplyLingo ile paylaştığınız bir sesli mesaj yarım kredi harcar; yani ücretsiz kredilerle en fazla 6 sesli mesaj çevirebilirsiniz.",
          "Kaydettiğiniz bir yanıt bir kredi harcar, çünkü karşı tarafın dilinde çevrilir ve seslendirilir.",
          "Ücretsiz krediler her şeyi kapsar: dil algılama, yazıya dökme, çeviri, sesli çeviri ve sesli yanıt.",
        ],
      },
      {
        title: "ReplyLingo Pro: ücretsiz deneme, aylık ve yıllık plan",
        paragraphs: [
          "Pro kredi sınırını kaldırır; istediğiniz kadar çevirir ve yanıtlarsınız. Faturalaması App Store veya Google Play üzerinden yapılan iki plan vardır:",
        ],
        bullets: [
          "Aylık: her ay faturalanır. Yalnızca bir süreliğine ihtiyacınız varsa en esnek seçenek.",
          "Yıllık: yılda bir kez faturalanır. Uygulama aylık karşılığını ve aylık ödemeye göre tasarrufu gösterir.",
          "3 günlük ücretsiz deneme: Pro'yu başlattığınızda uygun yeni aboneler ilk ödemeden önce 3 gün tam erişim alır. Uygulama denemenin bitiş tarihini ve sonrasında geçerli fiyatı tam olarak gösterir.",
        ],
      },
      {
        title: "Fiyat neden ülkeye göre değişir",
        paragraphs: [
          "Apple ve Google, bir aboneliğin fiyatını her ülkenin para biriminde ve yerel vergiler dahil belirler. Bu yüzden burada bir rakam yok: uygulamadaki abonelik ekranında gördüğünüz fiyat, siz herhangi bir şeyi onaylamadan önce faturalama süresiyle birlikte size yansıtılacak fiyattır.",
        ],
      },
      {
        title: "Nasıl iptal edilir ve sonra ne olur",
        numbered: true,
        bullets: [
          "iPhone: Ayarlar'ı açın, adınıza dokunun, ardından Abonelikler'e gidin, ReplyLingo'yu seçin ve Aboneliği İptal Et'e dokunun.",
          "Android: Google Play'i açın, profil fotoğrafınıza dokunun, ardından Ödemeler ve abonelikler > Abonelikler'e gidin, ReplyLingo'yu seçin ve Aboneliği iptal et'e dokunun.",
          "Denemeden sonra ücret alınmaması için uygulamada gösterilen bitiş tarihinden önce iptal edin. Deneme sırasında iptal ederseniz Pro, deneme bitene kadar sürer.",
        ],
        paragraphs: [
          "Ödemeleri ve iadeleri doğrudan ReplyLingo değil, Apple veya Google yönetir; iade talebi satın aldığınız mağazaya yapılır. Uygulamayı silmek aboneliği iptal etmez.",
        ],
      },
      {
        title: "Ücretsiz ve Pro bir bakışta",
        paragraphs: [
          "Ücretsiz: toplam 3 kredi, ödeme bilgisi yok, tüm özellikler. Pro: kredi sınırı yok, uygunsanız 3 gün deneme, ardından mağaza ayarlarından istediğiniz an iptal edebileceğiniz aylık veya yıllık plan. Ücretsiz planda kaydettiğiniz yanıt, kısa bir sesli ReplyLingo etiketiyle biter; Pro bunu kaldırır.",
        ],
      },
    ],
    faqs: [
      {
        q: "ReplyLingo ücretsiz mi?",
        a: "Başlangıç için evet: ödeme bilgisi olmadan 3 ücretsiz kredi, gerçek sesli mesajlarla denemeye yeter. Pro sınırı kaldırır.",
      },
      {
        q: "ReplyLingo Pro ne kadar?",
        a: "Ülkenize bağlı. Apple ve Google fiyatı yerel para biriminde belirler; uygulama abone olmadan önce aylık ve yıllık planın kesin fiyatını gösterir.",
      },
      {
        q: "Ücretsiz deneme var mı?",
        a: "Evet. Uygun yeni aboneler Pro'yu 3 gün ücretsiz dener. Uygulama denemenin ne zaman bittiğini ve sonrasındaki fiyatı gösterir; bitmeden önce mağaza ayarlarından iptal ederseniz ücret alınmaz.",
      },
      {
        q: "Aylık mı yıllık mı almalıyım?",
        a: "Aylık, kısa bir dönem veya deneme için uygundur. Düzenli kullanıyorsanız yıllık daha avantajlıdır, çünkü uygulama daha düşük bir aylık karşılığı ve tasarrufu gösterir.",
      },
      {
        q: "Ücretsiz krediler sona erer mi, yenilenir mi?",
        a: "Tek seferlik bir haktır ve yenilenmez. Bittiğinde uygulama Pro'yu önerir.",
      },
      {
        q: "Denemeyi veya aboneliği nasıl iptal ederim?",
        a: "Telefonunuzun ayarlarından: iPhone'da Ayarlar > adınız > Abonelikler, Android'de Google Play > Ödemeler ve abonelikler > Abonelikler. İlk ücretten kaçınmak için deneme bitmeden iptal edin.",
      },
      {
        q: "İade alabilir miyim?",
        a: "Ödemeleri Apple veya Google işler, bu yüzden iade talebi onlara yapılır. ReplyLingo mağazadan yapılan bir satın alımı doğrudan iade edemez.",
      },
    ],
    related: ["sik-sorulan-sorular", "desteklenen-diller", G1],
  },
  languagesPage({
    slug: "desteklenen-diller",
    navLabel: "Desteklenen diller",
    title: "ReplyLingo Dilleri: Bölgeye Göre Tam Liste",
    description: `ReplyLingo'nun ${N} dilinin bölgeye göre tam listesi: İspanyolca ve Arapçadan Hintçe, Pencapça, Ukraynaca ve Svahiliye kadar.`,
    h1: "ReplyLingo'nun desteklediği diller",
    subtitle: `Uygulamada seçebileceğiniz ${N} dilin tamamı, bölgelere göre.`,
    lastUpdated: "Son güncelleme: Kasım 2026",
    howTitle: "ReplyLingo'da diller nasıl çalışır",
    howBullets: [
      `ReplyLingo'nun listesinde ${N} dil var ve herhangi birini kendi diliniz veya yanıtınızın dili olarak seçebilirsiniz. Gelen sesli mesajın dili kendiliğinden algılanır; onu hiç belirtmeniz gerekmez.`,
      "Çevirileri okuyup dinleyeceğiniz dili siz seçersiniz; uygulamanın ayarlarında Türkçe sürümde buna “Tercih Edilen Çeviri Dili” denir.",
      "Yanıt verirken kendi dilinizde konuşursunuz; ReplyLingo bunu çevirir ve size yazan kişinin, yani zaten algıladığı dilde seslendirir.",
      `Sesli yanıt ${V} dilde var; kalan ${N - V} dilde çeviriyi yazılı alırsınız (uygulamada “Yalnızca metin yanıtı”).`,
      "Kaynağı az olan dillerde uygulamada küçük bir “Beta” etiketi bulunur: yazıya dökme ve çeviri orada daha az doğru olabilir.",
      "Doğruluk, çok konuşulan dillerde ve net seste en yüksektir; daha az yaygın dillerde ve belirgin aksan ya da lehçelerde değişir.",
    ],
    textOnlyLabel: "Yalnızca metin:",
    regionTitles: {
      europe: "Avrupa",
      middleEast: "Orta Doğu",
      southAsia: "Güney Asya",
      eastAsia: "Doğu Asya",
      southeastAsia: "Güneydoğu Asya",
      africa: "Afrika",
      centralAsia: "Orta Asya",
      americasOceania: "Amerika ve Okyanusya",
    },
    otherTitle: "Listede olmayan diller",
    otherParagraphs: [
      "Yukarıdaki liste, uygulamada seçebileceğiniz dillerdir. Gelen sesli mesajlar otomatik tanınır ve zaman zaman başka dillerde ya da bölgesel çeşitlerde de olabilir, ancak bu garanti değildir: güvenmeden önce 3 ücretsiz kredinizle gerçek bir mesajda deneyin.",
      "Uygulamanın kendi menüleri ve düğmeleri 20 dile çevrilmiştir; bu, yukarıdaki ses dillerinden daha küçük bir kümedir.",
    ],
    faqs: [
      {
        q: "ReplyLingo kaç dili destekliyor?",
        a: `Uygulamadaki dil seçicide ${N} dil var. Gelen mesajlar otomatik algılanır ve listenin dışındaki bazı diller de çalışabilir.`,
      },
      {
        q: "Sesli mesajın dilini seçmem gerekiyor mu?",
        a: "Hayır. ReplyLingo konuşulan dili kendisi algılar. Siz yalnızca okumak ve dinlemek istediğiniz dili seçersiniz.",
      },
      {
        q: "Hintçe ve Pencapça destekleniyor mu?",
        a: "Evet. Hintçe, Pencapça, Bengalce, Gujarati, Marathi, Tamilce, Telugu, Kannada, Malayalam ve Urduca listede.",
      },
      {
        q: "Her dil sesli okunuyor mu?",
        a: `Hepsi değil. Sesli yanıt ${V} dilde var; kalan ${N - V} dilde çeviriyi yazılı alırsınız.`,
      },
      {
        q: "Arapça ve lehçeleri destekleniyor mu?",
        a: "Arapça listede. Lehçeler her konuşma tanıma sistemi için daha zordur; sonuçlar değişir, isimleri ve sayıları tekrar kontrol etmekte fayda var.",
      },
    ],
    related: ["fiyatlandirma", "sik-sorulan-sorular", G1],
  }),
  {
    slug: "sik-sorulan-sorular",
    enPath: "/faq",
    navLabel: "Sık sorulan sorular",
    title: "ReplyLingo SSS: Fiyat, Gizlilik, Uygulamalar, Doğruluk",
    description:
      "ReplyLingo hakkında 20 cevap: ücretsiz mi, gizlilik, hangi uygulamalar, doğruluk, çevrimdışı kullanım, iade ve iPhone ya da Android'de paylaşma.",
    h1: "ReplyLingo sık sorulan sorular: 20 cevap",
    subtitle: "Fiyat, gizlilik, uyumlu uygulamalar, doğruluk ve sesli mesajı nasıl paylaşacağınız.",
    lastUpdated: "Son güncelleme: Kasım 2026",
    published: "2026-11-02",
    modified: "2026-11-02",
    sections: [
      {
        title: "Kısa cevap",
        paragraphs: [
          "ReplyLingo, sesli mesajları çeviren bir iPhone ve Android uygulamasıdır: sesli mesajı WhatsApp'tan, Telegram'dan ya da başka bir uygulamadan paylaşırsınız; mesaj yazıya dökülür, çevrilir ve kendi dilinizde sesli okunur, ardından kaydettiğiniz yanıt gönderenin diline çevrilir. Başlangıçta ücretsizdir; 3 kredi verir ve ödeme bilgisi istemez.",
        ],
      },
      {
        title: "Sesli mesajı ReplyLingo ile nasıl paylaşırsınız",
        numbered: true,
        bullets: [
          "ReplyLingo'yu App Store veya Google Play'den kurun ve misafir olarak devam edin.",
          "WhatsApp veya Telegram'da sesli mesaja basılı tutun.",
          "Paylaş'a dokunun (iPhone'da önce İlet, ardından paylaşım simgesi çıkabilir).",
          "Paylaşım menüsünden ReplyLingo'yu seçin. Android'de uygulama ses için paylaşım menüsünde görünür.",
          "Birkaç saniye bekleyin, sonra çeviriyi okuyup dinleyin. “Orijinali göster” ile metni konuşulan dilde görürsünüz.",
        ],
      },
      {
        title: "Sonraki adımlar",
        paragraphs: [
          "Maliyetler fiyat sayfasında, dillerin tam listesi diller sayfasında; adım adım rehberde de ekran görüntüleri var.",
        ],
      },
    ],
    faqs: [
      {
        q: "ReplyLingo nedir?",
        a: "ReplyLingo, sesli mesajları çeviren bir iPhone ve Android uygulamasıdır. Sesli mesajı yazıya döker, sizin dilinize çevirir, sesli okur ve gönderenin dilinde sesle yanıt vermenizi sağlar.",
      },
      {
        q: "ReplyLingo ücretsiz mi?",
        a: "Başlangıç için evet: ödeme bilgisi olmadan 3 ücretsiz kredi. Paylaştığınız bir sesli mesaj yarım, kaydettiğiniz bir yanıt bir kredi harcar. Pro sınırı kaldırır.",
      },
      {
        q: "Ücretsiz deneme var mı?",
        a: "Evet. Uygun yeni Pro aboneleri 3 gün ücretsiz dener. Uygulama denemenin ne zaman bittiğini ve sonrasındaki fiyatı gösterir.",
      },
      {
        q: "Pro ne kadar?",
        a: "Fiyat ülkeye göre değişir ve abone olmadan önce uygulamada aylık ve yıllık plan için gösterilir.",
      },
      {
        q: "Ücretsiz denemeyi veya aboneliği nasıl iptal ederim?",
        a: "Mağaza ayarlarından: iPhone'da Ayarlar > adınız > Abonelikler, Android'de Google Play > Ödemeler ve abonelikler > Abonelikler. Ücret alınmaması için deneme bitmeden iptal edin.",
      },
      {
        q: "İade alabilir miyim?",
        a: "Ödemeler Apple veya Google üzerinden yapıldığı için iade talebini satın aldığınız mağazaya yaparsınız. ReplyLingo mağaza satın alımlarını doğrudan iade edemez.",
      },
      {
        q: "ReplyLingo hangi uygulamalarla çalışır?",
        a: "Ses dosyası paylaşmanıza izin veren her uygulamayla: WhatsApp, Telegram, Signal, Messenger, Instagram, iMessage, Viber ve daha fazlası. Asıl amacı WhatsApp sesli mesajlarıdır.",
      },
      {
        q: "iPhone'da sesli mesajı nasıl paylaşırım?",
        a: "WhatsApp veya Telegram'da sesli mesaja basılı tutun, Paylaş ya da İlet'e dokunun ve paylaşım menüsünden ReplyLingo'yu seçin. iMessage ses mesajında süresi dolmasın diye önce Sakla'ya dokunun.",
      },
      {
        q: "Android'de sesli mesajı nasıl paylaşırım?",
        a: "Sesli mesaja basılı tutun, Paylaş'a dokunun ve Android paylaşım menüsünden ReplyLingo'yu seçin. ReplyLingo, diğer uygulamalardan paylaşılan ses dosyalarını kabul eder.",
      },
      {
        q: "Hangi diller destekleniyor?",
        a: `Uygulamanın dil listesinde ${N} dil var; İspanyolca, Arapça, Hintçe, Pencapça, Rusça, Ukraynaca, Çince ve Svahili bunların arasında. Tam liste diller sayfasında.`,
      },
      {
        q: "Sesli mesajın hangi dilde olduğunu bilmem gerekiyor mu?",
        a: "Hayır. ReplyLingo konuşulan dili otomatik algılar.",
      },
      {
        q: "Çeviri ne kadar doğru?",
        a: "Yaygın dillerde ve net seste iyidir. Gürültü, müzik, aynı anda konuşan birkaç kişi ve belirgin lehçeler doğruluğu düşürür; en sık isimler, sayılar ve adresler yanlış çıkar. Para, sağlık veya hukuk gibi önemli konuları mutlaka tekrar kontrol edin.",
      },
      {
        q: "ReplyLingo çevrimdışı çalışır mı?",
        a: "Hayır. Çeviri ve kayıt için internet gerekir, çünkü işlem çevrimiçi yapılır. Ancak Geçmiş'i çevrimdışı açıp cihazınıza kaydedilmiş çevirileri yeniden dinleyebilirsiniz.",
      },
      {
        q: "Verilerim gizli mi?",
        a: "Ses ve metin, yalnızca istediğiniz çeviriyi yapmak için güvenli bir bağlantıyla yapay zekâ sağlayıcılarına (OpenAI ve ses için Google Cloud) gönderilir. ReplyLingo konuşma geçmişinizin bir kopyasını sunucuda tutmaz; geçmiş cihazınızda kalır. Ayrıntılar gizlilik politikasında.",
      },
      {
        q: "Hesap gerekli mi?",
        a: "Hayır. Misafir olarak devam edebilir ya da Google veya Apple ile giriş yapabilirsiniz. Hesabınızı uygulamadan ya da hesap silme sayfasından silebilirsiniz.",
      },
      {
        q: "Bir sesli mesaj en fazla ne kadar sürebilir?",
        a: "Yaklaşık 3 dakikaya kadar olanlar en iyi sonucu verir. Daha uzun mesajlarda ilk 3 dakika çevrilir ve uygulama bunu size bildirir.",
      },
      {
        q: "Karşı tarafın dilinde sesle yanıt verebilir miyim?",
        a: "Evet. Yanıtınızı kendi dilinizde kaydeder, önizlemeyi dinlersiniz; ReplyLingo bunu size yazan kişinin dilinde sesli mesaj olarak geri gönderir. Ses yapaydır, sizin sesiniz değildir.",
      },
      {
        q: "Sesli mesajın metnini okuyabilir miyim?",
        a: "Evet. Yazılı çeviriyi alırsınız, “Orijinali göster” konuşulan dildeki metni açar ve Geçmiş'ten metni kopyalayabilirsiniz.",
      },
      {
        q: "Canlı telefon görüşmelerini çevirir mi?",
        a: "Hayır. ReplyLingo, paylaştığınız veya kaydettiğiniz sesli mesajlar ve ses dosyaları için, tek tek çalışacak şekilde tasarlanmıştır; canlı görüşmeler için değil.",
      },
      {
        q: "WhatsApp sesli mesajları kendi başına çevirebilir mi?",
        a: "Hayır. WhatsApp yazılı mesajları çevirir ve bazı sesli mesajları aynı dilde yazıya dökebilir, ancak sesi çevirmez. Sesli mesajı ReplyLingo ile paylaşmak bu boşluğu doldurur.",
      },
    ],
    related: ["fiyatlandirma", "desteklenen-diller", G1],
  },
];
