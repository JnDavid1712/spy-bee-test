import { ClockIcon } from '@/src/components/ui/icons/ClockIcon';
import styles from './SummaryTable.module.css';
import { formatDateNumeric, formatTime, HEX_COLORS } from '@/src/utils/projectHelpers';
import { Hexagon } from '@/src/components/ui/Hexagon/Hexagon';

export function SummaryTable({ headerTitles, data }: { headerTitles: string[], data: { name: string, description: string, item?: string, limitDate: string, team?: string[] }[] }) {
    return (
        <div className={styles.tableContainer}>
            <table className={styles.summaryTable}>
                <thead className={styles.tableHeader}>
                    <tr className={styles.tableHeaderCell}>
                        {headerTitles.map(title => (
                            <th
                                className={styles.headerTitle}
                                key={title}>{title}</th>
                        ))}
                    </tr>
                </thead>
                <tbody className={styles.tableBody}>
                    {data.map((item, index) => (
                        <tr key={index} className={styles.tableRow}>
                            <td className={styles.tableCell}>
                                <div className={styles.projectInfo}>
                                    <p className={styles.projectName}>
                                        {item.name}
                                    </p>
                                    <span
                                        title={item.description}
                                        className={styles.description}>
                                        {item.description}
                                    </span>
                                </div>
                            </td>
                            {item?.item && (
                                <td className={`${styles.tableCell} ${styles.itemCell}`}>{item.item}</td>
                            )}
                            {item?.team && (
                                <td className={`${styles.tableCell} ${styles.teamCell}`}>
                                    <div className={styles.teamContainer}>
                                        {item.team.map((initials, index) => (
                                            <Hexagon
                                                key={`${initials}-${index}`}
                                                content={initials}
                                                backgroundColor={HEX_COLORS[index]}
                                                className={styles.teamHexagon}
                                                zIndex={index}
                                            />
                                        ))}
                                    </div>
                                </td>
                            )}
                            <td className={styles.tableCell}>
                                <div className={styles.limitDateContainer}>
                                    <p className={styles.limitDate}>
                                        {formatDateNumeric(item.limitDate)}
                                    </p>

                                    <div className={styles.limitTimeContainer}>
                                        <ClockIcon className={styles.limitIcon} />
                                        <span className={styles.limitTime}>
                                            {formatTime(item.limitDate)}
                                        </span>
                                    </div>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
