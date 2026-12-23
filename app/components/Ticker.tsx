"use client";

import { useEffect, useRef } from "react";
import styles from "./ticker.module.css";

/* Teks berjalan yang makin kencang saat halaman di-scroll. */
export default function Ticker({ items }: { items: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = ref.current;
    if (!track) return;
    let frame = 0;
    let rate = 1;
    let lastY = window.scrollY;

    const settle = () => {
      rate += (1 - rate) * 0.06;
      const done = Math.abs(rate - 1) < 0.02;
      track
        .getAnimations()
        .forEach((animation) => animation.updatePlaybackRate(done ? 1 : rate));
      frame = done ? 0 : requestAnimationFrame(settle);
    };

    const speedUp = () => {
      rate = Math.min(9, rate + Math.abs(window.scrollY - lastY) * 0.03);
      lastY = window.scrollY;
      if (!frame) frame = requestAnimationFrame(settle);
    };

    window.addEventListener("scroll", speedUp, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", speedUp);
    };
  }, []);

  return (
    <div className={styles.ticker} aria-hidden="true">
      <div ref={ref} className={styles.track}>
        {[0, 1].map((copy) => (
          <p key={copy}>
            {items.map((item) => (
              <span key={item}>
                {item}
                <i>{"///"}</i>
              </span>
            ))}
          </p>
        ))}
      </div>
    </div>
  );
}
