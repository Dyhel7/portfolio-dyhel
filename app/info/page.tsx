import PortfolioFooter from "../components/PortfolioFooter";
import Reveal from "../components/Reveal";
import styles from "./info.module.css";

const experiences = [
  {
    company: "PT. Swajasa Lintas Media",
    role: "NOC Support",
    period: "2026 — Present",
    description:
      "Monitoring router, OLT, dan ONU pelanggan; membuat tiket gangguan; membantu provisioning ONU baru; serta melakukan koordinasi penanganan dengan tim terkait.",
  },
  {
    company: "Personal Network Lab",
    role: "Network Engineering Learner",
    period: "2026 — Present",
    description:
      "Membangun lab MikroTik CHR untuk mempraktikkan routing, switching, firewall, DHCP, DNS, PPPoE, VPN, dan troubleshooting jaringan.",
  },
  {
    company: "Politeknik Negeri Samarinda",
    role: "Fresh Graduate",
    period: "Completed",
    description:
      "Membangun dasar teknis dan pola berpikir sistematis yang menjadi fondasi untuk belajar jaringan ISP dan infrastruktur telekomunikasi.",
  },
];

const skills = [
  "MikroTik RouterOS",
  "Routing & Switching",
  "Firewall",
  "TCP/IP",
  "DNS & DHCP",
  "PPPoE",
  "GPON",
  "FTTH",
  "OLT ZTE C320",
  "Fiber Optic",
  "RConfig",
  "Troubleshooting",
];

const learning = [
  "Fundamental Networking",
  "MikroTik MTCNA",
  "Monitoring NOC",
  "GPON & Optical Budget",
  "OLT ZTE C320",
  "OSPF",
  "BGP — Next",
];

export default function InfoPage() {
  return (
    <main className={styles.page}>
      <section id="top" className={styles.intro}>
        <Reveal className={styles.introHeader}>
          <p>ABOUT ME</p>

          <h1>
            I&apos;m passionate about building reliable systems that{" "}
            <em>keep people connected.</em>
          </h1>
        </Reveal>

        <div className={styles.introGrid}>
          <Reveal as="article" className={styles.portrait}>
            <div className={styles.portraitGrid} />
            <span className={styles.orbit} />
            <span className={styles.letter}>D</span>
            <span className={styles.signal}>)))</span>
            <p>NETWORK / NOC / FTTH</p>
          </Reveal>

          <Reveal as="article" className={styles.introStory}>
            <p className={styles.label}>CURRENTLY</p>

            <p>
              Saya merupakan Fresh Graduate Politeknik Negeri Samarinda dan
              saat ini bekerja sebagai NOC Support. Fokus saya adalah memahami
              bagaimana jaringan ISP dibangun, dimonitor, dan dipulihkan saat
              terjadi gangguan.
            </p>

            <p>
              Saya sedang memperdalam MikroTik, routing, switching, GPON,
              FTTH, optical power, OLT ZTE C320, serta proses troubleshooting
              pelanggan dari sisi NOC sampai tim lapangan.
            </p>
          </Reveal>
        </div>
      </section>

      <section className={styles.storySection}>
        <Reveal as="article" className={styles.storyBlock}>
          <div className={styles.storyIndex}>01</div>

          <div className={styles.storyCopy}>
            <p className={styles.label}>MY BACKGROUND IN NETWORKING</p>

            <h2>Starting from fundamentals.</h2>

            <p>
              Perjalanan saya dimulai dari memahami LAN, WAN, TCP/IP, OSI,
              subnetting, DNS, DHCP, ARP, router, switch, firewall, dan
              perangkat jaringan lainnya. Fundamental tersebut membantu saya
              membaca masalah bukan hanya dari gejalanya, tetapi dari alur
              komunikasi antarperangkat.
            </p>
          </div>

          <div className={`${styles.storyVisual} ${styles.topologyVisual}`}>
            <span>CORE</span>
            <i />
            <span>DIST</span>
            <i />
            <span>OLT</span>
            <i />
            <span>ONU</span>
          </div>
        </Reveal>

        <Reveal as="article" className={styles.storyBlock}>
          <div className={styles.storyIndex}>02</div>

          <div className={styles.storyCopy}>
            <p className={styles.label}>THIS THING CALLED NOC?</p>

            <h2>Turning alarms into actions.</h2>

            <p>
              Di NOC, saya belajar bahwa status LOS, Dying Gasp, Offline, atau
              redaman tinggi bukan sekadar tulisan di layar. Setiap status
              perlu dikaitkan dengan daya perangkat, jalur fiber, konektor,
              splitter, ODP, ONU, serta riwayat gangguan pelanggan.
            </p>
          </div>

          <div className={`${styles.storyVisual} ${styles.consoleVisual}`}>
            <div>
              <span>08:12:04</span>
              <b>ONU-128 / LOS</b>
            </div>
            <div>
              <span>08:13:42</span>
              <b>TICKET CREATED</b>
            </div>
            <div>
              <span>09:01:18</span>
              <b>FIELD CHECK</b>
            </div>
            <div>
              <span>10:24:33</span>
              <b>STATUS ONLINE</b>
            </div>
          </div>
        </Reveal>

        <Reveal as="article" className={styles.storyBlock}>
          <div className={styles.storyIndex}>03</div>

          <div className={styles.storyCopy}>
            <p className={styles.label}>MAKING IT ALL HAPPEN</p>

            <h2>Learning by building.</h2>

            <p>
              Saya menggunakan MikroTik CHR, VirtualBox, Winbox, RConfig,
              MixRadius, dan dokumentasi OLT untuk mengubah teori menjadi
              praktik. Saya membangun lab, melakukan konfigurasi, menguji
              koneksi, membaca log, dan mendokumentasikan hasilnya.
            </p>
          </div>

          <div className={`${styles.storyVisual} ${styles.labVisual}`}>
            <span className={styles.labCenter}>LAB</span>
            <span className={styles.labNodeA}>CHR</span>
            <span className={styles.labNodeB}>WINBOX</span>
            <span className={styles.labNodeC}>RCONFIG</span>
            <span className={styles.labNodeD}>OLT</span>
          </div>
        </Reveal>

        <Reveal as="article" className={styles.storyBlock}>
          <div className={styles.storyIndex}>04</div>

          <div className={styles.storyCopy}>
            <p className={styles.label}>IN MY SPARE TIME</p>

            <h2>Still exploring technology.</h2>

            <p>
              Di luar pekerjaan, saya mengembangkan portofolio ini, mencoba
              simulasi jaringan, mempelajari materi baru, memperbaiki desain
              web, serta mendokumentasikan progres agar dapat melihat sejauh
              mana kemampuan saya berkembang.
            </p>
          </div>

          <div className={`${styles.storyVisual} ${styles.spareVisual}`}>
            <span>LEARN</span>
            <span>BUILD</span>
            <span>TEST</span>
            <span>DOCUMENT</span>
            <span>REPEAT</span>
          </div>
        </Reveal>
      </section>

      <section className={styles.experienceSection}>
        <Reveal className={styles.sectionTitle}>
          <p>EXPERIENCE</p>
          <h2>Where I&apos;ve been learning.</h2>
        </Reveal>

        <div className={styles.experienceList}>
          {experiences.map((experience, index) => (
              <Reveal
                as="article"
                key={`${experience.company}-${experience.role}`}
                delay={index * 90}
              >
                <p>{experience.period}</p>

                <div>
                  <h3>{experience.company}</h3>
                  <span>{experience.role}</span>
                </div>

                <p>{experience.description}</p>
              </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.capabilities}>
        <Reveal as="article" className={styles.skillPanel}>
          <p className={styles.label}>CAPABILITIES</p>

          <div>
            {skills.map((skill, index) => (
              <span key={skill}>
                <i>{String(index + 1).padStart(2, "0")}</i>
                {skill}
                <b>↗</b>
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal as="article" className={styles.learningPanel}>
          <p className={styles.label}>LEARNING PATH</p>

          <div>
            {learning.map((item, index) => (
              <span key={item}>
                <i>{String(index + 1).padStart(2, "0")}</i>
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      <PortfolioFooter nextPage="work" />
    </main>
  );
}
