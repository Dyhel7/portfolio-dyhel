import type { ReactNode } from "react";
import styles from "./demo-frame.module.css";

/* Bingkai jendela yang sama untuk semua simulasi project. */
export default function DemoFrame({
  title,
  badge = "Simulation",
  hint,
  children,
}: {
  title: string;
  badge?: string;
  hint: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.frame} role="group" aria-label={`${title}, ${badge}`}>
      <div className={styles.bar}>
        <span className={styles.dots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <p>{title}</p>
        <span>{badge}</span>
      </div>
      {children}
      <p className={styles.hint}>{hint}</p>
    </div>
  );
}
