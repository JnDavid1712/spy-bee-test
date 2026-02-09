import { Project } from '@/src/types/project'
import styles from './ProjectList.module.css'
import Image from 'next/image'
import { countItems, formatBadgeText, formatDateWithMonthName, getBadgeStyle, getInitials, HEX_COLORS, verifyURL } from '@/src/utils/projectHelpers'
import { ClockIcon } from '@/src/components/ui/icons/ClockIcon'
import { UpdatedIcon } from '@/src/components/ui/icons/UpdatedIcon'
import { Badge } from '@/src/components/ui/Badge/Badge'
import { Hexagon } from '@/src/components/ui/Hexagon/Hexagon'
import { useProjectStore } from '@/src/useProjectStore'

export function ProjectListRow({ project }: { project: Project }) {
  const planStyle = getBadgeStyle(project.projectPlanData.plan);
  const statusStyle = getBadgeStyle(project.status);
  const { setSelectedProject, view, setView } = useProjectStore();

  const handleRowClick = () => {
    if (view === 'list') {
      setView('map');
    }
    setSelectedProject(project);
  }

  return (
    <tr 
    onClick={handleRowClick}
    className={styles.tr}>
      <td className={styles.td}>
        <div className={styles.projectGeneralInfoContainer}>
          <Image
            className={styles.projectImage}
            src={verifyURL(project.img) ? project.img : '/placeholder.png'}
            alt={project.title}
            width={45}
            height={45}
          />
          <div className={styles.projectInfo}>
            <h3 className={styles.projectTitle}>{project.title}</h3>
            <div className={styles.projectDates}>
              <DateInfo icon={<ClockIcon />} date={project.createdAt} />
              <DateInfo icon={<UpdatedIcon />} date={project.lastUpdated} />
            </div>
          </div>
        </div>
      </td>
      <td className={styles.td}>
        <Badge
          text={formatBadgeText(project.projectPlanData.plan)}
          badgeColor={planStyle.bg}
          textColor={planStyle.text}
        />
      </td>
      <td className={styles.td}>
        <Badge
          text={formatBadgeText(project.status)}
          badgeColor={statusStyle.bg}
          textColor={statusStyle.text}
        />
      </td>
      <td className={`${styles.td}`}>
        <div className={styles.hexagonGroup}>
          {project.users.slice(0, 6).map((user, index) => (
            <Hexagon
              key={`${user.name}-${index}`}
              content={getInitials(user.name, user.lastName)}
              backgroundColor={HEX_COLORS[index]}
              className={styles.hexagon}
              zIndex={index}
            />
          ))}
        </div>
      </td>
      <td className={styles.td}>
        <div className={styles.incidencesGroup}>
          <IncidencesInfo count={countItems(project.incidents, "incidents")} type="Incidencias" />
          <IncidencesInfo count={countItems(project.incidents, "RFI")} type="RFI" />
          <IncidencesInfo count={countItems(project.incidents, "task")} type="Tareas" />
        </div>
      </td>
    </tr>
  );
}

function DateInfo({ icon, date }: { icon: React.ReactNode, date: string }) {
  return (
    <div className={styles.dateContainer}>
      {icon}
      <span className={styles.dateText}>{formatDateWithMonthName(date)}</span>
    </div>
  );
}

function IncidencesInfo({ count, type }: { count: number, type: string }) {
  return (
    <div className={styles.incidencesItem}>
      <p className={styles.incidencesCount}>{count} </p>
      <span className={styles.incidencesType}>{type}</span>
    </div>
  );
}

