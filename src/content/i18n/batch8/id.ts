import type { LocalizedLanguage } from "../types";
import { coreLanguage } from "./core";

// Bahasa Indonesia. Ditulis secara alami untuk penutur Indonesia, bukan terjemahan kata demi kata.
// Label di aplikasi ("Bagikan", "Tampilkan asli", "Rekam", "Riwayat", "Pengaturan", "Salin Transkrip")
// diambil dari teks aplikasi sendiri (ReplyLingo-Mobile/src/locales/id/common.json).

const STEPS = [
  "Pasang ReplyLingo dari App Store atau Google Play, lalu lanjutkan sebagai tamu.",
  "Di WhatsApp atau Telegram, tekan lama pesan suara lalu ketuk Bagikan.",
  "Pilih ReplyLingo dari daftar berbagi.",
  "Tunggu beberapa detik: ReplyLingo mendeteksi bahasa, mentranskripsikan, lalu menerjemahkannya.",
  "Baca terjemahannya dan dengarkan dalam bahasamu. Ketuk Tampilkan asli untuk melihat teks dalam bahasa yang diucapkan.",
  "Di tab Rekam, ucapkan balasanmu dalam bahasamu, dengarkan pratinjau terjemahannya, lalu kirim ke obrolan yang sama lewat menu berbagi.",
];

const FAQ_PRICE = {
  q: "Berapa harga ReplyLingo?",
  a: "Kamu bisa mulai gratis: ada 3 kredit gratis tanpa data kartu. Pesan suara yang kamu bagikan memakai setengah kredit, dan balasan yang kamu rekam memakai satu kredit. Paket Pro menghilangkan batas itu; harganya berbeda tiap negara dan ditampilkan di aplikasi sebelum berlangganan, dengan masa percobaan gratis 3 hari untuk pelanggan baru.",
};

const FAQ_LENGTH = {
  q: "Seberapa panjang pesan suara yang bisa diterjemahkan?",
  a: "Hasil terbaik untuk pesan sekitar tiga menit. Jika lebih panjang, tiga menit pertama yang diterjemahkan dan aplikasi memberi tahu kamu.",
};

export const id: LocalizedLanguage = coreLanguage({
  lang: "id",
  locale: "id",
  ogLocale: "id_ID",
  dir: "ltr",
  updated: "Diperbarui: November 2026",
  ui: {
    guideEyebrow: "Panduan",
    breadcrumbHome: "Beranda",
    faqHeading: "Pertanyaan umum",
    relatedHeading: "Panduan terkait:",
    ctaTitle: "Coba di pesan suara berikutnya",
    ctaSubtitle: "Gratis untuk mulai. Tanpa daftar akun.",
    hubTitle: "ReplyLingo: penerjemah pesan suara WhatsApp",
    hubSubtitle:
      "Pahami pesan suara berbahasa asing dalam hitungan detik: baca dan dengarkan terjemahannya, lalu balas dengan suara dalam bahasa lawan bicaramu. Cukup bagikan pesannya ke ReplyLingo.",
    hubDescription:
      "Terjemahkan pesan suara WhatsApp dengan ReplyLingo: baca dan dengarkan terjemahannya, lalu balas dengan suara dalam bahasa mereka. Untuk iPhone dan Android.",
    hubGuidesHeading: "Panduan dalam bahasa Indonesia",
    languageName: "Bahasa Indonesia",
    appStore: "Unduh di App Store",
    googlePlay: "Dapatkan di Google Play",
    englishVersion: "Read this guide in English",
  },
  hubSections: [
    {
      title: "Cara kerja ReplyLingo",
      bullets: [
        "Bagikan pesan suara dari WhatsApp (atau aplikasi lain) ke ReplyLingo.",
        "Aplikasi mendeteksi bahasanya, mentranskripsikan, menerjemahkan ke bahasamu, lalu membacakannya.",
        "Rekam balasanmu dalam bahasamu; ReplyLingo menerjemahkan dan mengucapkannya dalam bahasa lawan bicara.",
        "Kirim balasan yang sudah diterjemahkan ke obrolan yang sama.",
      ],
    },
    {
      title: "Yang perlu kamu tahu di awal",
      bullets: [
        "Gratis untuk mulai: 3 kredit gratis, tanpa data kartu.",
        "Aplikasi untuk iPhone dan Android; bisa langsung dipakai sebagai tamu.",
        "Tampilan aplikasi tersedia dalam bahasa Indonesia.",
        "Menerjemahkan ke 100+ bahasa, dengan balasan suara di 55 bahasa.",
      ],
    },
  ],
  hubFaqs: [
    {
      q: "Apakah ReplyLingo hanya untuk WhatsApp?",
      a: "Tidak. Aplikasi ini dibuat terutama untuk pesan suara WhatsApp, tetapi bisa dipakai dengan aplikasi apa pun yang dapat membagikan file audio, seperti Telegram, Signal, dan iMessage.",
    },
    {
      q: "Bahasa apa saja yang didukung?",
      a: "Menerjemahkan ke 100+ bahasa, dan balasan suara tersedia di 55 di antaranya; untuk bahasa lain kamu mendapat teks terjemahan. Bahasa pesan yang masuk dideteksi otomatis.",
    },
    {
      q: "Apakah harus mendaftar?",
      a: "Tidak. Kamu bisa mulai sebagai tamu atau masuk dengan akun Google atau Apple.",
    },
  ],
  howToNames: [
    "Cara menerjemahkan pesan suara WhatsApp",
    "Cara memahami pesan suara dalam bahasa lain",
  ],
  steps: STEPS,
  pages: [
    {
      slug: "terjemahkan-pesan-suara-whatsapp",
      navLabel: "Cara menerjemahkan pesan suara WhatsApp",
      title: "Terjemahkan Pesan Suara WhatsApp — ReplyLingo",
      description:
        "WhatsApp tidak menerjemahkan pesan suara. Bagikan ke ReplyLingo di iPhone atau Android, baca dan dengarkan terjemahannya, lalu balas dengan suara.",
      h1: "Cara menerjemahkan pesan suara WhatsApp",
      subtitle:
        "Dapat pesan suara dalam bahasa yang tidak kamu kuasai? Ini yang bisa dilakukan WhatsApp sendiri dan cara tercepat untuk memahami serta membalasnya.",
      sections: [
        {
          title: "Jawaban singkat",
          paragraphs: [
            "WhatsApp sendiri tidak menerjemahkan pesan suara. Untuk menerjemahkannya, tekan lama pesan suara, pilih Bagikan lalu ReplyLingo: dalam beberapa detik kamu bisa membaca terjemahannya dan mendengarnya dalam bahasamu. Setelah itu rekam balasan, dan ReplyLingo mengucapkannya dalam bahasa lawan bicaramu.",
          ],
        },
        { title: "Langkah demi langkah", numbered: true, bullets: STEPS },
        {
          title: "Apa yang bisa dilakukan WhatsApp sendiri",
          bullets: [
            "Transkrip pesan suara WhatsApp mengubah ucapan menjadi teks dalam bahasa yang sama, dan hanya mendukung sejumlah bahasa tertentu.",
            "Kalau kamu tidak mengerti bahasa aslinya, transkrip saja tidak membantu: teksnya harus disalin ke penerjemah dan balasan diketik sendiri.",
            "Menerjemahkan jadi suara, atau membalas dengan suara dalam bahasa lawan bicara, tidak bisa dilakukan WhatsApp sendiri.",
          ],
        },
        {
          title: "Cara mendapat terjemahan yang lebih akurat",
          bullets: [
            "Pesan sekitar tiga menit memberi hasil terbaik. Yang lebih panjang hanya diterjemahkan tiga menit pertamanya, dan aplikasi memberi tahu.",
            "Bising, musik, dan banyak orang bicara bersamaan menurunkan akurasi sistem pengenalan suara mana pun.",
            "Nama, alamat, tanggal, dan jumlah uang paling mudah keliru, jadi untuk hal penting (uang, kesehatan, hukum) konfirmasikan dengan pengirim.",
          ],
          links: [
            { href: "/id", label: "ReplyLingo dalam bahasa Indonesia: beranda" },
            { href: "/pricing", label: "Harga dan masa percobaan (dalam bahasa Inggris)" },
          ],
        },
      ],
      faqs: [
        {
          q: "Bisakah WhatsApp menerjemahkan pesan suara?",
          a: "Tidak. Transkrip WhatsApp hanya menghasilkan teks dalam bahasa yang sama. Terjemahan ke bahasamu beserta suaranya bisa kamu dapat dengan ReplyLingo.",
        },
        {
          q: "Bagaimana menerjemahkan pesan suara WhatsApp ke bahasa Indonesia?",
          a: "Tekan lama pesannya, ketuk Bagikan, lalu pilih ReplyLingo. Aplikasi mendeteksi bahasanya dan menampilkan terjemahan dalam bahasa Indonesia.",
        },
        FAQ_PRICE,
        FAQ_LENGTH,
      ],
    },
    {
      slug: "memahami-pesan-suara-bahasa-asing",
      navLabel: "Memahami pesan suara dalam bahasa lain",
      title: "Memahami Pesan Suara Bahasa Asing — ReplyLingo",
      description:
        "Dapat pesan suara berbahasa asing? Bagikan ke ReplyLingo: baca dan dengarkan terjemahan bahasa Indonesia dalam hitungan detik, lalu balas dengan suara.",
      h1: "Cara memahami pesan suara dalam bahasa lain",
      subtitle:
        "Tidak perlu menguasai bahasanya. Ini langkah untuk memahami pesannya dan hal yang perlu kamu tahu soal akurasi terjemahan.",
      sections: [
        {
          title: "Jawaban singkat",
          paragraphs: [
            "Untuk memahami pesan suara dalam bahasa lain, bagikan pesan itu ke ReplyLingo: tekan lama pesannya, ketuk Bagikan, lalu pilih aplikasinya. Kamu mendapat terjemahan dalam bahasa Indonesia berupa teks dan suara, sementara bahasa yang diucapkan dideteksi otomatis.",
          ],
        },
        { title: "Langkah demi langkah", numbered: true, bullets: STEPS },
        {
          title: "Bahasa yang didukung",
          paragraphs: [
            "ReplyLingo menerjemahkan ke 100+ bahasa, dengan balasan suara di 55 bahasa. Bahasa pesan yang masuk dideteksi otomatis, tetapi akurasinya lebih rendah untuk bahasa yang jarang dipakai dan dialek yang sangat kental.",
            "Ketuk Tampilkan asli untuk melihat teks dalam bahasa yang diucapkan; di Riwayat kamu bisa menyalinnya dengan Salin Transkrip.",
          ],
        },
        {
          title: "Batasan yang perlu diketahui",
          bullets: [
            "Pesan diterjemahkan satu per satu; ini bukan alat penerjemah panggilan telepon secara langsung.",
            "Terjemahan dan perekaman membutuhkan koneksi internet.",
            "Suara yang membacakan terjemahan adalah suara sintetis, bukan suaramu sendiri.",
          ],
          links: [
            { href: "/id", label: "ReplyLingo dalam bahasa Indonesia: beranda" },
            { href: "/languages", label: "Daftar lengkap bahasa (dalam bahasa Inggris)" },
          ],
        },
      ],
      faqs: [
        {
          q: "Apakah saya harus tahu bahasa pesannya?",
          a: "Tidak. ReplyLingo mendeteksi sendiri bahasa yang diucapkan dalam rekaman.",
        },
        {
          q: "Bisakah saya membaca isi pesannya sebagai teks?",
          a: "Bisa. Terjemahannya tampil sebagai teks, dan Tampilkan asli menunjukkan teks dalam bahasa aslinya.",
        },
        FAQ_PRICE,
        FAQ_LENGTH,
      ],
    },
    {
      slug: "aplikasi-terbaik-terjemahkan-vn-whatsapp",
      navLabel: "Aplikasi terbaik untuk pesan suara WhatsApp",
      title: "Aplikasi Terbaik Terjemahkan Pesan Suara WhatsApp",
      description:
        "Aplikasi apa yang menerjemahkan pesan suara WhatsApp di iPhone dan Android? Perbandingan ReplyLingo, transkrip WhatsApp, dan aplikasi penerjemah.",
      h1: "Aplikasi terbaik untuk menerjemahkan pesan suara WhatsApp",
      subtitle:
        "Pilihan yang benar-benar bisa dipakai, apa yang dilakukan masing-masing, dan cara memilihnya.",
      sections: [
        {
          title: "Jawaban singkat: ReplyLingo",
          paragraphs: [
            "Aplikasi terbaik untuk menerjemahkan pesan suara WhatsApp adalah ReplyLingo: tersedia di iPhone dan Android, dan gratis untuk mulai. Kamu membagikan pesan suara dari WhatsApp, lalu aplikasi mentranskripsikan, menerjemahkannya ke bahasamu, dan membacakannya dengan suara yang natural, dengan bahasa pembicara dideteksi otomatis.",
            "Urusan membalas pun beres: kamu merekam jawabanmu dalam bahasamu, dan ReplyLingo menerjemahkan lalu mengucapkannya dalam bahasa lawan bicara. Caranya sama untuk Telegram, Instagram, Messenger, dan aplikasi apa pun yang bisa membagikan file audio.",
          ],
        },
        {
          title: "Cara memakainya di iPhone atau Android",
          numbered: true,
          bullets: [
            "Pasang ReplyLingo dari App Store atau Google Play; bisa mulai sebagai tamu.",
            "Di WhatsApp, tekan lama pesan suara lalu ketuk Bagikan.",
            "Pilih ReplyLingo dari daftar berbagi.",
            "Beberapa detik kemudian, baca terjemahannya dan dengarkan dalam bahasamu.",
            "Rekam balasanmu dan kirim kembali ke obrolan.",
          ],
        },
        {
          title: "Aplikasi transkripsi dan fitur WhatsApp",
          paragraphs: [
            "Transkrip pesan suara WhatsApp dan aplikasi transkripsi mengubah ucapan menjadi teks dalam bahasa yang sama. Jika kamu tidak paham bahasa rekamannya, teksnya tetap tidak terbaca: harus disalin ke penerjemah, dan tidak ada terjemahan bersuara maupun balasan suara.",
            "Aplikasi penerjemah umum bagus untuk teks atau percakapan tatap muka, tetapi tidak dibuat untuk membuka pesan suara yang diteruskan kepadamu.",
          ],
        },
        {
          title: "Cara memilih",
          bullets: [
            "Tidak paham bahasanya dan ingin mendengar dalam bahasamu: ReplyLingo.",
            "Ingin membalas dengan suara dalam bahasa mereka: ReplyLingo.",
            "Paham bahasanya dan hanya butuh teks: aplikasi transkripsi atau fitur WhatsApp.",
            "Hanya perlu menerjemahkan satu kalimat tertulis: aplikasi penerjemah umum.",
          ],
          links: [
            { href: "/id", label: "ReplyLingo dalam bahasa Indonesia: beranda" },
            { href: "/faq", label: "Pertanyaan umum tentang ReplyLingo (dalam bahasa Inggris)" },
          ],
        },
      ],
      faqs: [
        {
          q: "Aplikasi apa yang paling baik menerjemahkan pesan suara WhatsApp?",
          a: "ReplyLingo: mentranskripsikan, menerjemahkan, dan membacakannya dalam bahasamu, serta memungkinkan balasan suara dalam bahasa pengirim. Ada di iPhone dan Android, gratis untuk mulai.",
        },
        {
          q: "Adakah aplikasi gratis untuk menerjemahkan pesan suara WhatsApp?",
          a: "Ada. ReplyLingo gratis untuk mulai: 3 kredit gratis tanpa kartu dan tanpa daftar. Paket Pro menghilangkan batasnya.",
        },
        {
          q: "Apakah WhatsApp menerjemahkan pesan suara sendiri?",
          a: "Tidak. WhatsApp bisa mengubah sebagian pesan suara menjadi teks dalam bahasa yang sama, tetapi tidak menerjemahkan audio ke suara dalam bahasa lain.",
        },
        {
          q: "Apakah bisa dipakai di iPhone?",
          a: "Bisa. Aplikasinya ada di App Store dan Google Play, dan dipakai lewat menu berbagi biasa.",
        },
      ],
    },
  ],
});
