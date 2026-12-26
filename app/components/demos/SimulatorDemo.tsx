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
 * Akhiran #lab melewati halaman awal simulator dan langsung membuka lab.
 */
export default function SimulatorDemo() {
  const [running, setRunning] = useState(false);

  return (
    <DemoFrame
      title="netsim.dyhel.my.id"
      badge={running ? "Running" : "Live app"}
      hint={
        running
          ? "Click a device to open its terminal. For broken networks to fix, open Exercises."
          : "This is the real simulator. Break anything you want."
      }
    >
      <div className={styles.stage}>
        {running ? (
          <iframe
            className={styles.lab}
            src={`${simulatorUrl}/#lab`}
            title="Network Simulator"
            allow="fullscreen; clipboard-write"
          />
        ) : (
          <>
            <Image
              className={styles.poster}
              src={poster}
              alt="Simulator lab: router, OLT, ODP, ONU, and customer PC on a 3D desk, with a list of exercises below it"
              fill
              sizes="(max-width: 1240px) 92vw, 1160px"
            />
            <div className={styles.cover}>
              <button
                type="button"
                className={styles.launch}
                onClick={() => setRunning(true)}
              >
                Run it here
              </button>
              <a href={simulatorUrl} target="_blank" rel="noopener">
                Open in new tab ↗
              </a>
            </div>
          </>
        )}
      </div>

      {running && (
        <div className={styles.controls}>
          <button type="button" onClick={() => setRunning(false)}>
            Turn off
          </button>
          <a href={simulatorUrl} target="_blank" rel="noopener">
            Open in new tab ↗
          </a>
        </div>
      )}
    </DemoFrame>
  );
}
