// app/(main)/portfolio/[slug]/page.js
import { notFound } from "next/navigation";
import ProjectMeta from "@/app/_components/ProjectMeta";
import CaseStudyHero from "@/app/_sections/CaseStudyHero";
import BlockRenderer from "@/app/_sections/BlockRenderer";
import { getProjectBySlug, getPublishedProjects } from "@/app/_lib/projectsAPI";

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

async function page({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <CaseStudyHero project={project} />
      <ProjectMeta project={project} />
      <div className="container none">
        <BlockRenderer blocks={project.blocks} />
      </div>
    </>
  );
}

export default page;
