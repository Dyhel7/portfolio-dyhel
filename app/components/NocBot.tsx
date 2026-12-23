"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import CyberText from "./CyberText";
import styles from "./noc-bot.module.css";

const lines = [
  "Halo, saya penjaga malam di sini.",
  "Semua ONU online. Lanjut ngopi.",
  "Redaman −19,8 dBm, masih aman.",
  "Kabel itu jangan dicabut ya.",
  "Ada tiket baru? Kirim ke saya.",
];

const racks = Array.from({ length: 8 }, (_, index) => index);
const leds = [0, 1, 2, 3, 4];

/* Ruang NOC mini: sakelar menyalakan semuanya, robotnya melihat ke arah mouse. */
export default function NocBot() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [flips, setFlips] = useState(0);
  const [talk, setTalk] = useState(0);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const look = (event: PointerEvent) => {
      const box = scene.getBoundingClientRect();
      const x = (event.clientX - box.left - box.width / 2) / (box.width / 2);
      const y = (event.clientY - box.top - box.height * 0.45) / box.height;
      scene.style.setProperty("--look-x", String(Math.max(-1, Math.min(1, x))));
      scene.style.setProperty("--look-y", String(Math.max(-1, Math.min(1, y))));
    };

    // Mata hanya mengikuti mouse selama ruangannya terlihat.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener("pointermove", look, { passive: true });
        window.addEventListener("pointerdown", look, { passive: true });
      } else {
        window.removeEventListener("pointermove", look);
        window.removeEventListener("pointerdown", look);
      }
    });

    observer.observe(scene);
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", look);
      window.removeEventListener("pointerdown", look);
    };
  }, []);

  function flip() {
    setOn((value) => !value);
    setFlips((value) => value + 1);
    setTalk(0);
  }

  const line = on ? lines[talk % lines.length] : "zzz...";

  return (
    <div className={styles.room} data-on={on}>
      <div className={styles.copy}>
        <h2>
          <CyberText text="Power up the NOC." glitch />
        </h2>
        <p>Geser sakelarnya, lalu klik robotnya untuk menyapa.</p>

        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label="Daya ruang NOC"
          className={styles.switch}
          onClick={flip}
        >
          <span aria-hidden="true">OFF</span>
          <span aria-hidden="true">ON</span>
          <i aria-hidden="true" />
        </button>
      </div>

      <div ref={sceneRef} className={styles.scene}>
        {flips > 0 && <span key={flips} className="surge" aria-hidden="true" />}

        <p className={styles.bubble} aria-live="polite">
          <CyberText key={line} text={line} />
        </p>

        <svg
          viewBox="0 0 1000 520"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden="true"
        >
          <g className={styles.back}>
            <path className={styles.beam} d="M500 0 L250 440 H750 Z" />

            {/* Rak server */}
            <rect className={styles.solid} x="70" y="70" width="210" height="370" />
            {racks.map((rack) => (
              <g key={rack} style={{ "--i": rack } as CSSProperties}>
                <rect
                  className={styles.unit}
                  x="84"
                  y={84 + rack * 43}
                  width="182"
                  height="35"
                />
                {leds.map((led) => (
                  <rect
                    key={led}
                    className={styles.led}
                    style={{ "--j": led } as CSSProperties}
                    x={96 + led * 14}
                    y={98 + rack * 43}
                    width="7"
                    height="7"
                  />
                ))}
                <path
                  className={styles.vent}
                  d={`M186 ${94 + rack * 43}v15m10-15v15m10-15v15m10-15v15m10-15v15m10-15v15`}
                />
              </g>
            ))}

            {/* Layar monitoring */}
            <rect className={styles.solid} x="716" y="80" width="220" height="140" />
            <g className={styles.screen}>
              <path className={styles.gridLines} d="M716 115h220M716 150h220M716 185h220" />
              <path
                className={styles.trace}
                pathLength="1"
                d="M722 170l22-14 18 10 20-34 18 22 22-10 18 20 22-42 20 28 22-8 24 14"
              />
            </g>
            <rect className={styles.solid} x="716" y="240" width="220" height="110" />
            <g className={styles.bars}>
              {[0, 1, 2, 3, 4, 5, 6, 7].map((bar) => (
                <rect
                  key={bar}
                  style={{ "--i": bar } as CSSProperties}
                  x={732 + bar * 25}
                  y="260"
                  width="14"
                  height="78"
                />
              ))}
            </g>
            <path className={styles.stand} d="M826 220v20M826 350v90" />
          </g>

          <path className={styles.cable} d="M280 380 C330 380 320 452 390 452" />
          <path className={styles.cable} d="M716 300 C660 300 690 452 610 452" />

          {/* Robot */}
          <g className={styles.bot}>
            <path className={styles.solid} d="M412 440 L424 330 L446 308 H554 L576 330 L588 440 Z" />
            <path className={styles.vent} d="M470 350h60M470 364h60M470 378h60" />
            <rect className={styles.solid} x="478" y="286" width="44" height="24" />
            <path className={styles.solid} d="M414 384 L366 412 L372 446 H410 Z" />
            <path className={styles.solid} d="M586 384 L634 412 L628 446 H590 Z" />

            <g className={styles.head}>
              <path className={styles.stand} d="M500 128v-34" />
              <rect className={styles.antenna} x="491" y="76" width="18" height="18" />
              <rect className={styles.solid} x="372" y="176" width="26" height="62" />
              <rect className={styles.solid} x="602" y="176" width="26" height="62" />
              <path
                className={styles.solid}
                d="M416 128 H584 L604 148 V268 L584 288 H416 L396 268 V148 Z"
              />
              <path
                className={styles.visor}
                d="M428 158 H572 L584 170 V236 L572 248 H428 L416 236 V170 Z"
              />
              <g className={styles.eyes}>
                <rect x="452" y="184" width="22" height="38" />
                <rect x="526" y="184" width="22" height="38" />
              </g>
              <path className={styles.mouth} d="M480 268h40" />
            </g>
          </g>

          {/* Meja */}
          <path className={styles.desk} d="M0 446 H1000 V520 H0 Z" />
          <path className={styles.solid} d="M428 446 L436 430 H564 L572 446 Z" />
          <path className={styles.vent} d="M448 438h104" />
        </svg>

        <button
          type="button"
          className={styles.poke}
          aria-label="Sapa robot NOC"
          disabled={!on}
          onClick={() => setTalk((value) => value + 1)}
        >
          {talk > 0 && on && (
            <span key={talk} className={styles.pulse} aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
