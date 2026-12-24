import { getHomepageProjects } from "@/app/_lib/projectsAPI";
import HeroClient from "./HeroClient";

async function Hero() {
  let featuredProject = null;
  try {
    const projects = await getHomepageProjects();
    featuredProject =
      projects.find((p) => p.previewVideoUrl) ?? projects[0] ?? null;
  } catch {
    featuredProject = null;
  }

  return <HeroClient featuredProject={featuredProject} />;
}

export default Hero;
