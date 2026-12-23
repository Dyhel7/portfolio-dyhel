import type { ReactNode } from "react";
import styles from "./demo-frame.module.css";

/* Bingkai jendela yang sama untuk ketiga simulasi project. */
export default function DemoFrame({
  title,
  hint,
  children,
}: {
  title: string;
  hint: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.frame} role="group" aria-label={`Simulasi ${title}`}>
      <div className={styles.bar}>
        <span className={styles.dots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <p>{title}</p>
        <span>Simulasi</span>
      </div>
      {children}
      <p className={styles.hint}>{hint}</p>
    </div>
  );
}
