export const siteConfig = {
  companyName: "PT Morris Megha Digital",
  brandName: "Megha Digital",
  tagline:
    "Innovating Intelligence. Securing the Future. Crafting Digital Experiences.",
  description:
    "PT Morris Megha Digital — Mitra strategis transformasi digital Anda di bidang AI Implementation, Cyber Security, dan Multimedia Development.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://meghadigital.id",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@meghadigital.id",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+62 21 0000 0000",
    whatsappNumber:
      process.env.NEXT_PUBLIC_CONTACT_WHATSAPP || "6281200000000",
    address:
      process.env.NEXT_PUBLIC_OFFICE_ADDRESS ||
      "Jakarta, Indonesia (Lengkapi alamat kantor pada .env.local)",
    hours: "Senin – Jumat, 09.00 – 17.00 WITA / WIB",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/tentang-kami" },
    { label: "Services", href: "/layanan" },
    { label: "Portfolio", href: "/portofolio" },
    { label: "News", href: "/berita" },
    { label: "Why Choose Us", href: "/keunggulan" },
    { label: "Contact Us", href: "/kontak" },
  ],
} as const;

export function getWhatsAppUrl(prefillMessage?: string) {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  const text = encodeURIComponent(
    prefillMessage ||
      "Halo tim PT Morris Megha Digital, saya ingin menjadwalkan konsultasi gratis mengenai proyek transformasi digital."
  );
  return `https://wa.me/${digits}?text=${text}`;
}

export type ServicePillarId = "ai" | "security" | "multimedia";

export interface ServiceSubItem {
  title: string;
  description: string;
}

export interface ServicePillar {
  id: ServicePillarId;
  title: string;
  shortTitle: string;
  tagline: string;
  homeSummary: string;
  summary: string;
  ctaLabel: string;
  dropdownValue: string;
  formationLabel: string;
  subItems: ServiceSubItem[];
}

export const servicePillars: ServicePillar[] = [
  {
    id: "ai",
    title: "AI Implementation",
    shortTitle: "AI Implementation",
    tagline: "Ubah Data Menjadi Keputusan, Otomatisasi Menjadi Keunggulan.",
    homeSummary:
      "Otomatisasi alur kerja, chatbot cerdas, dan integrasi AI yang dirancang untuk meningkatkan efisiensi dan mempercepat pengambilan keputusan bisnis.",
    summary:
      "Kami membantu perusahaan mengadopsi dan mengintegrasikan teknologi kecerdasan buatan secara praktis dan terukur ke dalam operasional sehari-hari.",
    ctaLabel: "Konsultasikan Kebutuhan AI",
    dropdownValue: "AI Implementation",
    formationLabel: "Neural Node Constellation",
    subItems: [
      {
        title: "Workflow Automation & AI Agents",
        description:
          "Mengotomatisasi tugas berulang agar tim Anda fokus pada pekerjaan bernilai tinggi.",
      },
      {
        title: "Smart Chatbot & Virtual Assistant",
        description:
          "Layanan pelanggan otomatis 24/7 yang responsif dan memahami konteks bisnis Anda.",
      },
      {
        title: "Predictive Analytics & System Integration",
        description:
          "Mengolah data historis menjadi wawasan strategis yang terhubung langsung dengan sistem internal Anda.",
      },
    ],
  },
  {
    id: "security",
    title: "Cyber Security",
    shortTitle: "Cyber Security",
    tagline: "Lindungi Aset, Data, dan Reputasi Digital Anda Secara Proaktif.",
    homeSummary:
      "Perlindungan menyeluruh untuk aset, data, dan infrastruktur digital Anda melalui audit keamanan, penetration testing, dan mitigasi risiko siber.",
    summary:
      "Di tengah meningkatnya ancaman siber, kami memastikan sistem dan informasi sensitif perusahaan Anda tetap aman dan mematuhi standar industri.",
    ctaLabel: "Jadwalkan Audit Keamanan",
    dropdownValue: "Cyber Security",
    formationLabel: "Protective Hexagonal Grid",
    subItems: [
      {
        title: "Security Audit & Vulnerability Assessment",
        description:
          "Pemindaian menyeluruh untuk menemukan celah keamanan sebelum dieksploitasi.",
      },
      {
        title: "Penetration Testing",
        description:
          "Simulasi serangan siber terkontrol untuk menguji ketahanan aplikasi, website, dan jaringan Anda.",
      },
      {
        title: "Network, Cloud & Data Protection",
        description:
          "Pengamanan arsitektur sistem agar operasional bisnis berjalan tanpa gangguan.",
      },
      {
        title: "Cyber Resilience Consulting",
        description:
          "Penyusunan kebijakan keamanan, kepatuhan, dan rencana respons insiden.",
      },
    ],
  },
  {
    id: "multimedia",
    title: "Multimedia & Digital Development",
    shortTitle: "Multimedia & Development",
    tagline: "Wujudkan Identitas Visual dan Platform Digital yang Memikat.",
    homeSummary:
      "Layanan kreatif dan rekayasa digital mulai dari Graphic Design, Website Development, hingga App Development yang responsif dan berorientasi pada pengguna.",
    summary:
      "Kami memadukan kreativitas desain dengan rekayasa perangkat lunak modern untuk menciptakan pengalaman digital yang berkesan bagi audiens Anda.",
    ctaLabel: "Mulai Proyek Digital Anda",
    dropdownValue: "Website Development",
    formationLabel: "Precision UI & Voxel Matrix",
    subItems: [
      {
        title: "Graphic Design",
        description:
          "Pembuatan identitas merek (branding), logo, materi promosi digital, presentasi korporat, dan aset visual kampanye.",
      },
      {
        title: "Website Development",
        description:
          "Perancangan dan pengembangan company profile, landing page, hingga sistem berbasis web yang cepat, aman, responsif, dan ramah SEO.",
      },
      {
        title: "App Development",
        description:
          "Pengembangan aplikasi mobile (iOS & Android) yang intuitif, stabil, dan dirancang untuk performa optimal.",
      },
    ],
  },
];

export const homeValueHighlights = [
  {
    title: "Terintegrasi",
    description:
      "Perpaduan antara kecerdasan teknologi, ketahanan sistem, dan estetika visual.",
  },
  {
    title: "Berorientasi Dampak",
    description:
      "Setiap solusi dirancang sesuai kebutuhan dan target pertumbuhan spesifik perusahaan Anda.",
  },
  {
    title: "Pendampingan Penuh",
    description:
      "Mulai dari tahap konsultasi, pengembangan, implementasi, hingga dukungan teknis berkelanjutan.",
  },
] as const;

export const missionPoints = [
  "Mengakselerasi efisiensi dan produktivitas klien melalui implementasi teknologi AI yang tepat guna.",
  "Melindungi aset, data, dan reputasi digital perusahaan melalui standar keamanan siber yang proaktif dan komprehensif.",
  "Menghadirkan produk multimedia, website, dan aplikasi yang intuitif, estetis, serta berstandar tinggi.",
  "Membangun kemitraan jangka panjang berbasis kepercayaan, inovasi berkelanjutan, dan keunggulan eksekusi.",
] as const;

export const coreValues = [
  {
    title: "Innovation",
    description:
      "Terus beradaptasi dengan perkembangan teknologi terbaru untuk menghadirkan solusi relevan.",
  },
  {
    title: "Security First",
    description:
      "Menjadikan keamanan dan kerahasiaan data sebagai fondasi utama dalam setiap proyek.",
  },
  {
    title: "Quality & Aesthetics",
    description:
      "Menyeimbangkan performa teknis yang andal dengan desain visual yang memukau.",
  },
  {
    title: "Collaboration",
    description:
      "Bekerja sebagai perpanjangan tangan tim Anda untuk mencapai tujuan bersama.",
  },
] as const;

export const whyChooseUs = [
  {
    title: "End-to-End Integration",
    description:
      "Mulai dari desain visual, pembuatan aplikasi, integrasi AI, hingga pengujian keamanannya—semuanya tersedia dalam satu tim.",
  },
  {
    title: "Tailored Business Solutions",
    description:
      "Kami tidak menawarkan solusi seragam (one-size-fits-all). Setiap sistem dikembangkan khusus menyesuaikan alur kerja dan target bisnis Anda.",
  },
  {
    title: "Security by Design",
    description:
      "Aspek keamanan siber tidak ditambahkan di akhir, melainkan ditanamkan sejak tahap awal perancangan arsitektur sistem.",
  },
  {
    title: "Modern Tech Stack",
    description:
      "Menggunakan teknologi terbaru yang teruji untuk memastikan kecepatan, stabilitas, dan kemudahan pengembangan di masa depan (scalability).",
  },
  {
    title: "Dedicated Support",
    description:
      "Kami tetap hadir setelah proyek selesai melalui pemeliharaan dan dukungan teknis berkelanjutan.",
  },
] as const;

export const ourProcessSteps = [
  {
    step: "01",
    title: "Discovery & Consultation",
    description:
      "Memahami kebutuhan, tantangan, dan tujuan bisnis Anda.",
  },
  {
    step: "02",
    title: "Strategy & Design",
    description:
      "Menyusun arsitektur teknis, rancangan keamanan, dan purwarupa visual (UI/UX).",
  },
  {
    step: "03",
    title: "Development & Implementation",
    description:
      "Proses pengembangan sistem, integrasi AI, dan pembuatan aset multimedia.",
  },
  {
    step: "04",
    title: "Security Testing & QA",
    description:
      "Pengujian menyeluruh terhadap performa, fungsionalitas, dan celah keamanan.",
  },
  {
    step: "05",
    title: "Launch & Maintenance",
    description:
      "Peluncuran resmi serta pendampingan dan pemeliharaan berkelanjutan.",
  },
] as const;

export type PortfolioCategory =
  | "Semua Proyek"
  | "AI Implementation"
  | "Cyber Security"
  | "Graphic Design"
  | "Web & App Development";

export const portfolioCategories: PortfolioCategory[] = [
  "Semua Proyek",
  "AI Implementation",
  "Cyber Security",
  "Graphic Design",
  "Web & App Development",
];

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "Semua Proyek">;
  tag: string;
  challenge: string;
  solution: string;
  impact: string;
  images?: string[];
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "ai-workflow-automation",
    title: "Otomatisasi Alur Operasional & AI Virtual Assistant",
    category: "AI Implementation",
    tag: "AI Implementation",
    challenge:
      "Tingginya volume pertanyaan pelanggan dan proses input laporan operasional manual yang menyita waktu tim layanan setiap hari.",
    solution:
      "Implementasi Smart Chatbot 24/7 berbasis konteks bisnis serta Workflow Automation & AI Agents yang terintegrasi langsung ke sistem internal klien.",
    impact:
      "Waktu respons pelanggan jauh lebih cepat, beban tugas administratif berulang berkurang signifikan, dan tim lebih fokus pada keputusan strategis.",
  },
  {
    id: "enterprise-security-audit",
    title: "Security Audit, Penetration Testing & Hardening Cloud",
    category: "Cyber Security",
    tag: "Cyber Security",
    challenge:
      "Infrastruktur aplikasi web dan API perusahaan menghadapi risiko celah keamanan yang berpotensi mengganggu kontinuitas operasional dan kerahasiaan data.",
    solution:
      "Pelaksanaan Security Audit & Vulnerability Assessment menyeluruh, simulasi Penetration Testing terkontrol, serta penyusunan arsitektur Network & Cloud Protection.",
    impact:
      "Seluruh celah kritis berhasil dimitigasi sebelum eksploitasi, ketahanan sistem tervalidasi, dan kebijakan Cyber Resilience siap mendukung kepatuhan standar industri.",
  },
  {
    id: "corporate-brand-identity",
    title: "Rebranding Identitas Korporat & Aset Kampanye Digital",
    category: "Graphic Design",
    tag: "Graphic Design",
    challenge:
      "Identitas visual perusahaan belum konsisten di berbagai kanal komunikasi sehingga mengurangi daya tarik merek di hadapan klien korporat.",
    solution:
      "Perancangan sistem identitas merek (brand guidelines), pembaruan logo, deck presentasi korporat, serta rangkaian materi promosi digital yang terpadu.",
    impact:
      "Citra perusahaan tampil lebih modern, profesional, dan konsisten di seluruh presentasi bisnis maupun materi pemasaran digital.",
  },
  {
    id: "enterprise-web-platform",
    title: "Platform Web Korporat & Aplikasi Mobile Terintegrasi",
    category: "Web & App Development",
    tag: "Web & App Development",
    challenge:
      "Website lama lambat diakses di perangkat mobile dan belum memiliki kanal aplikasi yang memudahkan interaksi layanan pelanggan secara real-time.",
    solution:
      "Pengembangan Website Development performa tinggi yang responsif dan ramah SEO serta App Development (iOS & Android) dengan arsitektur modern dan Security by Design.",
    impact:
      "Kecepatan muat halaman meningkat optimal, pengalaman pengguna lebih intuitif, serta konversi permintaan konsultasi meningkat terukur.",
  },
];

export const CONTACT_SERVICE_OPTIONS = [
  "AI Implementation",
  "Cyber Security",
  "Graphic Design",
  "Website Development",
  "App Development",
  "Lainnya",
] as const;
