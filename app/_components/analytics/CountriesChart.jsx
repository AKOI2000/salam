"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { CHART_COLORS } from "../../_lib/analyticsUtils";
import { useDashboard } from "@/app/context/DashboardContext";

export default function CountriesChart({ data }) {
  const dashboard = useDashboard();
  const isDark = dashboard?.theme === "dark";

  const gridColor = isDark ? "#2a2a34" : "#e5e1d8";
  const axisColor = isDark ? "#8b8994" : "#848078";
  const tooltipBg = isDark ? "#24242d" : "#18181b";
  const tooltipBorder = isDark ? "#3a3a48" : "rgba(255,255,255,0.12)";

  const barColors = isDark
    ? [
        "#7cf01e",
        "#e4e4e7",
        "#a1a1aa",
        "#71717a",
        "#52525b",
        "#3f3f46",
        "#323238",
        "#27272a",
      ]
    : CHART_COLORS;

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ left: 0, right: 8, top: 12, bottom: 0 }}>
        <CartesianGrid
          stroke={gridColor}
          strokeDasharray="3 3"
          vertical={false}
        />

        <XAxis
          type="category"
          dataKey="country"
          tick={{ fill: axisColor, fontSize: 11.5 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(value) =>
            value.length > 10 ? `${value.slice(0, 10)}…` : value
          }
        />

        <YAxis
          type="number"
          tick={{ fill: axisColor, fontSize: 11.5 }}
          axisLine={false}
          tickLine={false}
          width={38}
        />

        <Tooltip
          cursor={{ fill: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)" }}
          contentStyle={{
            background: tooltipBg,
            border: `1px solid ${tooltipBorder}`,
            borderRadius: "0.8rem",
            fontSize: "1.25rem",
          }}
          labelStyle={{ color: "#a1a1aa" }}
          itemStyle={{ color: "#fafafa" }}
        />

        <Bar dataKey="visitors" radius={[6, 6, 0, 0]} isAnimationActive={false}>
          {data.map((_, i) => (
            <Cell key={i} fill={barColors[i % barColors.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
