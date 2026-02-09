import { getProjects } from "../services/projectsService";
import { DashboardLayout } from "../components/layout/DashboardLayout/DashboardLayout";

export default async function Page() {
  const projects = await getProjects();

  return (
    <main>
      <DashboardLayout initialProjects={projects} />
    </main>
  );
}