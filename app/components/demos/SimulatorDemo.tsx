"use client";

import Image from "next/image";
import { useState } from "react";
import { simulatorUrl } from "../../data/portfolio";
import DemoFrame from "./DemoFrame";
import styles from "./simulator-demo.module.css";
import poster from "./simulator-poster.webp";

/*
 * Simulator yang asli, dimuat di dalam halaman hanya setelah dinyalakan
 * supaya portofolio tetap ringan. Di HP dibuka di tab sendiri, karena
 * jendelanya terlalu sempit dan geserannya berebut dengan halaman.
 */
export default function SimulatorDemo() {
  const [running, setRunning] = useState(false);

  return (
    <DemoFrame
      title="netsim.dyhel.my.id"
      badge={running ? "Menyala" : "Aplikasi asli"}
      hint={
        running
          ? "Klik perangkat untuk membuka terminalnya, atau pilih latihan gangguan di tab Latihan."
          : "Ini simulator yang asli. Semua dihitung di browser, jadi bebas dicoba tanpa merusak apa pun."
      }
    >
      <div className={styles.stage}>
        {running ? (
          <iframe
            className={styles.lab}
            src={simulatorUrl}
            title="Network Simulator"
            allow="fullscreen; clipboard-write"
          />
        ) : (
          <>
            <Image
              className={styles.poster}
              src={poster}
              alt="Lab simulator: router, OLT, ODP, ONU, dan PC pelanggan di meja 3D, dengan daftar latihan di sampingnya"
              fill
              sizes="(max-width: 1240px) 92vw, 1160px"
            />
            <div className={styles.cover}>
              <button
                type="button"
                className={styles.launch}
                onClick={() => setRunning(true)}
              >
                Nyalakan di sini
              </button>
              <a href={simulatorUrl} target="_blank" rel="noopener">
                Buka di tab baru ↗
              </a>
            </div>
          </>
        )}
      </div>

      {running && (
        <div className={styles.controls}>
          <button type="button" onClick={() => setRunning(false)}>
            Matikan
          </button>
          <a href={simulatorUrl} target="_blank" rel="noopener">
            Buka di tab baru ↗
          </a>
        </div>
      )}
    </DemoFrame>
  );
}
