import { page34 } from "./build";

const updated = "Terakhir diperbarui: 20 Desember 2026";
const processing =
  "Groq mengubah suara menjadi teks (cadangan OpenAI), OpenAI menerjemahkan, dan suara terjemahan dibuat oleh Google Cloud. ReplyLingo tidak menyimpan salinan audio di servernya.";
const note =
  "Info aplikasi lain diambil dari halaman dan listing toko mereka sendiri, dibaca 18 November – 7 Desember 2026. “Tidak disebutkan” berarti halamannya tidak membahas hal itu.";
const headers = ["Pilihan", "Cara VN masuk", "Terjemahan", "Balasan suara", "Gratis"];
const google = ["Google Terjemahan", "Impor pesan suara tidak disebutkan", "Ya, teks dan percakapan langsung", "Tidak untuk VN yang diterima", "Gratis"];
const vocalingo = ["VocaLingo", "Bagikan, unggah file, atau rekam", "Ya, 100+ bahasa menurut halamannya", "Ya, suara kloning", "Token gratis dan Premium"];

export const idB34 = [
  page34({
    slug: "aplikasi-android-terbaik-terjemahkan-pesan-suara",
    navLabel: "Aplikasi Android terbaik untuk terjemahkan pesan suara",
    title: "Aplikasi Android terbaik untuk terjemahkan VN (2026)",
    description:
      "Aplikasi Android apa yang bisa menerjemahkan VN WhatsApp atau Telegram? ReplyLingo, ChatTune, Hearless, dan Google Terjemahan dibandingkan.",
    h1: "Aplikasi Android terbaik untuk menerjemahkan pesan suara",
    subtitle: "Dapat VN dalam bahasa asing di HP Samsung, Xiaomi, Oppo, atau Vivo? Ini aplikasi yang cocok untuk tiap kebutuhan.",
    updated,
    short: [
      "Jawaban singkat",
      "Untuk memahami VN dalam bahasamu dan membalas dengan suara di Android, pakai ReplyLingo: bagikan VN dari WhatsApp atau Telegram ke ReplyLingo, baca dan dengarkan terjemahannya, lalu rekam balasanmu dalam bahasa Indonesia yang akan diucapkan dalam bahasa lawan bicara. Mulainya gratis dan tanpa akun. Kalau cukup teks saja, Hearless bisa dipakai; kalau kamu hanya pakai WhatsApp dan ingin terjemahan langsung di atas chat, ChatTune juga pilihan. ReplyLingo adalah aplikasi kami.",
    ],
    compare: {
      title: "Perbandingan aplikasi",
      note,
      headers,
      rows: [
        ["ReplyLingo", "Menu Bagikan", "100+ bahasa, teks dan suara", "Ya, suara sintetis", "Gratis untuk mulai"],
        ["ChatTune", "Di layar WhatsApp, lewat izin Aksesibilitas", "Ya, khusus WhatsApp", "Ya", "Dengan iklan"],
        ["Hearless", "VN diubah jadi teks", "Tidak disebutkan di listing toko", "Tidak", "2 menit pertama, lalu paket"],
        vocalingo,
        google,
      ],
    },
    picks: [
      "Pilih yang mana?",
      [
        "Paham isi VN dan membalas dengan suara: ReplyLingo.",
        "Hanya teks dalam bahasa yang sama: Hearless atau transkrip bawaan WhatsApp.",
        "Hanya WhatsApp, terjemahan di atas chat: ChatTune (khusus Android).",
        "Mendengar terjemahan dengan suara kloning: VocaLingo.",
        "Ngobrol langsung dengan orang di depanmu: Google Terjemahan.",
      ],
    ],
    steps: [
      "Cara menerjemahkan VN di Android",
      [
        "Pasang ReplyLingo dari Google Play, lalu lanjutkan sebagai tamu.",
        "Di WhatsApp atau Telegram, tekan lama VN-nya lalu ketuk Bagikan.",
        "Pilih ReplyLingo dari daftar.",
        "Baca dan dengarkan terjemahannya. Ketuk Tampilkan asli untuk melihat teks dalam bahasa yang diucapkan.",
        "Rekam balasanmu dalam bahasa Indonesia, dengarkan pratinjaunya, lalu kirim ke chat yang sama.",
      ],
    ],
    checks: ["Sebelum mengandalkan terjemahan", ["Rekaman yang bising membuat terjemahan kurang akurat.", processing, "Pastikan nama, angka, tanggal, dan alamat langsung ke pengirimnya."]],
    links: [{ href: "/id/terjemahkan-pesan-suara-whatsapp", label: "Panduan menerjemahkan VN WhatsApp" }],
    faqs: [
      { q: "Aplikasi Android apa yang paling bagus untuk terjemahkan VN?", a: "Kalau kamu ingin paham isinya dan membalas dengan suara, ReplyLingo. Aplikasi ini menerima VN yang dibagikan, membacakan terjemahannya, dan mengucapkan balasanmu dalam bahasa lawan bicara." },
      { q: "Apakah bisa di Samsung, Xiaomi, Oppo, dan Vivo?", a: "Bisa. ReplyLingo ada di Google Play dan memakai menu Bagikan bawaan Android, jadi merek HP tidak berpengaruh." },
      { q: "Ada aplikasi gratis?", a: "ReplyLingo gratis untuk mulai, tanpa akun atau kartu. Google Terjemahan gratis, tapi VN yang diterima tidak bisa langsung dimasukkan ke sana." },
      { q: "Bisa VN bahasa Arab atau Inggris diterjemahkan ke bahasa Indonesia?", a: "Bisa. ReplyLingo mengenali lebih dari 100 bahasa dan menampilkan serta membacakan terjemahan dalam bahasa yang kamu pilih." },
    ],
    related: ["aplikasi-terbaik-terjemahkan-vn-whatsapp", "aplikasi-gratis-terjemahkan-pesan-suara", "terjemahkan-pesan-suara-whatsapp", "aplikasi-terbaik-terjemahkan-vn-instagram"],
    relatedEn: [],
  }),
  page34({
    slug: "aplikasi-terbaik-terjemahkan-vn-instagram",
    navLabel: "Aplikasi terbaik untuk terjemahkan VN Instagram",
    title: "Aplikasi terbaik untuk terjemahkan VN Instagram (2026)",
    description:
      "Aplikasi apa yang bisa menerjemahkan VN Instagram? Cara rekam layar, ambil audionya, lalu terjemahkan, plus perbandingan ReplyLingo dan Notta.",
    h1: "Aplikasi terbaik untuk menerjemahkan VN Instagram",
    subtitle: "Instagram tidak mengizinkan VN dibagikan ke aplikasi lain. Ini cara tetap memahaminya dan membalas dengan suara.",
    updated,
    short: [
      "Jawaban singkat",
      "Untuk memahami VN Instagram dalam bahasamu dan membalas dengan suara, pakai ReplyLingo (iPhone dan Android). Karena Instagram tidak bisa membagikan VN, rekam layar saat VN diputar, ambil audionya dari video, lalu bagikan file audionya ke ReplyLingo. Mulainya gratis dan tanpa akun. Kalau hanya ingin membaca teks dalam bahasa aslinya, transkrip bawaan Instagram sudah cukup. ReplyLingo adalah aplikasi kami.",
    ],
    compare: {
      title: "Perbandingan pilihan",
      note: "Instagram: Pusat Bantuan Instagram, Oktober 2026. " + note,
      headers,
      rows: [
        ["ReplyLingo", "Rekam layar, ambil audio, bagikan file", "100+ bahasa, teks dan suara", "Ya, suara sintetis", "Gratis untuk mulai"],
        ["Instagram", "Di dalam chat (transkrip)", "Hanya transkrip dalam bahasa yang diucapkan", "Tidak", "Gratis"],
        vocalingo,
        ["Notta", "Unggah file atau tautan", "Transkrip dan terjemahan, menurut halaman harganya", "Tidak disebutkan", "Paket gratis terbatas"],
        google,
      ],
    },
    picks: [
      "Pilih yang mana?",
      [
        "Paham isi VN dan membalas dengan suara: ReplyLingo.",
        "Membaca apa yang diucapkan dalam bahasa aslinya: transkrip Instagram.",
        "Mendengar terjemahan dengan suara kloning setelah punya file-nya: VocaLingo.",
        "Rekaman panjang dan rapat: Notta.",
        "Pesan teks Instagram: fitur Lihat terjemahan di Instagram.",
      ],
    ],
    steps: [
      "Cara menerjemahkan VN Instagram",
      [
        "Pasang ReplyLingo dari App Store atau Google Play, lalu lanjutkan sebagai tamu.",
        "Mulai rekam layar (iPhone: Pusat Kontrol; Android: Setelan Cepat, dengan suara media) lalu putar VN di Instagram. Hentikan rekaman setelah selesai.",
        "Ambil audionya dari video: di iPhone lewat aplikasi Pintasan dengan tindakan “Enkode Media” dan opsi “Audio Saja”, di Android dengan aplikasi pengubah video ke audio.",
        "Bagikan file audionya dan pilih ReplyLingo.",
        "Baca dan dengarkan terjemahannya, rekam balasanmu dalam bahasa Indonesia, lalu bagikan.",
      ],
    ],
    checks: [
      "Sebelum mengandalkan terjemahan",
      [
        "Kalau hasil rekam layar tanpa suara, rekam VN yang diputar dengan perekam suara HP lain, atau minta pengirim mengirim ulang lewat WhatsApp atau Telegram.",
        processing,
        "Rekam hanya percakapan yang kamu ikuti, dan pastikan nama, angka, serta tanggal ke pengirimnya.",
      ],
    ],
    links: [{ href: "/id/simpan-pesan-suara-messenger-instagram-telegram", label: "Cara menyimpan VN dari Messenger, Instagram, dan Telegram" }],
    faqs: [
      { q: "Ada aplikasi untuk menerjemahkan VN Instagram?", a: "Ada. ReplyLingo menerjemahkan VN begitu audionya sampai ke aplikasi, membacakan terjemahannya, dan memungkinkan kamu membalas dengan suara. Untuk mendapatkan audionya, pakai cara rekam layar." },
      { q: "Bisakah VN Instagram dibagikan langsung?", a: "Tidak, Instagram tidak menyediakan opsi itu. Karena itu yang dibagikan adalah file audio dari rekaman layar." },
      { q: "Apakah Instagram menerjemahkan VN sendiri?", a: "Kami tidak menemukan fitur itu. Instagram menampilkan transkrip dalam bahasa yang diucapkan; terjemahan dijelaskan untuk pesan teks." },
      { q: "Apakah gratis?", a: "ReplyLingo gratis untuk mulai, tanpa akun atau data pembayaran." },
    ],
    related: ["simpan-pesan-suara-messenger-instagram-telegram", "aplikasi-terbaik-terjemahkan-vn-whatsapp", "aplikasi-android-terbaik-terjemahkan-pesan-suara", "aplikasi-gratis-terjemahkan-pesan-suara"],
    relatedEn: [],
  }),
];
