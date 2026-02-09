import { CircularProgressbar } from "react-circular-progressbar"
import 'react-circular-progressbar/dist/styles.css';
import styles from "./SummaryStat.module.css";

export function SummaryStat({ title, totalValue, value, progress }: { title: string, totalValue: number | string, value: number | string, progress: number }) {
    return (
        <div className={styles.summaryStat}>
            <h3 className={styles.statTitle}>{title}</h3>
            <p className={styles.statValue}>{totalValue}</p>
            <p className={styles.statText}> Total Abiertas</p>
           
        </div>
    )
}
