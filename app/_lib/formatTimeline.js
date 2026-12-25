/**
 * Formats a project's timeline stored as a number of weeks for public display:
 * - null / "" / "0" -> "—" (or custom fallback)
 * - "1"             -> "1 week"
 * - "2", "4", "52"  -> "2 weeks", "4 weeks", "52 weeks"
 * Gracefully preserves any legacy non-numeric string already in the database (e.g. "1 year").
 */
export function formatTimeline(timeline, { fallback = "—" } = {}) {
  if (timeline === null || timeline === undefined) return fallback;
  const trimmed = String(timeline).trim();
  if (!trimmed) return fallback;

  if (/^\d+(\.\d+)?$/.test(trimmed)) {
    const count = Number(trimmed);
    if (!Number.isFinite(count) || count <= 0) return fallback;
    if (count === 1) return "1 week";
    return count < 1 ? `${count} week` : `${count} weeks`;
  }

  return trimmed;
}
