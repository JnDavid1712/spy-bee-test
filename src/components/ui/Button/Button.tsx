import { PlusIcon } from '../icons/PlusIcon'
import styles from './Button.module.css'

export function Button() {
  return (
    <button className={styles.button}>
        <PlusIcon className={styles.icon} />
        Crear proyecto
    </button>
  )
}
