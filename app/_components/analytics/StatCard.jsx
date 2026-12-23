// app/_components/analytics/StatCard.jsx
import { percentChange } from "@/app/_lib/analyticsUtils";
import { IoMdArrowDropup, IoMdArrowDropdown } from "react-icons/io";

function Delta({ current, prev }) {
  const diff = percentChange(current, prev);
  if (diff === null || diff === 0) return null;

  const up = diff > 0;

  return (
    <span className={`stat-card-delta ${up ? "positive" : "negative"}`}>
      {up ? <IoMdArrowDropup /> : <IoMdArrowDropdown />}
      {Math.abs(diff).toFixed(1)}%
    </span>
  );
}

export default function StatCard({ label, value, prev, format }) {
  const display = format ? format(value) : value?.toLocaleString();
  const prevDisplay = format ? format(prev) : prev?.toLocaleString();

  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <div className="stat-card-label">{label}</div>
        <Delta current={value} prev={prev} />
      </div>

      <div className="stat-card-digit">{display}</div>

      <div className="stat-card-prev">Last month: {prevDisplay}</div>
    </div>
  );
}
