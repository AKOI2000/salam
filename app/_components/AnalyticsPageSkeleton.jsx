// Admin Analytics Dashboard 1:1 Skeleton (4 KPI Cards + Dual Charts + Breakdown Panel)

function AnalyticsPageSkeleton() {
  return (
    <div className="dash-skel-stack" aria-busy="true" aria-label="Loading analytics">
      <div className="dash-skel-kpis dash-skel-kpis--4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="skeleton dash-skel-kpi" />
        ))}
      </div>

      <div className="dash-skel-charts">
        <div className="skeleton dash-skel-chart dash-skel-chart--wide" />
        <div className="skeleton dash-skel-chart" />
      </div>

      <div className="dash-skel-charts dash-skel-charts--equal">
        <div className="skeleton dash-skel-list-card" />
        <div className="skeleton dash-skel-list-card" />
      </div>
    </div>
  );
}

export default AnalyticsPageSkeleton;
