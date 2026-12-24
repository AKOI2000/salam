import { notFound } from "next/navigation";
import ProjectMeta from "@/app/_components/ProjectMeta";
import CaseStudyToolbar from "@/app/_components/CaseStudyToolbar";
import NextProjectCurtain from "@/app/_components/NextProjectCurtain";
import CaseStudyHero from "@/app/_sections/CaseStudyHero";
import BlockRenderer from "@/app/_sections/BlockRenderer";
import { getProjectBySlug, getPublishedProjects } from "@/app/_lib/projectsAPI";

const PROSE_TYPES = new Set([
  "heading",
  "subheading",
  "paragraph",
  "quote",
  "list",
  "link",
]);

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.map((project) => ({ slug: String(project.slug) }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  const ogImage = project.coverImage ?? project.thumbnail ?? "/Salam.png";

  return {
    title: project.title,
    description: project.excerpt ?? undefined,
    openGraph: {
      title: project.title,
      description: project.excerpt ?? undefined,
      url: `https://www.moosalam.com/portfolio/${slug}`,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.excerpt ?? undefined,
      images: [ogImage],
    },
  };
}

async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getPublishedProjects(),
  ]);

  if (!project) {
    notFound();
  }

  const currentIdx = allProjects.findIndex((p) => p.slug === project.slug);
  const indexLabel =
    currentIdx >= 0 ? String(currentIdx + 1).padStart(2, "0") : null;
  const nextIdx =
    allProjects.length > 1 && currentIdx >= 0
      ? (currentIdx + 1) % allProjects.length
      : -1;
  const nextProject = nextIdx >= 0 ? allProjects[nextIdx] : null;
  const nextIndexLabel =
    nextIdx >= 0 ? String(nextIdx + 1).padStart(2, "0") : null;
  const totalLabel = String(allProjects.length).padStart(2, "0");

  const hasProse = (project.blocks || []).some((b) => PROSE_TYPES.has(b.type));

  return (
    <article className="cs-canvas">
      <CaseStudyToolbar hasProse={hasProse}>
        <CaseStudyHero project={project} indexLabel={indexLabel} />
        <ProjectMeta project={project} indexLabel={indexLabel} />
        <BlockRenderer blocks={project.blocks} />
      </CaseStudyToolbar>

      {nextProject && (
        <NextProjectCurtain
          project={nextProject}
          nextIndexLabel={nextIndexLabel}
          totalLabel={totalLabel}
        />
      )}
    </article>
  );
}

export default CaseStudyPage;
