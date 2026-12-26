import type { Metadata } from "next";
import Link from "next/link";
import CyberText from "./components/CyberText";
import RequestedPath from "./components/RequestedPath";
import { profile } from "./data/portfolio";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: `404 — ${profile.name}`,
};

export default function NotFound() {
  return (
    <main className={styles.page}>
      <section className={`${styles.panel} hud`}>
        <p className={styles.code}>
          <CyberText text="404" glitch />
        </p>

        <div className={styles.copy}>
          <h1>Signal lost.</h1>
          <p>This page doesn&apos;t exist.</p>

          <p className={styles.log}>
            <span>
              &gt; ping <RequestedPath />
            </span>
            <span>Request timed out.</span>
          </p>
        </div>

        <ol className={styles.route} aria-hidden="true">
          <li>
            <span>CORE</span>
          </li>
          <li>
            <span>OLT</span>
          </li>
          <li>
            <span>ODP</span>
          </li>
          <li>
            <span>LOS</span>
          </li>
        </ol>

        <div className={styles.links}>
          <Link href="/">Go to Work</Link>
          <Link href="/info">Go to Info</Link>
        </div>
      </section>
    </main>
  );
}
