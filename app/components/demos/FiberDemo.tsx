"use client";

import { useState } from "react";
import CyberText from "../CyberText";
import DemoFrame from "./DemoFrame";
import styles from "./fiber-demo.module.css";

type Status = "Online" | "LOS" | "Dying Gasp";

const nodes = [
  {
    id: "core",
    label: "CORE",
    text: "Router inti yang menghubungkan jaringan ISP ke internet. Gangguan di sini berdampak ke semua pelanggan.",
  },
  {
    id: "olt",
    label: "OLT",
    text: "Perangkat di sisi ISP yang mengirim sinyal optik dan mencatat status setiap ONU, contohnya ZTE C320.",
  },
  {
    id: "odc",
    label: "ODC",
    text: "Kabinet distribusi. Kabel utama dari OLT dibagi ke beberapa jalur menuju ODP.",
  },
  {
    id: "odp",
    label: "ODP",
    text: "Kotak di dekat rumah pelanggan. Splitter di dalamnya membagi sinyal ke beberapa rumah.",
  },
];

const homes = [1, 2, 3, 4];

const scenarios: {
  name: string;
  title: string;
  cause: string;
  action: string;
  cut?: "distribution" | number;
  status: (home: number) => Status;
}[] = [
  {
    name: "Normal",
    title: "Semua ONU online",
    cause: "Sinyal optik mengalir dari core sampai rumah pelanggan.",
    action: "Pantau status dan redaman secara berkala.",
    status: () => "Online",
  },
  {
    name: "Kabel distribusi putus",
    title: "4 ONU LOS bersamaan",
    cause:
      "Semua rumah di satu ODP hilang sinyal sekaligus, jadi masalahnya kemungkinan ada sebelum ODP.",
    action:
      "Buat satu tiket gangguan massal, lalu kirim teknisi mengecek kabel ODC ke ODP.",
    cut: "distribution",
    status: () => "LOS",
  },
  {
    name: "Drop cable Rumah 2 putus",
    title: "1 ONU LOS",
    cause:
      "Rumah lain di ODP yang sama tetap online, jadi masalahnya ada di kabel atau konektor Rumah 2.",
    action: "Cek riwayat redaman, lalu eskalasi ke teknisi lapangan.",
    cut: 2,
    status: (home) => (home === 2 ? "LOS" : "Online"),
  },
  {
    name: "Listrik Rumah 3 mati",
    title: "1 ONU Dying Gasp",
    cause:
      "ONU sempat mengirim sinyal terakhir sebelum mati. Itu tanda dayanya hilang, bukan kabelnya putus.",
    action:
      "Hubungi pelanggan untuk memastikan listrik dan adaptor sebelum mengirim teknisi.",
    status: (home) => (home === 3 ? "Dying Gasp" : "Online"),
  },
];

export default function FiberDemo() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [nodeId, setNodeId] = useState<string | null>(null);

  const scenario = scenarios[scenarioIndex];
  const node = nodes.find((item) => item.id === nodeId);
  const distributionCut = scenario.cut === "distribution";

  return (
    <DemoFrame
      title="Topologi FTTH"
      hint="Pilih gangguan untuk melihat gejalanya, atau klik perangkat untuk tahu fungsinya."
    >
      <div className={styles.scenarios} role="group" aria-label="Pilih gangguan">
        {scenarios.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={index === scenarioIndex}
            onClick={() => {
              setScenarioIndex(index);
              setNodeId(null);
            }}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className={styles.map}>
        {scenarioIndex > 0 && (
          <span key={scenarioIndex} className="surge" aria-hidden="true" />
        )}
        <div className={styles.chain}>
          {nodes.map((item, index) => (
            <div key={item.id} className={styles.step}>
              {index > 0 && (
                <span
                  className={styles.link}
                  data-cut={distributionCut && item.id === "odp"}
                  aria-hidden="true"
                />
              )}
              <button
                type="button"
                className={styles.node}
                aria-pressed={nodeId === item.id}
                onClick={() =>
                  setNodeId(nodeId === item.id ? null : item.id)
                }
              >
                {item.label}
              </button>
            </div>
          ))}
        </div>

        <ul className={styles.homes}>
          {homes.map((home) => {
            const status = scenario.status(home);
            return (
              <li key={home} data-status={status}>
                <span
                  className={styles.link}
                  data-cut={scenario.cut === home}
                  data-dead={distributionCut}
                  aria-hidden="true"
                />
                <div>
                  <b>Rumah {home}</b>
                  <span>{status}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div
        key={`${scenarioIndex}-${nodeId}`}
        className={styles.detail}
        aria-live="polite"
      >
        {node ? (
          <>
            <h3>
              <CyberText text={node.label} />
            </h3>
            <p>{node.text}</p>
          </>
        ) : (
          <>
            <h3>
              <CyberText text={scenario.title} />
            </h3>
            <dl>
              <div>
                <dt>Artinya</dt>
                <dd>{scenario.cause}</dd>
              </div>
              <div>
                <dt>Tindakan NOC</dt>
                <dd>{scenario.action}</dd>
              </div>
            </dl>
          </>
        )}
      </div>
    </DemoFrame>
  );
}
