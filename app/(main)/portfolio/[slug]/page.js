import { notFound } from "next/navigation";
import ProjectMeta from "@/app/_components/ProjectMeta";
import CaseStudyToolbar from "@/app/_components/CaseStudyToolbar";
import NextProjectCurtain from "@/app/_components/NextProjectCurtain";
import CaseStudyHero from "@/app/_sections/CaseStudyHero";
import BlockRenderer from "@/app/_sections/BlockRenderer";
import { getProjectBySlug, getPublishedProjects } from "@/app/_lib/projectsAPI";
import { getOptimizedCloudinaryImage } from "@/app/_lib/cloudinaryMedia";
import {
  SITE_URL,
  DEFAULT_OG_IMAGE,
  buildCaseStudyGraph,
  serializeJsonLd,
} from "@/app/_lib/seo";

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

  const canonicalUrl = `${SITE_URL}/portfolio/${slug}`;
  const rawOg = project.coverImage ?? project.thumbnail ?? DEFAULT_OG_IMAGE.url;
  const ogImage = getOptimizedCloudinaryImage(rawOg, { width: 1200 });
  const description =
    project.excerpt ||
    `Motion design and visual direction case study for ${project.title} by Mo Salam.`;

  return {
    title: project.title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      title: `${project.title} — Motion Design Case Study | Mo Salam`,
      description,
      url: canonicalUrl,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${project.title} — Mo Salam`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Mo Salam`,
      description,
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
  const caseGraph = buildCaseStudyGraph(project);

  return (
    <article className="cs-canvas">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(caseGraph) }}
      />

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
