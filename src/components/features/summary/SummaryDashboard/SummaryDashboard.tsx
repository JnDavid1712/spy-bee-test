import { SummaryHeader } from '../SummaryHeader/SummaryHeader';
import styles from './SummaryDashboard.module.css';
import { SummaryStat } from '../SummaryStat/SummaryStat';
import { countItems, filterSummaryTable, getPercentage } from '@/src/utils/projectHelpers';
import { Project } from '@/src/types/project';
import { SummarySection } from '../SummarySection/SummarySection';
import { HistoryIcon } from '@/src/components/ui/icons/HistoryIcon';
import { SummaryTable } from '../SummaryTable/SummaryTable';
import { CalendarIcon } from '@/src/components/ui/icons/CalendarIcon';

export function SummaryDashboard({ projects }: { projects: Project[] }) {
    const allIncidents = projects.flatMap(p => p.incidents || []);

    const openItems = allIncidents.filter(i => i.status === 'active');

    const totalIncidents = countItems(allIncidents, 'incidents');
    const openIncidents = countItems(openItems, 'incidents');

    const totalRFI = countItems(allIncidents, 'RFI');
    const openRFI = countItems(openItems, 'RFI');

    const totalTasks = countItems(allIncidents, 'task');
    const openTasks = countItems(openItems, 'task');

    const templateTableData = filterSummaryTable(projects);

    return (
        <div className={styles.generalContainer}>
            <div className={styles.summaryDashboard}>
                <SummaryHeader />
                <section className={styles.summaryContent}>
                    <SummarySection
                        title="Próximos a vencer"
                        icon={<HistoryIcon className={styles.icon} />}
                    >
                        <div className={styles.summaryStats}>
                            <SummaryStat
                                title="Incidencias"
                                totalValue={totalIncidents}
                                value={openIncidents}
                                progress={getPercentage(openIncidents, totalIncidents)}
                            />
                            <SummaryStat
                                title="RFI"
                                totalValue={totalRFI}
                                value={openRFI}
                                progress={getPercentage(openRFI, totalRFI)}
                            />
                            <SummaryStat
                                title="Tareas"
                                totalValue={totalTasks}
                                value={openTasks}
                                progress={getPercentage(openTasks, totalTasks)}
                            />
                        </div>
                        <SummaryTable
                            headerTitles={['Proyecto', 'Item', 'Fecha Límite']}
                            data={templateTableData.map(({ team, ...rest }) => rest)}
                        />
                    </SummarySection>

                    <SummarySection
                        title="Próximos eventos"
                        icon={<CalendarIcon className={styles.icon} />}
                    >
                        <SummaryTable
                            headerTitles={['Proyecto', 'Equipo', 'Fecha Límite']}
                            data={templateTableData.map(({ item, ...rest }) => rest)}
                        />
                    </SummarySection>
                </section>
            </div>
        </div>
    );
}
