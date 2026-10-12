import type { LocalizedLanguage } from "./types";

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
          a: "Elle yöntem ücretsizdir ama yavaştır. ReplyLingo ücretsiz başlar, günlük çeviri limiti vardır; sık kullananlar için Pro abonelik sunar.",
        },
        {
          q: "Grup sohbetlerindeki sesli mesajlarla da çalışır mı?",
          a: "Evet. Mesajın nereden geldiği fark etmez: bireysel veya grup, herhangi bir sohbetten dosyayı ReplyLingo ile paylaşın.",
        },
      ],
      related: ["sesli-mesaji-baska-dilde-anlama", "whatsapp-sesli-mesaj-ceviri-uygulamasi"],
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
      related: ["whatsapp-sesli-mesaj-cevirme", "whatsapp-sesli-mesaj-ceviri-uygulamasi"],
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
          a: "Evet. ReplyLingo ücretsiz başlanır; günlük bir çeviri hakkı vardır ve hesap açman gerekmez. Pro abonelik sınırı kaldırır.",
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
      related: ["whatsapp-sesli-mesaj-cevirme", "sesli-mesaji-baska-dilde-anlama"],
    },
  ],
};
