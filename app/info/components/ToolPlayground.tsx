"use client";

import { useEffect, useRef } from "react";
import styles from "./tool-playground.module.css";

/* Posisi awal dalam persen, sama di server dan browser. */
const START = [
  [8, 12],
  [48, 8],
  [20, 40],
  [56, 44],
  [10, 70],
  [46, 76],
];

type Body = {
  element: HTMLElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
  held: boolean;
};

/* Chip melayang yang bisa dipegang dan dilempar, lalu memantul di tepi. */
export default function ToolPlayground({ items }: { items: string[] }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;

    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bodies: Body[] = Array.from(list.children, (child, index) => ({
      element: child as HTMLElement,
      x: 0,
      y: 0,
      vx: calm ? 0 : index % 2 ? 0.028 : -0.024,
      vy: calm ? 0 : index % 3 ? 0.02 : -0.026,
      held: false,
    }));
    const cleanups: (() => void)[] = [];
    let frame = 0;
    let last = 0;

    const keepInside = (body: Body, bounce: number) => {
      const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = body.element;
      const minX = -offsetLeft;
      const minY = -offsetTop;
      const maxX = list.clientWidth - offsetWidth - offsetLeft;
      const maxY = list.clientHeight - offsetHeight - offsetTop;
      if (body.x < minX || body.x > maxX) body.vx *= -bounce;
      if (body.y < minY || body.y > maxY) body.vy *= -bounce;
      body.x = Math.max(minX, Math.min(maxX, body.x));
      body.y = Math.max(minY, Math.min(maxY, body.y));
    };

    const draw = (now: number) => {
      const delta = Math.min(now - last, 40);
      last = now;

      bodies.forEach((body) => {
        if (!body.held) {
          body.x += body.vx * delta;
          body.y += body.vy * delta;
          // Lemparan melambat sampai tinggal melayang pelan.
          if (Math.hypot(body.vx, body.vy) > (calm ? 0 : 0.034)) {
            body.vx *= 0.985;
            body.vy *= 0.985;
          }
          keepInside(body, 0.9);
        }
        body.element.style.transform = `translate3d(${body.x}px, ${body.y}px, 0)`;
      });

      frame = requestAnimationFrame(draw);
    };

    bodies.forEach((body) => {
      const { element } = body;
      let lastX = 0;
      let lastY = 0;
      let lastTime = 0;

      const down = (event: PointerEvent) => {
        element.setPointerCapture(event.pointerId);
        body.held = true;
        body.vx = 0;
        body.vy = 0;
        lastX = event.clientX;
        lastY = event.clientY;
        lastTime = event.timeStamp;
        element.dataset.held = "";
      };

      const move = (event: PointerEvent) => {
        if (!body.held) return;
        const elapsed = Math.max(event.timeStamp - lastTime, 8);
        const dx = event.clientX - lastX;
        const dy = event.clientY - lastY;
        body.x += dx;
        body.y += dy;
        body.vx = Math.max(-1.8, Math.min(1.8, dx / elapsed));
        body.vy = Math.max(-1.8, Math.min(1.8, dy / elapsed));
        keepInside(body, 1);
        lastX = event.clientX;
        lastY = event.clientY;
        lastTime = event.timeStamp;
      };

      const up = () => {
        body.held = false;
        delete element.dataset.held;
      };

      element.addEventListener("pointerdown", down);
      element.addEventListener("pointermove", move);
      element.addEventListener("pointerup", up);
      element.addEventListener("pointercancel", up);
      cleanups.push(() => {
        element.removeEventListener("pointerdown", down);
        element.removeEventListener("pointermove", move);
        element.removeEventListener("pointerup", up);
        element.removeEventListener("pointercancel", up);
      });
    });

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    });
    observer.observe(list);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return (
    <div className={styles.box}>
      <ul ref={ref}>
        {items.map((item, index) => (
          <li
            key={item}
            style={{
              left: `${START[index % START.length][0]}%`,
              top: `${START[index % START.length][1]}%`,
            }}
          >
            {item}
          </li>
        ))}
      </ul>
      <p>Grab one and throw it</p>
    </div>
  );
}
