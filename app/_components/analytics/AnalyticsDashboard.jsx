"use client";

import { useAnalytics } from "../../_hooks/useAnalytics";
import { fmtSeconds, fmtPercent } from "../../_lib/analyticsUtils";

import StatCard from "./StatCard";
import VisitorsChart from "./VisitorsChart";
import CountriesChart from "./CountriesChart";
import AvgTimeChart from "./AvgTimeChart";
import TopPagesTable from "./TopPagesTable";
import AnalyticsPageSkeleton from "../AnalyticsPageSkeleton";

function Section({ title, subtitle, children, className = "" }) {
  return (
    <div className={`section-box ${className}`}>
      <div className="section-box__head">
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

export default function AnalyticsDashboard() {
  const { data, loading, error } = useAnalytics();

  if (loading) {
    return (
      <div className="analytics-dashboard">
        <AnalyticsPageSkeleton />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="analytics-dashboard">
        <div className="analytics-error">
          Failed to load analytics: {error ?? "No data returned"}
        </div>
      </div>
    );
  }

  const {
    thisMonth,
    lastMonth,
    dailyVisitors,
    topCountries,
    topPages,
    avgTimePerPage,
  } = data;

  return (
    <div className="analytics-dashboard">
      {/* ── KPI Cards ─────────────────────────────────────────────────── */}
      <div className="statcard-container">
        <StatCard
          label="Visitors"
          value={thisMonth.visitors}
          prev={lastMonth.visitors}
        />
        <StatCard
          label="Page Views"
          value={thisMonth.views}
          prev={lastMonth.views}
        />
        <StatCard
          label="Sessions"
          value={thisMonth.sessions}
          prev={lastMonth.sessions}
        />
        <StatCard
          label="Avg Session"
          value={thisMonth.avgDuration}
          prev={lastMonth.avgDuration}
          format={fmtSeconds}
        />
        <StatCard
          label="Bounce Rate"
          value={thisMonth.bounceRate}
          prev={lastMonth.bounceRate}
          format={fmtPercent}
        />
      </div>

      {/* ── Daily visitors chart ──────────────────────────────────────── */}
      <Section
        title="Daily visitors this month"
        subtitle="Unique visitors per day across your portfolio"
      >
        {dailyVisitors.length === 0 ? (
          <p className="empty">No visitor data yet.</p>
        ) : (
          <VisitorsChart data={dailyVisitors} />
        )}
      </Section>

      {/* ── Two-column bento for Countries + Avg Time ─────────────────── */}
      <div className="analytics-bento-grid">
        <Section
          title="Top countries"
          subtitle="Unique visitors by region"
        >
          {topCountries.length === 0 ? (
            <p className="empty">No country data yet.</p>
          ) : (
            <CountriesChart data={topCountries} />
          )}
        </Section>

        <Section
          title="Avg time on page"
          subtitle="Average engagement per route"
        >
          {avgTimePerPage.length === 0 ? (
            <p className="empty">No session data yet.</p>
          ) : (
            <AvgTimeChart data={avgTimePerPage} />
          )}
        </Section>
      </div>

      {/* ── Top pages ─────────────────────────────────────────────────── */}
      <Section
        title="Top pages"
        subtitle="Most visited routes this month"
      >
        {topPages.length === 0 ? (
          <p className="empty">No page data yet.</p>
        ) : (
          <TopPagesTable data={topPages} />
        )}
      </Section>
    </div>
  );
}
