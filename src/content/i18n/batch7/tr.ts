import type { LocalizedPage } from "../types";

// Batch 7 (Turkish): voice translator, multilingual voicemail greeting, WhatLingo alternative.
// In-app labels ("Kaydet", "Orijinali göster") come from ReplyLingo-Mobile/src/locales/tr/common.json.

const U = "Güncellendi: Kasım 2026";

export const trBatch7: LocalizedPage[] = [
  {
    slug: "sesli-cevirmen",
    enPath: "/voice-translator-app",
    navLabel: "Sesli çevirmen: sesli mesajları çevir, sesle yanıtla",
    title: "Sesli çevirmen: 100+ dilde sesli mesaj çevirisi",
    description:
      "iPhone ve Android için sesli çevirmen: sesli mesajı dilinize çevirir, yanıtınızı karşı tarafın dilinde seslendirir. 100+ dil, haftada 3 ücretsiz çeviri.",
    h1: "Sesli çevirmen: sesli mesajı anlayın, onun dilinde yanıtlayın",
    subtitle:
      "Zaten aldığınız sesli mesajlar üzerinde çalışan bir sesli çevirmen: dinler, çevirir, sonucu sesli okur ve yanıtınızı karşı tarafın dilinde söyler.",
    lastUpdated: U,
    published: "2026-11-06",
    modified: "2026-11-06",
    howTo: {
      name: "Sesli çevirmen ile sesli mesaj nasıl çevrilir",
      steps: [
        "ReplyLingo’yu App Store veya Google Play’den yükleyin ve misafir olarak devam edin.",
        "Sohbette sesli mesaja basılı tutun, Paylaş’a dokunun ve ReplyLingo’yu seçin.",
        "Metni okuyun ve çeviriyi kendi dilinizde dinleyin.",
        "Yanıtınızı kendi dilinizde kaydedin ve çevrilmiş önizlemeyi dinleyin.",
        "Çevrilmiş sesli mesajı paylaşım menüsünden aynı sohbete gönderin.",
      ],
    },
    sections: [
      {
        title: "Kısa cevap",
        paragraphs: [
          "ReplyLingo, iPhone ve Android için bir sesli çevirmendir: sesli mesajı uygulamayla paylaşırsınız ve birkaç saniye içinde kendi dilinizde okuyup dinlersiniz. Sonra yanıtınızı kendi dilinizde kaydedersiniz, uygulama onu karşı tarafın dilinde söyler; 100’den fazla dile çeviri yapar, sesli yanıt ise 55 dilde mevcuttur.",
        ],
      },
      {
        title: "Adım adım kullanım",
        numbered: true,
        bullets: [
          "ReplyLingo’yu App Store veya Google Play’den yükleyin. Misafir olarak devam edebilirsiniz.",
          "WhatsApp’ta ya da başka bir sohbette sesli mesaja basılı tutun, Paylaş’a dokunun ve ReplyLingo’yu seçin.",
          "Uygulama konuşulan dili algılar. Metni okuyun, çeviriyi dinleyin; Orijinali göster ile söylenenin kendi dilindeki metnini görürsünüz.",
          "Yanıtınızı doğal şekilde kaydedin; yavaş konuşmanıza ya da sadeleştirmenize gerek yok.",
          "Çevrilmiş sesin önizlemesini dinleyin ve Paylaş ile sohbete gönderin.",
          "Konuşmayı siz başlatacaksanız Kaydet sekmesini açın, alıcının dilini seçin ve konuşun.",
        ],
      },
      {
        title: "Neleri kapsar, neleri kapsamaz",
        table: {
          headers: ["İstediğiniz", "ReplyLingo", "Genel alternatif"],
          minWidth: "34rem",
          rows: [
            ["Gelen sesli mesajı anlamak", "Evet, uygulamayla paylaşırsınız", "Elle yazıp metin çevirmeni kullanmak"],
            ["Sesli mesajla yanıt vermek", "Evet, gönderenin dilinde (55 dilde ses)", "Yazılı yanıt vermek"],
            ["Canlı yüz yüze konuşmayı tercüme etmek", "Amacı bu değil", "Genel bir çevirmenin konuşma modu"],
            ["Telefon görüşmesini anlık çevirmek", "Hayır", "ReplyLingo desteklemez"],
          ],
        },
      },
      {
        title: "Bilmeniz gereken sınırlar",
        bullets: [
          "Çevirinin sesi yapaydır: kendi sesinizin kaydı değildir.",
          "Yaklaşık üç dakikaya kadar sesli mesajlarda en iyi sonucu verir; daha uzunlarda ilk üç dakika çevrilir.",
          "Arka plan gürültüsü doğruluğu düşürür. İsimleri, rakamları ve adresleri kontrol edin.",
          "Çeviri ve kayıt için internet gerekir; Geçmiş çevrimdışı dinlenebilir.",
        ],
        links: [
          { href: "/tr/fiyatlandirma", label: "Fiyatlar ve ücretsiz deneme" },
          { href: "/tr/desteklenen-diller", label: "Desteklenen diller" },
        ],
      },
    ],
    faqs: [
      {
        q: "WhatsApp sesli mesajları için en iyi sesli çevirmen hangisi?",
        a: "İhtiyacınıza bağlı. Gelen sesli mesajı anlamak ve gönderenin dilinde sesli mesajla yanıtlamak için ReplyLingo tam bunun için yapıldı. Canlı bir konuşmayı tercüme etmek içinse konuşma modu olan genel bir çevirmen daha uygun olur.",
      },
      {
        q: "Ben konuşurken sesimi çevirir mi?",
        a: "Kaydedilmiş bir mesajı çevirir: konuşursunuz, durdurursunuz ve çevrilmiş sesli mesajı dinleyip gönderirsiniz. O anda süren bir konuşma için tercüman değildir.",
      },
      {
        q: "Karşı tarafın uygulamaya ihtiyacı var mı?",
        a: "Hayır. Zaten kullandığı sohbette kendi dilinde normal bir sesli mesaj alır. Yalnızca sizin ReplyLingo’ya ihtiyacınız var.",
      },
      {
        q: "Ücretsiz mi?",
        a: "Denemek için ücretsiz kredilerle başlayabilirsiniz. Pro abonelik sınırı kaldırır ve yeni aboneler 3 gün ücretsiz deneme alır; güncel fiyat uygulamada görünür.",
      },
    ],
    related: ["sesli-mesaj-nasil-cevrilir", "baska-dilde-sesli-mesaja-cevap-verme", "whatsapp-sesli-mesaj-cevirme"],
  },
  {
    slug: "cok-dilli-telesekreter-mesaji",
    enPath: "/multilingual-voicemail-greeting",
    navLabel: "Çok dilli telesekreter mesajı",
    title: "Çok dilli telesekreter mesajı hazırlama — ReplyLingo",
    description:
      "Birkaç dilde telesekreter karşılama mesajı nasıl hazırlanır: kendi dilinizde kaydedin, hedef dili seçin, çevrilmiş sesi alın.",
    h1: "Çok dilli telesekreter mesajı nasıl hazırlanır",
    subtitle:
      "Siz yalnızca kendi dilinizi konuşursunuz. ReplyLingo mesajınızı seçtiğiniz her dilde bir ses kaydına dönüştürür, paylaşmaya hazır.",
    lastUpdated: U,
    published: "2026-11-06",
    modified: "2026-11-06",
    howTo: {
      name: "Birkaç dilde telesekreter mesajı nasıl hazırlanır",
      steps: [
        "Karşılama metnini kendi dilinizde yazın: kim olduğunuz, ne zaman geri arayacağınız, başka bir numara.",
        "ReplyLingo’da Kaydet sekmesini açın ve ilk hedef dili seçin.",
        "Metni kendi dilinizde kaydedin ve çevrilmiş önizlemeyi dinleyin.",
        "Ses kaydını saklayabileceğiniz bir yere paylaşın, örneğin Dosyalar ya da e-posta.",
        "Her dil için tekrarlayın, sonra operatörünüzün veya santralinizin karşılama mesajını nasıl kabul ettiğini kontrol edin.",
      ],
    },
    sections: [
      {
        title: "Kısa cevap",
        paragraphs: [
          "Birkaç dilde telesekreter mesajı için metni ReplyLingo’nun Kaydet sekmesinde kendi dilinizde kaydedin, hedef dili seçin ve çevrilmiş sesi dinleyin; ardından sonraki dille tekrarlayıp her dosyayı paylaşın. Uygulama sesi üretir, ancak onu karşılama mesajı olarak yükleyip yükleyemeyeceğiniz operatörünüze veya telefon santralinize bağlıdır.",
        ],
      },
      {
        title: "Neler yapılabilir, neler yapılamaz",
        bullets: [
          "Sesli yanıt desteği olan dillerde (55) mesajınızı kendiniz konuşmadan seslendirilmiş olarak alırsınız.",
          "Her zaman kendi dilinizde kayıt yaparsınız: tek kayıt birkaç dil için yeniden kullanılmaz. Dili seçin, kaydedin, sonrakinde tekrarlayın.",
          "ReplyLingo telesekreterinizi değiştirmez. Bazı operatörler ve santraller ses dosyası kabul eder, bazıları yalnızca telefonla kayıt alır.",
          "Ses yapaydır, sizin sesiniz gibi çıkmaz.",
        ],
      },
      {
        title: "Adım adım",
        numbered: true,
        bullets: [
          "Kısa bir karşılama yazın: adınız ya da işletmeniz, ne zaman geri aradığınız, arayanın ne yapacağı. Kısa metin daha temiz çevrilir.",
          "ReplyLingo’da Kaydet’i açın ve dil seçicide ilk sürümün dilini seçin.",
          "Kaydı başlatmak için dokunun ve karşılamayı kendi dilinizde normal hızda okuyun.",
          "Birkaç saniye bekleyin ve çevrilmiş sesin önizlemesini dinleyin.",
          "Kulağa yanlış gelen bir yer varsa yeniden kaydedin. Rakamları ve isimleri iki kez dinleyin.",
          "Ses kaydını saklamak için Dosyalar’a, e-postaya ya da başka bir uygulamaya paylaşın ve sonraki dile geçin.",
        ],
      },
      {
        title: "Telesekretere nasıl yüklenir",
        paragraphs: [
          "Önce operatörünüzün veya santralinizin sesli mesaj ayarlarına bakın. Ses dosyası kabul ediyorlarsa kaydettiğiniz dosyayı kullanın. Yalnızca arama üzerinden kayıt alıyorlarsa ReplyLingo sesi sizin yerinize yükleyemez; sağlayıcınıza dosya yükleme seçeneği olup olmadığını sorun.",
          "Birkaç dili art arda söyleyen tek bir karşılama için ses kayıtlarının tek dosyada birleştirilmesi gerekir; ReplyLingo bunu yapmaz. Bazı santraller dil başına ayrı karşılama ya da dil menüsü sunar.",
        ],
        links: [
          { href: "/tr/sesli-cevirmen", label: "Sesli çevirmen: nasıl çalışır" },
          { href: "/tr/desteklenen-diller", label: "Desteklenen diller" },
        ],
      },
    ],
    faqs: [
      {
        q: "Karşılama mesajını bir kez kaydedip başka dillerde alabilir miyim?",
        a: "Her seferinde kendi dilinizde kayıt yaparsınız. Her ek dil için Kaydet’te o dili seçer, aynı metni söyler ve çevrilmiş sesi alırsınız. Diğer dilleri hiç konuşmanız gerekmez.",
      },
      {
        q: "ReplyLingo telesekreterimi değiştirir mi?",
        a: "Hayır. Ses dosyasını üretir. Karşılama mesajı olarak kullanıp kullanamayacağınız operatörünüzün veya santralinizin neyi kabul ettiğine bağlıdır.",
      },
      {
        q: "Mesaj hangi dillerde seslendirilebilir?",
        a: "ReplyLingo 100’den fazla dile çevirir ve ses 55 dilde mevcuttur. Diğerlerinde yalnızca çevrilmiş metni alırsınız.",
      },
      {
        q: "Ücretsiz mi?",
        a: "Ücretsiz kredilerle deneyebilirsiniz. Pro abonelik sınırı kaldırır ve yeni aboneler 3 gün ücretsiz deneme alır.",
      },
    ],
    related: ["sesli-cevirmen", "baska-dilde-sesli-mesaja-cevap-verme", "desteklenen-diller"],
  },
  {
    slug: "whatlingo-alternatifi",
    enPath: "/whatlingo-alternative",
    navLabel: "WhatLingo alternatifi",
    title: "WhatLingo alternatifi: sesli mesajlar için ReplyLingo",
    description:
      "WhatLingo alternatifi mi arıyorsunuz? Dürüst karşılaştırma: her uygulamanın sesli mesajlarla ne yaptığı, nasıl yanıt verildiği ve deneme süresi.",
    h1: "WhatLingo alternatifi: ReplyLingo ne zaman daha uygun",
    subtitle:
      "İki uygulama da başka dildeki WhatsApp yazışmalarına yardım eder. Fark yanıt verme biçiminde, seçimi de o belirler.",
    lastUpdated: U,
    note: "Rakip bilgileri Ekim 2026 karşılaştırmamızdan alınmıştır ve değişmiş olabilir. App Store’dan kontrol edin.",
    published: "2026-11-06",
    modified: "2026-11-06",
    sections: [
      {
        title: "Kısa cevap",
        paragraphs: [
          "Sesli mesaja sesli mesajla yanıt vermek istiyorsanız ReplyLingo, WhatLingo’ya alternatiftir: kendi dilinizde kaydedersiniz, uygulama karşı tarafın dilinde söyler. WhatLingo bir sohbet çeviri uygulamasıdır ve Ekim 2026 karşılaştırmamıza göre yanıtlar yazılarak verilir; çoğunlukla okuyup yazıyorsanız o size daha uygun olabilir.",
        ],
      },
      {
        title: "Yan yana",
        table: {
          headers: ["", "ReplyLingo", "WhatLingo"],
          minWidth: "36rem",
          rows: [
            ["En uygun olduğu kullanım", "İki yönlü sesli mesajlar", "Yazarak sohbet çevirisi"],
            ["Gelen sesli mesajları çevirir", "Evet", "Evet"],
            ["Karşı tarafın dilinde sesli yanıt", "Evet (55 dilde ses)", "Hayır, yanıtlar yazılır"],
            ["Diller", "100’den fazla dile çevirir", "App Store sayfasına bakın"],
            ["Ücretsiz deneme", "Yeni abonelere 3 gün, ayrıca her hafta yenilenen 3 ücretsiz çeviri", "7 gün (Ekim 2026)"],
          ],
        },
      },
      {
        title: "Kim hangisini seçmeli",
        bullets: [
          "Aileniz, partneriniz veya iş arkadaşlarınız sesli mesaj atıyor ve siz onların dilinde konuşarak yanıtlamak istiyorsanız ReplyLingo.",
          "Çoğunlukla okuyup yazıyor ve sohbet mesajlarının çevrilmesini istiyorsanız WhatLingo.",
          "Kararsızsanız ikisini de deneyin: ikisinin de ücretsiz bir başlangıç yolu var.",
        ],
      },
      {
        title: "ReplyLingo’nun eksik kaldığı yerler",
        bullets: [
          "Kaydedilmiş sesli mesajlarla çalışır, canlı aramalarla değil.",
          "Sesli yanıt yapay bir ses kullanır, sizin sesiniz değildir.",
          "Pro, denemeden sonra ücretlidir; güncel fiyat uygulamada görünür.",
        ],
        links: [
          { href: "/replylingo-vs-whatlingo-vs-transcriber-for-whatsapp", label: "Tam karşılaştırma: ReplyLingo, WhatLingo, Transcriber ve Owll (İngilizce)" },
          { href: "/tr/whatsapp-sesli-mesaj-ceviri-uygulamasi", label: "WhatsApp sesli mesajları için en iyi çeviri uygulaması" },
        ],
      },
    ],
    faqs: [
      {
        q: "WhatLingo’ya iyi bir alternatif nedir?",
        a: "Sesli yanıt vermek için ReplyLingo: kendi dilinizde kaydedersiniz, uygulama karşı tarafın dilinde söyler. Yazarak sohbet çevirmek için WhatLingo daha iyi bir seçim olabilir.",
      },
      {
        q: "WhatLingo sesli mesajla yanıt veriyor mu?",
        a: "Ekim 2026 karşılaştırmamızda WhatLingo’da yanıtlar yazılıyordu. Güncel özellikler için App Store sayfasına bakın.",
      },
      {
        q: "ReplyLingo WhatLingo’dan ucuz mu?",
        a: "Fiyatlar ülkeye ve plana göre değiştiği için burada fiyat vermiyoruz. Her uygulama kendi fiyatını abonelikten önce App Store’da gösterir.",
      },
      {
        q: "WhatsApp ile çalışır mı?",
        a: "Evet. WhatsApp’ta sesli mesaja basılı tutun, Paylaş’a dokunun ve ReplyLingo’yu seçin. Telegram ve ses dosyası paylaşabilen her uygulamayla da çalışır.",
      },
    ],
    related: ["sesli-cevirmen", "baska-dilde-sesli-mesaja-cevap-verme", "whatsapp-sesli-mesaj-ceviri-uygulamasi"],
  },
];
