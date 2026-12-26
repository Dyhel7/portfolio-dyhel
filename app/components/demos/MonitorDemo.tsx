"use client";

import { useEffect, useRef, useState } from "react";
import DemoFrame from "./DemoFrame";
import styles from "./monitor-demo.module.css";

const POINTS = 32;
const WIDTH = 600;
const HEIGHT = 180;
const STEP = WIDTH / (POINTS - 2);

const devices = [
  { name: "ROUTER-DIST", metric: "Traffic", unit: "Mbps", base: 640, swing: 90, min: 400, max: 860 },
  { name: "OLT-01", metric: "Traffic", unit: "Mbps", base: 410, swing: 70, min: 240, max: 580 },
  { name: "ONU-128", metric: "RX", unit: "dBm", base: -19.8, swing: 0.7, min: -30, max: -15 },
];
const ONU = 2;

/* Alur penanganan gangguan, sama seperti urutan kerja di NOC. */
const steps = [
  { action: "Trigger a fault", log: "" },
  { action: "Open a ticket", log: "Alarm: ONU-128 LOS" },
  { action: "Check the signal", log: "Ticket opened" },
  { action: "Call a technician", log: "No RX reading, cable likely cut" },
  { action: "Verify service", log: "Cable repaired on site" },
  { action: "Run it again", log: "ONU-128 online, ticket closed" },
];

const isDown = (step: number) => step >= 1 && step <= 4;

function initialSeries() {
  return devices.map((device) =>
    Array.from(
      { length: POINTS },
      (_, i) =>
        device.base +
        device.swing * (Math.sin(i * 0.7) * 0.6 + Math.sin(i * 1.9) * 0.4),
    ),
  );
}

export default function MonitorDemo() {
  const [series, setSeries] = useState(initialSeries);
  const [tick, setTick] = useState(0);
  const [selected, setSelected] = useState(0);
  const [step, setStep] = useState(0);
  const [log, setLog] = useState<{ time: string; text: string }[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const downRef = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let timer = 0;

    const update = () => {
      setSeries((current) =>
        current.map((values, index) => {
          const { base, swing, min } = devices[index];
          const next =
            index === ONU && downRef.current
              ? min
              : base + swing * (Math.random() * 2 - 1);
          return [...values.slice(1), next];
        }),
      );
      setTick((value) => value + 1);
    };

    // Grafik hanya berjalan saat terlihat supaya hemat baterai.
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry.isIntersecting) timer = window.setInterval(update, 1000);
    });

    observer.observe(root);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  function advance() {
    const next = step === steps.length - 1 ? 0 : step + 1;
    setStep(next);
    downRef.current = isDown(next);

    // Begitu pulih, angka RX langsung kembali normal tanpa menunggu detak berikutnya.
    if (isDown(step) && !isDown(next)) {
      setSeries((current) =>
        current.map((values, index) =>
          index === ONU
            ? [...values.slice(0, -2), devices[ONU].base, devices[ONU].base]
            : values,
        ),
      );
    }

    if (next === 0) {
      setLog([]);
      return;
    }

    setSelected(ONU);
    const time = new Date().toLocaleTimeString("en-GB", { hour12: false });
    setLog((entries) => [...entries, { time, text: steps[next].log }]);
  }

  const device = devices[selected];
  const offline = (index: number) => index === ONU && isDown(step);
  const y = (value: number) =>
    HEIGHT - ((value - device.min) / (device.max - device.min)) * HEIGHT;
  const line = series[selected]
    .map((value, i) => `${(i * STEP).toFixed(1)},${y(value).toFixed(1)}`)
    .join(" ");
  const latest = series[selected][POINTS - 2];
  const reading = offline(selected)
    ? "No reading"
    : `${latest.toFixed(device.unit === "dBm" ? 1 : 0).replace("-", "−")} ${device.unit}`;

  return (
    <DemoFrame
      title="NOC Monitoring"
      hint="Trigger a fault, then work the ticket until it's closed."
    >
      <div ref={rootRef} className={styles.monitor}>
        <div className={styles.devices} role="group" aria-label="Pick a device">
          {devices.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              <b>{item.name}</b>
              <span data-down={offline(index)}>
                {offline(index) ? "LOS" : "Online"}
              </span>
            </button>
          ))}
        </div>

        <div className={styles.graph} data-down={offline(selected)}>
          {offline(selected) && <span className="surge" aria-hidden="true" />}
          <p>
            {device.metric} <b>{reading}</b>
          </p>
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            preserveAspectRatio="none"
            role="img"
            aria-label={`${device.name} ${device.metric} graph`}
          >
            {[0.25, 0.5, 0.75].map((ratio) => (
              <line
                key={ratio}
                x1="0"
                x2={WIDTH}
                y1={HEIGHT * ratio}
                y2={HEIGHT * ratio}
              />
            ))}
            <g key={tick} className={styles.slide}>
              <polygon
                points={`0,${HEIGHT} ${line} ${(POINTS - 1) * STEP},${HEIGHT}`}
              />
              <polyline points={line} />
            </g>
          </svg>
        </div>

        <div className={styles.ticket}>
          <span
            className={styles.hazard}
            data-active={isDown(step)}
            aria-hidden="true"
          />
          <div className={styles.track} aria-hidden="true">
            {steps.slice(1).map((item, index) => (
              <i key={item.log} data-done={step > index} />
            ))}
          </div>

          <ol className={styles.log} aria-live="polite">
            {log.length === 0 && (
              <li className={styles.empty}>No faults yet.</li>
            )}
            {log.map((entry) => (
              <li key={entry.text}>
                <time>{entry.time}</time>
                {entry.text}
              </li>
            ))}
          </ol>

          <button type="button" className={styles.action} onClick={advance}>
            {steps[step].action}
          </button>
        </div>
      </div>
    </DemoFrame>
  );
}
