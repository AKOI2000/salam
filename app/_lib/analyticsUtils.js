// app/_lib/analyticsUtils.js
// Pure helper functions — no React, no server-only imports.

// ── Format seconds → "3m 5s" or "45s" ────────────────────────────────────
export function fmtSeconds(s) {
  const secs = Math.round(s ?? 0);
  if (secs < 60) return `${secs}s`;
  const mins = Math.floor(secs / 60);
  const rem = secs % 60;
  return rem > 0 ? `${mins}m ${rem}s` : `${mins}m`;
}

// ── Calculate % change between two numbers ────────────────────────────────
export function percentChange(current, prev) {
  if (!prev || prev === 0) return null;
  return ((current - prev) / prev) * 100;
}

// Rounded integer % change used by dashboard summary cards
export function calcChange(current, previous) {
  if (previous === 0) return current > 0 ? 100 : 0;
  return Math.round(((current - previous) / previous) * 100);
}

// ── Format a number with commas: 12500 → "12,500" ────────────────────────
export function fmtNumber(n) {
  return (n ?? 0)?.toLocaleString();
}

// ── Format bounce rate: 0.34 → "34%" ─────────────────────────────────────
export function fmtPercent(n) {
  return `${Math.round((n ?? 0) * 100)}%`;
}

// ── Monochrome + Single Accent bar chart palette ──────────────────────────
export const CHART_COLORS = [
  "#c27829",
  "#27272a",
  "#3f3f46",
  "#52525b",
  "#63636e",
  "#71717a",
  "#858590",
  "#9a9aa4",
  "#b0b0ba",
  "#c8c8d0",
];
