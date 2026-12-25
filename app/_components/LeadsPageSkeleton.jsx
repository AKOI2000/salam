// Admin Leads Page 1:1 Skeleton (3 KPI Summary Cards + Filter Toolbar + Lead Rows)

function LeadsPageSkeleton() {
  return (
    <div className="dash-skel-stack" aria-busy="true" aria-label="Loading leads">
      <div className="dash-skel-kpis dash-skel-kpis--3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="skeleton dash-skel-kpi" />
        ))}
      </div>

      <div className="dash-skel-toolbar">
        <div className="skeleton dash-skel-search" />
        <div className="dash-skel-filters">
          <div className="skeleton dash-skel-tab" />
          <div className="skeleton dash-skel-tab" />
        </div>
      </div>

      <div className="dash-skel-panel">
        <div className="skeleton dash-skel-table-head" />
        {[0, 1, 2, 3, 4].map((row) => (
          <div key={row} className="dash-skel-lead-row">
            <div className="dash-skel-lines">
              <div className="skeleton dash-skel-line-lg" />
              <div className="skeleton dash-skel-line-sm" />
            </div>
            <div className="skeleton dash-skel-line-md" />
            <div className="skeleton dash-skel-badge" />
            <div className="skeleton dash-skel-actions" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default LeadsPageSkeleton;
