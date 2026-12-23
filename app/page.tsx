import PortfolioFooter from "./components/PortfolioFooter";
import { profile, projects } from "./data/portfolio";
import styles from "./page.module.css";

function ProjectVisual({ type }: { type: string }) {
  if (type === "fiber") {
    return (
      <div
        className={`${styles.visual} ${styles.visualFiber}`}
        aria-hidden="true"
      >
        <div className={styles.fiberPath} />
        <span className={`${styles.node} ${styles.nodeA}`}>CORE</span>
        <span className={`${styles.node} ${styles.nodeB}`}>OLT</span>
        <span className={`${styles.node} ${styles.nodeC}`}>ODP</span>
        <span className={`${styles.node} ${styles.nodeD}`}>ONU</span>
        <span className={styles.visualCaption}>FTTH / GPON TOPOLOGY</span>
      </div>
    );
  }

  if (type === "monitor") {
    return (
      <div
        className={`${styles.visual} ${styles.visualMonitor}`}
        aria-hidden="true"
      >
        <div className={styles.monitorWindow}>
          <div className={styles.monitorBar}>
            <span />
            <span />
            <span />
          </div>
          <div className={styles.chart}>
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className={styles.statusRows}>
            <span>OLT-01</span>
            <b>ONLINE</b>
            <span>ONU-128</span>
            <b>SYNC</b>
            <span>ROUTER-DIST</span>
            <b>ACTIVE</b>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${styles.visual} ${styles.visualRouter}`}
      aria-hidden="true"
    >
      <div className={styles.routerWindow}>
        <div className={styles.routerTop}>
          <span>MIKROTIK CHR</span>
          <span>v7</span>
        </div>
        <div className={styles.routerGrid}>
          <div className={styles.routerMenu}>
            <span>Interfaces</span>
            <span>IP</span>
            <span>Routing</span>
            <span>System</span>
          </div>
          <div className={styles.routerContent}>
            <div className={styles.command}>/ip address print</div>
            <div className={styles.command}>/ip route print</div>
            <div className={styles.command}>/interface bridge print</div>
            <div className={styles.command}>/system resource print</div>
          </div>
        </div>
      </div>
    </div>
  );
}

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
            {projects.map((project, index) => (
              <article className={styles.projectCard} key={project.title}>
                <div className={styles.projectTop}>
                  <div>
                    <p className={styles.projectNumber}>{String(index + 1).padStart(2, "0")}</p>
                    <h2>{project.title}</h2>
                  </div>
                </div>

                <div className={styles.projectMeta}>
                  <p>{project.context}</p>
                  <p>{project.summary}</p>
                </div>

                <ProjectVisual type={project.demo} />

                <div className={styles.projectTags}>
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </article>
      </section>

      <PortfolioFooter nextPage="info" />
    </main>
  );
}
