import { ProjectListRow } from './ProjectListRow'
import { Project } from '@/src/types/project'
import styles from './ProjectList.module.css'

export function ProjectList({ projects }: { projects: Project[] }) {
    return (
        <div className={styles.tableContainer}>
            <table className={styles.table}>
                <thead className={styles.thead}>
                    <tr className={styles.tr}>
                        <th className={styles.th}>Proyecto</th>
                        <th className={styles.th}>Plan</th>
                        <th className={styles.th}>Estado</th>
                        <th className={styles.th}>Equipo</th>
                        <th className={styles.th}>Items por vencer</th>
                    </tr>
                </thead>
                <tbody className={styles.tbody}>
                    {projects.map(project => (
                        <ProjectListRow key={project._id} project={project} />
                    ))}
                </tbody>
            </table>

        </div>
    )
}
