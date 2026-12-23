import WorkCard from "./WorkCard";
import { getPublishedProjects } from "../_lib/projectsAPI";

async function SelectedWorksPortfolio() {
  const projects = await getPublishedProjects();
  return (
    <div className="selected-works">
      {projects.map((project) => (
        <WorkCard key={project.id} project={project} />
      ))}
    </div>
  );
}

export default SelectedWorksPortfolio;
