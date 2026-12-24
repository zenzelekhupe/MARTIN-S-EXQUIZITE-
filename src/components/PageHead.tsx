import type { ReactNode } from "react";
import styles from "./PageHead.module.css";

export function PageHead({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={`wrap ${styles.head}`}>
      <h1>{title}</h1>
      <div className={styles.side}>{children}</div>
    </div>
  );
}
