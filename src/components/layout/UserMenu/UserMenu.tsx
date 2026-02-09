import { Hexagon } from '../../ui/Hexagon/Hexagon';
import { ChevronIcon } from '../../ui/icons/ChevronIcon';
import { UserIcon } from '../../ui/icons/UserIcon';
import styles from './UserMenu.module.css';

const UserMenu = () => {
  return (
    <div className={styles.container}>
      <div className={styles.iconWrapper}>
        <Hexagon
          content={<UserIcon className={styles.userIcon} />}
          backgroundColor="var(--color-primary)"
          className={styles.hexagon}
        />
      </div>

      <div className={styles.userInfo}>
        <span className={styles.userName}>Marco</span>
        <span className={styles.userRole}>Administrador</span>
      </div>

      <ChevronIcon className={styles.chevronIcon} />
    </div>
  );
};

export default UserMenu;