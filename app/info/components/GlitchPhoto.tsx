"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import CyberText from "../../components/CyberText";
import styles from "./glitch-photo.module.css";

const SIZES = "(max-width: 980px) 100vw, 55vw";

export default function GlitchPhoto({
  src,
  name,
  role,
}: {
  src: StaticImageData;
  name: string;
  role: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [burst, setBurst] = useState(0);
  const play = () => setBurst((value) => value + 1);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let timer = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = window.setTimeout(() => setBurst((value) => value + 1), 650);
      },
      { threshold: 0.4 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={styles.photo}
      onPointerEnter={play}
      onClick={play}
    >
      <Image src={src} alt={`Portrait of ${name}`} fill priority sizes={SIZES} />

      {burst > 0 && (
        <div key={burst} className={styles.slices} aria-hidden="true">
          <Image src={src} alt="" fill sizes={SIZES} />
          <Image src={src} alt="" fill sizes={SIZES} />
          <Image src={src} alt="" fill sizes={SIZES} />
        </div>
      )}

      <span className={styles.lines} aria-hidden="true" />
      <span className={styles.beam} aria-hidden="true" />

      <p className={styles.caption}>
        <b>
          <CyberText text={name} />
        </b>
        {role}
      </p>
    </div>
  );
}
