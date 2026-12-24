import CyberText from "../components/CyberText";
import PortfolioFooter from "../components/PortfolioFooter";
import Reveal from "../components/Reveal";
import { pageMetadata } from "../data/metadata";
import { education, experiences, learningPath, profile } from "../data/portfolio";
import ExperienceList from "./components/ExperienceList";
import GlitchPhoto from "./components/GlitchPhoto";
import SkillExplorer from "./components/SkillExplorer";
import ToolPlayground from "./components/ToolPlayground";
import styles from "./info.module.css";
import portrait from "./portrait.webp";

export const metadata = pageMetadata({
  title: `Info — ${profile.name}`,
  description: `Pengalaman, pendidikan, dan skill ${profile.name}, ${profile.role} di ${profile.company}.`,
  path: "/info",
});

export default function InfoPage() {
  return (
    <main className={styles.page}>
      <section id="top" className={styles.intro}>
        <Reveal className={styles.introHeader}>
          <p>ABOUT ME</p>

          <h1>
            I&apos;m passionate about building reliable systems that{" "}
            <em>
              <CyberText text="keep people connected." />
            </em>
          </h1>
        </Reveal>

        <div className={styles.introGrid}>
          <Reveal as="article" className={`${styles.portrait} hud`}>
            <GlitchPhoto
              src={portrait}
              name={profile.name}
              role={profile.role}
            />
          </Reveal>

          <Reveal as="article" className={`${styles.introStory} hud hud-scan`}>
            <p className={styles.label}>CURRENTLY</p>

            <p>
              Saya {profile.name}, biasa dipanggil {profile.nickname}. Saat ini
              saya bekerja sebagai {profile.role} di {profile.company}:
              memantau jaringan, menangani tiket gangguan, dan memastikan
              layanan pelanggan kembali normal.
            </p>

            <p>
              Saya lulusan D4 Teknik Informatika Multimedia Politeknik Negeri
              Samarinda dengan pengalaman di IT support dan multimedia.
            </p>
          </Reveal>
        </div>
      </section>

      <section className={styles.storySection}>
        <Reveal as="article" className={styles.storyBlock}>
          <div className={styles.storyIndex}>01</div>

          <div className={styles.storyCopy}>
            <p className={styles.label}>MY BACKGROUND</p>

            <h2>
              <CyberText text="From multimedia to networks." glitch />
            </h2>

            <p>
              Saya kuliah di bidang multimedia, lalu masuk ke dunia jaringan.
              Saya memulainya dari fundamental: LAN, WAN, TCP/IP, subnetting,
              DNS, dan DHCP. Dasar itu membantu saya membaca gangguan dari alur
              komunikasi antarperangkat, bukan hanya dari gejalanya.
            </p>
          </div>

          <div
            className={`${styles.storyVisual} ${styles.topologyVisual} hud hud-scan`}
          >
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
            <p className={styles.label}>WORKING IN A NOC</p>

            <h2>
              <CyberText text="Turning alarms into actions." glitch />
            </h2>

            <p>
              Saya memantau jaringan lewat RConfig dan Grafana. Saat ada
              alarm, saya mengecek status ONU dan redaman optik, meneruskannya
              ke teknisi lapangan bila perlu, lalu memastikan layanan benar-benar
              normal sebelum tiket ditutup.
            </p>
          </div>

          <div
            className={`${styles.storyVisual} ${styles.consoleVisual} hud hud-scan`}
          >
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

            <h2>
              <CyberText text="Learning by building." glitch />
            </h2>

            <p>
              Di luar jam kerja saya membangun lab dengan MikroTik CHR,
              VirtualBox, dan Winbox. Saya melakukan konfigurasi, menguji
              koneksi, membaca log, lalu mendokumentasikan hasilnya.
            </p>
          </div>

          <div
            className={`${styles.storyVisual} ${styles.labVisual} hud hud-scan`}
          >
            <i />
            <i />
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
            <p className={styles.label}>BEYOND NETWORKING</p>

            <h2>
              <CyberText text="I design things, too." glitch />
            </h2>

            <p>
              Di Diskominfo Kota Samarinda saya membuat infografis, banner,
              poster, dan konten media sosial, serta meliput dan menulis berita
              kegiatan Pemkot.
            </p>
          </div>

          <div
            className={`${styles.storyVisual} hud hud-scan`}
          >
            <ToolPlayground
              items={[
                "Canva",
                "Photoshop",
                "Premiere",
                "CapCut",
                "Figma",
                "Balsamiq",
              ]}
            />
          </div>
        </Reveal>
      </section>

      <section className={styles.experienceSection}>
        <Reveal className={styles.sectionTitle}>
          <p>EXPERIENCE</p>
          <h2>
              <CyberText text="Where I’ve worked." glitch />
            </h2>
        </Reveal>

        <Reveal>
          <ExperienceList items={experiences} />
        </Reveal>
      </section>

      <section className={styles.skillSection}>
        <Reveal className={styles.sectionTitle}>
          <p>SKILLS</p>
          <h2>
              <CyberText text="What I work with." glitch />
            </h2>
        </Reveal>

        <Reveal>
          <SkillExplorer />
        </Reveal>
      </section>

      <section className={styles.capabilities}>
        <Reveal as="article" className={`${styles.panel} hud hud-scan`}>
          <p className={styles.label}>EDUCATION</p>

          {education.map((item) => (
            <div key={item.school} className={styles.school}>
              <div>
                <h3>{item.school}</h3>
                <p>{item.program}</p>
                {item.detail && <p>{item.detail}</p>}
                <time>{item.period}</time>
              </div>

              {item.score && (
                <p className={styles.score}>
                  <b>{item.score}</b>
                  {item.scoreLabel}
                </p>
              )}
            </div>
          ))}
        </Reveal>

        <Reveal as="article" className={`${styles.panel} hud hud-scan`} delay={90}>
          <p className={styles.label}>LEARNING PATH</p>

          <ol className={styles.path}>
            {learningPath.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </Reveal>
      </section>

      <PortfolioFooter nextPage="work" />
    </main>
  );
}
