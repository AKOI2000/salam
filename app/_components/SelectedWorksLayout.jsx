import { getHomepageProjects } from "../_lib/projectsAPI";
import SelectedWorksShowcase from "./SelectedWorksShowcase";

async function SelectedWorksLayout() {
  const projects = await getHomepageProjects();
  return <SelectedWorksShowcase projects={projects} />;
}

export default SelectedWorksLayout;
