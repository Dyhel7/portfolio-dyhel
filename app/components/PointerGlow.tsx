"use client";

import { useEffect, useRef } from "react";

/* Cahaya lembut di latar hero yang mengikuti mouse. */
export default function PointerGlow({ className }: { className: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const glow = ref.current;
    const area = glow?.parentElement;
    if (
      !glow ||
      !area ||
      !matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)")
        .matches
    ) {
      return;
    }

    let frame = 0;
    let x = area.clientWidth * 0.28;
    let y = area.clientHeight * 0.35;
    let targetX = x;
    let targetY = y;

    const draw = () => {
      x += (targetX - x) * 0.09;
      y += (targetY - y) * 0.09;
      glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame =
        Math.abs(targetX - x) + Math.abs(targetY - y) > 0.5
          ? requestAnimationFrame(draw)
          : 0;
    };

    const move = (event: PointerEvent) => {
      const box = area.getBoundingClientRect();
      targetX = event.clientX - box.left;
      targetY = event.clientY - box.top;
      if (!frame) frame = requestAnimationFrame(draw);
    };

    draw();
    area.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", move);
    };
  }, []);

  return <span ref={ref} className={className} aria-hidden="true" />;
}
