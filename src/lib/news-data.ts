export type NewsCategory =
  | "Semua Berita"
  | "AI Implementation"
  | "Cyber Security"
  | "Multimedia & Digital"
  | "Insight Perusahaan";

export const newsCategories: NewsCategory[] = [
  "Semua Berita",
  "AI Implementation",
  "Cyber Security",
  "Multimedia & Digital",
  "Insight Perusahaan",
];

export interface NewsArticle {
  slug: string;
  title: string;
  category: Exclude<NewsCategory, "Semua Berita">;
  publishedAt: string;
  readTime: string;
  author: string;
  excerpt: string;
  featured?: boolean;
  featuredImage?: string;
  keyTakeaways: string[];
  sections: Array<{
    heading: string;
    paragraphs: string[];
  }>;
}

export const newsArticles: NewsArticle[] = [
  {
    slug: "mengoptimalkan-operasional-bisnis-dengan-ai-agents-dan-workflow-automation",
    title:
      "Mengoptimalkan Operasional Bisnis dengan AI Agents dan Workflow Automation",
    category: "AI Implementation",
    publishedAt: "18 Desember 2026",
    readTime: "5 menit baca",
    author: "Tim AI Engineering — PT Morris Megha Digital",
    featured: true,
    excerpt:
      "Bagaimana perusahaan modern memangkas pekerjaan administratif berulang dan mempercepat pengambilan keputusan melalui integrasi AI Agents yang terhubung ke sistem internal.",
    keyTakeaways: [
      "AI Agents mengeksekusi alur kerja lintas aplikasi secara otomatis tanpa intervensi manual berulang.",
      "Integrasi dengan ERP, CRM, dan database internal memastikan keputusan berbasis data real-time.",
      "Implementasi bertahap memberikan ROI terukur tanpa mengganggu operasional harian.",
    ],
    sections: [
      {
        heading: "Tantangan Operasional di Era Pertumbuhan Cepat",
        paragraphs: [
          "Banyak perusahaan menghadapi hambatan produktivitas bukan karena kurangnya talenta, melainkan karena tim mereka tersita oleh tugas administratif berulang seperti rekap data lintas sistem, klasifikasi dokumen, hingga eskalasi tiket operasional.",
          "Di sinilah Workflow Automation dan AI Agents berperan sebagai akselerator. Alih-alih menggantikan peran strategis manusia, sistem AI mengambil alih proses repetitif dengan konsistensi tinggi 24/7.",
        ],
      },
      {
        heading: "Arsitektur Integrasi yang Praktis dan Terukur",
        paragraphs: [
          "Di PT Morris Megha Digital, setiap implementasi AI selalu dimulai dari pemetaan alur kerja bisnis yang ada. Kami menghubungkan model AI secara aman ke sistem internal Anda menggunakan API terenkripsi dan kontrol akses berbasis peran.",
          "Hasilnya, tim manajemen memperoleh ringkasan analitik prediktif secara cepat sementara tim operasional dapat fokus pada inovasi layanan dan hubungan klien.",
        ],
      },
    ],
  },
  {
    slug: "mengapa-security-by-design-wajib-diterapkan-sejak-awal-pengembangan-aplikasi",
    title:
      "Mengapa Security by Design Wajib Diterapkan Sejak Awal Pengembangan Aplikasi",
    category: "Cyber Security",
    publishedAt: "12 Desember 2026",
    readTime: "4 menit baca",
    author: "Divisi Cyber Security — PT Morris Megha Digital",
    excerpt:
      "Menambahkan lapisan keamanan setelah aplikasi dirilis jauh lebih mahal dan berisiko. Pelajari pendekatan Security by Design untuk melindungi data dan reputasi bisnis Anda.",
    keyTakeaways: [
      "Celah keamanan yang diperbaiki pada tahap arsitektur jauh lebih hemat biaya dibanding pasca-produksi.",
      "Validasi input ketat, isolasi data, dan enkripsi harus menjadi standar bawaan setiap modul.",
      "Audit berkala dan penetration testing melengkapi fondasi arsitektur yang aman.",
    ],
    sections: [
      {
        heading: "Risiko Menunda Keamanan hingga Tahap Akhir",
        paragraphs: [
          "Serangan siber modern menyasar celah autentikasi, kebocoran API, hingga konfigurasi cloud yang kurang tepat. Jika keamanan hanya dianggap sebagai checklist menjelang peluncuran, banyak kelemahan struktural yang terlewat.",
          "Dengan pendekatan Security by Design, setiap keputusan teknis—mulai dari skema database, manajemen sesi, hingga izin akses—dirancang dengan prinsip least privilege sejak hari pertama.",
        ],
      },
      {
        heading: "Standar Pengujian Berlapis Sebelum Go-Live",
        paragraphs: [
          "Setiap sistem yang kami bangun melewati tahapan Security Testing & QA menyeluruh, termasuk pemindaian kerentanan otomatis dan simulasi penetration testing terkontrol agar bisnis Anda beroperasi dengan tenang.",
        ],
      },
    ],
  },
  {
    slug: "strategi-website-korporat-cepat-dan-ramah-seo-untuk-konversi-b2b",
    title:
      "Strategi Website Korporat Cepat dan Ramah SEO untuk Meningkatkan Konversi B2B",
    category: "Multimedia & Digital",
    publishedAt: "06 Desember 2026",
    readTime: "4 menit baca",
    author: "Tim Digital Development — PT Morris Megha Digital",
    excerpt:
      "Website perusahaan adalah etalase digital utama di hadapan calon klien korporat. Simak perpaduan kecepatan muat, struktur semantik SEO, dan desain visual yang membangun kredibilitas.",
    keyTakeaways: [
      "Arsitektur modern seperti Next.js menghasilkan waktu muat cepat sekaligus HTML semantik yang disukai mesin pencari.",
      "Hierarki informasi yang jelas memandu pengunjung menghubungi tim bisnis dalam kurang dari 3 klik.",
      "Konsistensi identitas visual memperkuat kepercayaan sejak kunjungan pertama.",
    ],
    sections: [
      {
        heading: "Lebih dari Sekadar Tampilan Menarik",
        paragraphs: [
          "Pengambil keputusan B2B menilai profesionalisme perusahaan dari kualitas kehadiran digitalnya. Website yang lambat atau membingungkan di perangkat mobile dapat menurunkan tingkat kepercayaan secara instan.",
          "Perpaduan Graphic Design yang konsisten dengan rekayasa Website Development berstandar tinggi memastikan pesan brand tersampaikan secara tajam di desktop maupun smartphone.",
        ],
      },
      {
        heading: "Optimasi Performa dan Alur Konversi",
        paragraphs: [
          "Dengan optimasi aset modern, struktur heading semantik, serta formulir konsultasi yang terintegrasi langsung ke tim bisnis, website bertransformasi dari sekadar brosur online menjadi mesin pertumbuhan prospek.",
        ],
      },
    ],
  },
  {
    slug: "panduan-penetration-testing-berkala-untuk-melindungi-data-perusahaan",
    title:
      "Panduan Penetration Testing Berkala untuk Melindungi Data dan Infrastruktur Cloud",
    category: "Cyber Security",
    publishedAt: "29 November 2026",
    readTime: "5 menit baca",
    author: "Divisi Cyber Security — PT Morris Megha Digital",
    excerpt:
      "Ancaman siber terus berevolusi setiap saat. Ketahui kapan perusahaan Anda perlu menjadwalkan penetration testing dan bagaimana laporan remediasi memperkuat cyber resilience.",
    keyTakeaways: [
      "Penetration testing mensimulasikan skenario serangan nyata secara terkontrol dan aman.",
      "Wajib dilakukan sebelum peluncuran fitur besar, migrasi cloud, atau secara periodik setiap semester.",
      "Laporan eksekutif dan panduan remediasi teknis membantu tim IT menutup celah secara cepat.",
    ],
    sections: [
      {
        heading: "Menguji Ketahanan Sebelum Diserang",
        paragraphs: [
          "Vulnerability Assessment membantu memetakan potensi celah, sementara Penetration Testing melangkah lebih jauh dengan membuktikan seberapa besar dampak nyata jika celah tersebut dieksploitasi.",
          "Pengujian berkala menjaga kepatuhan terhadap regulasi perlindungan data sekaligus melindungi kepercayaan mitra dan pelanggan Anda.",
        ],
      },
      {
        heading: "Dari Temuan ke Ketahanan Jangka Panjang",
        paragraphs: [
          "Tim PT Morris Megha Digital tidak hanya menyerahkan daftar temuan, tetapi mendampingi proses perbaikan serta melakukan re-testing untuk memastikan setiap kerentanan benar-benar tertutup.",
        ],
      },
    ],
  },
  {
    slug: "integrasi-smart-chatbot-24-7-untuk-meningkatkan-kepuasan-pelanggan",
    title:
      "Integrasi Smart Chatbot 24/7 untuk Meningkatkan Respons dan Kepuasan Pelanggan",
    category: "AI Implementation",
    publishedAt: "21 November 2026",
    readTime: "4 menit baca",
    author: "Tim AI Engineering — PT Morris Megha Digital",
    excerpt:
      "Pelanggan mengharapkan jawaban instan kapan saja. Pelajari bagaimana Smart Chatbot berbasis konteks bisnis mampu menjawab pertanyaan akurat sekaligus menyaring prospek potensial.",
    keyTakeaways: [
      "Chatbot berbasis pengetahuan internal menjawab pertanyaan produk dan layanan secara akurat 24/7.",
      "Eskalasi mulus ke agen manusia saat dibutuhkan menjaga pengalaman pelanggan tetap personal.",
      "Data percakapan menjadi sumber wawasan berharga untuk pengembangan produk.",
    ],
    sections: [
      {
        heading: "Melampaui Chatbot Berbasis Skrip Kaku",
        paragraphs: [
          "Chatbot generasi lama sering membuat pelanggan frustrasi karena hanya mengenali kata kunci terbatas. Dengan teknologi AI modern, Virtual Assistant mampu memahami maksud pertanyaan dalam bahasa alami Indonesia maupun Inggris.",
          "Sistem dapat dihubungkan ke katalog layanan, jadwal konsultasi, hingga CRM sehingga setiap interaksi langsung tercatat rapi.",
        ],
      },
    ],
  },
  {
    slug: "transformasi-digital-terpadu-menyatukan-ai-keamanan-siber-dan-desain-digital",
    title:
      "Transformasi Digital Terpadu: Menyatukan AI, Keamanan Siber, dan Desain Digital",
    category: "Insight Perusahaan",
    publishedAt: "14 November 2026",
    readTime: "4 menit baca",
    author: "Redaksi PT Morris Megha Digital",
    excerpt:
      "Mengapa pendekatan end-to-end dalam satu tim lintas disiplin jauh lebih efektif dibandingkan mengelola banyak vendor terpisah dalam proyek transformasi digital.",
    keyTakeaways: [
      "Kolaborasi satu atap menghilangkan kesenjangan komunikasi antara tim desain, developer, AI, dan keamanan.",
      "Waktu peluncuran lebih cepat dengan standar kualitas dan keamanan yang seragam.",
      "Pendampingan berkelanjutan memastikan sistem terus beradaptasi seiring pertumbuhan bisnis.",
    ],
    sections: [
      {
        heading: "Sinergi Tiga Pilar dalam Satu Ekosistem",
        paragraphs: [
          "Banyak inisiatif digital tersendat karena desain visual, pengembangan aplikasi, integrasi AI, dan audit keamanan dikerjakan oleh pihak berbeda dengan standar yang tidak selaras.",
          "PT Morris Megha Digital hadir untuk menyatukan ketiga disiplin tersebut—menghadirkan solusi yang cerdas secara teknologi, tangguh secara keamanan, dan memikat secara visual.",
        ],
      },
    ],
  },
];

export function getNewsBySlug(slug: string): NewsArticle | undefined {
  return newsArticles.find((article) => article.slug === slug);
}

