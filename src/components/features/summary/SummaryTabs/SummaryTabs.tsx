import styles from "./SummaryTabs.module.css";

export function SummaryTabs() {
  return (
    <div className={styles.summaryTabs}>
        <p className={`${styles.tab} ${styles.active}`}>General</p>
        <p className={styles.tab}>Mis actualizaciones</p>
    </div>
  )
}
