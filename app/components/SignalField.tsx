"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "01<>/[]{}#%*+=_ABCDEF";
const REACH = 170;
const WAVE_MS = 1300;
const WAVE_SPEED = 0.62;
const MAX_PACKETS = 40;
const TRAIL_PART = 5;

type Packet = {
  x: number;
  y: number;
  dx: number;
  dy: number;
  left: number;
  life: number;
  trail: [number, number][];
};

/* Angka acak yang tetap untuk tiap kotak, supaya simbolnya tidak berkedip liar. */
function hash(a: number, b: number, c: number) {
  const n = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

/*
 * Latar hero: paket data berjalan di garis grid, simbol muncul di sekitar
 * mouse, dan klik mengirim gelombang sinyal ke seluruh grid.
 */
export default function SignalField({ className }: { className: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const area = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (
      !canvas ||
      !area ||
      !ctx ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const font = `12px ${getComputedStyle(canvas).fontFamily}`;
    let width = 0;
    let height = 0;
    let grid = 48;
    let frame = 0;
    let last = 0;
    let visible = false;
    let heat = 0;
    let pointerX = 0;
    let pointerY = 0;
    let movedAt = -9999;
    let packets: Packet[] = [];
    let waves: { x: number; y: number; start: number }[] = [];

    const spawn = (x?: number, y?: number, life = Infinity): Packet => {
      const horizontal = Math.random() < 0.5;
      const sign = Math.random() < 0.5 ? -1 : 1;
      const col = Math.round((x ?? Math.random() * width) / grid) * grid;
      const row = Math.round((y ?? Math.random() * height) / grid) * grid;
      return {
        x: col,
        y: row,
        dx: horizontal ? sign : 0,
        dy: horizontal ? 0 : sign,
        left: grid,
        life,
        trail: [],
      };
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = area.clientWidth;
      height = area.clientHeight;
      grid = parseFloat(getComputedStyle(area).backgroundSize) || 48;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      packets = Array.from({ length: width < 640 ? 5 : 10 }, () => spawn());
    };

    const movePacket = (packet: Packet, distance: number) => {
      packet.trail.push([packet.x, packet.y]);
      if (packet.trail.length > 26) packet.trail.shift();

      const step = Math.min(distance, packet.left);
      packet.x += packet.dx * step;
      packet.y += packet.dy * step;
      packet.left -= step;
      if (packet.left > 0) return;

      packet.left = grid;
      if (Math.random() < 0.34) {
        const sign = Math.random() < 0.5 ? -1 : 1;
        [packet.dx, packet.dy] = packet.dx ? [0, sign] : [sign, 0];
      }
    };

    const drawPackets = (delta: number) => {
      packets.forEach((packet) => {
        movePacket(packet, delta * 0.2);
        packet.life -= delta;
        const fade = Math.min(1, packet.life / 500);

        // Ekor digambar per potongan, bukan per titik, supaya ringan.
        const { trail } = packet;
        for (let from = 0; from < trail.length - 1; from += TRAIL_PART) {
          const to = Math.min(from + TRAIL_PART, trail.length - 1);
          ctx.strokeStyle = `rgba(255,255,255,${(to / trail.length) * 0.5 * fade})`;
          ctx.beginPath();
          ctx.moveTo(trail[from][0] + 0.5, trail[from][1] + 0.5);
          for (let i = from + 1; i <= to; i += 1) {
            ctx.lineTo(trail[i][0] + 0.5, trail[i][1] + 0.5);
          }
          ctx.stroke();
        }

        ctx.fillStyle = `rgba(255,255,255,${0.95 * fade})`;
        ctx.fillRect(packet.x - 1.5, packet.y - 1.5, 4, 4);
      });

      packets = packets
        .filter((packet) => packet.life > 0)
        .map((packet) =>
          packet.x < -grid ||
          packet.y < -grid ||
          packet.x > width + grid ||
          packet.y > height + grid
            ? spawn(undefined, undefined, packet.life)
            : packet,
        );
    };

    const drawGlyphs = (now: number) => {
      const cell = grid / 2;
      const shift = Math.floor(now / 110);

      for (let row = 0; row * cell < height; row += 1) {
        for (let col = 0; col * cell < width; col += 1) {
          const x = (col + 0.5) * cell;
          const y = (row + 0.5) * cell;
          let light = 0;

          if (heat > 0.02) {
            const near = 1 - Math.hypot(x - pointerX, y - pointerY) / REACH;
            if (near > 0) light = near * heat * 0.55;
          }

          for (const wave of waves) {
            const age = now - wave.start;
            const gap = Math.abs(
              Math.hypot(x - wave.x, y - wave.y) - age * WAVE_SPEED,
            );
            if (gap < 60) {
              light = Math.max(
                light,
                (1 - gap / 60) * (1 - age / WAVE_MS) * 0.85,
              );
            }
          }

          if (light < 0.03) continue;
          const seed = hash(col, row, 1);
          const tick = Math.floor(shift * (0.3 + seed));
          ctx.fillStyle = `rgba(255,255,255,${light})`;
          ctx.fillText(
            GLYPHS[Math.floor(hash(col, row, tick) * GLYPHS.length)],
            x,
            y,
          );
        }
      }
    };

    const draw = (now: number) => {
      const delta = Math.min(now - last, 48);
      last = now;
      const target = now - movedAt < 900 ? 1 : 0;
      heat += (target - heat) * 0.07;
      waves = waves.filter((wave) => now - wave.start < WAVE_MS);

      ctx.clearRect(0, 0, width, height);
      ctx.font = font;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineWidth = 1;
      drawPackets(delta);
      if (heat > 0.02 || waves.length) drawGlyphs(now);
      frame = requestAnimationFrame(draw);
    };

    const place = (event: PointerEvent) => {
      const box = area.getBoundingClientRect();
      pointerX = event.clientX - box.left;
      pointerY = event.clientY - box.top;
      movedAt = performance.now();
    };

    const send = (event: PointerEvent) => {
      place(event);
      waves = [
        ...waves.slice(-3),
        { x: pointerX, y: pointerY, start: performance.now() },
      ];
      const room = Math.min(8, MAX_PACKETS - packets.length);
      for (let i = 0; i < room; i += 1) {
        packets.push(spawn(pointerX, pointerY, 2200));
      }
    };

    // Berhenti menggambar saat hero tidak terlihat supaya scroll tetap ringan.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === visible) return;
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (!visible) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    });

    const sizeObserver = new ResizeObserver(resize);
    resize();
    sizeObserver.observe(area);
    observer.observe(area);
    area.addEventListener("pointermove", place, { passive: true });
    area.addEventListener("pointerdown", send, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      sizeObserver.disconnect();
      area.removeEventListener("pointermove", place);
      area.removeEventListener("pointerdown", send);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
