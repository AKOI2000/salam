import PortfolioWall from "./PortfolioWall";
import { getPublishedProjects } from "../_lib/projectsAPI";

async function SelectedWorksPortfolio() {
  const projects = await getPublishedProjects();
  return <PortfolioWall projects={projects} />;
}

export default SelectedWorksPortfolio;
