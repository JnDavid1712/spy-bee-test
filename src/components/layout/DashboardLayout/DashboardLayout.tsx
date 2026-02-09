'use client'

import { Project } from "@/src/types/project";
import { ProjectHeader } from "../../features/projects/ProjectHeader/ProjectHeader";
import { useMemo } from "react";
import { countItems } from "@/src/utils/projectHelpers";
import styles from './DashboardLayout.module.css';
import { useProjectStore } from "@/src/useProjectStore";
import { ProjectCard } from "../../features/projects/ProjectCard/ProjectCard";
import { ProjectList } from "../../features/projects/ProjectList/ProjectList";
import { Map } from "../../features/map/Map";
import { SummaryButton } from "../../features/summary/SummaryButton/SummaryButton";
import { SummaryDashboard } from "../../features/summary/SummaryDashboard/SummaryDashboard";
import { Pagination } from "../../ui/Pagination/Pagination";


export function DashboardLayout({ initialProjects }: { initialProjects: Project[] }) {
  const { searchQuery, setCurrentPage, pagination, orderBy, view, isSummaryOpen } = useProjectStore();

  const filteredProjects = useMemo(() => {
    if (!initialProjects) return [];
    const result = initialProjects.filter(p =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    result.sort((a, b) => {
      if (orderBy === 'title') return a.title.localeCompare(b.title, undefined, {
        sensitivity: 'base',
        numeric: true
      });
      const aCount = countItems(a.incidents, orderBy);
      const bCount = countItems(b.incidents, orderBy);
      return bCount - aCount || a.title.localeCompare(b.title);
    });

    return result;
  }, [initialProjects, searchQuery, orderBy]);

  const paginatedProjects = useMemo(() => {
    const startIndex = (pagination.currentPage - 1) * pagination.pageSize;
    return filteredProjects.slice(startIndex, startIndex + pagination.pageSize);
  }, [filteredProjects, pagination.currentPage, pagination.pageSize]);

  const totalPages = Math.ceil(filteredProjects.length / pagination.pageSize);

  return (
    <div className={styles.container}>
      <ProjectHeader total={filteredProjects.length} />
      <main className={styles.main}>
        <SummaryButton />
        <div className={styles.contentContainer}>
          <div className={styles.projectsContainer}>
            {view === 'grid' ? (
              <div className={styles.grid}>
                {paginatedProjects.map(project => (
                  <ProjectCard key={project._id} project={project} />
                ))}
              </div>
            ) : view === 'list' ? (
              <ProjectList projects={paginatedProjects} />
            ) : (
              <div className={styles.mapContainer}>
                <Map projects={paginatedProjects} />
                <ProjectList projects={paginatedProjects} />
              </div>
            )}

          </div>
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
        <div className={`${styles.summaryContainer} ${isSummaryOpen ? styles.open : ''}`}>
          <SummaryDashboard projects={filteredProjects} />
        </div>
      </main>
    </div>
  );
}