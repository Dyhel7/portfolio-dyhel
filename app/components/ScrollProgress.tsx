"use client";

import { useEffect, useRef } from "react";
import styles from "./portfolio-shell.module.css";

export default function ScrollProgress() {
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const { scrollHeight, clientHeight, scrollTop } =
        document.documentElement;
      const scrollable = scrollHeight - clientHeight;
      const progress = scrollable > 0 ? scrollTop / scrollable : 0;
      barRef.current?.style.setProperty(
        "transform",
        `scaleX(${progress})`,
      );
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  return (
    <div className={styles.progress} aria-hidden="true">
      <span ref={barRef} />
    </div>
  );
}
