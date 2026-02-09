import { Badge } from '@/src/components/ui/Badge/Badge';
import styles from './ProjectHeader.module.css';
import { ViewControls } from '../ViewControls/ViewControls';
import { ProjectToolbar } from '../ProjectToolbar/ProjectToolbar';

export function ProjectHeader({ total }: { total: number }) {

    const totalItems = `${total} Proyectos`;
    return (
        <header className={styles.header}>
            <div className={styles.titleContainer}>
                <h1 className={styles.title}>Mis proyectos</h1>
                <Badge
                    text={totalItems}
                    badgeColor="#E9E9E9"
                    textColor="var(--text-main)"
                />
            </div>

            <div className={styles.controlsContainer}>
                <ViewControls />
                <ProjectToolbar/>
            </div>
        </header>
    )
}


