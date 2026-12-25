// Admin Projects Table 1:1 Skeleton (Toolbar + Header + Structured Rows)

function ProjectsPageSkeleton() {
  return (
    <div className="dash-skel-stack" aria-busy="true" aria-label="Loading projects">
      <div className="dash-skel-toolbar">
        <div className="skeleton dash-skel-search" />
        <div className="dash-skel-filters">
          <div className="skeleton dash-skel-tab" />
          <div className="skeleton dash-skel-tab" />
          <div className="skeleton dash-skel-tab" />
        </div>
      </div>

      <div className="dash-skel-panel">
        <div className="skeleton dash-skel-table-head" />
        {[0, 1, 2, 3, 4].map((row) => (
          <div key={row} className="dash-skel-project-row">
            <div className="dash-skel-project-cell">
              <div className="skeleton dash-skel-thumb" />
              <div className="dash-skel-lines">
                <div className="skeleton dash-skel-line-lg" />
                <div className="skeleton dash-skel-line-sm" />
              </div>
            </div>
            <div className="skeleton dash-skel-line-md" />
            <div className="skeleton dash-skel-badge" />
            <div className="skeleton dash-skel-badge" />
            <div className="skeleton dash-skel-actions" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProjectsPageSkeleton;
