"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { fmtSeconds } from "@/app/_lib/analyticsUtils";
import { useDashboard } from "@/app/context/DashboardContext";

function formatRouteLabel(pathname = "") {
  if (pathname === "/") return "Home";
  if (pathname === "/portfolio") return "Portfolio";
  if (pathname.startsWith("/portfolio/")) {
    const slug = pathname.replace("/portfolio/", "");
    return slug.length > 12 ? `${slug.slice(0, 12)}…` : slug;
  }
  const clean = pathname.replace(/^\//, "");
  return clean.length > 12 ? `${clean.slice(0, 12)}…` : clean;
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tool_tip">
      <div className="custom-tool_tip-label">{label}</div>
      <div className="custom-tool_tip-value">
        Avg time: <strong>{fmtSeconds(payload[0].value)}</strong>
      </div>
      <div className="custom-tool_tip-views">
        {payload[0].payload.views?.toLocaleString()} views
      </div>
    </div>
  );
}

export default function AvgTimeChart({ data }) {
  const dashboard = useDashboard();
  const isDark = dashboard?.theme === "dark";

  const barFill = isDark ? "#fafafa" : "#09090b";
  const gridColor = isDark ? "#1e1e23" : "#ececef";
  const axisColor = "#71717a";

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ left: 4, right: 10, top: 12, bottom: 0 }}>
        <CartesianGrid
          stroke={gridColor}
          strokeDasharray="3 3"
          vertical={false}
        />

        <XAxis
          type="category"
          dataKey="page"
          tick={{ fill: axisColor, fontSize: 11.5 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={formatRouteLabel}
        />

        <YAxis
          type="number"
          tick={{ fill: axisColor, fontSize: 11.5 }}
          tickFormatter={fmtSeconds}
          axisLine={false}
          tickLine={false}
          width={56}
        />

        <Tooltip
          cursor={{ fill: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)" }}
          content={<CustomTooltip />}
        />

        <Bar
          dataKey="avgSeconds"
          fill={barFill}
          radius={[8, 8, 0, 0]}
          isAnimationActive={false}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
