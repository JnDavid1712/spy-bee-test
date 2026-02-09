import { GridViewIcon } from '@/src/components/ui/icons/GridViewIcon'
import { ListViewIcon } from '@/src/components/ui/icons/ListViewIcon'
import { MapPinIcon } from '@/src/components/ui/icons/MapPinIcon'
import { SortIcon } from '@/src/components/ui/icons/SortIcon'
import { useProjectStore } from '@/src/useProjectStore'
import styles from './ViewControls.module.css'
import { useState } from 'react'

export function ViewControls() {
    const { setView, setOrderBy, view } = useProjectStore()
    const [showSortOptions, setShowSortOptions] = useState(false)

    const isActive = (buttonView: string) => {
        return view === buttonView
    }

    const handleSort = (sortBy: "title" | "incidents" | "RFI" | "task") => {
        setOrderBy(sortBy)
        setShowSortOptions(false)
    }

    return (
        <div className={styles.container}>
            <div
                className={styles.sortContainer}
            >
                <button className={`${styles.button} ${styles.sortButton}`} onClick={() => setShowSortOptions(!showSortOptions)}>
                    <SortIcon className={styles.icon} />
                </button>

                <div className={`${styles.sortOptions} ${showSortOptions ? styles.visible : styles.hidden}`}>
                    <ul className={styles.sortList}>
                        <li className={styles.sortItem} onClick={() => handleSort("title")}>Orden alfabetico</li>
                        <li className={styles.sortItem} onClick={() => handleSort("incidents")}>Numero de Incidencias</li>
                        <li className={styles.sortItem} onClick={() => handleSort("RFI")}>Numero de RFI</li>
                        <li className={styles.sortItem} onClick={() => handleSort("task")}>Numero de Tareas</li>
                    </ul>
                </div>

            </div>
            <div className={styles.buttonGroup}>
                <button className={`${styles.button} ${isActive('list') ? styles.active : ''}`} onClick={() => setView('list')}>
                    <ListViewIcon className={styles.icon} />
                </button>
                <button className={`${styles.button} ${isActive('grid') ? styles.active : ''}`} onClick={() => setView('grid')}>
                    <GridViewIcon className={styles.icon} />
                </button>
                <button className={`${styles.button} ${isActive('map') ? styles.active : ''}`} onClick={() => setView('map')}>
                    <MapPinIcon className={styles.icon} />
                </button>
            </div>
        </div>
    )
}
