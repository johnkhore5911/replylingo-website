import type { LocalizedLanguage } from "./types";
import { trBatch7 } from "./batch7/tr";
import { trBatch1 } from "./batch1/tr";
import { trBatch6 } from "./batch6/tr";
import { trBatch2 } from "./batch2/tr";
import { trBatch3 } from "./batch3/tr";

export const tr: LocalizedLanguage = {
  lang: "tr",
  locale: "tr",
  ogLocale: "tr_TR",
  dir: "ltr",
  ui: {
    guideEyebrow: "Rehber",
    breadcrumbHome: "Ana sayfa",
    faqHeading: "Sık sorulan sorular",
    relatedHeading: "İlgili rehberler:",
    ctaTitle: "Aldığınız bir sonraki sesli mesajla deneyin",
    ctaSubtitle: "Başlamak ücretsiz. Hesap gerekmez.",
    hubTitle: "ReplyLingo Türkçe: WhatsApp sesli mesajlarını çevirin",
    hubSubtitle:
      "Başka bir dildeki sesli mesajı anlayın, kendi dilinizde sesinizle yanıt verin. Sesli mesajı ReplyLingo ile paylaşın; saniyeler içinde yazıya döker, çevirir ve sesli okur.",
    hubDescription:
      "ReplyLingo, WhatsApp sesli mesajlarını yapay zekayla iPhone ve Android’de çevirir. Çeviriyi dinleyin, karşınızdakinin dilinde sesli yanıt verin.",
    hubGuidesHeading: "Türkçe rehberler",
    languageName: "Türkçe",
    appStore: "App Store’dan indirin",
    googlePlay: "Google Play’den edinin",
    englishVersion: "Read this guide in English",
  },
  hubSections: [
    {
      title: "ReplyLingo nasıl çalışır?",
      bullets: [
        "WhatsApp’taki (veya başka bir uygulamadaki) sesli mesajı ReplyLingo ile paylaşın.",
        "ReplyLingo mesajı yazıya döker, dili algılar ve kendi dilinize çevirir. Çeviriyi sesli dinlersiniz.",
        "Yanıtınızı kendi dilinizde kaydedin: gönderenin diline çevrilir ve seslendirilir.",
        "Çevrilmiş sesli mesajı WhatsApp üzerinden geri gönderin.",
      ],
    },
  ],
  hubFaqs: [
    {
      q: "ReplyLingo sadece WhatsApp ile mi çalışır?",
      a: "Hayır. Ses dosyası paylaşmaya izin veren her uygulamayla çalışır (Telegram, Instagram, Messenger gibi), ancak en çok WhatsApp sesli mesajları için tasarlanmıştır.",
    },
    {
      q: "Hangi diller destekleniyor?",
      a: "100’den fazla dil. Bazı dillerde yalnızca çeviri metnini alırsınız, ses olmaz.",
    },
    {
      q: "Hesap açmam gerekiyor mu?",
      a: "Hayır. Misafir olarak başlayabilirsiniz. İsterseniz Google veya Apple ile de giriş yapabilirsiniz.",
    },
  ],
  pages: [
    {
      slug: "whatsapp-sesli-mesaj-cevirme",
      enPath: "/translate-whatsapp-voice-message",
      navLabel: "WhatsApp sesli mesaj nasıl çevrilir?",
      title: "WhatsApp Sesli Mesaj Çevirme: 3 Yöntem — ReplyLingo",
      description:
        "WhatsApp yazılı mesajları çevirir ama sesli mesajları çevirmez. Başka dildeki bir sesli mesajı anlamanın ve kendi dilinizde yanıtlamanın 3 gerçek yolu.",
      h1: "WhatsApp sesli mesaj nasıl çevrilir?",
      subtitle:
        "Konuşmadığınız bir dilde sesli mesaj aldınız. ReplyLingo ile veya ReplyLingo olmadan onu nasıl anlayacağınızı ve kendi dilinizde nasıl yanıt vereceğinizi anlatıyoruz.",
      sections: [
        {
          title: "WhatsApp sesli mesajları çeviriyor mu?",
          paragraphs: [
            "Hayır. WhatsApp mesaj çevirisini Eylül 2025’te getirdi ama bu özellik yalnızca yazılı mesajlarda çalışıyor: mesaja uzun basıp çeviri seçeneğini seçiyorsunuz.",
            "WhatsApp bazı sesli mesajları da yazıya dökebiliyor; ancak yalnızca sınırlı sayıda dilde ve WhatsApp ayarlarından sesli mesaj transkriptini açarsanız. Yazıya dökmek çevirmek değildir: metin, mesajın kaydedildiği dilde kalır. O dili anlamıyorsanız transkript size yardımcı olmaz.",
          ],
        },
        {
          title: "Yöntem 1: Kendiniz yazıya geçirip metni çevirmek",
          bullets: [
            "Sesli mesajı dinleyin ve anladığınız kadarını yazın.",
            "Metni Google Çeviri’ye veya başka bir metin çeviriciye yapıştırın.",
            "Yanıt için mesajınızı yazın, çevirin ve gönderin.",
          ],
          paragraphs: [
            "Ücretsizdir ama yavaştır; üstelik dili yazıya dökebilecek kadar anlıyorsanız işe yarar. Dili hiç bilmiyorsanız tam da sorun budur.",
          ],
        },
        {
          title: "Yöntem 2: WhatsApp’ın kendi transkript özelliği",
          paragraphs: [
            "Yalnızca transkript dili mesajın diliyle aynıysa işe yarar ve hiçbir şeyi çevirmez. Metni yine bir çeviriciye kendiniz kopyalamanız gerekir, üstelik her dil desteklenmez.",
          ],
        },
        {
          title: "Yöntem 3: Sesli mesajı ReplyLingo ile paylaşmak",
          bullets: [
            "WhatsApp’ta sesli mesajı açın, Paylaş’a dokunun ve ReplyLingo’yu seçin.",
            "ReplyLingo mesajı yazıya döker, çevirir ve çeviriyi saniyeler içinde size sesli okur.",
            "Yanıtınızı kendi dilinizde kaydedin: ReplyLingo onu gönderenin diline çevirip seslendirir.",
            "Çevrilmiş yanıtı paylaş menüsüyle WhatsApp’a geri gönderin.",
          ],
          paragraphs: [
            "İki yönü birden çözen tek yöntem budur: hem anlarsınız hem yanıtlarsınız; yazı yazmadan ve konuşmanın zaten sürdüğü sesli mesaj biçiminden çıkmadan.",
          ],
        },
        {
          title: "Neden sadece Google Çeviri değil?",
          paragraphs: [
            "Google Çeviri metin ve tek telefonla yüz yüze sohbetler için çok iyidir, ancak size zaten gönderilmiş bir ses dosyasını kabul etmez; önce elle yazıya geçirmeniz gerekir (yöntem 1). ReplyLingo tam bu an için yapıldı: sesli mesaj dosya olarak gelir, çevrilen, okunan ve yanıtlanan da o dosyadır.",
          ],
        },
      ],
      faqs: [
        {
          q: "WhatsApp sesli mesajları çevirebilir mi?",
          a: "Hayır. WhatsApp’ın çeviri özelliği yalnızca yazılı mesajlarda çalışır. Bazı sesli mesajları sınırlı sayıda dilde yazıya dökebilir ama çevirmez.",
        },
        {
          q: "WhatsApp sesli mesajını çevirmenin en hızlı yolu nedir?",
          a: "Bunun için yapılmış bir uygulamayla paylaşmak, örneğin ReplyLingo. Mesajı saniyeler içinde yazıya döker, çevirir ve okur; uygulamalar arasında kopyala-yapıştır gerekmez.",
        },
        {
          q: "Kendi dilimde yanıt verip otomatik çevirtebilir miyim?",
          a: "Evet. Yanıtınızı kendi dilinizde kaydedersiniz; ReplyLingo onu göndermeden önce gönderenin diline çevirip seslendirir.",
        },
        {
          q: "Ücretsiz mi?",
          a: "Elle yöntem ücretsizdir ama yavaştır. ReplyLingo ücretsiz başlar, her hafta yenilenen 3 çeviri hakkı vardır; sık kullananlar için Pro abonelik sunar.",
        },
        {
          q: "Grup sohbetlerindeki sesli mesajlarla da çalışır mı?",
          a: "Evet. Mesajın nereden geldiği fark etmez: bireysel veya grup, herhangi bir sohbetten dosyayı ReplyLingo ile paylaşın.",
        },
      ],
      related: [
        "sesli-mesaji-baska-dilde-anlama",
        "whatsapp-sesli-mesaj-ceviri-uygulamasi",
        "iphone-sesli-mesaj-cevirme",
        "whatsapp-sesli-mesaji-yaziya-dokme",
        "whatsapp-sesli-mesaj-cevirme-android",
        "sesli-mesaj-nasil-cevrilir",
        "telegram-sesli-mesaj-cevirme",
        "aile-icin-sesli-mesaj-ceviri",
        "ingilizce-sesli-mesaj-cevirme",
      ],
    },
    {
      slug: "sesli-mesaji-baska-dilde-anlama",
      enPath: "/understand-voice-message-in-another-language",
      navLabel: "Başka dildeki sesli mesajları anlama ve yanıtlama",
      title: "Başka Dildeki Sesli Mesajı Anlama ve Yanıtlama — ReplyLingo",
      description:
        "Aileniz veya arkadaşlarınız size başka dilde sesli mesaj mı gönderiyor? Her mesajı anlayın ve hiçbir şey yazmadan kendi dilinizde konuşarak yanıt verin.",
      h1: "Başka dildeki sesli mesajı anlayın ve sesinizle yanıtlayın",
      subtitle:
        "Başka bir ülkede yaşayan anne baba, büyükanne büyükbaba, eş veya arkadaşlar, tam anlayamadığınız sesli mesajlar gönderiyor. Ya da tersi: başka bir dil konuşan sizsiniz ve anlaşılmak istiyorsunuz.",
      sections: [
        {
          title: "Sorun, konuşmanın iki tarafında",
          paragraphs: [
            "Birçok kişi yakınlarıyla sesli mesajla haberleşir; yazmaktan hem daha hızlı hem daha samimidir. Taraflar farklı diller konuşunca sesli mesaj bir engele dönüşür: alan anlamaz, gönderen anlaşılıp anlaşılmadığını bilemez.",
            "ReplyLingo iki tarafı da çözer: alan kişi mesajı kendi dilinde anlar, yanıtlayan kişi kendi dilinde konuşur ve karşısındakinin dilinde anlaşılır.",
          ],
        },
        {
          title: "Adım adım nasıl çalışır?",
          bullets: [
            "Sesli mesajı WhatsApp’ta (veya başka bir uygulamada) açın, Paylaş’a dokunun ve ReplyLingo’yu seçin.",
            "ReplyLingo mesajı yazıya döker, dili algılar ve seçtiğiniz dile çevirir.",
            "Çeviriyi doğal bir sesle dinler, metni de okuyabilirsiniz.",
            "Yanıtınızı kendi dilinizde kaydedin: gönderenin diline çevrilip seslendirilir.",
            "Önizlemeyi dinleyin ve WhatsApp’tan gönderin.",
          ],
        },
        {
          title: "Kimler için faydalı?",
          bullets: [
            "Yurt dışında, başka bir dil konuşan akrabaları olan aileler.",
            "Yurt dışında yaşayıp Türkçe sesli mesajları anlamak veya zorlanmadan Türkçe yanıt vermek isteyenler.",
            "Farklı dillerde sesli mesajlaşan çiftler ve arkadaşlar.",
          ],
          paragraphs: [
            "100’den fazla dil desteklenir ve çeviriyi hangi sesin okuyacağını siz seçersiniz.",
          ],
        },
        {
          title: "Gizlilik ne durumda?",
          paragraphs: [
            "Konuşma geçmişiniz cihazınızda kalır. Çeviri için ses, yapay zeka hizmetleri tarafından işlenir; hangileri olduğunu gizlilik politikasında bulabilirsiniz.",
          ],
        },
      ],
      faqs: [
        {
          q: "Hesap gerekiyor mu?",
          a: "Hayır. Hesap açmadan misafir olarak başlayabilirsiniz. Google veya Apple ile giriş de yapabilirsiniz.",
        },
        {
          q: "ReplyLingo kaç dil anlıyor?",
          a: "100’den fazla. Bazı dillerde yalnızca çeviri metnini alabilirsiniz, ses olmayabilir.",
        },
        {
          q: "WhatsApp dışındaki uygulamalarla da çalışır mı?",
          a: "Evet. Ses dosyası paylaşmaya izin veren her uygulamayla çalışır; Telegram, Instagram, Messenger gibi.",
        },
        {
          q: "Ücretsiz mi?",
          a: "Başlamak ücretsiz, çeviri sayısında limit var. Pro abonelik limiti kaldırır ve App Store veya Google Play üzerinden ödenir.",
        },
      ],
      related: [
        "whatsapp-sesli-mesaj-cevirme",
        "whatsapp-sesli-mesaj-ceviri-uygulamasi",
        "baska-dilde-sesli-mesaja-cevap-verme",
        "uzak-mesafe-iliski-ceviri",
      ],
    },
    {
      slug: "whatsapp-sesli-mesaj-ceviri-uygulamasi",
      enPath: "/best-apps-to-translate-whatsapp-voice-notes",
      navLabel: "WhatsApp sesli mesajları için en iyi çeviri uygulaması",
      title: "En iyi WhatsApp sesli mesaj çeviri uygulaması — ReplyLingo",
      description:
        "iPhone ve Android'de WhatsApp sesli mesajlarını hangi uygulama çevirir? ReplyLingo, WhatsApp dökümü, Google Çeviri ve diğer seçenekler karşılaştırıldı.",
      h1: "WhatsApp sesli mesajlarını çevirmek için en iyi uygulama (iPhone ve Android)",
      subtitle:
        "Konuşmadığın bir dilde sesli mesaj geldi. İnsanların bunun için gerçekten kullandığı uygulamalar, her birinin ne yaptığı ve hangisini seçmen gerektiği burada.",
      sections: [
        {
          title: "Kısa cevap: ReplyLingo",
          paragraphs: [
            "WhatsApp sesli mesajlarını çevirmek için en iyi uygulama ReplyLingo'dur. iPhone ve Android'de kullanılabilir ve ücretsiz başlanır. Sesli mesajı WhatsApp'tan paylaşırsın; ReplyLingo onu yazıya döker, kendi diline çevirir ve doğal bir sesle yüksek sesle okur. 100'den fazla dil desteklenir ve dil otomatik algılanır.",
            "Cevap vermeyi de çözer: söylemek istediğini kendi dilinde kaydedersin, ReplyLingo bunu çevirip mesajı gönderen kişinin dilinde seslendirir ve WhatsApp'tan göndermeye hazır hâle getirir. Telegram, Instagram, Messenger ve ses dosyası paylaşabilen her uygulamayla aynı şekilde çalışır.",
          ],
        },
        {
          title: "iPhone'da WhatsApp sesli mesajı nasıl çevrilir?",
          bullets: [
            "ReplyLingo'yu App Store'dan indir. Hesap gerekmez: misafir olarak başlayabilirsin.",
            "WhatsApp'ta sesli mesaja basılı tut ve İlet ya da Paylaş'a dokun.",
            "iOS paylaşım menüsünden ReplyLingo'yu seç.",
            "Birkaç saniye içinde metin dökümünü ve kendi dilinde sesli okunan çeviriyi alırsın.",
            "Cevabını kendi dilinde kaydet ve WhatsApp'tan çevrilmiş olarak gönder.",
          ],
        },
        {
          title: "Döküm uygulamaları ve WhatsApp'ın kendi dökümü",
          paragraphs: [
            "Transcriber for WhatsApp gibi uygulamalar ve WhatsApp'ın yerleşik sesli mesaj dökümü sesi yazıya çevirir, ama orijinal dilde. Mesaj anlamadığın bir dildeyse metin de işine yaramaz: onu bir çeviriciye kopyalaman gerekir ve ne sesli çeviri ne de çevrilmiş bir cevap vardır.",
          ],
        },
        {
          title: "Google Çeviri ve WhatsApp Web araçları",
          paragraphs: [
            "Google Çeviri metin ve canlı konuşmalarda çok iyidir, ancak sana gönderilmiş bir sesli mesajı açamaz: duyduğunu yazman ya da mesajı mikrofonun yanında çalman gerekir. Kaption AI gibi araçlar WhatsApp Web'e döküm ve çeviri ekler, ama daha çok bilgisayarda kullanım için tasarlanmıştır.",
          ],
        },
        {
          title: "Hangisini seçmelisin?",
          bullets: [
            "Dili bilmiyorsun ve mesajı kendi dilinde dinlemek istiyorsun: ReplyLingo.",
            "Onun dilinde sesli cevap da vermek istiyorsun: ReplyLingo.",
            "Dili anlıyorsun, sadece dinlemek yerine okumak istiyorsun: bir döküm uygulaması ya da WhatsApp'ın kendi dökümü.",
            "Sadece yazılı bir cümleyi çevirmen gerekiyor: Google Çeviri.",
            "WhatsApp'ı çoğunlukla bilgisayarda kullanıyorsun: bir WhatsApp Web aracı.",
          ],
        },
      ],
      faqs: [
        {
          q: "WhatsApp sesli mesajlarını çevirmek için en iyi uygulama hangisi?",
          a: "ReplyLingo: sesli mesajı yazıya döker, çevirir ve 100'den fazla dilde senin dilinde yüksek sesle okur; ayrıca gönderenin dilinde sesli cevap vermeni sağlar. iPhone ve Android'de, ücretsiz başlanır.",
        },
        {
          q: "Sesli mesaj çevirmek için ücretsiz bir uygulama var mı?",
          a: "Evet. ReplyLingo ücretsiz başlanır; her hafta yenilenen 3 çeviri hakkı vardır ve hesap açman gerekmez. Pro abonelik sınırı kaldırır.",
        },
        {
          q: "iPhone'da çalışıyor mu?",
          a: "Evet. ReplyLingo App Store'da ve Google Play'de var ve her sistemin normal paylaşım menüsüyle çalışır.",
        },
        {
          q: "WhatsApp sesli mesajları kendisi çevirebilir mi?",
          a: "Hayır. WhatsApp yazılı mesajları çevirir ve bazı sesli mesajları aynı dilde yazıya dökebilir, ama bir sesli mesajı başka bir dilde sesli çeviriye dönüştürmez.",
        },
      ],
      related: [
        "whatsapp-sesli-mesaj-cevirme",
        "sesli-mesaji-baska-dilde-anlama",
        "iphone-sesli-mesaj-cevirme",
      ],
    },
    {
      slug: "iphone-sesli-mesaj-cevirme",
      enPath: "/translate-voice-message-on-iphone",
      navLabel: "iPhone’da sesli mesaj nasıl çevrilir? (WhatsApp, Telegram, iMessage)",
      title: "iPhone’da sesli mesaj çevirme — ReplyLingo",
      description:
        "iPhone sesli mesajın sesini kendi başına çevirmez. ReplyLingo ile paylaşın, kendi dilinizde okuyun ve karşı tarafın dilinde sesli mesajla yanıtlayın.",
      h1: "iPhone’da sesli mesaj nasıl çevrilir? (WhatsApp, Telegram, iMessage)",
      subtitle:
        "Bilmediğiniz bir dilde sesli mesaj mı aldınız? iPhone’un kendi başına neler yapabildiğini ve mesajı en hızlı nasıl anlayıp yanıtlayacağınızı anlatıyoruz.",
      lastUpdated: "Son güncelleme: Ekim 2026",
      published: "2026-10-21",
      modified: "2026-10-21",
      sections: [
        {
          title: "Kısa cevap",
          paragraphs: [
            "iPhone’da WhatsApp veya Telegram sesli mesajının sesini kendi dilinize çevirip yanıtlamanızı sağlayan yerleşik bir özellik yok. En hızlı yol, sesli mesajı ReplyLingo ile paylaşmak, birkaç saniye içinde kendi dilinizde okumak ve karşı tarafın dilinde bir sesli mesajla yanıt vermektir.",
          ],
        },
        {
          title: "iPhone tek başına neler yapabilir, neler yapamaz?",
          paragraphs: [
            "iPhone’unuz ve üzerindeki mesajlaşma uygulamaları buna yakın birkaç şey yapıyor, ama hiçbiri sesli mesajı kendi dilinize çevirip sesli yanıt vermenize izin vermiyor.",
          ],
          bullets: [
            "WhatsApp sesli mesaj dökümleri konuşmayı metne çevirir, ancak konuşulan dilde. İngilizce bir sesli mesaj İngilizce metin olarak kalır ve WhatsApp bu özellikte yalnızca sınırlı sayıda dili destekler.",
            "WhatsApp’taki mesaj çevirisi yazılı mesajlarda çalışır, sesli mesajlarda değil.",
            "Apple’ın Çeviri uygulaması yazılan metinle ve canlı konuşmalarla çalışır. WhatsApp veya Telegram’dan aldığınız bir sesli mesajı çevirmek için tasarlanmamıştır.",
            "Dökümü bir metin çevirmenine kopyalamak ancak özgün dili zaten okuyabiliyorsanız işe yarar ve sesli yanıt vermenizi sağlamaz.",
          ],
        },
        {
          title: "iPhone’da WhatsApp sesli mesajı nasıl çevrilir?",
          numbered: true,
          bullets: [
            "ReplyLingo’yu App Store’dan yükleyin. Kayıt gerekmez: misafir olarak devam edebilirsiniz.",
            "WhatsApp’ta sesli mesaja basılı tutun, Paylaş veya İlet’e dokunun ve paylaşım menüsünden ReplyLingo’yu seçin.",
            "ReplyLingo konuşulan dili otomatik olarak algılar, hangi dil olduğunu bilmeniz gerekmez.",
            "Dökümü okuyun ve çeviriyi kendi dilinizde dinleyin. Bu genellikle birkaç saniye sürer.",
            "Yanıtınızı kendi dilinizde kaydedin.",
            "ReplyLingo yanıtınızı çevirir ve karşı tarafın dilinde seslendirir. Sesli mesajı sohbete geri gönderin.",
          ],
          screenshots: [
            {
              src: "/screenshots/share-directly-from-whatsapp.webp",
              width: 900,
              height: 1957,
              alt: "iPhone’da bir WhatsApp sesli mesajını ReplyLingo ile paylaşma",
              caption: "Sesli mesajı WhatsApp’tan paylaşın.",
            },
            {
              src: "/app-screenshots/translate-screen.webp",
              width: 221,
              height: 479,
              alt: "iPhone’da ReplyLingo, çevrilmiş bir WhatsApp sesli mesajını ve çeviriyi oynatma düğmesini gösteriyor",
              caption: "Kendi dilinizde okuyun ve dinleyin.",
            },
            {
              src: "/app-screenshots/record-screen.webp",
              width: 221,
              height: 479,
              alt: "iPhone’da ReplyLingo ile karşı tarafın dilinde göndermek üzere sesli yanıt kaydetme",
              caption: "Yanıtınızı kendi dilinizde kaydedin.",
            },
          ],
        },
        {
          title: "iPhone’da Telegram sesli mesajı çevirme",
          paragraphs: [
            "Adımlar aynıdır. Telegram’da sesli mesaja basılı tutun, İlet veya Paylaş’ı seçin ve ReplyLingo’ya dokunun. Döküm ile sesli çeviriyi alırsınız, çevrilmiş yanıtınızı da Telegram üzerinden geri gönderebilirsiniz.",
            "ReplyLingo, ses dosyası paylaşmaya izin veren her uygulamayla çalışır; grup ve kanallardaki sesli mesajlar da buna dahildir.",
          ],
          links: [
            {
              href: "/translate-telegram-voice-message",
              label: "Ayrıntılı rehber: Telegram sesli mesajı çevirme (İngilizce)",
            },
          ],
        },
        {
          title: "iPhone’da iMessage ses mesajı çevirme",
          paragraphs: [
            "Mesajlar uygulamasında ses mesajında Sakla’ya dokunun ki süresi dolmasın. Sonra basılı tutun, paylaşın ve ReplyLingo’yu seçin. Çeviri kendi dilinizde görünür ve gönderenin dilinde sesli yanıt verebilirsiniz.",
          ],
          links: [
            {
              href: "/translate-imessage-audio-message",
              label: "Ayrıntılı rehber: iMessage ses mesajı çevirme (İngilizce)",
            },
          ],
        },
        {
          title: "Karşı tarafın dilinde sesli mesajla yanıtlayın",
          paragraphs: [
            "Mesajı anlamak işin yalnızca yarısı. Çoğu araç çeviride durur ve yanıtı yazıp çevirmeyi size bırakır.",
            "ReplyLingo ile yanıtınızı kendi dilinizde kaydedersiniz. Yanıt çevrilir ve karşı tarafın dilinde seslendirilir; yani gönderdiğiniz şey bir metin yığını değil, gerçek bir sesli mesajdır. Karşınızdaki kişi yanıtı kendi dilinde duyar.",
          ],
        },
        {
          title: "Daha net çeviriler için ipuçları",
          bullets: [
            "Kısa ve tek konulu sesli mesajlar, uzun olanlardan daha iyi çevrilir. Mümkünse uzun bir düşünceyi iki mesaja bölmelerini isteyin.",
            "Arka plan gürültüsü, her konuşma tanıma sisteminde olduğu gibi doğruluğu düşürür. Sessiz bir yerde kaydedilen mesaj daha iyi sonuç verir.",
            "Para, sağlık veya hukuki konular gibi önemli işlerde kritik ayrıntıları gönderen kişiyle teyit edin.",
            "Yanıtınızı kaydederken doğal ve normal hızda konuşun. Yavaş konuşmanız ya da basit kelimeler kullanmanız gerekmez.",
          ],
        },
        {
          title: "iPhone’un yerleşik seçenekleri ve ReplyLingo",
          table: {
            minWidth: "30rem",
            headers: ["Özellik", "iPhone’un yerleşik seçenekleri", "ReplyLingo"],
            rows: [
              ["Alınan sesli mesajı çevirme", "Hayır", "Evet"],
              [
                "Diller",
                "Dökümler: sınırlı sayıda dil, yalnızca aynı dilde",
                "100’den fazla, otomatik algılanır",
              ],
              ["Çevirinin sesli okunması", "Hayır", "Evet"],
              ["Karşı tarafın dilinde sesli yanıt", "Hayır", "Evet"],
              [
                "WhatsApp ve Telegram ile çalışır",
                "Yalnızca WhatsApp’ta dökümler",
                "Evet, paylaşım menüsü üzerinden",
              ],
            ],
          },
        },
      ],
      faqs: [
        {
          q: "iPhone WhatsApp sesli mesajlarını çevirebilir mi?",
          a: "Kendi başına çeviremez. WhatsApp bazı sesli mesajları aynı dilde metne dökebilir ve yazılı mesajları çevirebilir, ama bu özelliklerin hiçbiri sesi çevirmez. Sesli mesajı ReplyLingo ile paylaşırsanız okuyup dinleyebileceğiniz bir çeviri alırsınız.",
        },
        {
          q: "Ücretsiz mi?",
          a: "ReplyLingo ile ücretsiz başlayabilirsiniz: her hafta yenilenen 3 çeviri hakkı vardır ve ödeme bilgisi gerekmez. Pro abonelik sınırı kaldırır. Güncel fiyat uygulamada gösterilir.",
        },
        {
          q: "Çevrimdışı çalışır mı?",
          a: "Çeviri ve kayıt için hayır, çünkü işlem internet üzerinden yapılır. Ancak Geçmiş ekranını çevrimdışı açıp önceki çevirileri dinleyebilirsiniz, çünkü ses cihazınızda saklanır.",
        },
        {
          q: "Hangi dilleri destekliyor?",
          a: "100’den fazla dil desteklenir ve konuşulan dil otomatik algılanır. Bazı dillerde çevirinin metnini alırsınız, sesli sürüm olmaz.",
        },
        {
          q: "Gizliliğim korunuyor mu?",
          a: "Sohbet geçmişiniz cihazınızda kalır ve ReplyLingo ses kayıtlarınızın, dökümlerinizin veya çevirilerinizin sunucularda kopyasını tutmaz. Ses, yalnızca çeviriniz işlenirken yapay zekâ sağlayıcılarına (OpenAI ve Google Cloud) gönderilir. Ayrıntılar gizlilik politikasındadır.",
        },
        {
          q: "Android’de de çalışır mı?",
          a: "Evet. ReplyLingo Google Play’de de var ve Android’in paylaşım menüsü üzerinden aynı şekilde çalışır.",
        },
      ],
      related: [
        "whatsapp-sesli-mesaj-cevirme",
        "whatsapp-sesli-mesaj-ceviri-uygulamasi",
        "sesli-mesaji-baska-dilde-anlama",
        "whatsapp-sesli-mesaj-cevirme-android",
        "ses-kaydi-ses-dosyasi-cevirme",
        "imessage-sesli-mesaj-cevirme",
      ],
    },
    ...trBatch1,
    ...trBatch2,
    ...trBatch3,
    ...trBatch6,
    ...trBatch7,
  ],
};
