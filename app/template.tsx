import styles from "./template.module.css";

/* Dipasang ulang setiap pindah halaman, jadi isi baru muncul halus. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className={styles.enter}>{children}</div>
      <span className={styles.sweep} aria-hidden="true" />
    </>
  );
}
