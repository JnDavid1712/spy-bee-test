import styles from './SummarySection.module.css';

export function SummarySection({ title, icon, children }: { title: string, icon: React.ReactNode, children: React.ReactNode }) {
    return (
        <div className={styles.summarySection}>
            <div className={styles.summaryHeaderContainer}>
                <div className={styles.summaryHeader}>
                    {icon}
                    <h2 className={styles.summaryTitle}>{title}</h2>
                </div>

                <span
                    className={styles.viewAll}
                > Ver todos </span>

            </div>
            {children}
        </div>
    )
}
