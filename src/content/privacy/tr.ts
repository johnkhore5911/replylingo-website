import type { PrivacyDoc } from "./types";

export const tr: PrivacyDoc = {
  "title": "ReplyLingo Gizlilik: Sesinizi asla kaydetmiyoruz",
  "description": "ReplyLingo sesli mesajlarınızı asla saklamaz ve kimse onları dinlemez. Neyin işlendiği, kimin aldığı ve sakladığımız az şey.",
  "h1": "Gizlilik Politikası",
  "subtitle": "Kısacası: ReplyLingo seslerinizi, dökümlerinizi ve çevirilerinizi asla saklamaz ve sesli mesajlarınızı kimse dinlemez. Burada neyin işlendiğini, kimin aldığını, nedenini ve sakladığımız az şeyi tam olarak açıklıyoruz.",
  "updated": "Son güncelleme: Aralık 2026",
  "languageLabel": "Dil",
  "notice": "Bu çeviri size kolaylık olsun diye sunulmuştur. Aralarında fark olursa İngilizce sürüm geçerlidir.",
  "englishLinkLabel": "İngilizce sürümü oku",
  "summary": {
    "heading": "Kısaca: Sesinizi asla kaydetmiyoruz",
    "points": [
      {
        "lead": "Sesiniz yalnızca çeviri için kullanılır, sonra silinir. Kimse dinlemez.",
        "body": "Bir sesli mesaj paylaştığınızda veya kaydettiğinizde ses, şifreli bir bağlantıyla Groq'a gider ve Groq onu metne dönüştürür (Groq kullanılamıyorsa bunu OpenAI yapar). Ardından OpenAI metni çevirir. ReplyLingo'da kimse sesinizi dinlemez veya mesajlarınızı okumaz. Sesli mesajların çoğu yalnızca bellekte işlenir ve asla kaydedilmez. 2 MB'tan büyük dosyalar, doğrudan gönderilemeyecek kadar büyük oldukları için özel ve şifreli bir Cloudflare R2 depolama alanına yüklenir; işlem bittiği anda, başarılı olsun ya da olmasın silinir ve otomatik bir temizlik kalan her şeyi 1 gün içinde kaldırır. Döküm, çeviri ve oluşturulan ses asla sunucularımızda saklanmaz."
      },
      {
        "lead": "Ses, kaydınızdan değil metinden üretilir.",
        "body": "Yalnızca çevrilmiş metin (asla sesiniz değil) Google Cloud Text-to-Speech'e veya Farsça, Zuluca ve İrlandaca gibi birkaç dil için ElevenLabs'e gönderilir; böylece sesli çeviri oluşturulur ve doğrudan telefonunuza döner."
      },
      {
        "lead": "Geçmişiniz telefonunuzda kalır.",
        "body": "Sohbetler yalnızca kendi cihazınızda tutulur. Sunucularımızda kopyası yoktur; yani okuyabileceğimiz, satabileceğimiz ya da kaybedebileceğimiz hiçbir şey yoktur."
      },
      {
        "lead": "Temel oturum bilgileri dışında, kötüye kullanımı önlemek için yalnızca kullanımı tutarız.",
        "body": "Apple veya Google ile giriş yaparsanız temel giriş bilgilerinizi tutarız; misafirlerin böyle bir bilgisi yoktur. Bunun dışında yalnızca bir sayaç tutarız: hesap kimliğiniz, kaç ücretsiz çeviri kullanıldığı, abonelik durumunuz ve özetlenmiş (hash) bir cihaz kimliği; böylece ücretsiz haklar kötüye kullanılamaz. Hepsi bu. Hiçbiri ses, metin ya da söylediklerinizi içermez. Hesabınızı silerseniz, hesabı ve ona bağlı her şeyi kaldırırız. Yalnızca karma (hash) haline getirilmiş cihaz tanımlayıcısını ve ücretsiz kullanım sayacını, sizinle veya hesabınızla bağlantısı olmadan saklarız ve 12 ay kullanılmazsa sileriz. Bize «Yardım ve geri bildirim» üzerinden yazarsanız, yanıtlayabilmek için bu konuşmanın metnini (ve hesap kimliğinizi) 12 ay boyunca saklar, ardından otomatik olarak sileriz."
      }
    ],
    "transparency": {
      "before": "Tam şeffaflık için: Groq, OpenAI, Google ve ElevenLabs sonucu size döndürmek için verileri kendi koşullarına göre işler. ReplyLingo, Groq'ta Sıfır Veri Saklama'yı (Zero Data Retention) açtı; bu yüzden Groq sesini ve dökümünü saklamaz. OpenAI, modellerini API verileriyle eğitmediğini ve döküm için gönderilen sesi saklamadığını belirtir; çeviri için gönderilen metin, standart koşullarına göre kötüye kullanım takibi için 30 güne kadar tutulabilir. Google, Cloud Text-to-Speech'e gönderilen metni kaydetmediğini belirtir. Bkz. ",
      "openaiLink": "OpenAI veri denetimleri",
      "between": " ve ",
      "googleLink": "Google veri günlüğü politikası",
      "after": ". Uygulamaları, kendilerinin Aralık 2026'da yayımladığı şekildedir ve değişebilir."
    }
  },
  "sections": [
    {
      "title": "ReplyLingo neleri işler",
      "paragraphs": [
        "ReplyLingo, yalnızca siz bir çeviri başlattığınızda aşağıdakileri işler. Arka planda ya da sizin bir işleminiz olmadan asla kayıt yapmaz. Mikrofon erişimi işletim sisteminiz üzerinden istenir ve cihaz ayarlarından istediğiniz an geri alabilirsiniz."
      ],
      "bullets": [
        "ReplyLingo'da yaptığınız ses kayıtları ve başka bir uygulamadan paylaştığınız sesler",
        "Bu sesin yazıya dökülmüş hâli (metin)",
        "Çevrilmiş metin",
        "Sesli çeviri (üretilen ses)"
      ]
    },
    {
      "title": "Kimler alır",
      "bullets": [
        "Groq: sesten metne dönüştürme, ilk olarak kullanılır. Sesinizi alır.",
        "OpenAI: dil algılama ve çeviri. Dökümü alır; sesinizi yalnızca Groq kullanılamıyorsa alır.",
        "Google Cloud: metinden sese dönüştürme. Sesli çıktıyı oluşturmak için yalnızca çevrilmiş metni alır. Sesi olmayan dillerde hiçbir şey gönderilmez.",
        "ElevenLabs: birkaç dil için (Farsça, Zuluca ve İrlandaca gibi) metinden sese dönüştürme. Yalnızca çevrilmiş metni alır.",
        "Cloudflare R2: 2 MB'tan büyük sesli mesajlar için geçici depolama. Ses dosyasını yalnızca işlem bitene kadar tutar, sonra silinir (1 gün içinde otomatik temizlik)."
      ],
      "paragraphs": [
        "Her sağlayıcı verileri yalnızca isteğinizin sonucunu döndürmek için, kendi koşullarına göre işler. Kayıtlarınızı, metinlerinizi veya çevirilerinizi başka hiçbir hizmet almaz."
      ]
    },
    {
      "title": "Ne saklıyoruz ve ne kadar süre",
      "bullets": [
        "Dökümler, çeviriler ve oluşturulan ses: ReplyLingo bunları saklamaz. Yalnızca isteğiniz işlenirken bellekte bulunurlar ve asla bir veritabanına yazılmazlar. ReplyLingo'da kimse sesinizi dinlemez veya mesajlarınızı okumaz.",
        "2 MB'tan büyük sesli mesajlar: yalnızca işlenirken özel bir Cloudflare R2 depolama alanında tutulur, ardından işlem başarılı olsun ya da olmasın hemen silinir. Otomatik bir kural kalan her şeyi 1 gün sonra siler. Daha küçük sesli mesajlar asla saklanmaz.",
        "Sohbet geçmişi: siz silene, uygulama verilerini temizleyene veya uygulamayı kaldırana kadar yalnızca kendi cihazınızda tutulur. ReplyLingo'ya yüklenmez.",
        "Kullanım kayıtları (hesap kimliği, çeviri sayaçları, abonelik durumu, özetlenmiş bir cihaz kimliği ve yalnızca sağlayıcı adı, süre ve başarı bilgisi içeren teknik günlükler): ücretsiz limitleri uygulamak ve kötüye kullanımı önlemek için tutulur. Ses veya metin içermez.",
        "Kötüye kullanımı önleme amaçlı cihaz kaydı (cihaz tanımlayıcısının tek yönlü özeti, o cihazda kullanılan ücretsiz çeviri sayacı ve tek seferlik promosyon bonusunun daha önce kullanılıp kullanılmadığı): yalnızca ücretsiz limitleri uygulamak ve kötüye kullanımı önlemek için kullanılır. Hesabınızı sildiğinizde hesapla bağlantısı kesilir ve artık sizinle ilişkilendirilmez; reklam veya takip için kullanılmaz ve paylaşılmaz. 12 ay kullanılmazsa otomatik olarak silinir.",
        "Hesap bilgileri (Apple veya Google ile girişten gelen ad ve e-posta, kullanıyorsanız): hesabınız var olduğu sürece tutulur ve hesabı sildiğinizde silinir.",
        "ReplyLingo sunucularındaki tek ses, önceden ürettiğimiz örnek sesler ve kısa “Sent with ReplyLingo” notudur; kimsenin kaydı asla değildir.",
        "«Yardım ve geri bildirim» mesajları (Ayarlar'dan bize göndermeyi seçtiğiniz metin, yanıtlarımız, hesap kimliğiniz, uygulama sürümü ve dili): yalnızca size yanıt vermek ve sorunları gidermek için kullanılır, asla reklam için kullanılmaz. Her mesaj yazıldıktan 12 ay sonra otomatik olarak silinir ve hesabınızı sildiğinizde hepsi hemen silinir."
      ]
    },
    {
      "title": "Hesap ve kullanım",
      "paragraphs": [
        "ReplyLingo'yu misafir olarak kullanabilir ya da Apple veya Google ile giriş yapabilirsiniz. Hesap zorunlu değildir.",
        "Ücretsiz çeviriler, ücretsiz haklar kötüye kullanılmasın diye hesap ve cihaz başına sayılır. Kullanımınız hakkında tutulan tek şey bu sayaçtır."
      ]
    },
    {
      "title": "Verileriniz nasıl kullanılır",
      "bullets": [
        "Konuşmayı yazıya dökmek",
        "Mesajları diller arasında çevirmek",
        "Sesli çeviriler ve yanıtlar üretmek",
        "Sohbet geçmişinizi cihazınızda tutmak"
      ],
      "paragraphs": [
        "Sohbetleriniz asla reklam, profil çıkarma veya ilgisiz herhangi bir amaç için kullanılmaz."
      ]
    },
    {
      "title": "Tercihleriniz ve rızanız",
      "paragraphs": [
        "ReplyLingo yapay zekâ işlemesi olmadan çeviri yapamaz. Kayıt, paylaşma veya çeviri özelliklerini kullanarak, sesinizin ve metninizin yalnızca istediğiniz çeviriyi veya sesi üretmek amacıyla yukarıda açıklandığı gibi Groq, OpenAI, Google Cloud ve ElevenLabs'e gönderildiği konusunda bilgilendirilmiş olursunuz.",
        "Kontrol sizde: siz bir çeviri başlatmadıkça hiçbir yapay zekâ sağlayıcısına hiçbir şey gönderilmez. Mikrofon iznini cihaz ayarlarından istediğiniz an geri alabilir veya yapay zekâ özelliklerini kullanmayı bırakabilirsiniz.",
        "Rızanızı geri çekerseniz ReplyLingo yapay zekâ sağlayıcılarına veri göndermeyi bırakır ve bunlara bağlı özellikler (yazıya dökme, çeviri, ses) tekrar onay verene kadar kullanılamaz. Cihazınızdaki geçmiş etkilenmez."
      ]
    },
    {
      "title": "Verilerinizi silme",
      "bullets": [
        "Sohbet geçmişi, ses, yazıya dökülmüş metinler ve çeviriler: geçmişinizi uygulamadan silin ya da cihazınızdaki her şeyi kaldırmak için uygulama verilerini temizleyin veya uygulamayı kaldırın.",
        "Hesap: hesabınızı uygulamadan silin veya hesabınızın ve giriş verilerinizin silinmesini istemek için aşağıdaki adrese yazın."
      ],
      "paragraphs": [
        "ReplyLingo sunucuda sohbetlerinizin hiçbir kopyasını tutmadığı için silebileceğimiz bir sohbet verisi yoktur. Groq, OpenAI, Google Cloud veya ElevenLabs'in bir isteği yerine getirmek için işlediği veriler kendi politikalarına tabidir. Cloudflare R2'de geçici olarak tutulan büyük sesli mesajlar zaten işlemden hemen sonra silinir (en geç 1 gün içinde). Hesabınız silindiğinde hesap kaydı, oturum açma tanımlayıcıları, ad, e-posta ve gönderdiğiniz tüm geri bildirimler silinir. Yalnızca yukarıda açıklanan kötüye kullanımı önleme amaçlı cihaz kaydını (cihaz tanımlayıcısının tek yönlü özeti ve ücretsiz kullanım sayacı; sizinle veya hesabınızla bağlantısı yok) saklarız; böylece bir hesabı silip yeniden oluşturmak tekrar ücretsiz kullanım elde etmek için kullanılamaz. Bu kayıt 12 ay kullanılmazsa otomatik olarak silinir."
      ]
    },
    {
      "title": "Analitik",
      "paragraphs": [
        "Anonim analitik verileri topluyoruz. Ses, metin veya sohbet içeriği barındırmaz ve asla reklam için kullanılmaz. Şunları içerir:"
      ],
      "bullets": [
        "Uygulama sürümü",
        "Cihaz modeli",
        "Çökme kayıtları",
        "Özellik kullanımı"
      ]
    },
    {
      "title": "Abonelikler",
      "paragraphs": [
        "Abonelikler RevenueCat üzerinden yönetilir ve App Store veya Google Play tarafından faturalandırılır.",
        "RevenueCat, satın alımları yönetmek için gereken abonelik durumunu işler. ReplyLingo ödeme kartı bilgilerinizi almaz."
      ]
    },
    {
      "title": "Güvenlik",
      "paragraphs": [
        "Sektör standardı güvenlik uygulamaları kullanıyoruz. Yapay zekâ sağlayıcılarına gönderilen veriler şifreli bağlantılar üzerinden iletilir. Seslerin çoğu yalnızca bellekte işlenir. 2 MB'tan büyük sesli mesajlar, yalnızca sunucumuzun erişebildiği özel ve şifreli bir Cloudflare R2 depolama alanında kısa süre tutulur ve işlem bittiği anda silinir (en geç 1 gün içinde). Hiçbir şey bir veritabanına yazılmaz; bu nedenle sızabilecek kayıtlı bir ses yoktur."
      ]
    },
    {
      "title": "Çocuklar",
      "paragraphs": [
        "ReplyLingo 13 yaşın altındaki çocuklara yönelik değildir."
      ]
    }
  ],
  "contact": {
    "heading": "İletişim",
    "email": "E-posta:",
    "phone": "Telefon:"
  }
};
