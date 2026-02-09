import projectsData from '../data/projects.json';
import { Project } from '../types/project';

export const getProjects = async (): Promise<Project[]> => {
  return projectsData as Project[];
};