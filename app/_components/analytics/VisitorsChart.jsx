"use client";

import { format, parseISO } from "date-fns";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useDashboard } from "@/app/context/DashboardContext";

export default function VisitorsChart({ data }) {
  const dashboard = useDashboard();
  const isDark = dashboard?.theme === "dark";

  const strokeColor = isDark ? "#7cf01e" : "#1a9e1c";
  const gridColor = isDark ? "#1e1e23" : "#ececef";
  const axisColor = "#71717a";
  const tooltipBg = isDark ? "#18181c" : "#09090b";
  const tooltipBorder = isDark ? "#2e2e36" : "#27272a";

  const chartData = data.map((d) => ({
    ...d,
    visitors: Number(d.visitors ?? 0),
    label: format(parseISO(d.date), "MMM d"),
  }));

  return (
    <ResponsiveContainer width="100%" height={270}>
      <AreaChart data={chartData} margin={{ top: 10, right: 14, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id="dailyVisitorsGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={strokeColor} stopOpacity={0.32} />
            <stop offset="95%" stopColor={strokeColor} stopOpacity={0.02} />
          </linearGradient>
        </defs>

        <CartesianGrid
          stroke={gridColor}
          strokeDasharray="3 3"
          vertical={false}
        />

        <XAxis
          dataKey="label"
          tick={{ fill: axisColor, fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />

        <YAxis
          tick={{ fill: axisColor, fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          width={38}
        />

        <Tooltip
          contentStyle={{
            background: tooltipBg,
            border: `1px solid ${tooltipBorder}`,
            borderRadius: "1rem",
            fontSize: "1.3rem",
          }}
          labelStyle={{ color: "#a1a1aa" }}
          itemStyle={{ color: "#f7f6f2" }}
        />

        <Area
          type="monotone"
          dataKey="visitors"
          stroke={strokeColor}
          strokeWidth={2.5}
          fill="url(#dailyVisitorsGrad)"
          dot={{ r: 3.5, fill: strokeColor, strokeWidth: 0 }}
          activeDot={{ r: 5.5 }}
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
