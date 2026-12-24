// projectsAPI.js
import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";

const projectWithRelations = {
  metadata: true,
  blocks: { orderBy: { order: "asc" } },
};

const ALLOWED_CHECKLIST_FIELDS = new Set(["featured", "published"]);

export async function createProjectApi(newProject) {
  return prisma.project.create({ data: newProject });
}

export async function updateProjectChecklist(id, field, value) {
  if (!ALLOWED_CHECKLIST_FIELDS.has(field)) {
    throw new Error("Invalid checklist field");
  }
  if (typeof value !== "boolean") {
    throw new Error("Checklist value must be a boolean");
  }

  return prisma.project.update({
    where: { id },
    data: { [field]: value },
  });
}

// public read — returns null when not found so callers can invoke notFound()
export const getProjectBySlug = unstable_cache(
  async (slug) => {
    return prisma.project.findFirst({
      where: { slug, published: true },
      include: projectWithRelations,
    });
  },
  ["project-by-slug"],
  { revalidate: false, tags: ["projects"] }
);

// admin only — no published filter, returns null when not found
export const getProjectBySlugAdmin = unstable_cache(
  async (slug) => {
    return prisma.project.findUnique({
      where: { slug },
      include: projectWithRelations,
    });
  },
  ["project-by-slug-admin"],
  { revalidate: false, tags: ["projects"] }
);

// used in server actions — no cache needed
export async function getProjectByIdApi(id) {
  return prisma.project.findUnique({
    where: { id },
    include: projectWithRelations,
  });
}

export const getProjects = unstable_cache(
  async () => {
    return prisma.project.findMany({ orderBy: { order: "asc" } });
  },
  ["projects"],
  { revalidate: false, tags: ["projects"] }
);

export const getPublishedProjects = unstable_cache(
  async () => {
    return prisma.project.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
      include: { metadata: true },
    });
  },
  ["published-projects"],
  { revalidate: false, tags: ["projects"] }
);

export const getHomepageProjects = unstable_cache(
  async () => {
    return prisma.project.findMany({
      where: { featured: true, published: true },
      orderBy: { order: "asc" },
      include: { metadata: true },
    });
  },
  ["homepage-projects"],
  { revalidate: false, tags: ["projects"] }
);

export async function updateProjectApi(id, newProject) {
  return prisma.project.update({
    where: { id },
    data: newProject,
  });
}

export async function deleteProjectApi(id) {
  await prisma.project.delete({ where: { id } });
}

export async function upsertMetaDataApi(projectId, metaData) {
  return prisma.projectMetadata.upsert({
    where: { projectId },
    update: metaData,
    create: { ...metaData, projectId },
  });
}

export async function deleteMetaDataApi(projectId) {
  await prisma.projectMetadata.delete({ where: { projectId } });
}
