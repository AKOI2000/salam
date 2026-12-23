import { getPublishedProjects } from "@/app/_lib/projectsAPI";

const staticRoutes = ["", "/about", "/portfolio"];

export default async function sitemap() {
  const baseUrl = "https://www.moosalam.com";

  const staticEntries = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  let projectEntries = [];
  try {
    const projects = await getPublishedProjects();
    projectEntries = projects.map((project) => ({
      url: `${baseUrl}/portfolio/${project.slug}`,
      lastModified: project.updatedAt ? new Date(project.updatedAt) : new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    }));
  } catch (err) {
    console.error("[sitemap] Failed to fetch published projects:", err);
  }

  return [...staticEntries, ...projectEntries];
}
