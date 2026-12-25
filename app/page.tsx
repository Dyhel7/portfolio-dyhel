import CyberText from "./components/CyberText";
import FiberDemo from "./components/demos/FiberDemo";
import MonitorDemo from "./components/demos/MonitorDemo";
import RentalDemo from "./components/demos/RentalDemo";
import RouterDemo from "./components/demos/RouterDemo";
import SimulatorDemo from "./components/demos/SimulatorDemo";
import HudClock from "./components/HudClock";
import NocBot from "./components/NocBot";
import PointerGlow from "./components/PointerGlow";
import PortfolioFooter from "./components/PortfolioFooter";
import Reveal from "./components/Reveal";
import SignalField from "./components/SignalField";
import Ticker from "./components/Ticker";
import { pageMetadata } from "./data/metadata";
import { profile, projects, skillGroups } from "./data/portfolio";
import styles from "./page.module.css";

export const metadata = pageMetadata({
  title: `${profile.name} (${profile.nickname}) — ${profile.role}`,
  description: `Portofolio ${profile.name}, ${profile.role} di ${profile.company}. Monitoring jaringan, FTTH, GPON, MikroTik, serta desain dan multimedia.`,
  path: "/",
});

/* Data terstruktur supaya Google mengenali ini halaman seseorang. */
const personJson = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.nickname,
  jobTitle: profile.role,
  worksFor: { "@type": "Organization", name: profile.company },
  url: profile.siteUrl,
  sameAs: [profile.github],
}).replace(/</g, "\\u003c");

const demos = {
  simulator: SimulatorDemo,
  router: RouterDemo,
  fiber: FiberDemo,
  monitor: MonitorDemo,
  rental: RentalDemo,
};

export default function WorkPage() {
  return (
    <main className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: personJson }}
      />

      <section id="top" className={styles.heroSection}>
        <article className={`${styles.browserFrame} hud`}>
          <div className={styles.browserTop}>
            <div className={styles.browserDots}>
              <span />
              <span />
              <span />
            </div>
            <p>dyhel.my.id — work</p>
            <HudClock className={styles.browserStatus} />
          </div>

          <div className={styles.hero}>
            <PointerGlow className={styles.glow} />
            <SignalField className={styles.field} />
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>{profile.name} / {profile.role}</p>

              <h1>
                <CyberText text="I build reliable" glitch />{" "}
                <CyberText text="networks, systems" glitch />{" "}
                <span className={styles.lastLine}>
                  &amp;{" "}
                  <em>
                    <CyberText text="stories." glitch />
                  </em>
                </span>
              </h1>
            </div>

            <div className={styles.heroMeta}>
              <p>
                {profile.role} di {profile.company}, {profile.location}. Lulusan
                D4 Teknik Informatika Multimedia Politeknik Negeri Samarinda.
              </p>
            </div>

            <p className={styles.fieldHint}>
              Klik di mana saja untuk kirim sinyal
            </p>

            <a
              className={styles.scrollCue}
              href="#selected-work"
              aria-label="Lihat project"
            >
              <span>SEE WORK</span>
              <i>↓</i>
            </a>
          </div>
        </article>
      </section>

      <Ticker items={skillGroups.slice(0, 2).flatMap((group) => group.skills)} />

      <section id="selected-work" className={styles.workSection}>
        <article className={styles.sectionShell}>
          <div className={styles.sectionHeading}>
            <p>
              <CyberText text="Selected Work" glitch />
            </p>
            <span>&apos;26</span>
          </div>

          <div className={styles.projects}>
            {projects.map((project, index) => {
              const Demo = demos[project.demo];

              return (
                <Reveal
                  as="article"
                  className={`${styles.projectCard} hud hud-scan`}
                  key={project.title}
                >
                  <p className={styles.projectNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2>
                    <CyberText text={project.title} />
                  </h2>

                  <div className={styles.projectMeta}>
                    <p>{project.context}</p>
                    <p>{project.summary}</p>
                  </div>

                  <Demo />

                  <div className={styles.projectTags}>
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </article>
      </section>

      <section className={styles.nocSection} aria-label="Ruang NOC interaktif">
        <NocBot />
      </section>

      <PortfolioFooter nextPage="info" />
    </main>
  );
}
