import { BoardIcon } from '@/src/components/ui/icons/BoardIcon'
import styles from './SummaryButton.module.css';
import { BackIcon } from '@/src/components/ui/icons/BackIcon';
import { useProjectStore } from '@/src/useProjectStore';

export function SummaryButton() {
    const { toggleSummary, isSummaryOpen } = useProjectStore();
    return (
        <button
            onClick={toggleSummary}
            className={`${styles.summaryButton} ${isSummaryOpen ? styles.active : ''}`}>
            {!isSummaryOpen ? (
                <>
                    <BoardIcon className={styles.icon} />
                    <div
                        className={styles.backIcon}
                    >
                        <BackIcon className={styles.icon} />
                    </div>
                </>
            ) : (
                <div className={styles.desktopOnly}>
                    <BackIcon className={styles.icon} />
                </div>
            )}

        </button>
    )
}
