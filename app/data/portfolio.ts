/*
 * Satu sumber isi portofolio. Halaman Work, halaman Info, dan chatbot
 * membaca dari sini, jadi cukup ubah di file ini saat CV diperbarui.
 */

export const profile = {
  name: "Heldy Kurniawan",
  nickname: "Dyhel",
  role: "NOC Support",
  company: "PT. Swajasa Lintas Media",
  location: "Samarinda, Indonesia",
  email: "heldy@salam.net.id",
  github: "https://github.com/dyhel7",
  siteUrl: "https://dyhel.my.id",
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  summary: string;
  tasks: string[];
};

export const experiences: Experience[] = [
  {
    company: "PT. Swajasa Lintas Media",
    role: "NOC Support",
    period: "Jul 2026 — Sekarang",
    summary:
      "Memantau jaringan dan ONU pelanggan, lalu mengawal tiket gangguan sampai layanan kembali normal.",
    tasks: [
      "Memantau ONU pelanggan setiap hari untuk memastikan status perangkat dan kualitas layanan tetap normal.",
      "Memantau jaringan secara berkala lewat RConfig dan Grafana untuk mendeteksi gangguan sejak dini.",
      "Menangani tiket gangguan pelanggan, dari identifikasi masalah hingga konfirmasi penyelesaian.",
      "Melakukan troubleshooting awal: status ONU, redaman optik, dan perangkat jaringan terkait.",
      "Mengeskalasi gangguan ke teknisi lapangan dan memantau progres penyelesaiannya.",
      "Memverifikasi hasil perbaikan sebelum tiket dinyatakan selesai.",
      "Membuat laporan harian status jaringan, gangguan, dan penyelesaiannya.",
      "Menginformasikan progres penanganan kepada pelanggan dan tim terkait.",
      "Mendokumentasikan riwayat gangguan sebagai bahan evaluasi kualitas layanan.",
    ],
  },
  {
    company: "Dinas Komunikasi dan Informatika Kota Samarinda",
    role: "Bidang Sarana Komunikasi dan Diseminasi Informasi",
    period: "Mar 2025 — Jun 2025",
    summary:
      "Membuat desain dan berita kegiatan untuk Pemkot Samarinda dan Diskominfo Samarinda.",
    tasks: [
      "Mendesain infografis, banner, sertifikat, poster lomba, berita duka cita, dan konten media sosial Pemkot serta Diskominfo Samarinda.",
      "Meliput, menyusun, dan menulis berita kegiatan Pemkot Samarinda.",
      "Membuat surat dan lampiran untuk kegiatan kedinasan.",
      "Membantu pengelolaan dokumen dan rekapitulasi data unggahan media sosial.",
    ],
  },
  {
    company: "PT. JasaMarga Toll Road Operator",
    role: "On Call Staff",
    period: "Mar 2023 — Apr 2023",
    summary:
      "Membantu pengguna jalan di gerbang tol dan merekap data kendaraan harian.",
    tasks: [
      "Membantu pengguna jalan yang terkendala di gerbang tol, seperti saldo e-toll kurang atau kartu tidak terbaca.",
      "Melayani transaksi pengguna jalan untuk mengurangi antrean kendaraan.",
      "Memberikan informasi tarif, gerbang tol, rest area, dan layanan e-Toll.",
      "Mengklasifikasi golongan kendaraan melalui CCTV di gerbang masuk.",
      "Merekap jumlah pengguna jalan harian di gerbang masuk dan keluar.",
    ],
  },
];

export const education = [
  {
    school: "Politeknik Negeri Samarinda",
    program: "D4 Teknik Informatika Multimedia",
    detail: "Jurusan Teknologi Informasi",
    period: "2021 — 2025",
    score: "3,83",
    scoreLabel: "IPK dari 4,00",
  },
  {
    school: "SMA Negeri 6 Samarinda",
    program: "Ilmu Pengetahuan Alam",
    period: "2018 — 2021",
  },
];

export const skillGroups = [
  {
    name: "NOC",
    note: "Dipakai sehari-hari di pekerjaan sekarang.",
    skills: [
      "Monitoring ONU",
      "RConfig",
      "Grafana",
      "Troubleshooting jaringan dasar",
      "Pengecekan redaman optik",
      "Penanganan tiket gangguan",
    ],
  },
  {
    name: "Lab jaringan",
    note: "Dipelajari dan dipraktikkan di lab pribadi.",
    skills: [
      "MikroTik RouterOS",
      "Routing & switching",
      "Firewall",
      "TCP/IP",
      "DNS & DHCP",
      "PPPoE",
      "GPON & FTTH",
      "OLT ZTE C320",
    ],
  },
  {
    name: "Desain & multimedia",
    note: "Dari kuliah multimedia dan pekerjaan di Diskominfo.",
    skills: [
      "Canva",
      "Adobe Photoshop",
      "Adobe Premiere",
      "CapCut",
      "Fotografi",
      "Figma",
      "Balsamiq",
    ],
  },
  {
    name: "Sistem & administrasi",
    note: "Pendukung kerja harian.",
    skills: [
      "Instalasi & konfigurasi komputer",
      "Microsoft Office",
      "Google Workspace",
      "Manajemen dokumen",
      "Bahasa Inggris (TOEFL 433)",
    ],
  },
];

export const learningPath = [
  "Fundamental networking",
  "MikroTik MTCNA",
  "Monitoring NOC",
  "GPON & optical budget",
  "OLT ZTE C320",
  "OSPF",
  "BGP",
];

/* Alamat simulator yang juga dimuat di dalam halaman Work. */
export const simulatorUrl = "https://netsim.dyhel.my.id";

export type Project = {
  title: string;
  context: string;
  summary: string;
  tags: string[];
  demo: "simulator" | "router" | "fiber" | "monitor" | "rental";
  link?: string;
};

export const projects: Project[] = [
  {
    title: "Network Simulator",
    context: "Aplikasi web, 2026",
    summary:
      "Simulator jaringan di browser untuk mencoba konfigurasi MikroTik RouterOS dan OLT ZTE C320 sebelum dipasang di perangkat asli. Perangkat ditata di meja 3D, kabelnya dicolok, lalu diatur lewat CLI atau jendela seperti WinBox.",
    tags: ["JavaScript", "Three.js", "MikroTik", "OLT ZTE C320"],
    demo: "simulator",
    link: simulatorUrl,
  },
  {
    title: "MikroTik CHR Network Lab",
    context: "Lab pribadi, 2026",
    summary:
      "Simulasi routing, DHCP, firewall, NAT, dan PPPoE menggunakan MikroTik CHR, VirtualBox, dan Winbox.",
    tags: ["RouterOS", "MikroTik", "Routing"],
    demo: "router",
  },
  {
    title: "FTTH Network Documentation",
    context: "Infrastruktur ISP, 2026",
    summary:
      "Dokumentasi alur jaringan dari router core, distribusi, OLT, OTB, ODC, ODP, hingga ONU pelanggan.",
    tags: ["FTTH", "GPON", "OLT ZTE C320"],
    demo: "fiber",
  },
  {
    title: "Network Device Monitoring",
    context: "Operasional NOC, 2026",
    summary:
      "Monitoring router, OLT, dan ONU lewat RConfig dan Grafana untuk mengenali LOS, Dying Gasp, dan gangguan jaringan.",
    tags: ["RConfig", "Grafana", "NOC"],
    demo: "monitor",
  },
  {
    title: "Satzu: Manajemen Sewa Kamera",
    context: "Aplikasi web (demo), 2026",
    summary:
      "Aplikasi rental kamera dengan panel toko, kalender ketersediaan tiap unit, dan link booking untuk penyewa. Jadwal yang bentrok ditolak langsung oleh database, dan booking tanpa DP batal otomatis setelah 2 jam.",
    tags: ["Laravel", "Filament", "Livewire", "SQLite"],
    demo: "rental",
  },
];
