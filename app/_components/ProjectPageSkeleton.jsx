export default function ProjectPageSkeleton() {
  return (
    <div className="project-editor-skeleton">
      <div className="skeleton skeleton-heading" />

      <div className="project-editor-workspace">
        <div className="project-editor-workspace__main">
          <div className="skeleton" style={{ height: "42rem", borderRadius: "2rem" }} />
        </div>
        <div className="project-editor-workspace__side">
          <div className="skeleton" style={{ height: "24rem", borderRadius: "2rem" }} />
          <div className="skeleton" style={{ height: "30rem", borderRadius: "2rem" }} />
        </div>
      </div>
    </div>
  );
}
