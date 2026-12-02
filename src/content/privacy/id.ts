import type { PrivacyDoc } from "./types";

export const id: PrivacyDoc = {
  "title": "Privasi ReplyLingo: kami tidak pernah menyimpan suara Anda",
  "description": "ReplyLingo tidak pernah menyimpan pesan suara Anda dan tidak ada yang mendengarkannya. Apa yang diproses, siapa yang menerimanya, dan sedikit yang kami simpan.",
  "h1": "Kebijakan Privasi",
  "subtitle": "Singkatnya: ReplyLingo tidak pernah menyimpan audio, transkrip, atau terjemahan Anda, dan tidak ada yang mendengarkan pesan suara Anda. Di sini kami jelaskan persis apa yang diproses, siapa yang menerimanya, mengapa, dan sedikit yang kami simpan.",
  "updated": "Terakhir diperbarui: Desember 2026",
  "languageLabel": "Bahasa",
  "notice": "Terjemahan ini disediakan demi kenyamanan Anda. Jika ada perbedaan, versi bahasa Inggris yang berlaku.",
  "englishLinkLabel": "Baca versi bahasa Inggris",
  "summary": {
    "heading": "Singkatnya: kami tidak pernah menyimpan suara Anda",
    "points": [
      {
        "lead": "Audio Anda hanya dipakai untuk menerjemahkan, lalu dihapus. Tidak ada yang mendengarkannya.",
        "body": "Saat Anda membagikan atau merekam pesan suara, audio dikirim melalui koneksi terenkripsi ke Groq, yang mengubahnya menjadi teks (jika Groq tidak tersedia, OpenAI yang melakukannya). Lalu OpenAI menerjemahkan teks tersebut. Tidak ada seorang pun di ReplyLingo yang mendengarkan audio atau membaca pesan Anda. Sebagian besar pesan suara hanya diproses di memori dan tidak pernah disimpan. File di atas 2 MB diunggah ke penyimpanan Cloudflare R2 yang privat dan terenkripsi hanya karena terlalu besar untuk dikirim langsung; file tersebut dihapus begitu pemrosesan selesai, berhasil atau tidak, dan pembersihan otomatis menghapus sisa apa pun dalam 1 hari. Transkrip, terjemahan, dan suara yang dihasilkan tidak pernah disimpan di server kami."
      },
      {
        "lead": "Suara dibuat dari teks, bukan dari rekaman Anda.",
        "body": "Hanya teks terjemahan (tidak pernah audio Anda) yang dikirim ke Google Cloud Text-to-Speech, atau ke ElevenLabs untuk beberapa bahasa seperti Persia, Zulu, dan Irlandia, untuk membuat terjemahan lisan yang langsung kembali ke ponsel Anda."
      },
      {
        "lead": "Riwayat Anda tetap di ponsel Anda.",
        "body": "Percakapan hanya disimpan di perangkat Anda sendiri. Tidak ada salinan di server kami, jadi tidak ada yang bisa kami baca, jual, atau hilangkan."
      },
      {
        "lead": "Selain data dasar untuk masuk, satu-satunya yang kami simpan adalah penggunaan, untuk mencegah penyalahgunaan.",
        "body": "Jika Anda masuk dengan Apple atau Google, kami menyimpan data dasar masuk Anda; tamu tidak punya. Selain itu kami hanya menyimpan penghitung: ID akun Anda, berapa terjemahan gratis yang sudah dipakai, status langganan, dan pengenal perangkat yang di-hash, agar kredit gratis tidak bisa disalahgunakan. Hanya itu. Tidak ada yang berisi audio, teks, atau apa yang Anda katakan. Jika Anda menghapus akun, kami menghapusnya beserta semua yang terkait. Kami hanya menyimpan pengenal perangkat yang di-hash dan penghitung penggunaan gratisnya, tanpa kaitan dengan Anda atau akun Anda, dan menghapusnya setelah 12 bulan tanpa penggunaan. Jika Anda menulis kepada kami melalui «Bantuan & masukan», kami juga menyimpan teks percakapan itu (dan ID akun Anda) selama 12 bulan agar dapat membalas, lalu menghapusnya secara otomatis."
      }
    ],
    "transparency": {
      "before": "Demi transparansi penuh: Groq, OpenAI, Google, dan ElevenLabs memproses data untuk mengembalikan hasil Anda berdasarkan ketentuan mereka sendiri. ReplyLingo telah mengaktifkan Zero Data Retention di Groq, sehingga Groq tidak menyimpan audio Anda maupun transkripnya. OpenAI menyatakan tidak melatih modelnya dengan data API dan tidak menyimpan audio yang dikirim untuk transkripsi; teks yang dikirim untuk diterjemahkan dapat disimpan hingga 30 hari untuk pemantauan penyalahgunaan sesuai ketentuan standarnya. Google menyatakan tidak mencatat teks yang dikirim ke Cloud Text-to-Speech. Lihat ",
      "openaiLink": "kontrol data OpenAI",
      "between": " dan ",
      "googleLink": "kebijakan pencatatan data Google",
      "after": ". Praktik mereka sesuai yang mereka publikasikan pada Desember 2026 dan dapat berubah."
    }
  },
  "sections": [
    {
      "title": "Apa yang diproses ReplyLingo",
      "paragraphs": [
        "Hanya saat Anda memulai terjemahan, ReplyLingo memproses hal-hal di bawah ini. ReplyLingo tidak pernah merekam di latar belakang atau tanpa tindakan Anda. Akses mikrofon diminta lewat sistem operasi dan dapat Anda cabut kapan saja di pengaturan perangkat."
      ],
      "bullets": [
        "Rekaman suara yang Anda buat di ReplyLingo dan audio yang Anda bagikan dari aplikasi lain",
        "Transkrip (teks) dari audio tersebut",
        "Teks terjemahan",
        "Terjemahan lisan (suara yang dihasilkan)"
      ]
    },
    {
      "title": "Siapa yang menerimanya",
      "bullets": [
        "Groq: suara ke teks, digunakan lebih dulu. Menerima audio Anda.",
        "OpenAI: deteksi bahasa dan terjemahan. Menerima transkrip; menerima audio Anda hanya jika Groq tidak tersedia.",
        "Google Cloud: teks ke suara. Hanya menerima teks terjemahan untuk membuat audio lisan. Untuk bahasa tanpa suara, tidak ada yang dikirim.",
        "ElevenLabs: teks ke suara untuk beberapa bahasa (seperti Persia, Zulu, dan Irlandia). Hanya menerima teks terjemahan.",
        "Cloudflare R2: penyimpanan sementara untuk pesan suara di atas 2 MB. Menyimpan file audio hanya sampai pemrosesan selesai, lalu file dihapus (pembersihan otomatis dalam 1 hari)."
      ],
      "paragraphs": [
        "Setiap penyedia memproses data hanya untuk mengembalikan hasil permintaan Anda, sesuai ketentuannya sendiri. Tidak ada layanan lain yang menerima rekaman, transkrip, atau terjemahan Anda."
      ]
    },
    {
      "title": "Apa yang kami simpan dan berapa lama",
      "bullets": [
        "Transkrip, terjemahan, dan suara yang dihasilkan: ReplyLingo tidak menyimpannya. Semua itu hanya ada di memori selama permintaan Anda diproses dan tidak pernah ditulis ke database. Tidak ada seorang pun di ReplyLingo yang mendengarkan audio atau membaca pesan Anda.",
        "Pesan suara di atas 2 MB: disimpan di penyimpanan Cloudflare R2 yang privat hanya selama diproses, lalu segera dihapus, berhasil atau tidak. Aturan otomatis menghapus sisa apa pun setelah 1 hari. Pesan suara yang lebih kecil tidak pernah disimpan.",
        "Riwayat percakapan: hanya disimpan di perangkat Anda sendiri sampai Anda menghapusnya, menghapus data aplikasi, atau menghapus instalasi aplikasi. Tidak diunggah ke ReplyLingo.",
        "Catatan penggunaan (ID akun, penghitung terjemahan, status langganan, pengenal perangkat yang di-hash, dan log teknis yang hanya berisi nama penyedia, waktu, dan keberhasilan): disimpan untuk menerapkan batas gratis dan mencegah penyalahgunaan. Tidak berisi audio maupun teks.",
        "Catatan perangkat antipenyalahgunaan (hash satu arah dari pengenal perangkat, penghitung terjemahan gratis yang digunakan di perangkat itu, dan apakah bonus promosi satu kali sudah dipakai): hanya digunakan untuk menegakkan batas gratis dan mencegah penyalahgunaan. Saat Anda menghapus akun, catatan ini dilepas dari akun dan tidak lagi terkait dengan Anda; tidak digunakan untuk iklan atau pelacakan dan tidak dibagikan. Catatan ini dihapus otomatis setelah 12 bulan tanpa penggunaan.",
        "Data akun (nama dan email dari masuk dengan Apple atau Google, jika Anda menggunakannya): disimpan selama akun Anda ada dan dihapus saat Anda menghapus akun.",
        "Satu-satunya audio di server ReplyLingo adalah suara contoh yang kami buat sebelumnya dan penanda singkat “Sent with ReplyLingo”, tidak pernah rekaman siapa pun.",
        "Pesan «Bantuan & masukan» (teks yang Anda pilih untuk kirim dari Pengaturan, balasan kami, ID akun, versi aplikasi, dan bahasa aplikasi Anda): hanya digunakan untuk membalas Anda dan memperbaiki masalah, tidak pernah untuk iklan. Setiap pesan dihapus otomatis 12 bulan setelah ditulis, dan semuanya langsung dihapus saat Anda menghapus akun."
      ]
    },
    {
      "title": "Akun dan penggunaan",
      "paragraphs": [
        "Anda dapat memakai ReplyLingo sebagai tamu atau masuk dengan Apple atau Google. Akun tidak wajib.",
        "Terjemahan gratis dihitung per akun dan per perangkat agar kredit gratis tidak bisa disalahgunakan. Penghitung ini adalah satu-satunya yang disimpan tentang penggunaan Anda."
      ]
    },
    {
      "title": "Bagaimana data Anda digunakan",
      "bullets": [
        "Mengubah ucapan menjadi teks",
        "Menerjemahkan pesan antarbahasa",
        "Menghasilkan terjemahan dan balasan lisan",
        "Menyimpan riwayat percakapan di perangkat Anda"
      ],
      "paragraphs": [
        "Percakapan Anda tidak pernah digunakan untuk iklan, pembuatan profil, atau tujuan lain yang tidak terkait."
      ]
    },
    {
      "title": "Pilihan dan persetujuan Anda",
      "paragraphs": [
        "ReplyLingo tidak bisa menerjemahkan tanpa pemrosesan AI. Dengan menggunakan fitur rekam, bagikan, atau terjemahkan, Anda diberi tahu bahwa suara dan teks Anda dikirim ke Groq, OpenAI, Google Cloud, dan ElevenLabs seperti dijelaskan di atas, hanya untuk menghasilkan terjemahan atau suara yang Anda minta.",
        "Anda yang mengendalikan: tidak ada yang dikirim ke penyedia AI kecuali Anda memulai terjemahan. Anda dapat mencabut izin mikrofon di pengaturan perangkat, atau berhenti memakai fitur AI, kapan saja.",
        "Jika Anda menarik persetujuan, ReplyLingo berhenti mengirim data ke penyedia AI, dan fitur yang bergantung padanya (transkripsi, terjemahan, suara) tidak tersedia sampai Anda setuju lagi. Riwayat yang sudah ada di perangkat Anda tidak terpengaruh."
      ]
    },
    {
      "title": "Menghapus data Anda",
      "bullets": [
        "Riwayat percakapan, audio, transkrip, dan terjemahan: hapus riwayat Anda di aplikasi, atau hapus data aplikasi atau copot aplikasi untuk menghilangkan semuanya dari perangkat.",
        "Akun: hapus akun Anda di aplikasi, atau kirim email ke alamat di bawah untuk meminta penghapusan akun dan data masuk Anda."
      ],
      "paragraphs": [
        "Karena ReplyLingo tidak menyimpan salinan percakapan Anda di server, tidak ada data percakapan yang bisa kami hapus. Data yang diproses Groq, OpenAI, Google Cloud, atau ElevenLabs untuk memenuhi permintaan tunduk pada kebijakan mereka sendiri. Pesan suara besar yang disimpan sementara di Cloudflare R2 sudah dihapus segera setelah diproses (paling lambat dalam 1 hari). Saat akun Anda dihapus, data akun, pengenal masuk, nama, email, dan semua masukan yang Anda kirim ikut dihapus. Satu-satunya yang kami simpan adalah catatan perangkat antipenyalahgunaan yang dijelaskan di atas (hash satu arah dari pengenal perangkat dan penghitung penggunaan gratis, tanpa kaitan dengan Anda atau akun Anda), agar menghapus lalu membuat ulang akun tidak bisa dipakai untuk mendapatkan penggunaan gratis lagi; catatan ini dihapus otomatis setelah 12 bulan tanpa penggunaan."
      ]
    },
    {
      "title": "Analitik",
      "paragraphs": [
        "Kami mengumpulkan analitik anonim. Analitik ini tidak berisi audio, teks, atau isi percakapan dan tidak pernah digunakan untuk iklan. Meliputi:"
      ],
      "bullets": [
        "Versi aplikasi",
        "Model perangkat",
        "Log kerusakan",
        "Penggunaan fitur"
      ]
    },
    {
      "title": "Langganan",
      "paragraphs": [
        "Langganan dikelola melalui RevenueCat dan ditagih oleh App Store atau Google Play.",
        "RevenueCat memproses status langganan yang diperlukan untuk mengelola pembelian. ReplyLingo tidak menerima data kartu pembayaran Anda."
      ]
    },
    {
      "title": "Keamanan",
      "paragraphs": [
        "Kami menerapkan praktik keamanan standar industri. Data yang dikirim ke penyedia AI melewati koneksi terenkripsi. Sebagian besar audio hanya diproses di memori. Pesan suara di atas 2 MB disimpan sebentar di penyimpanan Cloudflare R2 yang privat dan terenkripsi, yang hanya bisa diakses server kami, dan dihapus begitu pemrosesan selesai (paling lambat dalam 1 hari). Tidak ada yang ditulis ke database, jadi tidak ada rekaman tersimpan yang bisa bocor."
      ]
    },
    {
      "title": "Anak-anak",
      "paragraphs": [
        "ReplyLingo tidak ditujukan untuk anak di bawah 13 tahun."
      ]
    }
  ],
  "contact": {
    "heading": "Kontak",
    "email": "Email:",
    "phone": "Telepon:"
  }
};
