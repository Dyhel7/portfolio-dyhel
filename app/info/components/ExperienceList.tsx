"use client";

import { useId, useState } from "react";
import CyberText from "../../components/CyberText";
import type { Experience } from "../../data/portfolio";
import styles from "./experience.module.css";

export default function ExperienceList({ items }: { items: Experience[] }) {
  const [openIndex, setOpenIndex] = useState(0);
  const baseId = useId();

  return (
    <ol className={styles.list}>
      {items.map((item, index) => {
        const open = index === openIndex;
        const panelId = `${baseId}-${index}`;

        return (
          <li key={item.company} data-open={open}>
            <h3>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? -1 : index)}
              >
                <span className={styles.period}>{item.period}</span>
                <span className={styles.title}>
                  <CyberText text={item.company} trigger="hover" />
                  <small>{item.role}</small>
                </span>
                <span className={styles.icon} aria-hidden="true" />
              </button>
            </h3>

            <div id={panelId} className={styles.panel} inert={!open}>
              <div>
                <div className={styles.body}>
                  <p>{item.summary}</p>
                  <ul>
                    {item.tasks.map((task) => (
                      <li key={task}>{task}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
