import Image from "next/image";
import { notFound } from "next/navigation";
import { getProjectBySlugAdmin } from "@/app/_lib/projectsAPI";
import ProjectEditorHeader from "@/app/_components/ProjectEditorHeader";
import BlockEditor from "@/app/_sections/BlockEditor";
import MetaDataForm from "@/app/_sections/MetaDataForm";
import DashboardChecklist from "@/app/_components/DashboardChecklist";

async function DashboardProjectContent({ slug }) {
  const project = await getProjectBySlugAdmin(slug);
  if (!project) {
    notFound();
  }

  const { metadata, id, blocks, featured, published, coverImage, thumbnail, title } =
    project;
  const previewImg = coverImage || thumbnail;

  return (
    <div className="project-editor-page">
      <ProjectEditorHeader project={project} />

      <div className="project-editor-workspace">
        <div className="project-editor-workspace__main">
          <BlockEditor projectId={id} slug={slug} initialBlocks={blocks} />
        </div>

        <aside className="project-editor-workspace__side">
          <div className="project-spotlight-card">
            <span className="quick_actions__badge">Visibility &amp; Status</span>

            {previewImg && (
              <div className="project-spotlight-card__media">
                <Image
                  src={previewImg}
                  alt={title}
                  width={640}
                  height={360}
                  unoptimized={
                    typeof previewImg === "string" &&
                    previewImg.includes("res.cloudinary.com")
                  }
                />
              </div>
            )}

            <div className="project-spotlight-card__toggles">
              <DashboardChecklist
                text="Publish case study"
                hint="Make visible on your public portfolio"
                confirmed={published}
                projectId={id}
                field="published"
                slug={slug}
              />
              <DashboardChecklist
                text="Feature on homepage"
                hint="Show inside Selected Works on /"
                confirmed={featured}
                projectId={id}
                field="featured"
                slug={slug}
              />
            </div>
          </div>

          <MetaDataForm params={slug} metadata={metadata} id={id} />
        </aside>
      </div>
    </div>
  );
}

export default DashboardProjectContent;
