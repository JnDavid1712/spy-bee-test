import { BoardIcon } from "@/src/components/ui/icons/BoardIcon"
import styles from "./SummaryHeader.module.css";
import { SummaryToolbar } from "../SummaryToolbar/SummaryToolbar";
import { SummaryButton } from "../SummaryButton/SummaryButton";
import { useProjectStore } from "@/src/useProjectStore";
import { BackIcon } from "@/src/components/ui/icons/BackIcon";
export function SummaryHeader() {
    const { toggleSummary } = useProjectStore();
    return (
        <div className={styles.header}>
            <div className={styles.titleContainer}>
                <BoardIcon className={styles.icon} />
                <h2 className={styles.title}>Resumen</h2>
            </div>

            <div className={styles.description}>
                <SummaryToolbar />
            </div>

            <button
            className={styles.backButton}
            onClick={toggleSummary}>
                <BackIcon />
            </button>
        </div>
    )
}
