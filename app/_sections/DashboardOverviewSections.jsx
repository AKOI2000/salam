import MultipleLineChart from "../_components/analytics/MultipleLineChart";
import QuickActions from "../_components/QuickActions";
import RecentActivity from "../_components/RecentActivity";

function DashboardOverviewSections() {
  return (
    <div className="overview-bento">
      <div className="overview-bento__top">
        <RecentActivity />
        <QuickActions />
      </div>

      <div className="overview-graph">
        <div className="bento-card__header">
          <div>
            <h6>Performance Snapshot</h6>
            <p className="bento-card__sub">
              Monthly visitors, leads, and projects over the last 12 months
            </p>
          </div>
        </div>
        <MultipleLineChart />
      </div>
    </div>
  );
}

export default DashboardOverviewSections;
