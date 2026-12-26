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
    period: "Jul 2026 — Now",
    summary:
      "Watching the network and staying on every ticket until service is back.",
    tasks: [
      "Monitor customer ONUs and network devices with RConfig and Grafana.",
      "Handle customer tickets from first report to confirmed fix.",
      "Check ONU status and optical signal, then escalate to field technicians.",
      "Verify every repair before closing the ticket.",
      "Keep customers and teams updated.",
      "Log every incident and write the daily network report.",
    ],
  },
  {
    company: "Diskominfo Samarinda",
    role: "Communication & Information Division",
    period: "Mar 2025 — Jun 2025",
    summary: "Design and news for the Samarinda city government.",
    tasks: [
      "Designed infographics, banners, posters, certificates, and social media content.",
      "Covered city events and wrote the news.",
      "Prepared official letters and helped manage documents.",
      "Compiled social media post data.",
    ],
  },
  {
    company: "PT. JasaMarga Toll Road Operator",
    role: "On Call Staff",
    period: "Mar 2023 — Apr 2023",
    summary: "Helping drivers at the toll gates and logging daily traffic.",
    tasks: [
      "Solved e-toll problems like low balance or unreadable cards.",
      "Handled transactions to keep queues short.",
      "Answered questions about tolls, gates, and rest areas.",
      "Classified vehicles through CCTV.",
      "Logged daily traffic in and out.",
    ],
  },
];

export const education = [
  {
    school: "Politeknik Negeri Samarinda",
    program: "Applied Bachelor (D4), Multimedia Informatics",
    period: "2021 — 2025",
    score: "3.83",
    scoreLabel: "GPA out of 4.00",
  },
  {
    school: "SMA Negeri 6 Samarinda",
    program: "High School, Natural Sciences",
    period: "2018 — 2021",
  },
];

export const skillGroups = [
  {
    name: "NOC",
    note: "Used at work every day.",
    skills: [
      "ONU monitoring",
      "RConfig",
      "Grafana",
      "Basic troubleshooting",
      "Optical signal checks",
      "Ticket handling",
    ],
  },
  {
    name: "Network lab",
    note: "Learned and tested in my own lab.",
    skills: [
      "MikroTik RouterOS",
      "Routing & switching",
      "Firewall",
      "TCP/IP",
      "DNS & DHCP",
      "PPPoE",
      "GPON & FTTH",
      "ZTE C320 OLT",
    ],
  },
  {
    name: "Design & media",
    note: "From my degree and my time at Diskominfo.",
    skills: [
      "Canva",
      "Adobe Photoshop",
      "Adobe Premiere",
      "CapCut",
      "Photography",
      "Figma",
      "Balsamiq",
    ],
  },
  {
    name: "Office & IT",
    note: "Everyday essentials.",
    skills: [
      "PC setup",
      "Microsoft Office",
      "Google Workspace",
      "Document management",
      "English (TOEFL 433)",
    ],
  },
];

export const learningPath = [
  "Networking basics",
  "MikroTik MTCNA",
  "NOC monitoring",
  "GPON & optical budget",
  "ZTE C320 OLT",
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
    context: "Web app, 2026",
    summary:
      "A network lab in the browser. Place devices on a 3D desk, plug in the cables, and test MikroTik and ZTE OLT configs before touching real gear.",
    tags: ["JavaScript", "Three.js", "MikroTik", "ZTE C320 OLT"],
    demo: "simulator",
    link: simulatorUrl,
  },
  {
    title: "MikroTik CHR Network Lab",
    context: "Personal lab, 2026",
    summary:
      "Routing, DHCP, firewall, NAT, and PPPoE, practiced on MikroTik CHR, VirtualBox, and Winbox.",
    tags: ["RouterOS", "MikroTik", "Routing"],
    demo: "router",
  },
  {
    title: "FTTH Network Documentation",
    context: "ISP infrastructure, 2026",
    summary:
      "The full fiber path, mapped: core, distribution, OLT, OTB, ODC, ODP, and customer ONU.",
    tags: ["FTTH", "GPON", "ZTE C320 OLT"],
    demo: "fiber",
  },
  {
    title: "Network Device Monitoring",
    context: "NOC operations, 2026",
    summary:
      "Watching routers, OLTs, and ONUs in RConfig and Grafana to catch LOS, Dying Gasp, and other faults.",
    tags: ["RConfig", "Grafana", "NOC"],
    demo: "monitor",
  },
  {
    title: "Satzu: Camera Rental Manager",
    context: "Web app (demo), 2026",
    summary:
      "A calendar for every camera, a booking link for every renter. The database blocks double bookings, and bookings without a deposit cancel after 2 hours.",
    tags: ["Laravel", "Filament", "Livewire", "SQLite"],
    demo: "rental",
  },
];
