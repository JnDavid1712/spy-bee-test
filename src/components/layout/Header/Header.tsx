import Image from 'next/image'
import styles from './Header.module.css'
import UserMenu from '../UserMenu/UserMenu'

export function Header() {
  return (
    <header className={styles.header}>
      <Image 
        src="/logo_light.svg"  
        alt="Spybee Logo"
        width={113} 
        height={56}
        className={styles.logo}
        priority 
      />
      <UserMenu />
    </header>
  )
}