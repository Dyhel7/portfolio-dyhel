"use client";

import { useEffect, useRef, useState } from "react";
import { READY_EVENT } from "./boot-script";
import styles from "./cyber-text.module.css";

const GLYPHS = "01<>/[]{}#%*+=_ABCDEF";
const FRAME_MS = 40;

type CyberTextProps = {
  text: string;
  /* "view": acak saat terlihat dan saat disentuh. "hover": hanya saat disentuh. */
  trigger?: "view" | "hover";
  glitch?: boolean;
};

/*
 * Teks yang seolah sedang di-decode. Huruf asli tetap memegang ruangnya
 * dan simbol acak digambar di atasnya, jadi susunan halaman tidak bergeser.
 */
export default function CyberText({
  text,
  trigger = "view",
  glitch = false,
}: CyberTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [glyphs, setGlyphs] = useState<string[] | null>(null);
  const chars = Array.from(text);

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const letters = Array.from(text);
    const frames = Math.round(Math.min(9 + letters.length * 0.5, 22));
    let timer = 0;

    const scramble = (step: number) =>
      letters.map((letter, index) =>
        letter === " " || step >= 3 + (index / letters.length) * (frames - 3)
          ? ""
          : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
      );

    const play = () => {
      if (timer) return;
      let step = 0;
      setGlyphs(scramble(step));
      timer = window.setInterval(() => {
        step += 1;
        if (step < frames) {
          setGlyphs(scramble(step));
          return;
        }
        window.clearInterval(timer);
        timer = 0;
        setGlyphs(null);
      }, FRAME_MS);
    };

    const target = element.closest("a, button") ?? element;
    target.addEventListener("pointerenter", play);

    // Tunggu intro selesai supaya animasinya tidak habis di balik layar intro.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (document.documentElement.dataset.intro === "done") play();
      else window.addEventListener(READY_EVENT, play, { once: true });
    });
    if (trigger === "view") observer.observe(element);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      target.removeEventListener("pointerenter", play);
      window.removeEventListener(READY_EVENT, play);
    };
  }, [text, trigger]);

  return (
    <span
      ref={ref}
      className={glitch ? `${styles.text} ${styles.glitch}` : styles.text}
      data-text={text}
    >
      {glyphs ? (
        <>
          <span className="sr-only">{text}</span>
          <span aria-hidden="true">
            {chars.map((char, index) =>
              glyphs[index] ? (
                <span
                  key={index}
                  className={styles.glyph}
                  data-glyph={glyphs[index]}
                >
                  {char}
                </span>
              ) : (
                char
              ),
            )}
          </span>
        </>
      ) : (
        text
      )}
    </span>
  );
}
