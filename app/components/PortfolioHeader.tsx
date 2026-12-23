"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "../data/portfolio";
import ScrollProgress from "./ScrollProgress";
import styles from "./portfolio-shell.module.css";

const pages = [
  { href: "/", label: "Work" },
  { href: "/info", label: "Info" },
];

export default function PortfolioHeader() {
  const pathname = usePathname();
  const active = pages.findIndex((page) => page.href === pathname);

  return (
    <>
      <ScrollProgress />

      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="Dyhel, ke halaman Work">
          DYHEL.
        </Link>

        <div className={styles.headerLinks}>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </div>
      </header>

      <nav
        className={styles.nav}
        data-active={active}
        aria-label="Navigasi utama"
      >
        {pages.map((page, index) => (
          <Link
            key={page.href}
            href={page.href}
            aria-current={index === active ? "page" : undefined}
          >
            {page.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
