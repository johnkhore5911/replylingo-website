import { pairs12, type Pair12, type Ui12 } from "../batch12/build";
import { B16_DATE } from "./free";

// Batch 16 (Bahasa Indonesia). Label aplikasi: ReplyLingo-Mobile/src/locales/id/common.json
// Demand: Search Console "translate voice/audio inggris ke indonesia".
const ui: Ui12 = {
  updated: "Terakhir diperbarui: 26 November 2026",
  shortTitle: "Jawaban singkat",
  stepsTitle: "Langkah demi langkah",
  replyTitle: "Membalas tanpa menguasai bahasanya",
  whoTitle: "Cocok untuk siapa",
  tipsTitle: "Tips agar terjemahan lebih jelas",
  short: (p) =>
    `Untuk menerjemahkan pesan suara berbahasa ${p.l} ke bahasa Indonesia, bagikan dari WhatsApp atau Telegram ke ReplyLingo, aplikasi iPhone dan Android yang gratis untuk mulai. Aplikasi mengenali bahasa ${p.l}, menuliskan ucapannya, menerjemahkannya ke bahasa Indonesia, lalu membacakannya. Setelah itu Anda merekam balasan dalam bahasa Indonesia dan ReplyLingo mengucapkannya dalam bahasa ${p.l}, siap dikirim ke obrolan yang sama.`,
  steps: (p) => [
    "Pasang ReplyLingo dari App Store atau Google Play, lalu pilih Lanjutkan sebagai Tamu.",
    "Di Pengaturan, buka Bahasa Terjemahan Pilihan dan pilih bahasa Indonesia.",
    `Di WhatsApp atau Telegram, tekan lama pesan suara berbahasa ${p.l} lalu ketuk Bagikan.`,
    "Pilih ReplyLingo di menu berbagi.",
    "Baca dan dengarkan terjemahannya. Tampilkan asli memperlihatkan teks dalam bahasa aslinya.",
    "Rekam balasan dalam bahasa Indonesia, cek pratinjaunya, lalu bagikan audio terjemahan ke obrolan.",
  ],
  howTo: (p) => `Menerjemahkan pesan suara ${p.l} ke bahasa Indonesia dengan ReplyLingo`,
  reply: (p) =>
    `Anda tidak perlu bisa berbahasa ${p.l} untuk membalas. Bicaralah dalam bahasa Indonesia, lalu ReplyLingo menerjemahkan dan mengucapkannya dengan suara sintetis (bukan suara Anda). Dengarkan dulu sebelum mengirim, dan periksa angka, tanggal, atau alamat.`,
  tips: [
    "Pesan yang sangat panjang sebaiknya dipecah: ReplyLingo menerjemahkan 3 menit pertama dan memberi tahu Anda.",
    "Rekaman di tempat tenang lebih mudah dikenali daripada rekaman dengan musik atau suara jalanan.",
    "Untuk urusan uang, kesehatan, atau dokumen, pastikan lagi kepada pengirimnya.",
  ],
  faqs: (p) => [
    {
      q: `Apakah WhatsApp bisa menerjemahkan pesan suara bahasa ${p.l}?`,
      a: "Tidak sendiri. WhatsApp dapat membuat transkrip sebagian pesan suara dalam bahasa yang sama untuk daftar bahasa terbatas, tetapi tidak menerjemahkannya. ReplyLingo memberi transkrip dan terjemahan sekaligus.",
    },
    {
      q: "Berapa biayanya?",
      a: "Gratis untuk mulai: 3 terjemahan per minggu tanpa data pembayaran. Pro menghilangkan batas, dan harga terbaru tampil di aplikasi.",
    },
    {
      q: "Bagaimana dengan rekaman saya?",
      a: "Riwayat tersimpan di ponsel Anda, dan ReplyLingo tidak menyimpan salinan audio, transkrip, atau terjemahan di server. Audio dikirim ke penyedia AI (OpenAI dan Google Cloud) hanya selama diproses.",
    },
  ],
  baseRelated: ["terjemahkan-pesan-suara-whatsapp", "memahami-pesan-suara-bahasa-asing"],
  relatedEn: ["/reply-to-voice-message-in-another-language", "/pricing", "/languages"],
};

const pairs: Pair12[] = [
  {
    slug: "terjemahkan-pesan-suara-inggris-ke-indonesia",
    l: "Inggris",
    lThe: "bahasa Inggris",
    navLabel: "Terjemahkan pesan suara Inggris ke Indonesia",
    title: "Translate Voice Note Inggris ke Indonesia di WhatsApp",
    description:
      "Translate voice note Inggris ke Indonesia: bagikan dari WhatsApp ke ReplyLingo, baca dan dengarkan terjemahan, lalu balas dalam bahasa Inggris.",
    h1: "Cara translate pesan suara bahasa Inggris ke bahasa Indonesia",
    subtitle:
      "Voice note berbahasa Inggris dari klien, atasan, atau teman. Pahami dalam bahasa Indonesia dan balas dalam bahasa Inggris tanpa mengetik.",
    whyTitle: "Mengapa bahasa Inggris lisan sulit ditangkap",
    why: [
      "Dalam percakapan, kata-kata disambung dan disingkat, dan aksen Amerika, Inggris, Australia, atau India terdengar sangat berbeda. Penerjemah teks tidak membantu selama Anda belum punya teksnya.",
      "ReplyLingo mengenali bahasa Inggris secara otomatis dan bekerja langsung dari audio. Aksen kuat, bicara cepat, dan kebisingan dapat menurunkan akurasi.",
    ],
    who: [
      "Pekerja lepas dan karyawan dengan klien berbahasa Inggris.",
      "Pekerja migran dan keluarga mereka.",
      "Mahasiswa dan pelajar bahasa Inggris.",
      "Pasangan atau teman beda negara.",
    ],
    faqs: [
      {
        q: "Apakah ada aplikasi untuk translate voice note Inggris ke Indonesia?",
        a: "Ada. ReplyLingo untuk iPhone dan Android menerjemahkan voice note dari WhatsApp, Telegram, atau aplikasi lain yang bisa berbagi audio, membacakannya dalam bahasa Indonesia, dan mengucapkan balasan Anda dalam bahasa Inggris.",
      },
      {
        q: "Apakah bisa dari Indonesia ke Inggris?",
        a: "Bisa. Balasan yang Anda rekam dalam bahasa Indonesia diterjemahkan dan diucapkan dalam bahasa Inggris.",
      },
    ],
  },
];

export const idB16 = pairs12(ui, pairs, B16_DATE);
