/**
 * Formats a project's timeline stored as a number of weeks:
 * - "1" -> "1 week"
 * - "4" -> "4 weeks"
 * - "52" -> "52 weeks"
 * Gracefully preserves any legacy non-numeric string already in the database.
 */
export function formatTimeline(timeline, { fallback = null } = {}) {
  if (timeline === null || timeline === undefined) return fallback;
  const trimmed = String(timeline).trim();
  if (!trimmed) return fallback;

  if (/^\d+$/.test(trimmed)) {
    const count = Number(trimmed);
    if (count <= 0) return fallback;
    return count === 1 ? "1 week" : `${count} weeks`;
  }

  return trimmed;
}
