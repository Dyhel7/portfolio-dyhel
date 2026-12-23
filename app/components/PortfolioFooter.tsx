import Link from "next/link";
import { profile } from "../data/portfolio";
import CyberText from "./CyberText";
import styles from "./portfolio-shell.module.css";

type PortfolioFooterProps = {
  nextPage: "work" | "info";
};

export default function PortfolioFooter({
  nextPage,
}: PortfolioFooterProps) {
  const isWorkNext = nextPage === "work";

  return (
    <footer className={styles.footer}>
      <div className={styles.footerLead}>
        <p>{"// NEXT_DESTINATION"}</p>

        <h2>
          <CyberText
            text={
              isWorkNext
                ? "See the systems I’m building."
                : "Read more about my journey."
            }
            glitch
          />
        </h2>

        <Link
          className={styles.nextLink}
          href={isWorkNext ? "/" : "/info"}
        >
          <CyberText
            text={isWorkNext ? "Open Work" : "Open Info"}
            trigger="hover"
          />
          <i>↗</i>
        </Link>
      </div>

      <div className={styles.footerMeta}>
        <div>
          <p>MAIN</p>
          <Link href="/">Work</Link>
          <Link href="/info">Info</Link>
        </div>

        <div>
          <p>CONTACT</p>
          <a href={`mailto:${profile.email}`}>Email</a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <p>© 2026 {profile.name}</p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
