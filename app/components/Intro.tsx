"use client";

import { useEffect, useState } from "react";
import { INTRO_STORAGE_KEY, READY_EVENT } from "./boot-script";
import styles from "./intro.module.css";

const INTRO_TEXT = "//Ha_llo!";
const TYPE_MS = 95;
const HOLD_MS = 380;
const EXIT_MS = 700;

/*
 * Intro diputar sekali per tab. Skrip di boot-script.ts menandai <html>
 * sebelum halaman digambar, jadi kunjungan berikutnya tidak berkedip.
 */
export default function Intro() {
  const [length, setLength] = useState(0);
  const [phase, setPhase] = useState<"typing" | "exit" | "done">("typing");

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro === "done") return;

    let count = 0;
    let holdTimer = 0;
    let exitTimer = 0;

    const exit = () => {
      if (exitTimer) return;
      window.clearInterval(typing);
      window.clearTimeout(holdTimer);
      setPhase("exit");
      window.dispatchEvent(new Event(READY_EVENT));
      exitTimer = window.setTimeout(() => {
        root.dataset.intro = "done";
        window.dispatchEvent(new Event(READY_EVENT));
        setPhase("done");
      }, EXIT_MS);

      try {
        sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
      } catch {
        // Penyimpanan diblokir browser: intro cukup diputar lagi nanti.
      }
    };

    const typing = window.setInterval(() => {
      count += 1;
      setLength(count);
      if (count < INTRO_TEXT.length) return;
      window.clearInterval(typing);
      holdTimer = window.setTimeout(exit, HOLD_MS);
    }, TYPE_MS);

    const skipEvents = ["pointerdown", "keydown", "wheel"] as const;
    skipEvents.forEach((name) =>
      window.addEventListener(name, exit, { passive: true }),
    );

    return () => {
      window.clearInterval(typing);
      window.clearTimeout(holdTimer);
      window.clearTimeout(exitTimer);
      skipEvents.forEach((name) => window.removeEventListener(name, exit));
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`${styles.intro} ${phase === "exit" ? styles.exit : ""}`}
      aria-hidden="true"
    >
      <div className={styles.content}>
        <p className={styles.meta}>DYHEL_PORTFOLIO / BOOT_SEQUENCE</p>

        <div className={styles.text}>
          <span>{INTRO_TEXT.slice(0, length)}</span>
          <span className={styles.caret} />
        </div>

        <div className={styles.progress}>
          <span
            style={{ transform: `scaleX(${length / INTRO_TEXT.length})` }}
          />
        </div>

        <p className={styles.hint}>Klik atau scroll untuk lewati</p>
      </div>
    </div>
  );
}
