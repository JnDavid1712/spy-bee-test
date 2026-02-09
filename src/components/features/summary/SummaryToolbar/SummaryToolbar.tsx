import styles from './SummaryToolbar.module.css';
import { SummaryTabs } from '../SummaryTabs/SummaryTabs';
import { FilterIcon } from '@/src/components/ui/icons/FilterIcon';

export function SummaryToolbar() {
  return (
    <div className={styles.summaryToolbar}>
        <SummaryTabs/>
        <div className={styles.filterIconContainer}>
            <FilterIcon className={styles.icon} />
            <span className={styles.filterText}>Filtros</span>
        </div>
    </div>
  )
}
