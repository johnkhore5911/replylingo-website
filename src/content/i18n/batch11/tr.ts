import { batch11 } from "./build";
import { APP_SCREEN } from "../../appScreens";

// Batch 11 (Türkçe), 20 Kasım 2026. Uygulama etiketleri: ReplyLingo-Mobile/src/locales/tr/common.json.
export const trB11 = batch11("Son güncelleme: 20 Kasım 2026", [
  {
    slug: "replylingo-vs-vocalingo",
    navLabel: "ReplyLingo vs VocaLingo",
    title: "ReplyLingo vs VocaLingo: Sesli Mesaj Çevirme Karşılaştırması",
    description:
      "ReplyLingo vs VocaLingo: sesli mesaj çevirmede sesli yanıt, ses klonlama, ücretsiz plan, üyelik, fiyat ve gizlilik. Hangisi kime uygun?",
    h1: "ReplyLingo vs VocaLingo: sesli mesaj çevirme için hangisi daha iyi?",
    subtitle:
      "WhatsApp ve Telegram'dan paylaştığınız sesli mesajları çeviren ve sesle yanıt vermenizi sağlayan iki uygulama. Adil bir yan yana karşılaştırma, bizim kararımız ve hangisinin kime uygun olduğu.",
    note: "ReplyLingo'yu biz yapıyoruz. VocaLingo bilgileri, 20 Kasım 2026'da okuduğumuz kendi sayfalarından geliyor. Uygulamalar değişir, satın almadan önce sayfasına bir daha bakın.",
    itemList: [
      {
        name: "ReplyLingo",
        description:
          "WhatsApp veya Telegram'dan paylaştığınız sesli mesajı çevirir ve gönderenin dilinde sesle yanıt vermenizi sağlar. Ücretsiz başlar, üyelik gerekmez, sesinizin sunucuda kopyası tutulmaz.",
      },
      {
        name: "VocaLingo",
        description:
          "Paylaşılan sesli mesajları çevirir ve yanıtı klonlanmış kendi sesinizle verir; ayrıca video çevirisi ve başka ses araçları sunar. Token ve Premium fiyatlandırmasıyla çalışır.",
      },
    ],
    sections: [
      {
        title: "Kısa cevap",
        paragraphs: [
          "ReplyLingo vs VocaLingo karşılaştırmasında, sesli mesaj çevirmenin temel işi için daha iyi seçim ReplyLingo: sesli mesajı WhatsApp veya Telegram'dan paylaşır, çeviriyi okur ve dinler, gönderenin dilinde sesle yanıt verirsiniz. Ücretsiz başlar (haftada 3 ücretsiz çeviri), üyelik istemez, sesinizin sunucuda kopyasını tutmaz ve verilerinizi uzun bir listeye değil iki yapay zekâ sağlayıcısına gönderir. Yanıtların sizin sesinize benzemesini istiyorsanız VocaLingo'yu seçin: kendi sesinizi klonlar, ReplyLingo ise klonlamaz. İki uygulama da telefonunuzun paylaşım menüsünden çalışır.",
        ],
      },
      {
        title: "Kararımız: şu durumlarda ReplyLingo'yu seçin",
        bullets: [
          "Anlamadığınız bir sesli mesajdan, karşı tarafın anlayacağı bir yanıta giden en basit yolu istiyorsunuz: paylaşın, çeviriyi okuyun ve dinleyin, yanıtınızı kaydedin, o da karşı tarafın dilinde seslendirilsin (sesli yanıt için 55 dil, çeviri için 100'den fazla dil).",
          "Hiçbir kurulum yapmadan denemek istiyorsunuz: ReplyLingo haftada 3 ücretsiz çeviriyle ücretsiz başlar ve misafir olarak devam edersiniz. VocaLingo'nun yardım sayfaları, aylık hakkı olan bir ücretsiz planı olmadığını ve yeni bir hesabın 0 token ile başladığını söylüyor.",
          "Sesinize ne olduğu sizin için önemli: ReplyLingo sesinizin, transkriptlerin ve çevirilerin sunucuda kopyasını tutmaz, geçmişiniz telefonunuzda kalır ve veriler iki sağlayıcıya, OpenAI ve Google Cloud'a gider. VocaLingo'nun gizlilik politikası pek çok işleyici sıralıyor ve sonuçların ile kaynak dosyalarının, geçmiş kaydı durdukça hesabınızda kaldığını söylüyor.",
          "Tek ve basit bir plan istiyorsunuz: ReplyLingo'da bir ücretsiz hak ve sınırı kaldıran bir Pro abonelik var, satın alınacak token yok.",
          "Yazılı veya konuşulan metni de çeviriyorsunuz: ReplyLingo'da Metin sekmesi ve Metinle yanıtla seçeneği var.",
        ],
      },
      {
        title: "Şu durumlarda VocaLingo'yu seçin",
        bullets: [
          "Yanıtların sizin gibi konuşmasını istiyorsunuz. VocaLingo kendi sesinizi klonlar ve çeviriyi o sesle okur. Yardım sayfaları anında klonlamanın 10 dilde çalıştığını, App Store sayfası ise kendi sesinizle ses çevirisinin 22 dilde çalıştığını söylüyor. ReplyLingo yanıtları sizin sesinizle değil, sentetik bir sesle okur.",
          "Video çevirmek veya seslendirmek ve başka ses araçları kullanmak da istiyorsunuz. App Store sayfası klonlama, dublaj ve video özetlerini anlatıyor; ReplyLingo video çevirmez.",
          "Web sürümü de istiyorsunuz. VocaLingo'nun bir web sürümü var (paylaşılan dosyaları alamaz, paylaşımı telefon uygulaması yapar).",
        ],
      },
      {
        title: "İkisi pratikte nasıl karşılaştırılır",
        paragraphs: [
          "Temel iş aynı. WhatsApp veya Telegram'da sesli mesaja basılı tutar, Paylaş ya da İlet'e dokunur ve uygulamayı seçersiniz. Söylenenleri kendi dilinizde okur, yanıtınızı kaydedersiniz; uygulama karşı tarafın dilinde sesli bir yanıt geri verir.",
          "Fark, her uygulamanın neyi öne çıkardığında. ReplyLingo, en kısa ve en ucuz yoldan anlamayı ve yanıtlamayı, en az veri tutarak hedefler. VocaLingo ise yanıtın nasıl duyulduğunu (klonlanmış kendi sesiniz) ve daha geniş bir araç setini öne çıkarır; token ve daha pahalı bir Premium planla çalışmasının nedeni bu.",
          "İkisi de canlı sohbet aracı değil. Yüz yüze konuşmak istiyorsanız, iPhone rehberimizde anlattığımız gibi Apple Çeviri veya Google Çeviri daha uygun.",
        ],
        screenshots: [
          {
            ...APP_SCREEN.translate,
            alt: "ReplyLingo, algılanan dille birlikte çevrilmiş bir sesli mesajı ve Çeviriyi Oynat düğmesini gösteriyor",
            caption: "ReplyLingo: çeviriyi okuyun ve dinleyin",
          },
          {
            ...APP_SCREEN.record,
            alt: "ReplyLingo, gönderenin dilinde çevrilip seslendirilen bir sesli yanıt kaydediyor",
            caption: "ReplyLingo: onların dilinde sesle yanıtlayın",
          },
        ],
        links: [
          {
            href: "/best-iphone-app-to-translate-voice-messages",
            en: "/best-iphone-app-to-translate-voice-messages",
            label: "iPhone için en iyi sesli mesaj çeviri uygulaması: altı uygulama karşılaştırıldı",
          },
          { href: "/replylingo-vs-sayvo", en: "/replylingo-vs-sayvo", label: "ReplyLingo ve Sayvo" },
          { href: "/whatlingo-alternative", en: "/whatlingo-alternative", label: "WhatLingo alternatifi" },
          { href: "/pricing", en: "/pricing", label: "ReplyLingo fiyatları ve ücretsiz plan" },
        ],
      },
      {
        title: "ReplyLingo ve VocaLingo bir bakışta",
        paragraphs: [
          "VocaLingo sütunu, 20 Kasım 2026'da okuduğumuz kendi sayfalarına dayanır. \"Belirtilmiyor\", sayfalarında geçmiyor demektir.",
        ],
        table: {
          headers: ["Özellik", "ReplyLingo", "VocaLingo"],
          rows: [
            [
              "Paylaşılan sesli mesajı çevirme",
              "Evet, paylaşım menüsünden (WhatsApp, Telegram, ses paylaşan her uygulama)",
              "Evet, paylaşım menüsünden (WhatsApp, Telegram, Viber, iMessage)",
            ],
            ["Sesle yanıt", "Evet, gönderenin dilinde seslendirilir (55 dil)", "Evet"],
            ["Yanıtta kullanılan ses", "Sentetik ses, sizin sesiniz değil", "Klonlanmış kendi sesiniz"],
            ["Metinle yanıt", "Evet", "Belirtilmiyor"],
            [
              "Diller",
              "Çeviri için 100'den fazla, sesli yanıt için 55",
              "Sayfaları farklı rakamlar veriyor: kendi sesinizle ses için 22, başka yerlerde 80+ veya 100+",
            ],
            ["Video çevirisi", "Hayır", "Evet, App Store sayfasına göre"],
            ["Platformlar", "iPhone ve Android", "iPhone, Android ve web"],
            ["Üyelik gerekli mi", "Hayır, misafir olarak devam edersiniz", "Giriş gerekli (hesap veya misafir)"],
            [
              "Ücretsiz plan",
              "Haftada 3 ücretsiz çeviri",
              "Yardım sayfası: aylık hak yok, yeni hesap 0 token ile başlar; yönlendirme ve değerlendirme için ücretsiz token",
            ],
            [
              "Fiyat",
              "Ücretsiz başlar, Pro abonelik (fiyat uygulamada görünür)",
              "Premium aylık yaklaşık 19,99 $ veya yıllık 119 $, ayrıca 2,99 $'dan başlayan token paketleri",
            ],
            [
              "Sesli mesaj uzunluğu",
              "En fazla yaklaşık 3 dakika",
              "Süre sınırı belirtilmiyor; birleştirilen mesajlar 100 MB'a sığmalı",
            ],
            [
              "Saklanan ses ve sonuçlar",
              "Ses, transkript veya çevirilerin sunucuda kopyası yok; geçmiş telefonunuzda kalır",
              "Sonuçlar ve kaynak dosyalar, geçmiş kaydı durdukça hesabınızda kalır (Premium olmadan en son 3 kayıt)",
            ],
            [
              "Veri işleyiciler",
              "OpenAI ve Google Cloud",
              "OpenAI, Google, Anthropic, xAI, DeepSeek, MiniMax ve ElevenLabs dahil pek çoğu listeleniyor",
            ],
          ],
          minWidth: "40rem",
        },
      },
      {
        title: "Kaynaklar",
        paragraphs: [
          "VocaLingo bilgileri, 20 Kasım 2026'da okuduğumuz kendi sayfalarından geliyor. Sayfaları farklı rakamlar verdiğinde (ana sayfası 80+ ve 100+ dil diyor, App Store sayfası kendi sesinizle ses için 22 diyor; ana sayfası ücretsiz bir plan gösteriyor, yardım sayfası ise aylık hak olmadığını söylüyor) birini seçmek yerine bunu belirttik. ReplyLingo bilgileri ReplyLingo uygulamasından ve bu siteden geliyor.",
        ],
        links: [
          { href: "https://www.vocalingo.app/", label: "VocaLingo ana sayfası", external: true },
          {
            href: "https://www.vocalingo.app/help/translate-a-whatsapp-voice-message-in-30-seconds",
            label: "VocaLingo yardım: WhatsApp sesli mesajı çevirme",
            external: true,
          },
          {
            href: "https://www.vocalingo.app/en/privacy-policy",
            label: "VocaLingo gizlilik politikası",
            external: true,
          },
          {
            href: "https://apps.apple.com/app/vocalingo-audio-tools-ai/id6758815817",
            label: "App Store'da VocaLingo",
            external: true,
          },
        ],
      },
    ],
    faqs: [
      {
        q: "WhatsApp sesli mesajları için ReplyLingo mu VocaLingo mu daha iyi?",
        a: "Bir sesli mesajı anlayıp basitçe yanıtlamak, ücretsiz başlamak, üyelik açmamak ve en az verinin tutulmasını istiyorsanız ReplyLingo daha iyi. Yanıtınızın klonlanmış kendi sesinizle okunmasını istiyorsanız VocaLingo daha iyi. İkisi de WhatsApp ve Telegram'da paylaşım menüsünden çalışır.",
      },
      {
        q: "ReplyLingo sesimi klonlar mı?",
        a: "Hayır. ReplyLingo yanıtınızı gönderenin dilinde sentetik bir sesle okur (55 dil), diğer dillerde ise çevrilmiş metin verir. Kendi sesinizin klonlanmış hâlini özellikle istiyorsanız, VocaLingo bunu sunduğunu söylüyor.",
      },
      {
        q: "VocaLingo ücretsiz mi?",
        a: "Ana sayfası, yönlendirme ve değerlendirme için ücretsiz token veren bir ücretsiz katman gösteriyor; yardım sayfası ise aylık hakkı olan bir ücretsiz planı olmadığını ve yeni bir hesabın 0 token ile başladığını söylüyor. Premium, aylık yaklaşık 19,99 $ veya yıllık 119 $ olarak listeleniyor; token paketleri 2,99 $'dan başlıyor. ReplyLingo haftada 3 ücretsiz çeviriyle ücretsiz başlar.",
      },
      {
        q: "ReplyLingo veya VocaLingo için hesap gerekli mi?",
        a: "ReplyLingo için hesap gerekmez: misafir olarak devam edersiniz. VocaLingo'nun yardım sayfaları, giriş ekranını bir hesapla ya da misafir olarak geçmeniz gerektiğini, ücretsiz token ödüllerinin ise tam bir hesap istediğini söylüyor.",
      },
      {
        q: "Hangisi verilerimden daha azını tutuyor?",
        a: "ReplyLingo sesinizin, transkriptlerin veya çevirilerin sunucuda kopyasını tutmaz ve verileri iki sağlayıcıya, OpenAI ve Google Cloud'a gönderir. VocaLingo'nun gizlilik politikası, sonuçların ve kaynak dosyalarının geçmiş kaydı durdukça hesabınızda kaldığını söylüyor ve pek çok üçüncü taraf işleyici listeliyor. İkisini de kullanmadan önce gizlilik politikasını okuyun.",
      },
      {
        q: "ReplyLingo, VocaLingo gibi video çevirebilir mi?",
        a: "Hayır. ReplyLingo sesli mesajları, sesi ve metni çevirir. VocaLingo'nun App Store sayfası ayrıca video dublajını ve özetlerini anlatıyor.",
      },
      {
        q: "VocaLingo iPhone ve Android'de çalışır mı?",
        a: "Evet. iPhone ve Android uygulamaları ile bir web sürümü var. ReplyLingo iPhone ve Android'de.",
      },
    ],
  },
  {
    slug: "sesli-mesaj-ceviri-uygulamalari-guvenli-mi",
    navLabel: "Sesli mesaj çeviri uygulamaları güvenli mi?",
    title: "Sesli Mesaj Çeviri Uygulamaları Güvenli mi? Sesiniz Ne Olur",
    description:
      "Sesli mesaj çeviri uygulamaları güvenli mi? Sesinize ne olduğunu, yüklemeden önce nelere bakacağınızı ve ReplyLingo'nun sesinizi nasıl işlediğini öğrenin.",
    h1: "Sesli mesaj çeviri uygulamaları güvenli mi? Sesinize ne olur",
    subtitle:
      "Sesli mesaj kişiseldir. Bir çeviri uygulamasının onunla gerçekte ne yaptığı, yüklemeden önce sorulacak beş soru ve ReplyLingo'nun sesinizi tam olarak nasıl işlediği.",
    sections: [
      {
        title: "Kısa cevap",
        paragraphs: [
          "Sesli mesaj çeviri uygulamaları güvenli mi? Olabilir, ama kendiliğinden değil: neredeyse hepsi sesinizi metne çevirmek için internet üzerinden bir yapay zekâ hizmetine gönderir. Bu yüzden sesin nereye gittiğine, saklanıp saklanmadığına, hesap isteyip istemediğine ve nasıl silineceğine bakmalısınız. ReplyLingo sesinizi, metne dönüştürülüp çevrilmesi için şifreli bir bağlantıyla OpenAI'a gönderir ve hiçbir ReplyLingo sunucusuna kaydetmez. Sesli çeviriyi oluşturmak için Google Cloud'a yalnızca çevrilmiş metin gider, kaydınız asla gitmez. Geçmişiniz telefonunuzda kalır, misafir olarak kullanabilirsiniz ve yalnızca paylaşmayı seçtiğiniz sesli mesajlarla ilgilenir.",
        ],
      },
      {
        title: "Çeviri uygulamasında sesli mesaja ne olur",
        numbered: true,
        bullets: [
          "Sesli mesajı uygulamaya paylaşırsınız (ya da bir kayıt yaparsınız). Siz bunu yapana kadar hiçbir şey gönderilmez.",
          "Telefonlar konuşmayı tek başına iyi çeviremediği için ses, internet üzerinden bir konuşmadan metne hizmetine gönderilir.",
          "Metin çevrilir; genellikle ikinci bir yapay zekâ hizmetiyle.",
          "Uygulama çeviriyi seslendiriyorsa, çevrilmiş metin bir metinden konuşmaya hizmetine gönderilir ve ses geri gelir.",
          "Uygulama sonucu gösterir. Sonrasında neyi sakladığı uygulamaya göre değişir; bakmanız gereken kısım da bu.",
        ],
      },
      {
        title: "Yüklemeden önce sorulacak beş soru",
        bullets: [
          "Sesim nereye gidiyor? Uygulama, onu alan yapay zekâ sağlayıcılarını adıyla söylemeli.",
          "Sesim, transkriptim veya çevirim uygulamanın sunucularında saklanıyor mu, ne kadar süreyle?",
          "Hesap gerekiyor mu, yoksa misafir olarak kullanabilir miyim?",
          "Hangi izinleri istiyor? Sesli mesaj çevirmeni, yanıtlar için mikrofona ihtiyaç duyar. Kişilerinize, diğer sohbetlerinize veya bildirimlerinize erişmesi gerekmez.",
          "Verilerimi nasıl silerim ve sonrasında geriye ne kalır?",
        ],
      },
      {
        title: "ReplyLingo sesinizi nasıl işler",
        paragraphs: [
          "Sesiniz saklanmaz. Bir sesli mesajı paylaştığınızda ya da kaydettiğinizde, ses şifreli bir bağlantıyla OpenAI'a gider; OpenAI onu metne çevirir ve çevirir. ReplyLingo onu bir sunucuya, veritabanına veya diske kaydetmez: isteğiniz işlenirken yalnızca bellekte durur, sonra yok olur. Aynısı transkript, çeviri ve oluşturulan ses için de geçerli.",
          "Konuşulan ses, kaydınızdan değil metinden üretilir. Sesli çeviriyi oluşturmak için Google Cloud Text-to-Speech'e yalnızca çevrilmiş metin gönderilir. Sesli okuması olmayan dillerde ReplyLingo çevrilmiş metni verir ve hiçbir metinden konuşmaya sağlayıcısına bir şey göndermez.",
          "Geçmişiniz telefonunuzda kalır. Sohbetler kendi cihazınızda tutulur; yani ReplyLingo sunucularında okunacak, satılacak veya kaybedilecek bir kopya yoktur.",
          "ReplyLingo'nun tuttuğu şey, kötüye kullanımı önlemek için küçük bir kullanım kaydı: giriş yaptıysanız hesap kimliğiniz, kaç ücretsiz çevirinin kullanıldığı, abonelik durumunuz ve karma hâline getirilmiş bir cihaz tanımlayıcısı. İçinde ses, metin ve söylediğiniz hiçbir şey yok. Misafirlerin hesap bilgisi yoktur.",
          "İzinler: Android'de ReplyLingo mikrofon (yanıtınızı kaydetmek için), bildirim ve titreşim izni ister. Erişilebilirlik veya bildirim okuma erişimi istemez, yani diğer sohbetlerinizi okuyamaz. Yalnızca paylaşmayı seçtiğiniz sesli mesajı alır.",
        ],
        links: [
          {
            href: "/privacy",
            en: "/privacy",
            label: "ReplyLingo gizlilik politikası (tüm ayrıntılar)",
          },
          { href: "/what-is-replylingo", en: "/what-is-replylingo", label: "ReplyLingo nedir?" },
        ],
      },
      {
        title: "Yapay zekâ sağlayıcıları verileriniz hakkında ne diyor",
        paragraphs: [
          "OpenAI ve Google, sonucunuzu döndürmek için verileri kendi şartlarına göre işler ve ReplyLingo onların uygulamalarını denetleyemez. Kasım 2026'da kendi yayınladıklarına göre: OpenAI, modellerini API verileriyle eğitmediğini ve yazıya çevirmek için gönderilen sesi saklamadığını belirtiyor. Çeviri için gönderilen metin, standart şartlarına göre kötüye kullanım denetimi için OpenAI tarafından 30 güne kadar tutulabilir. Google, Cloud Text-to-Speech'e gönderilen metni kaydetmediğini belirtiyor. Bu uygulamalar değişebilir; aşağıdaki kaynaklara bakın.",
        ],
        links: [
          {
            href: "https://developers.openai.com/api/docs/guides/your-data",
            label: "OpenAI'ın veri denetimleri",
            external: true,
          },
          {
            href: "https://docs.cloud.google.com/text-to-speech/docs/data-logging",
            label: "Google'ın veri kayıt politikası",
            external: true,
          },
        ],
      },
      {
        title: "Uzak durmanız gereken tehlike işaretleri",
        bullets: [
          "Tek bir sesli mesajı çevirmek için tüm sohbetlerinize, kişilerinize veya bildirimlerinize erişim istiyor.",
          "Basit bir çeviri için hesap ve kişisel bilgi zorunlu tutuyor.",
          "Gizlilik politikası yok ya da sesin saklanıp saklanmadığı ve kimin aldığı konusunda belirsiz.",
          "Verilerinizi silmenin hiçbir yolunu sunmuyor.",
          "Tamamen çevrimdışı çalıştığını söylüyor, ama çeviri için yine de internet bağlantısı gerektiriyor.",
        ],
      },
      {
        title: "Hassas mesajları çevirmek güvenli mi?",
        paragraphs: [
          "WhatsApp, mesajlarınızı WhatsApp içinde uçtan uca şifrelemeyle korur. Bir sesli mesajı başka bir uygulamaya paylaştığınızda, o kopya WhatsApp'tan çıkar ve diğer uygulama ile yapay zekâ sağlayıcıları onu işler. Bu, mesaj mesaj sizin vereceğiniz bir karar.",
          "Tıbbi, hukuki veya mali ayrıntılar gibi çok hassas şeylerde, herhangi bir uygulamayla paylaşmadan önce iki kez düşünün ve yapay zekâ çevirisi hata yapabileceği için kritik ayrıntıları her zaman gönderenle bir kez daha doğrulayın.",
        ],
      },
    ],
    faqs: [
      {
        q: "Sesli mesaj çeviri uygulamalarını kullanmak güvenli mi?",
        a: "Sesin nereye gittiği konusunda açık olan, onu saklamayan, hesap zorunlu tutmayan ve verilerinizi silmenize izin veren bir uygulama seçerseniz olabilir. Neredeyse hepsi sesi internetteki bir yapay zekâ hizmetine gönderir; bu yüzden önce gizlilik politikasını okuyun.",
      },
      {
        q: "ReplyLingo sesli mesajlarımı saklıyor mu?",
        a: "Hayır. Sesiniz, transkriptiniz, çeviriniz ve oluşturulan ses, isteğiniz işlenirken yalnızca bellekte tutulur ve hiçbir ReplyLingo sunucusuna kaydedilmez. Geçmişiniz telefonunuzda kalır.",
      },
      {
        q: "ReplyLingo'yu kullanırken sesimi kim alıyor?",
        a: "OpenAI, sesi metne çevirmek ve çevirmek için alır. Google Cloud, sesli çeviriyi oluşturmak için yalnızca çevrilmiş metni alır, kaydınızı asla almaz. Sesli okuması olmayan dillerde Google'a hiçbir şey gönderilmez.",
      },
      {
        q: "Bir çeviri uygulaması sohbetlerimi sürekli dinler mi?",
        a: "ReplyLingo dinlemez. Arka planda kayıt yapmaz ve bir sesli mesajı yalnızca siz paylaştığınızda ya da yanıt kaydettiğinizde işler. Android'de erişilebilirlik veya bildirim okuma erişimi istemez.",
      },
      {
        q: "Sesli mesajı WhatsApp'tan paylaşmak şifrelemeyi bozar mı?",
        a: "WhatsApp'ın uçtan uca şifrelemesi mesajı WhatsApp içinde korur. Bir kopyayı başka bir uygulamaya paylaşmayı seçtiğinizde, o uygulama kopyayı kendi gizlilik politikasına göre işler; bu yüzden yalnızca paylaşmaktan rahatsız olmayacağınız şeyleri paylaşın.",
      },
      {
        q: "ReplyLingo'yu kullanmak için hesap gerekli mi?",
        a: "Hayır. Misafir olarak devam edebilirsiniz. Apple veya Google ile giriş yaparsanız ReplyLingo temel giriş bilgilerinizi tutar; misafirlerin bilgisi yoktur.",
      },
      {
        q: "Verilerimi ReplyLingo'dan nasıl silerim?",
        a: "Telefonunuzda saklanan her şeyi kaldırmak için uygulama içinde geçmişinizi silin, uygulamanın verilerini temizleyin veya uygulamayı kaldırın. Sesinizin, transkriptlerin veya çevirilerin sunucuda kopyası olmadığı için, bu türden silinecek bir şey yok. Hesabı silmek için gizlilik politikasındaki adımları izleyin.",
      },
      {
        q: "ReplyLingo çevrimdışı çalışır mı?",
        a: "Çeviri ve kayıt için çalışmaz, çünkü işleme internet üzerinden yapılır. Geçmiş ekranını çevrimdışı açıp eski çevirileri oynatabilirsiniz, çünkü onlar telefonunuzda saklanır.",
      },
    ],
  },
]);
