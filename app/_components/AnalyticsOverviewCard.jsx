"use client";

import { useAnalytics } from "../_hooks/useAnalytics";
import { calcChange } from "../_lib/analyticsUtils";
import DashboardLeadsSummaryCard from "../_sections/DashboardLeadsSummaryCard";
import { IoPeople } from "react-icons/io5";

function AnalyticsOverviewCard() {
  const { data, loading, error } = useAnalytics();

  if (loading) {
    return (
      <div className="leads-summary-card leads-summary-card--v1">
        <div className="leads-summary-card_top">
          <span className="leads-summary-card_pill">Visitors this month</span>
          <div className="leads-summary-card_icon">
            <IoPeople />
          </div>
        </div>
        <div className="leads-summary-card_figures">
          <div className="skeleton skeleton-text" />
        </div>
        <div className="leads-summary-card_percentage">
          <div className="skeleton skeleton-text-sm" />
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <DashboardLeadsSummaryCard
        heading="Visitors this month"
        data={{ total: "N/A", percentage: null }}
        icon={<IoPeople />}
        index={1}
      />
    );
  }

  const { thisMonth, lastMonth } = data;
  const currentVisitors = thisMonth?.visitors ?? 0;
  const previousVisitors = lastMonth?.visitors ?? 0;

  return (
    <DashboardLeadsSummaryCard
      heading="Visitors this month"
      data={{
        total: currentVisitors,
        percentage: calcChange(currentVisitors, previousVisitors),
      }}
      icon={<IoPeople />}
      index={1}
    />
  );
}

export default AnalyticsOverviewCard;
