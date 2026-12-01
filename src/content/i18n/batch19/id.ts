import { page19 } from "./build";

// Batch 19 (Bahasa Indonesia), 1 December 2026. App labels: ReplyLingo-Mobile/src/locales/id/common.json.
// Demand: Search Console "translate voice note ... gratis tanpa aplikasi". The page answers honestly that
// ReplyLingo is an app and lists the no-install options.
export const idB19 = [
  page19({
    slug: "aplikasi-gratis-terjemahkan-pesan-suara",
    navLabel: "Aplikasi gratis untuk translate voice note",
    title: "Aplikasi Gratis Translate Voice Note WhatsApp",
    description:
      "Ada aplikasi gratis untuk translate voice note? ReplyLingo: 3 terjemahan gratis per minggu tanpa akun di iPhone dan Android. Plus opsi tanpa aplikasi.",
    h1: "Adakah aplikasi gratis untuk menerjemahkan pesan suara WhatsApp?",
    subtitle: "Apa yang gratis, apa yang berbayar, dan pilihan lain jika Anda tidak ingin memasang aplikasi.",
    updated: "Terakhir diperbarui: 1 Desember 2026",
    short: [
      "Jawaban singkat",
      "Ada. ReplyLingo gratis untuk mulai di iPhone dan Android: 3 terjemahan per minggu, tanpa akun dan tanpa data pembayaran. Aplikasi mengenali bahasa secara otomatis, menerjemahkan ke 100+ bahasa, membacakan hasilnya, dan bisa membuat balasan suara (suara tersedia untuk 55 bahasa, suara sintetis). Jika sering dipakai, Pro menghilangkan batas. ReplyLingo adalah aplikasi kami.",
    ],
    extra: [
      [
        "Yang Anda dapatkan gratis",
        [
          "3 terjemahan yang diperbarui setiap minggu, tanpa data pembayaran.",
          "Deteksi bahasa otomatis, teks asli, dan terjemahan yang dibacakan.",
          "Balasan suara dalam bahasa lawan bicara. Pada paket gratis, balasan rekaman diakhiri sebutan singkat ReplyLingo; Pro menghapusnya.",
          "Masuk sebagai tamu: login Apple atau Google tidak wajib.",
          "Riwayat terjemahan tersimpan di ponsel Anda.",
        ],
      ],
      [
        "Kalau tidak mau memasang aplikasi",
        [
          "Ketik apa yang Anda dengar lalu tempel di Google Translate: gratis, tetapi lambat dan Anda harus cukup paham bahasanya.",
          "Putar pesan di dekat mikrofon perangkat lain yang membuka Google Translate: hasilnya sangat bergantung pada kebisingan.",
          "Transkrip WhatsApp: gratis untuk bahasa tertentu, tetapi hanya teks dalam bahasa yang sama, tanpa terjemahan.",
          "ReplyLingo sendiri tidak punya versi web: Anda perlu memasang aplikasinya.",
        ],
      ],
    ],
    steps: [
      "Cara translate voice note secara gratis",
      [
        "Pasang ReplyLingo dari App Store atau Google Play, lalu pilih Lanjutkan sebagai Tamu.",
        "Di WhatsApp, tekan lama pesan suara lalu ketuk Bagikan.",
        "Pilih ReplyLingo di menu berbagi.",
        "Baca dan dengarkan terjemahannya. Tampilkan asli memperlihatkan teks dalam bahasa aslinya.",
        "Untuk membalas, rekam dalam bahasa Anda, cek pratinjaunya, lalu bagikan ke obrolan.",
      ],
    ],
    checks: [
      "Hal yang perlu diketahui",
      [
        "Untuk pesan lebih dari 3 menit, 3 menit pertama yang diterjemahkan dan aplikasi memberi tahu Anda.",
        "Audio diproses oleh OpenAI dan Google Cloud. ReplyLingo tidak menyimpan salinannya di server.",
        "Pastikan lagi nama, angka, tanggal, dan alamat kepada pengirim.",
      ],
    ],
    links: [
      { href: "/pricing", label: "Harga dan paket gratis", en: "/pricing" },
      { href: "/faq", label: "Pertanyaan umum", en: "/faq" },
    ],
    faqs: [
      { q: "Apakah aplikasinya benar-benar gratis?", a: "Gratis untuk mulai: 3 terjemahan per minggu tanpa akun. Jika butuh lebih, ada langganan Pro, dan biaya hanya muncul jika Anda memilih berlangganan." },
      { q: "Bisakah translate voice note tanpa aplikasi?", a: "Bisa secara manual lewat Google Translate dengan mengetik atau memutar suaranya, tetapi lebih lambat. ReplyLingo memerlukan pemasangan aplikasi." },
      { q: "Apakah perlu membuat akun?", a: "Tidak. Anda bisa mulai sebagai tamu." },
      { q: "Apakah bisa di Android dan iPhone?", a: "Bisa. ReplyLingo tersedia di Google Play dan App Store." },
    ],
    related: ["terjemahkan-pesan-suara-whatsapp", "aplikasi-terbaik-terjemahkan-vn-whatsapp", "terjemahkan-pesan-suara-inggris-ke-indonesia"],
    relatedEn: ["/free-voice-message-translator-app"],
  }),
];
