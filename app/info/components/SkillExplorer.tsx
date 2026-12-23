"use client";

import { useState } from "react";
import { skillGroups } from "../../data/portfolio";
import styles from "./skills.module.css";

export default function SkillExplorer() {
  const [active, setActive] = useState<number | null>(null);
  const total = skillGroups.reduce((sum, g) => sum + g.skills.length, 0);

  return (
    <div>
      <div className={styles.filters} role="group" aria-label="Filter skill">
        <button
          type="button"
          aria-pressed={active === null}
          onClick={() => setActive(null)}
        >
          Semua <span>{total}</span>
        </button>

        {skillGroups.map((group, index) => (
          <button
            key={group.name}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
          >
            {group.name} <span>{group.skills.length}</span>
          </button>
        ))}
      </div>

      <p className={styles.note} aria-live="polite">
        {active === null
          ? "Pilih kategori untuk melihat dari mana skill itu berasal."
          : skillGroups[active].note}
      </p>

      <ul className={styles.skills}>
        {skillGroups.flatMap((group, index) =>
          group.skills.map((skill, order) => (
            <li
              key={skill}
              style={{ transitionDelay: `${active === index ? order * 45 : 0}ms` }}
              data-state={
                active === null ? "idle" : active === index ? "on" : "off"
              }
            >
              {skill}
            </li>
          )),
        )}
      </ul>
    </div>
  );
}
