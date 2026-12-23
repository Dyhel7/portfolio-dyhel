import FiberDemo from "./components/demos/FiberDemo";
import MonitorDemo from "./components/demos/MonitorDemo";
import RouterDemo from "./components/demos/RouterDemo";
import PointerGlow from "./components/PointerGlow";
import PortfolioFooter from "./components/PortfolioFooter";
import Reveal from "./components/Reveal";
import { profile, projects } from "./data/portfolio";
import styles from "./page.module.css";

const demos = {
  router: RouterDemo,
  fiber: FiberDemo,
  monitor: MonitorDemo,
};

export default function WorkPage() {
  return (
    <main className={styles.page}>
      <section id="top" className={styles.heroSection}>
        <article className={styles.browserFrame}>
          <div className={styles.browserTop}>
            <div className={styles.browserDots}>
              <span />
              <span />
              <span />
            </div>
            <p>dyhel.my.id — work</p>
            <span className={styles.browserStatus}>ONLINE</span>
          </div>

          <div className={styles.hero}>
            <PointerGlow className={styles.glow} />
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>{profile.name} / {profile.role}</p>

              <h1>
                I build reliable
                <br />
                networks, systems
                <br />
                &amp; <em>stories.</em>
              </h1>
            </div>

            <div className={styles.heroMeta}>
              <p>
                {profile.role} di {profile.company}, {profile.location}. Lulusan
                D4 Teknik Informatika Multimedia Politeknik Negeri Samarinda.
              </p>
            </div>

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

      <section id="selected-work" className={styles.workSection}>
        <article className={styles.sectionShell}>
          <div className={styles.sectionHeading}>
            <p>Selected Work</p>
            <span>&apos;26</span>
          </div>

          <div className={styles.projects}>
            {projects.map((project, index) => {
              const Demo = demos[project.demo];

              return (
                <Reveal
                  as="article"
                  className={styles.projectCard}
                  key={project.title}
                >
                  <p className={styles.projectNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2>{project.title}</h2>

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

      <PortfolioFooter nextPage="info" />
    </main>
  );
}
