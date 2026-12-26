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
    text: "The main router, linking the ISP to the internet. If it fails, every customer feels it.",
  },
  {
    id: "olt",
    label: "OLT",
    text: "Sends the optical signal and tracks every ONU. Example: ZTE C320.",
  },
  {
    id: "odc",
    label: "ODC",
    text: "The street cabinet. It splits the main cable into lines for each ODP.",
  },
  {
    id: "odp",
    label: "ODP",
    text: "The box near the homes. Its splitter shares one signal between them.",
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
    title: "All ONUs online",
    cause: "Light flows from the core to every home.",
    action: "Keep watching status and signal.",
    status: () => "Online",
  },
  {
    name: "Distribution cut",
    title: "4 ONUs LOS at once",
    cause:
      "Every home on one ODP went dark together. The fault is likely before the ODP.",
    action:
      "Open one mass outage ticket. Send a technician to the ODC–ODP cable.",
    cut: "distribution",
    status: () => "LOS",
  },
  {
    name: "Home 2 cable cut",
    title: "1 ONU LOS",
    cause:
      "The neighbors are still online, so it's Home 2's cable or connector.",
    action: "Check the signal history, then escalate to a field technician.",
    cut: 2,
    status: (home) => (home === 2 ? "LOS" : "Online"),
  },
  {
    name: "Home 3 power out",
    title: "1 ONU Dying Gasp",
    cause:
      "The ONU sent one last signal before it died. It lost power. The cable is fine.",
    action:
      "Call the customer. Check the power and adapter before sending anyone.",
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
      title="FTTH Topology"
      hint="Pick a fault to see what breaks. Click a device to see what it does."
    >
      <div className={styles.scenarios} role="group" aria-label="Pick a fault">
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
                  <b>Home {home}</b>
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
                <dt>Meaning</dt>
                <dd>{scenario.cause}</dd>
              </div>
              <div>
                <dt>NOC action</dt>
                <dd>{scenario.action}</dd>
              </div>
            </dl>
          </>
        )}
      </div>
    </DemoFrame>
  );
}
