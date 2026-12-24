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
          <h1>Sinyalnya putus di sini.</h1>
          <p>Halaman ini tidak ada, atau alamatnya salah ketik.</p>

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
          <Link href="/">Ke halaman Work</Link>
          <Link href="/info">Lihat Info</Link>
        </div>
      </section>
    </main>
  );
}
