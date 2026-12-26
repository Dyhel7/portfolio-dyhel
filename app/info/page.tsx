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
  description: `Experience, education, and skills of ${profile.name}, ${profile.role} at ${profile.company}.`,
  path: "/info",
});

export default function InfoPage() {
  return (
    <main className={styles.page}>
      <section id="top" className={styles.intro}>
        <Reveal className={styles.introHeader}>
          <p>ABOUT ME</p>

          <h1>
            I keep people{" "}
            <em>
              <CyberText text="connected." />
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
              I&apos;m {profile.name}. Call me {profile.nickname}. I work in{" "}
              {profile.role} at {profile.company}. I watch the network, handle
              tickets, and get customers back online.
            </p>

            <p>
              Multimedia informatics graduate, Politeknik Negeri Samarinda.
            </p>
          </Reveal>
        </div>
      </section>

      <section className={styles.storySection}>
        <Reveal as="article" className={styles.storyBlock}>
          <div className={styles.storyIndex}>01</div>

          <div className={styles.storyCopy}>
            <p className={styles.label}>BACKGROUND</p>

            <h2>
              <CyberText text="From multimedia to networks." glitch />
            </h2>

            <p>
              I studied multimedia, then moved into networks. I started with
              the basics: LAN, WAN, TCP/IP, subnetting, DNS, and DHCP. They help
              me trace a fault to its source.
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
            <p className={styles.label}>IN THE NOC</p>

            <h2>
              <CyberText text="Turning alarms into actions." glitch />
            </h2>

            <p>
              I watch the network in RConfig and Grafana. When an alarm hits, I
              check the ONU and its optical signal, then escalate if needed. The
              ticket closes when service is back.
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
            <p className={styles.label}>IN THE LAB</p>

            <h2>
              <CyberText text="Learning by building." glitch />
            </h2>

            <p>
              After work, I build labs with MikroTik CHR, VirtualBox, and
              Winbox. Configure, test, read the logs, write it down.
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
            <p className={styles.label}>BEYOND NETWORKS</p>

            <h2>
              <CyberText text="I design things, too." glitch />
            </h2>

            <p>
              At Diskominfo, Samarinda&apos;s city communications office, I
              made infographics, banners, posters, and social media content. I
              also covered city events and wrote the news.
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
