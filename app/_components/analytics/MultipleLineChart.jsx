"use client";

import { useDashboardChart } from "@/app/_hooks/useDashboardChart";
import { useDashboard } from "@/app/context/DashboardContext";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function MultipleLineChart() {
  const { data, loading, error } = useDashboardChart();
  const dashboard = useDashboard();
  const isDark = dashboard?.theme === "dark";

  // Strict Monochrome + Studio Green Accent palette
  const colors = {
    visitors: isDark ? "#fafafa" : "#09090b",
    leads: isDark ? "#7cf01e" : "#1a9e1c",
    projects: isDark ? "#52525b" : "#a1a1aa",
    grid: isDark ? "#1e1e23" : "#ececef",
    axis: isDark ? "#71717a" : "#71717a",
    tooltipBg: isDark ? "#18181c" : "#09090b",
    tooltipBorder: isDark ? "#2e2e36" : "#27272a",
  };

  if (loading) {
    return (
      <div
        className="skeleton"
        style={{ height: "28rem", borderRadius: "1rem" }}
      />
    );
  }

  if (error || !data) {
    return (
      <div className="analytics-error">
        Failed to load chart: {error ?? "No data returned"}
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={290}>
      <AreaChart data={data} margin={{ top: 12, right: 16, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="overviewVisitorsGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={colors.visitors} stopOpacity={0.14} />
            <stop offset="95%" stopColor={colors.visitors} stopOpacity={0} />
          </linearGradient>

          <linearGradient id="overviewLeadsGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={colors.leads} stopOpacity={0.22} />
            <stop offset="95%" stopColor={colors.leads} stopOpacity={0} />
          </linearGradient>
        </defs>

        <CartesianGrid
          stroke={colors.grid}
          strokeDasharray="3 3"
          vertical={false}
        />
        <XAxis
          dataKey="Date"
          axisLine={false}
          tickLine={false}
          tick={{ fill: colors.axis, fontSize: 12 }}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: colors.axis, fontSize: 12 }}
          width={38}
        />

        <Legend
          iconType="circle"
          wrapperStyle={{ fontSize: "1.2rem", paddingTop: "1rem" }}
        />

        <Tooltip
          contentStyle={{
            background: colors.tooltipBg,
            border: `1px solid ${colors.tooltipBorder}`,
            borderRadius: "0.8rem",
            fontSize: "1.25rem",
          }}
          labelStyle={{ color: "#a1a1aa", marginBottom: 4 }}
          itemStyle={{ color: "#fafafa" }}
        />

        <Area
          type="monotone"
          dataKey="Visitors"
          stroke={colors.visitors}
          fill="url(#overviewVisitorsGrad)"
          strokeWidth={2}
          dot={{ r: 3, fill: colors.visitors, strokeWidth: 0 }}
          activeDot={{ r: 5 }}
          isAnimationActive={false}
        />

        <Area
          type="monotone"
          dataKey="Leads"
          stroke={colors.leads}
          fill="url(#overviewLeadsGrad)"
          strokeWidth={2}
          dot={{ r: 2.5, fill: colors.leads, strokeWidth: 0 }}
          activeDot={{ r: 4.5 }}
          isAnimationActive={false}
        />

        <Area
          type="monotone"
          dataKey="Projects"
          stroke={colors.projects}
          fill="none"
          strokeWidth={1.6}
          strokeDasharray="4 4"
          dot={false}
          activeDot={{ r: 4 }}
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export default MultipleLineChart;
