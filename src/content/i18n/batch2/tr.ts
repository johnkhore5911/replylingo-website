import type { LocalizedPage } from "../types";

// SEO batch 2 (Ekim 2026): platform sayfaları ve üç İngilizce rehberin yerel sürümleri.
// Kelimesi kelimesine çeviri değil, doğal Türkçe ile yazıldı.
const WA = "/tr/whatsapp-sesli-mesaj-cevirme";
const REPLY = "/tr/baska-dilde-sesli-mesaja-cevap-verme";
const links = (...extra: { href: string; label: string }[]) => [
  { href: WA, label: "WhatsApp sesli mesaj nasıl çevrilir?" },
  { href: REPLY, label: "Başka dildeki sesli mesaja cevap verme" },
  ...extra,
];

export const trBatch2: LocalizedPage[] = [
  {
    slug: "instagram-sesli-mesaj-cevirme",
    enPath: "/translate-instagram-voice-message",
    navLabel: "Instagram sesli mesaj nasıl çevrilir?",
    title: "Instagram sesli mesaj çevirme (DM) — ReplyLingo",
    description:
      "Instagram sesli mesajı yazıya döker ama çevirmez. Gerçekten işe yarayan yöntemler ve ReplyLingo ile Instagram sesli mesajı çevirme.",
    h1: "Instagram sesli mesaj nasıl çevrilir?",
    subtitle:
      "Instagram, mesajlarınızdaki sesli mesajın metnini gösterebilir ama yalnızca konuşulan dilde. Uygulamanın neler sunduğuna ve çeviriye nasıl ulaşacağınıza bakalım.",
    lastUpdated: "Son güncelleme: Ekim 2026",
    note: "Instagram Yardım Merkezi'ne göre, Ekim 2026 itibarıyla.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "ReplyLingo ile Instagram sesli mesajı çevirme",
      steps: [
        "ReplyLingo'yu App Store veya Google Play'den yükleyin ve misafir olarak devam edin.",
        "Gönderenden sesli mesajı WhatsApp veya Telegram'dan yeniden göndermesini isteyin ya da mesajı Instagram'da sesi açarak oynatın.",
        "Oynatıyorsanız sessiz bir yerde iPhone'daki ses kaydı uygulamasıyla (Voice Memos) veya Android'in ses kaydedicisiyle kaydedin.",
        "Mesajı ya da kaydı açın, Paylaş'a dokunun ve ReplyLingo'yu seçin.",
        "Çeviriyi okuyun, kendi dilinizde dinleyin ve isterseniz cevabınızı kaydedin.",
      ],
    },
    sections: [
      {
        title: "Kısa cevap",
        paragraphs: [
          "Evet, ama dolambaçlı bir yolla. Instagram sesli mesajları kendisi çevirmez ve Yardım Merkezi'nde gelen bir sesli mesajı kaydetmek veya paylaşmak için bir düğme anlatılmaz, bu yüzden ReplyLingo'nun sesi dosya olarak alması gerekir. Gönderenden mesajı WhatsApp veya Telegram'dan yeniden göndermesini isteyin ya da mesaj çalarken telefonunuzun ses kaydedicisiyle kaydedip o kaydı paylaşın.",
        ],
      },
      {
        title: "Instagram sesli mesajlarla ne yapıyor?",
        bullets: [
          "Yazıya dökme: sesli mesajın altında bir transkripsiyon düğmesi var (İngilizce sürümde «View transcription»). Metni konuşulan dilde gösterir.",
          "Çeviri: çeviri seçeneğini (mesaja uzun basın) Instagram, iPhone ve Android'de metin mesajları için anlatıyor. Sesli mesajlardan söz etmiyor.",
          "Kaydetme veya paylaşma: Yardım Merkezi'nde gelen bir sesli mesajı kaydetmenin ya da başka bir uygulamaya göndermenin bir yolunu bulamadık. Tarayıcı eklentileri ve internetteki «indirme» siteleri Instagram'ın özelliği değil, o yüzden önermiyoruz.",
        ],
      },
      {
        title: "iPhone'da: sesli mesajı çalarken kaydedin",
        numbered: true,
        bullets: [
          "Instagram sohbetini açın ve sesli mesajı sesi yüksek şekilde oynatın.",
          "Sessiz bir odada, telefonu hoparlöre yakın tutarak iPhone'daki ses kaydı uygulamasıyla (Voice Memos) kaydedin.",
          "Ses kaydı uygulamasında kayda dokunun, sonra Daha Fazla düğmesine ve Paylaş'a dokunun.",
          "ReplyLingo'yu seçin ve birkaç saniye bekleyin: metin ve çeviri gelecek.",
        ],
      },
      {
        title: "Android'de: sesli mesajı çalarken kaydedin",
        numbered: true,
        bullets: [
          "Sesli mesajı Instagram'da sesi yüksek şekilde oynatın.",
          "Sakin bir yerde telefonun ses kaydedicisiyle, örneğin Google Recorder veya Samsung Voice Recorder ile ya da ikinci bir telefonla kaydedin.",
          "Kayda uzun basın ve Paylaş'a dokunun (Google Recorder'da: dosyayı paylaş, sonra Ses).",
          "ReplyLingo'yu seçin; çeviri birkaç saniye içinde gelir.",
        ],
      },
      {
        title: "En kolayı: yeniden göndermesini isteyin",
        paragraphs: [
          "Karşı taraf WhatsApp veya Telegram da kullanıyorsa aynı mesajı orada isteyin. Mesaja uzun basıp Paylaş'a dokunmanız ve ReplyLingo'yu seçmeniz yeterli, üstelik kalite hoparlörden alınan kayıttan daha iyi olur.",
        ],
      },
      {
        title: "Bunun çözmediği şeyler",
        bullets: [
          "Hoparlörden alınan kayıt oda gürültüsünü de yakalar, bu yüzden isimler, sayılar ve adresler yanlış çıkabilir. Önemli ayrıntıları gönderenle doğrulayın.",
          "ReplyLingo yaklaşık üç dakikalık kayıtlarla en iyi sonucu verir. Daha uzun bir dosya üç dakikaya kısaltılır veya biçime göre reddedilir.",
          "Instagram'ın çevirisiz transkripsiyonu, o dili okuyamıyorsanız işinize yaramaz.",
          "Yalnızca kendinizin de katıldığı konuşmaları kaydedin ve başkalarının sesli mesajlarını yaymayın.",
        ],
      },
      {
        title: "Sonraki adım",
        paragraphs: [
          "Mesajı anladıktan sonra kendi dilinizde sesli cevap verin ve çeviriyi geri gönderin.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Instagram sesli mesajı çevirebilir mi?",
        a: "Böyle bir özellik bulamadık. Çeviri seçeneği metin mesajları için anlatılıyor; sesli mesajlarda Instagram, orijinal dilde bir transkripsiyon sunuyor.",
      },
      {
        q: "Instagram sesli mesajı yazıya döker mi?",
        a: "Evet. Sesli mesajın altında bir transkripsiyon düğmesi çıkar. Metin sesle aynı dilde olur; Yardım Merkezi desteklenen dillerin listesini vermiyor.",
      },
      {
        q: "Instagram sesli mesajını indirebilir veya kaydedebilir miyim?",
        a: "Instagram Yardım Merkezi bunu gelen mesajlar için anlatmıyor. En güvenli yol, gönderenden mesajı WhatsApp veya Telegram'dan göndermesini istemek.",
      },
      {
        q: "Hoparlörden kayıt almak çeviri için yeterli mi?",
        a: "Genellikle evet; ortam sessizse ve kaynağa yakınsanız. Doğruluk, doğrudan paylaşılan bir dosyaya göre daha düşük olur.",
      },
      {
        q: "iPhone ve Android'de çalışır mı?",
        a: "Evet. ReplyLingo App Store ve Google Play'de ve sesi her zamanki paylaşım menüsüyle alır.",
      },
    ],
    related: [
      "sesli-mesaj-nasil-cevrilir",
      "whatsapp-sesli-mesaj-cevirme",
      "messenger-sesli-mesaj-cevirme",
      "ses-kaydi-ses-dosyasi-cevirme",
    ],
  },
  {
    slug: "messenger-sesli-mesaj-cevirme",
    enPath: "/translate-messenger-voice-message",
    navLabel: "Messenger sesli mesaj nasıl çevrilir?",
    title: "Messenger sesli mesaj çevirme — ReplyLingo",
    description:
      "Messenger sesli mesajı yalnızca orijinal dilde yazıya döker. Neler sunduğu ve ReplyLingo ile Messenger sesli mesajını çevirme.",
    h1: "Facebook Messenger sesli mesaj nasıl çevrilir?",
    subtitle:
      "Messenger'ın transkripsiyon seçeneği var ama çeviri yapmıyor. Neleri kapsadığına ve bilmediğiniz dildeki bir sesli mesajı nasıl anlayacağınıza bakalım.",
    lastUpdated: "Son güncelleme: Ekim 2026",
    note: "Messenger Yardım Merkezi'ne göre, Ekim 2026 itibarıyla.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "ReplyLingo ile Messenger sesli mesajını çevirme",
      steps: [
        "ReplyLingo'yu App Store veya Google Play'den yükleyin ve misafir olarak devam edin.",
        "Gönderenden sesli mesajı WhatsApp veya Telegram'dan ya da ses dosyası olarak yeniden göndermesini isteyin.",
        "Mümkün değilse sesli mesajı Messenger'da oynatın ve sessiz bir yerde telefonun ses kaydedicisiyle kaydedin.",
        "Mesajda veya kayıtta Paylaş'a dokunun ve ReplyLingo'yu seçin.",
        "Çeviriyi okuyun, dinleyin ve isterseniz cevabınızı kaydedin.",
      ],
    },
    sections: [
      {
        title: "Kısa cevap",
        paragraphs: [
          "Evet, ama dolambaçlı bir yolla. Messenger gelen bir sesli mesajı yazıya dökebilir (mesaja uzun basıp transkripsiyon seçeneğini seçin) ama çevirmez ve yardım sayfaları sesi kaydetmenin ya da başka uygulamalarla paylaşmanın yolunu anlatmaz. ReplyLingo ile çevirmek için sese dosya olarak ihtiyacınız var: WhatsApp veya Telegram'dan isteyin ya da çalarken ses kaydedicisiyle kaydedin.",
        ],
      },
      {
        title: "Messenger sesli mesajlarla ne yapıyor?",
        bullets: [
          "Yazıya dökme: gelen bir sesli mesaja uzun basın ve transkripsiyon seçeneğini seçin (İngilizce «Transcribe»). Metin mesajın altında görünür ve yalnızca siz görürsünüz. Özellik kademeli olarak açılıyor, bu yüzden sizde henüz çıkmayabilir.",
          "Diller: Messenger yardım sayfasındaki liste arasında Türkçe, İngilizce, Almanca, Fransızca, İtalyanca, İspanyolca, Portekizce, Lehçe, Felemenkçe ve Rusça var. Kontrol ettiğimizde Ukraynaca listede yoktu.",
          "Gizlilik: Meta, yazıya döktürdüğünüz sesli mesajın Meta ile paylaşıldığını, uçtan uca şifreli sohbetlerde de böyle olduğunu belirtiyor.",
          "İletme: mesaja uzun basın, More, sonra Forward (ilet) seçeneğine dokunun. Bu yalnızca başka bir Messenger sohbetine gönderir, size ses dosyası vermez.",
          "Telefona kaydetme: Messenger yardım sayfalarında gelen bir sesli mesajı kaydetmeyi anlatan bir makale bulamadık.",
        ],
      },
      {
        title: "iPhone'da",
        numbered: true,
        bullets: [
          "Sesli mesajı Messenger'da sesi yüksek şekilde oynatın.",
          "Sessiz bir odada iPhone'daki ses kaydı uygulamasıyla (Voice Memos) kaydedin.",
          "Ses kaydı uygulamasında kayda, Daha Fazla düğmesine ve Paylaş'a dokunun.",
          "ReplyLingo'yu seçin. Birkaç saniye içinde metin ve çeviriyi görürsünüz.",
        ],
      },
      {
        title: "Android'de",
        numbered: true,
        bullets: [
          "Sesli mesajı Messenger'da sesi yüksek şekilde oynatın.",
          "Google Recorder veya Samsung Voice Recorder gibi bir kayıt uygulamasıyla kaydedin.",
          "Kayda uzun basın ve Paylaş'a dokunun (Google Recorder'da: dosyayı paylaş, sonra Ses).",
          "Yazıya dökme ve çeviriyi almak için ReplyLingo'yu seçin.",
        ],
      },
      {
        title: "Sınırlar",
        bullets: [
          "Hoparlörden kayıt almak gürültü ekler; sayıları, isimleri ve adresleri gönderenle doğrulayın.",
          "Yaklaşık üç dakikadan uzun dosyalar üç dakikaya kısaltılır veya biçime göre reddedilir.",
          "iPhone'da ReplyLingo her seferinde tek bir dosya alır.",
          "Messenger'daki sesli mesajlar her hesapta yok, bu yüzden adımlar telefonunuzda biraz farklı olabilir.",
        ],
      },
      {
        title: "Transkripsiyon mu, çeviri mi?",
        paragraphs: [
          "Karşı tarafın dilini okuyabiliyorsanız Messenger'ın transkripsiyonu yetebilir. Okuyamıyorsanız aynı dilde bir metin pek işinize yaramaz. ReplyLingo söyleneni yazıya döker, sizin dilinize çevirir ve sesli okur; ayrıca cevabınızı gönderenin dilinde bir sesli mesaja dönüştürür.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Messenger sesli mesajları çevirir mi?",
        a: "Hayır. Messenger sesli mesajları bazı dillerde yazıya döker ama yardım sayfaları bir çeviri anlatmıyor. Metin sesin diliyle aynıdır.",
      },
      {
        q: "Messenger'da transkripsiyon düğmesi nerede?",
        a: "Gelen bir sesli mesaja uzun basın ve transkripsiyon seçeneğini seçin. Meta, özelliğin kademeli olarak açıldığını ve tüm dilleri desteklemediğini yazıyor.",
      },
      {
        q: "Messenger sesli mesajını kaydedebilir miyim?",
        a: "Yardım sayfalarında böyle bir makale bulamadık. İletmek mesajı Messenger içinde bırakır. En güvenlisi başka bir uygulamadan yeniden göndermesini istemek veya oynatmayı kaydetmek.",
      },
      {
        q: "Messenger transkripsiyonu Türkçeyi destekliyor mu?",
        a: "Evet, Türkçe Messenger yardım sayfasındaki dil listesinde yer alıyor; yine de özellik herkes için açık değil.",
      },
      {
        q: "Gizli mi?",
        a: "Geçmişiniz cihazınızda kalır ve ReplyLingo sunucularda kopya tutmaz. Ses, yalnızca işlenirken OpenAI ve Google Cloud'a gider.",
      },
    ],
    related: [
      "sesli-mesaj-nasil-cevrilir",
      "whatsapp-sesli-mesaj-cevirme",
      "instagram-sesli-mesaj-cevirme",
      "viber-sesli-mesaj-cevirme",
    ],
  },
  {
    slug: "viber-sesli-mesaj-cevirme",
    enPath: "/translate-viber-voice-message",
    navLabel: "Viber sesli mesaj nasıl çevrilir?",
    title: "Viber sesli mesaj çevirme — ReplyLingo",
    description:
      "Viber metni çevirir ama sesli mesajları çevirmez. Viber'daki sesli mesajı dışarı çıkarıp ReplyLingo ile çevirmenin yolları.",
    h1: "Viber sesli mesaj nasıl çevrilir?",
    subtitle:
      "Viber Doğu Avrupa'da çok yaygın ama sesli mesajları çevirecek bir düğmesi yok. Neler sunduğuna ve nasıl çözebileceğinize bakalım.",
    lastUpdated: "Son güncelleme: Ekim 2026",
    note: "Viber Yardım Merkezi'ne göre, Ekim 2026 itibarıyla.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "ReplyLingo ile Viber sesli mesajını çevirme",
      steps: [
        "ReplyLingo'yu App Store veya Google Play'den yükleyin ve misafir olarak devam edin.",
        "Sesi Viber'dan çıkarın: WhatsApp veya Telegram'dan yeniden göndermesini isteyin ya da dosyayı bilgisayardaki Viber'ın medya klasöründe bulun.",
        "Dosyayı telefona aktarın, örneğin e-posta veya bulut ile.",
        "Dosyayı açın, Paylaş'a dokunun ve ReplyLingo'yu seçin.",
        "Metni okuyun, çeviriyi dinleyin ve isterseniz cevabınızı kaydedin.",
      ],
    },
    sections: [
      {
        title: "Kısa cevap",
        paragraphs: [
          "Evet, ama dolambaçlı bir yolla. Viber metin mesajlarını çevirir, sesli mesajları çevirmez; Yardım Merkezi'nde telefonda bir sesli mesajı kaydetme veya paylaşma seçeneği de yok. En güvenli yol WhatsApp veya Telegram'dan yeniden göndermesini istemek ya da bilgisayardaki Viber'ın medya klasöründen dosyayı kopyalayıp ReplyLingo ile paylaşmak.",
        ],
      },
      {
        title: "Viber sesli mesajlarla ne yapıyor?",
        bullets: [
          "Çeviri: mesaja uzun basın ve çeviri seçeneğini seçin. Viber çeviriyi yalnızca sizin gördüğünüzü söylüyor ama sesli mesajlardan bahsetmiyor.",
          "Sesten metne: Viber Plus aboneleri, gelen bir sesli mesajı balondaki simgeyle yazıya dökebilir. Viber'a göre şimdilik yalnızca iOS'ta, internet bağlantısıyla, en fazla 7.000 karakter ve iOS dikte dilleriyle çalışıyor. Metin orijinal dilde kalır.",
          "Telefondaki menü: Viber yardım sayfası cevaplama, kopyalama, iletme, çevirme, sabitleme ve silme gibi seçenekleri sayıyor. İndirme ve farklı kaydet (Download, Save as) bilgisayardaki Viber için anlatılıyor.",
          "Bilgisayarda: Viber, alınan fotoğraf, video ve sesli mesajların ayarlarda gösterilen bir klasöre kaydedildiğini söylüyor. Açmadığınız dosyalar 14 gün sonra silinir.",
        ],
      },
      {
        title: "Seçenek 1: bilgisayardaki Viber'dan dosya",
        numbered: true,
        bullets: [
          "Bilgisayarda Viber'ı açın ve sesli mesajı oynatın ki indirilsin.",
          "Viber ayarlarında hangi medya klasörünün gösterildiğine bakın ve yeni dosyayı orada bulun.",
          "Dosyayı e-posta veya bulut ile telefonunuza gönderip açın.",
          "Paylaş'a dokunun ve ReplyLingo'yu seçin.",
        ],
      },
      {
        title: "Seçenek 2: başka bir uygulamadan istemek",
        numbered: true,
        bullets: [
          "Karşı taraftan aynı sesli mesajı WhatsApp veya Telegram'dan ya da ses dosyası olarak göndermesini isteyin.",
          "Mesaja uzun basın, Paylaş'a dokunun ve ReplyLingo'yu seçin.",
        ],
      },
      {
        title: "Seçenek 3: oynatmayı kaydetmek",
        numbered: true,
        bullets: [
          "Sesli mesajı Viber'da sesi yüksek şekilde oynatın.",
          "iPhone'da ses kaydı uygulamasıyla (Voice Memos), Android'de Google Recorder veya Samsung Voice Recorder ile kaydedin.",
          "Kaydı açın, Paylaş'a dokunun (iPhone'daki uygulamada önce Daha Fazla) ve ReplyLingo'yu seçin.",
        ],
      },
      {
        title: "Tipik bir durum: Ukraynalı ya da Bulgar bir iş arkadaşı",
        paragraphs: [
          "Türkiye'de ya da yurt dışında çalışıyorsunuz ve Ukraynalı ya da Bulgar bir iş arkadaşınız size Viber'dan kendi dilinde sesli mesaj gönderiyor. Viber Plus'ın transkripsiyonu yalnızca Ukraynaca ya da Bulgarca metin verir. Ses ReplyLingo'ya girince metni, Türkçe çeviriyi ve Türkçe söyleyip onun dilinde ulaşan bir cevabı alırsınız.",
        ],
      },
      {
        title: "Çalışmayan şeyler",
        bullets: [
          "Viber, sesli mesajlarının ses biçimini belgelemiyor. ReplyLingo bilgisayardan alınan dosyayı açmazsa 2. veya 3. seçeneği kullanın.",
          "Hoparlörden alınan kayıt gürültü yakalar: isimleri, tutarları ve tarihleri gönderenle doğrulayın.",
          "ReplyLingo yaklaşık üç dakikalık kayıtlarla çalışır; daha uzunları kısaltılır veya reddedilir.",
          "Viber Plus'taki sesten metne özelliği ücretlidir, her ülkede yoktur ve çeviri yapmaz.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Viber sesli mesajları çevirebilir mi?",
        a: "Viber'ın mesajlar için bir çeviri seçeneği var ama yardım sayfası bunun sesli mesajlarda çalıştığını söylemiyor. Viber Plus, iOS'ta orijinal dilde bir transkripsiyon sunuyor.",
      },
      {
        q: "Viber sesli mesajı yazıya döker mi?",
        a: "Evet, Viber Plus özelliği olarak ve yardım sayfasına göre şimdilik yalnızca iOS'ta. Balondaki simgeye dokunursunuz. İnternet gerekir ve sınır 7.000 karakterdir.",
      },
      {
        q: "Viber sesli mesajını kaydedebilir miyim?",
        a: "Telefonda Viber yardım sayfası sesli mesajlar için kaydetme seçeneği göstermiyor. Bilgisayarda gelen sesli mesajlar ayarlarda gösterilen bir klasöre kaydedilir.",
      },
      {
        q: "ReplyLingo Ukraynaca veya Bulgarca anlar mı?",
        a: "ReplyLingo 100'den fazla dili destekler ve sesin dilini kendisi algılar. Sesli yanıt 55 tanesinde var; diğerlerinde çevrilmiş metni alırsınız.",
      },
      {
        q: "Gizli mi?",
        a: "Geçmişiniz cihazınızda kalır ve ReplyLingo sunucularda kopya tutmaz. Ses yalnızca işlenirken OpenAI ve Google Cloud'a gider. Telefonunuzdaki veya bilgisayarınızdaki sesli mesaj kopyası Viber'ın dışındadır.",
      },
    ],
    related: [
      "sesli-mesaj-nasil-cevrilir",
      "whatsapp-sesli-mesaj-cevirme",
      "signal-sesli-mesaj-cevirme",
      "telegram-sesli-mesaj-cevirme",
    ],
  },
  {
    slug: "signal-sesli-mesaj-cevirme",
    enPath: "/translate-signal-voice-message",
    navLabel: "Signal sesli mesaj nasıl çevrilir?",
    title: "Signal sesli mesaj çevirme — ReplyLingo",
    description:
      "Signal sesli mesajı kaydetmenize izin verir ama çevirmez. Kaydedip ReplyLingo ile paylaşın, kendi dilinizde okuyun ve dinleyin.",
    h1: "Signal sesli mesaj nasıl çevrilir?",
    subtitle:
      "Signal'de çeviri düğmesi yok ama sesi kaydedebilirsiniz. İşte iPhone ve Android için tam adımlar ve gizlilik hakkında bir not.",
    lastUpdated: "Son güncelleme: Ekim 2026",
    note: "Signal yardım merkezine göre, Ekim 2026 itibarıyla.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "ReplyLingo ile Signal sesli mesajını çevirme",
      steps: [
        "ReplyLingo'yu App Store veya Google Play'den yükleyin ve misafir olarak devam edin.",
        "Signal'de sohbeti açın, kişinin adına dokunun ve medya listesinde ses sekmesine gidin.",
        "Sesli mesajı seçip kaydedin: iPhone'da paylaş simgesi ve Save Audio, Android'de üç nokta ve Save.",
        "Kaydedilen dosyayı Dosyalar uygulamasında açın, Paylaş'a dokunun ve ReplyLingo'yu seçin.",
        "Metni okuyun, çeviriyi dinleyin ve isterseniz cevabınızı kaydedin.",
      ],
    },
    sections: [
      {
        title: "Kısa cevap",
        paragraphs: [
          "Evet. Signal sesli mesajları kendisi çevirmez ama sohbetin medya listesinden sesi kaydedip dosyayı ReplyLingo ile paylaşabilirsiniz. iPhone'da bunun yolu paylaş simgesi ve Save Audio, Android'de üç nokta menüsü ve Save'dir.",
        ],
      },
      {
        title: "Signal sesli mesajlar için ne sunuyor?",
        paragraphs: [
          "Signal yardım merkezi, sesli mesajlar dahil medya ve dosyaları nasıl görüntüleyip kaydedeceğinizi anlatıyor. Sesli mesajlar için yerleşik bir transkripsiyon ya da çeviriden söz etmiyor, yani önce sesi uygulamadan çıkarmanız gerekiyor.",
        ],
      },
      {
        title: "iPhone'da",
        numbered: true,
        bullets: [
          "Sohbeti açın ve sohbet ayarları için kişinin adına dokunun.",
          "All Media'yı, sonra Audio sekmesini seçin.",
          "Sesli mesajı seçin, paylaş simgesine dokunun ve Save Audio'yu seçin. Daha hızlısı: sohbette mesaja uzun basın, paylaş simgesine dokunun ve Save Items'ı seçin.",
          "Kaydedilen sesi Dosyalar uygulamasında açın, Paylaş'a dokunun ve ReplyLingo'yu seçin.",
        ],
      },
      {
        title: "Android'de",
        numbered: true,
        bullets: [
          "Sohbeti açın, kişinin adına dokunun ve Shared media'ya girin.",
          "Audio'ya gidin ve sesli mesajı açın.",
          "Üç nokta düğmesine, sonra Save'e dokunun.",
          "Kaydedilen dosyayı dosya yöneticinizde açın, Paylaş'a dokunun ve ReplyLingo'yu seçin.",
        ],
      },
      {
        title: "Gizlilik hakkında bir not",
        paragraphs: [
          "Signal sohbetleri uçtan uca şifrelidir. Kaydedilmiş bir sesli mesaj, Signal'in dışında telefondaki sıradan bir dosyadır ve ReplyLingo ile paylaştığınızda ses, yazıya dökme ve çeviri süresince OpenAI ve Google Cloud'a gider. ReplyLingo sonrasında sunucularda kopya tutmaz ve geçmişiniz cihazınızda kalır; ama içerik çok hassassa paylaşmadan önce düşünün.",
        ],
      },
      {
        title: "Çalışmayan şeyler",
        bullets: [
          "Signal sesi hangi biçimde kaydettiğini belirtmiyor. Dosya açılmazsa mesajı WhatsApp veya Telegram'dan isteyin.",
          "ReplyLingo yaklaşık üç dakikalık kayıtlarla çalışır; daha uzunları kısaltılır veya reddedilir.",
          "iPhone'da uygulama her seferinde tek bir dosya alır.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Signal sesli mesajları çevirir mi?",
        a: "Hayır. Signal yardım merkezi sesli mesajlar için çeviri ya da transkripsiyon anlatmıyor. Sesi kaydedin ve ReplyLingo ile çevirin.",
      },
      {
        q: "Signal'de sesli mesajı nasıl kaydederim?",
        a: "iPhone: sohbet ayarları, All Media, Audio, seç, paylaş simgesi ve Save Audio. Android: kişinin adı, Shared media, Audio, aç, üç nokta ve Save.",
      },
      {
        q: "Özel Signal sohbetlerini çevirmek güvenli mi?",
        a: "Kaydedilmiş bir sesli mesaj Signal'in şifrelemesinin dışındadır ve ses çeviri sırasında OpenAI ve Google Cloud'a gider. Bu şekilde işlenmemesi gereken hiçbir şeyi paylaşmayın.",
      },
      {
        q: "Karşı tarafın dilinde sesli cevap verebilir miyim?",
        a: "Evet. Cevabınızı ReplyLingo'da kaydedin, çevrilmiş önizlemeyi dinleyin ve sesi Signal sohbetinde paylaşın.",
      },
    ],
    related: [
      "sesli-mesaj-nasil-cevrilir",
      "whatsapp-sesli-mesaj-cevirme",
      "telegram-sesli-mesaj-cevirme",
      "ses-kaydi-ses-dosyasi-cevirme",
    ],
  },
  {
    slug: "ses-kaydi-ses-dosyasi-cevirme",
    enPath: "/translate-audio-file-or-voice-memo",
    navLabel: "Ses kaydı veya ses dosyası nasıl çevrilir?",
    title: "Ses kaydı veya ses dosyası çevirme — ReplyLingo",
    description:
      "iPhone ve Android'de kısa bir ses kaydını veya e-postadaki ses dosyasını çevirin: paylaşın, okuyun, dinleyin. Biçimler ve sınırlar.",
    h1: "Ses kaydı veya ses dosyası nasıl çevrilir?",
    subtitle:
      "iPhone'daki ses kaydı uygulamasından, Android'in ses kaydedicisinden bir kayıt, e-posta eki ya da telefondaki bir dosya doğrudan ReplyLingo ile paylaşılabilir. İşte nasıl, ve sınırlar neler.",
    lastUpdated: "Son güncelleme: Ekim 2026",
    note: "Apple, Google ve Samsung yardım sayfalarına göre, Ekim 2026 itibarıyla.",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "ReplyLingo ile ses kaydı veya ses dosyası çevirme",
      steps: [
        "ReplyLingo'yu App Store veya Google Play'den yükleyin ve misafir olarak devam edin.",
        "Kaydı bulun: iPhone'da ses kaydı uygulamasında veya Dosyalar'da, Android'de kayıt uygulamanızda veya Dosyalar'da.",
        "Paylaş'a dokunun ve ReplyLingo'yu seçin. iPhone'da her seferinde bir dosya.",
        "Dilin algılanması, yazıya dökülmesi ve çevrilmesi için birkaç saniye bekleyin.",
        "Metni okuyun, çeviriyi dinleyin ve isterseniz cevabınızı kaydedin.",
      ],
    },
    sections: [
      {
        title: "Kısa cevap",
        paragraphs: [
          "Evet. Kaydı ses kaydı uygulamasında, Dosyalar'da ya da kayıt uygulamanızda açın, Paylaş'a dokunun ve ReplyLingo'yu seçin; birkaç saniye içinde kendi dilinizde yazıya dökülmüş metin ve çeviri elinizde olur. Uygulama yaklaşık üç dakikaya kadar kısa kayıtlar için yapıldı ve iPhone'daki daha uzun bir kaydı önce kısaltmanız gerekir.",
        ],
      },
      {
        title: "iPhone'da",
        numbered: true,
        bullets: [
          "Ses kaydı uygulamasını (Voice Memos) açın ve çevirmek istediğiniz kayda dokunun.",
          "Daha Fazla düğmesine, sonra Paylaş'a dokunun.",
          "Seçenekler'e dokunun ve tek bir .m4a dosyası oluşturan seçeneği seçin (İngilizce Rendered).",
          "Paylaşım sayfasında ReplyLingo'yu seçin.",
          "Dosyalar uygulamasındaki bir dosya ya da e-posta eki için: açın, Paylaş'a dokunun ve ReplyLingo'yu seçin.",
        ],
      },
      {
        title: "Android'de",
        numbered: true,
        bullets: [
          "Google Recorder: kayda uzun basın, dosyayı paylaş'a dokunun, Ses'i seçin, sonra ReplyLingo'yu seçin.",
          "Samsung Voice Recorder: kayda uzun basın, Paylaş'a dokunun, ses dosyasını (Voice file) ve ReplyLingo'yu seçin. Menü adları modele göre değişir.",
          "Dosya yöneticisindeki ya da e-postadaki dosya: açın, Paylaş'a dokunun ve ReplyLingo'yu seçin.",
        ],
      },
      {
        title: "Biçimler ve sınırlar",
        bullets: [
          "ReplyLingo diğer uygulamalardan paylaşılan ses dosyalarını alır: Android'de ses paylaşan her uygulamadan, iPhone'da her seferinde bir dosya.",
          "Süre: yaklaşık üç dakika. Daha uzun WAV, MP3 ve Ogg dosyaları ilk üç dakikaya kadar çevrilir. Daha uzun bir .m4a, yani iPhone ses kaydının biçimi, üç dakikanın altında tutulması uyarısıyla reddedilir; önce kısaltın.",
          "iPhone'da kısaltmak için kaydı ses kaydı uygulamasında açın ve düzenlemeyi kullanın.",
          "Boyut: yaklaşık 15 MB'tan büyük dosyalar kabul edilmez.",
          "Toplantı ya da ders için bir araç değil. ReplyLingo sesli mesajlar ve kısa kayıtlar için yapıldı.",
        ],
      },
      {
        title: "Telefonunuz zaten ne yapıyor?",
        paragraphs: [
          "iPhone 12 ve sonrasındaki ses kaydı uygulaması, kısıtlı bir dil listesinde ve her ülkede olmamak üzere kaydı yazıya dökebilir; Google Recorder da desteklenen Pixel telefonlarda transkripsiyon sunar. İkisi de orijinal dilde metin verir ve çevirmez; ReplyLingo'nun eklediği de tam bu.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "iPhone'daki bir ses kaydını çevirebilir miyim?",
        a: "Evet. Kaydı açın, Daha Fazla, Paylaş'a dokunun ve ReplyLingo'yu seçin. Üç dakikadan uzunsa önce kısaltın.",
      },
      {
        q: "Hangi ses biçimleri çalışır?",
        a: "ReplyLingo diğer uygulamalardan paylaşılan ses dosyalarını kabul eder; iPhone ses kaydının .m4a'sı, MP3, WAV ve WhatsApp'ın Ogg'u gibi. Okunamayan bir biçim reddedilebilir.",
      },
      {
        q: "Kayıt ne kadar uzun olabilir?",
        a: "Yaklaşık üç dakika. WAV, MP3 ve Ogg'da ilk üç dakika çevrilir; daha uzun bir .m4a'yı kısaltmanız gerekir.",
      },
      {
        q: "E-postadan gelen ya da Dosyalar'daki bir ses dosyasını çevirebilir miyim?",
        a: "Evet. Dosyayı açın, Paylaş'a dokunun ve ReplyLingo'yu seçin. iPhone'da her seferinde bir dosya.",
      },
      {
        q: "iPhone'daki ses kaydı uygulaması kayıtları çevirir mi?",
        a: "Hayır. Desteklenen iPhone'larda kaydın dilinde bir transkripsiyon gösterir. Çeviriyi ve sesli sürümü ReplyLingo ekler.",
      },
    ],
    related: [
      "sesli-mesaj-nasil-cevrilir",
      "iphone-sesli-mesaj-cevirme",
      "whatsapp-sesli-mesaj-cevirme",
      "signal-sesli-mesaj-cevirme",
    ],
  },
  {
    slug: "telegram-sesli-mesaj-cevirme",
    enPath: "/translate-telegram-voice-message",
    navLabel: "Telegram sesli mesaj nasıl çevrilir?",
    title: "Telegram sesli mesaj çevirme — ReplyLingo",
    description:
      "Telegram metni çevirir, sesli mesajları çevirmez. Telegram sesli mesajını ReplyLingo ile paylaşın ve kendi dilinizde sesli cevap verin.",
    h1: "Telegram sesli mesaj nasıl çevrilir?",
    subtitle:
      "Telegram'da Rusça, Arapça ya da konuşmadığınız başka bir dilde sesli mesaj mı aldınız? İşte anlamanın ve cevap vermenin en hızlı yolu.",
    lastUpdated: "Son güncelleme: Ekim 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Telegram sesli mesajını çevirme",
      steps: [
        "ReplyLingo'yu App Store veya Google Play'den yükleyin.",
        "Sesli mesajın bulunduğu Telegram sohbetini açın.",
        "Sesli mesaja uzun basın ve ilet ya da paylaş seçeneğini seçin.",
        "Paylaşım menüsünde ReplyLingo'yu seçin.",
        "Metni okuyun ve çeviriyi kendi dilinizde dinleyin.",
        "Cevabınızı kendi dilinizde kaydedin ve çevrilmiş sesi Telegram'dan geri gönderin.",
      ],
    },
    sections: [
      {
        title: "Kısa cevap",
        paragraphs: [
          "Bir Telegram sesli mesajını çevirmek için iPhone ya da Android'de ReplyLingo ile paylaşın. ReplyLingo konuşmayı yazıya döker, sizin dilinize çevirir ve çeviriyi birkaç saniyede sesli okur; sonra geri göndereceğiniz bir cevap kaydetmenize izin verir.",
        ],
      },
      {
        title: "Telegram sesli mesajları neden zahmetli?",
        paragraphs: [
          "Telegram yazılı mesajları çevirebilir ama sesli mesaj bir ses dosyasıdır: bir şey çevrilmeden önce birinin konuşmayı yazıya dökmesi gerekir. Elle yapmak, duyduğunuzu yazıp bir çeviriciye yapıştırmak demek ve bu yalnızca zaten çoğunu anlıyorsanız işe yarar.",
          "Tek başına yazıya dökmek de yetmez: Rusça bir metin yine Rusça bir metindir. İhtiyacınız olan, konuşmanın tek adımda yazıya dökülmesi, çevrilmesi ve okunması.",
        ],
      },
      {
        title: "Adım adım",
        numbered: true,
        bullets: [
          "ReplyLingo'yu App Store veya Google Play'den yükleyin ve misafir olarak devam edin.",
          "Telegram'da sesli mesaja uzun basın ve ilet ya da paylaş seçeneğini seçin.",
          "Telefonun paylaşım menüsünde ReplyLingo'yu seçin.",
          "ReplyLingo dili kendisi algılar, hangi dil olduğunu bilmeniz gerekmez.",
          "Metni okuyun ve çeviriyi dinleyin.",
          "Cevabınızı Türkçe kaydedin: uygulama bunu çevirir ve karşı tarafın dilinde söyler. Telegram'dan geri gönderin.",
        ],
      },
      {
        title: "Gruplar ve kanallar",
        paragraphs: [
          "ReplyLingo'nun yalnızca ses dosyasına ihtiyacı var; bu yüzden özel sohbetten, gruptan ya da kanaldan bir sesli mesaj, Telegram iletmenize veya paylaşmanıza izin verdiği sürece aynı şekilde çalışır. Hareketli bir grupta yalnızca sizi ilgilendirenleri çevirin: her biri ücretsiz plandaki sınıra sayılır.",
        ],
      },
      {
        title: "İpuçları",
        bullets: [
          "Tek konulu kısa mesajlar daha temiz çevrilir. Uzun bir düşünceyi iki mesaja bölmelerini isteyin.",
          "Yaklaşık üç dakikaya kadar mesajlar en iyi sonucu verir; daha uzunları üç dakikaya kısaltılır.",
          "Arka plan gürültüsü her konuşma tanıma sisteminin doğruluğunu düşürür.",
          "Para, sağlık ya da sözleşme gibi önemli konularda ayrıntıları gönderenle doğrulayın.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Telegram sesli mesajlarını çeviren bir uygulama var mı?",
        a: "Evet. iPhone ve Android için ReplyLingo, Telegram'daki ve ses dosyası paylaşabilen her uygulamadaki sesli mesajları çevirir.",
      },
      {
        q: "Telegram sesli mesajları kendisi çevirir mi?",
        a: "Telegram'ın çeviri araçları metin içindir. Bir sesli mesajın önce metne dönüşmesi gerekir. ReplyLingo yazıya dökmeyi, çeviriyi ve sesli okumayı tek adımda yapar.",
      },
      {
        q: "Hangi diller destekleniyor?",
        a: "100'den fazla; konuşulan dil otomatik algılanır. Sesli yanıt 55 tanesinde var; diğerlerinde çevrilmiş metni alırsınız.",
      },
      {
        q: "Ücretsiz mi?",
        a: "Ücretsiz başlayabilirsiniz; her hafta yenilenen 3 çeviri hakkı var. Pro aboneliği sınırı kaldırır.",
      },
      {
        q: "Çevrimdışı çalışır mı?",
        a: "Çevirmek ve kaydetmek için çalışmaz, çünkü işlem çevrimiçi yapılır. Önceki çevirileri Geçmiş'ten çevrimdışı dinleyebilirsiniz.",
      },
    ],
    related: [
      "sesli-mesaj-nasil-cevrilir",
      "whatsapp-sesli-mesaj-cevirme",
      "signal-sesli-mesaj-cevirme",
      "messenger-sesli-mesaj-cevirme",
    ],
  },
  {
    slug: "imessage-sesli-mesaj-cevirme",
    enPath: "/translate-imessage-audio-message",
    navLabel: "iMessage sesli mesaj nasıl çevrilir?",
    title: "iPhone'da iMessage sesli mesaj çevirme",
    description:
      "iPhone'daki Mesajlar uygulamasından gelen ses mesajını çevirin: ReplyLingo ile paylaşın, kendi dilinizde okuyun, onun dilinde sesli cevap verin.",
    h1: "iPhone'da iMessage sesli mesaj nasıl çevrilir?",
    subtitle:
      "Mesajlar'da bilmediğiniz bir dilde ses mesajı mı aldınız? İşte doğrudan iPhone'unuzda anlamanın ve cevap vermenin yolu.",
    lastUpdated: "Son güncelleme: Ekim 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "iMessage sesli mesajını çevirme",
      steps: [
        "ReplyLingo'yu App Store'dan indirin ve misafir olarak devam edin.",
        "Mesajlar'da ses mesajının altındaki saklama düğmesine (İngilizce Keep) dokunun ki süresi dolmasın.",
        "Ses mesajına uzun basın ve paylaşın.",
        "iOS paylaşım sayfasında ReplyLingo'yu seçin.",
        "Metni okuyun ve çeviriyi kendi dilinizde dinleyin.",
        "Cevabınızı kendi dilinizde kaydedin ve çevrilmiş sesi konuşmada paylaşın.",
      ],
    },
    sections: [
      {
        title: "Kısa cevap",
        paragraphs: [
          "Bir iMessage ses mesajını çevirmek için Mesajlar uygulamasından iPhone'unuzdaki ReplyLingo ile paylaşın. ReplyLingo mesajı yazıya döker, sizin dilinize çevirir ve birkaç saniyede sesli okur; cevabınızı kendi dilinizde kaydedersiniz ve karşı tarafa onun dilinde ulaşır.",
        ],
      },
      {
        title: "iPhone bunu neden kendiliğinden yapmıyor?",
        paragraphs: [
          "iMessage ses mesajı bir ses dosyasıdır: önce konuşmanın yazıya dökülmesi, sonra çevrilmesi gerekir. Bunu yapacak bir uygulama olmadan duyduğunuzu yazıp bir çeviriciye yapıştırmanız gerekirdi ve yine de onun dilinde sesli cevap veremezdiniz.",
        ],
      },
      {
        title: "Adım adım",
        numbered: true,
        bullets: [
          "ReplyLingo'yu App Store'dan indirin. Hesap gerekmez: misafir olarak devam edin.",
          "Mesajlar'da sesin yanında saklama düğmesini (Keep) görürseniz mesaj kaybolmasın diye dokunun.",
          "Ses mesajına uzun basın ve paylaşın.",
          "iOS paylaşım sayfasında ReplyLingo'yu seçin.",
          "Metni okuyun ve çeviriyi dinleyin.",
          "Cevabınızı Türkçe kaydedin. ReplyLingo çevirir ve karşı tarafın dilinde söyler, siz de sesi konuşmada paylaşırsınız.",
        ],
      },
      {
        title: "Ses mesajları kaybolmasın",
        paragraphs: [
          "Varsayılan olarak iPhone, saklamazsanız ses mesajlarını dinledikten kısa süre sonra silebilir. Otomatik saklamak için Ayarlar'a, sonra Mesajlar'a gidin ve ses mesajları bölümünde süre dolumunu Asla olarak ayarlayın. Böylece bir ses mesajını yalnızca geldiği an değil, sonra da çevirebilirsiniz.",
        ],
      },
      {
        title: "Bir örnek",
        paragraphs: [
          "iPhone'unuz var ve Amerika'daki bir arkadaşınız size iMessage'dan İngilizce ses mesajları gönderiyor. Bunları ReplyLingo ile paylaşıp Türkçe okuyorsunuz; cevap verdiğinizde Türkçe mesajınız ona İngilizce ulaşıyor.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "iMessage ses mesajlarını çeviren bir uygulama var mı?",
        a: "Evet. iPhone için ReplyLingo, Mesajlar uygulamasındaki ses mesajlarını iOS paylaşım sayfasından paylaştığınızda çevirir ve göndericinin dilinde sesli cevap vermenizi sağlar.",
      },
      {
        q: "Ses mesajım neden kayboldu?",
        a: "iPhone, saklamazsanız ses mesajlarını dinledikten kısa süre sonra silebilir. Ayarlar'da Mesajlar bölümünden süre dolumunu Asla yapın.",
      },
      {
        q: "Hangi diller destekleniyor?",
        a: "100'den fazla; otomatik algılanır.",
      },
      {
        q: "Ücretsiz mi?",
        a: "Ücretsiz başlayabilirsiniz; her hafta yenilenen 3 çeviri hakkı var. Pro aboneliği sınırı kaldırır.",
      },
    ],
    related: [
      "iphone-sesli-mesaj-cevirme",
      "sesli-mesaj-nasil-cevrilir",
      "ses-kaydi-ses-dosyasi-cevirme",
      "telegram-sesli-mesaj-cevirme",
    ],
  },
  {
    slug: "aile-icin-sesli-mesaj-ceviri",
    enPath: "/voice-message-translator-for-family",
    navLabel: "Aile için sesli mesaj çevirici",
    title: "Aile için sesli mesaj çevirici — ReplyLingo",
    description:
      "Anneanne, anne baba ya da akrabalar iyi bilmediğiniz bir dilde sesli mesaj mı gönderiyor? ReplyLingo ile çevirin, onların dilinde sesli cevap verin.",
    h1: "Aile için sesli mesaj çevirici: dil engeline rağmen yakın kalın",
    subtitle:
      "Yurt dışındaki anne baba, büyükanne ve büyükbaba ya da akrabalar tam konuşamadığınız bir dilde sesli mesaj gönderiyor. İletişimi nasıl sürdüreceğiniz: herkes kendi dilinde.",
    lastUpdated: "Son güncelleme: Ekim 2026",
    published: "2026-10-23",
    modified: "2026-10-23",
    howTo: {
      name: "Ailenizin başka dildeki sesli mesajlarını anlama",
      steps: [
        "Ailenizden sesli mesajları her zamanki gibi göndermeye devam etmelerini isteyin. Hiçbir şey yüklemeleri gerekmez.",
        "ReplyLingo'yu App Store veya Google Play'den yükleyin ve misafir olarak devam edin.",
        "WhatsApp'ta sesli mesaja uzun basın, Paylaş'a dokunun ve ReplyLingo'yu seçin.",
        "Metni okuyun ve çeviriyi dinleyin.",
        "Cevabınızı kendi dilinizde kaydedin ve çevrilmiş sesi WhatsApp'tan gönderin.",
      ],
    },
    sections: [
      {
        title: "Kısa cevap",
        paragraphs: [
          "Evet, ailenizin başka dildeki sesli mesajlarını onların konuşma biçimini değiştirmeden anlayabilirsiniz. Onlar mesajlarını her zamanki gibi gönderir; siz ReplyLingo ile paylaşır, çeviriyi okur ve dinler, ardından onlara kendi dillerinde ulaşan bir cevap kaydedersiniz.",
        ],
      },
      {
        title: "Yurt dışında yaşayan ailelerde çok tanıdık bir durum",
        paragraphs: [
          "Türkiye'deki anneanne Türkçe sesli mesaj kaydediyor, Almanya ya da Hollanda'da büyüyen torunlar ise yalnızca bir kısmını anlıyor. Ya da tersi: anne babanız taşındı ve siz yeni ülkelerinin dilini az biliyorsunuz. Yine de herkes sesli mesaj atıyor, çünkü gündelik konuşma böyle yürüyor.",
          "Bir çeviriciye yazmak kısa işler için yeter ama bir aile sesli mesajının en önemli yanını kaybettirir: annenizin ya da dedenizin sesi, tonu ve sıcaklığı.",
        ],
      },
      {
        title: "Günlük hayata nasıl oturuyor?",
        bullets: [
          "Aile sesli mesajı her zamanki gibi gönderir; yeni uygulama yok, onların tarafında değişiklik yok.",
          "Siz ReplyLingo ile paylaşırsınız ve birkaç saniyede metin ve sesli çeviri elinizde olur.",
          "Onlarla konuşur gibi kendi dilinizde sesli cevap verirsiniz.",
          "ReplyLingo cevabınızı çevirir ve onların dilinde söyler, siz de WhatsApp'tan gönderirsiniz.",
        ],
      },
      {
        title: "Bilmekte fayda var",
        bullets: [
          "ReplyLingo yaklaşık üç dakikalık sesli mesajlarla çalışır; daha uzunları üç dakikaya kısaltılır.",
          "Doktor randevusu, para ya da evrak gibi önemli konularda ayrıntıları yakınınızla doğrulayın.",
          "Sesli mesajların kendisi gibi eşzamansızdır: aynı saatte müsait olmanız gerekmez.",
          "Geçmiş telefonunuzda Geçmiş sekmesinde kalır; özel bir mesaja dönmek isterseniz oradan bulursunuz.",
        ],
        links: links(),
      },
    ],
    faqs: [
      {
        q: "Anne babamın ya da büyüklerimin bir şey yüklemesi gerekiyor mu?",
        a: "Hayır. ReplyLingo'ya yalnızca siz ihtiyaç duyarsınız. Onlar sesli mesajlarını WhatsApp'tan eskisi gibi gönderir.",
      },
      {
        q: "Anneannem güçlü bir aksan ya da şiveyle konuşuyorsa çalışır mı?",
        a: "ReplyLingo dili kendisi algılar ve 100'den fazla dili destekler; ancak çok güçlü bir aksan veya gürültü doğruluğu düşürebilir. Önemli ayrıntıları gönderenle doğrulayın.",
      },
      {
        q: "Gizli mi? Bunlar aile konuşmaları.",
        a: "Geçmişiniz cihazınızda kalır ve ReplyLingo sunucularda kopya tutmaz. Ses yalnızca işlenirken OpenAI ve Google Cloud'a gider.",
      },
      {
        q: "Bir sesli mesaj ne kadar uzun olabilir?",
        a: "En iyisi yaklaşık üç dakikaya kadar. Daha uzun olan baştan üç dakikaya kadar çevrilir ve uygulama bunu size bildirir.",
      },
      {
        q: "Ücretsiz mi?",
        a: "Ücretsiz başlayabilirsiniz; her hafta yenilenen 3 çeviri hakkı var. Pro aboneliği sınırı kaldırır.",
      },
    ],
    related: [
      "whatsapp-sesli-mesaj-cevirme",
      "baska-dilde-sesli-mesaja-cevap-verme",
      "sesli-mesaji-baska-dilde-anlama",
      "uzak-mesafe-iliski-ceviri",
    ],
  },
];
