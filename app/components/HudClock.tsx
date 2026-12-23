"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Makassar",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

/* Jam Samarinda (WITA). Kosong saat render server supaya hydration cocok. */
export default function HudClock({ className }: { className: string }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => setTime(`${formatter.format(new Date())} WITA`);
    const first = window.setTimeout(update, 0);
    const timer = window.setInterval(update, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, []);

  return (
    <span className={className}>
      <i aria-hidden="true" />
      {time || "WITA"}
    </span>
  );
}
