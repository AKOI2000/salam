// Lightweight in-memory sliding-window rate limiter.
// For multi-instance / serverless deployments, replace the backing store with Redis (e.g. Upstash).

const globalForRateLimit = globalThis;
const buckets = globalForRateLimit.__rateLimitBuckets ?? new Map();
if (!globalForRateLimit.__rateLimitBuckets) {
  globalForRateLimit.__rateLimitBuckets = buckets;
}

export function checkRateLimit(key, { limit = 5, windowMs = 15 * 60 * 1000 } = {}) {
  const now = Date.now();
  const windowStart = now - windowMs;

  // Periodic cleanup to keep memory bounded
  if (buckets.size > 1000) {
    for (const [k, timestamps] of buckets.entries()) {
      const active = timestamps.filter((ts) => ts > windowStart);
      if (active.length === 0) buckets.delete(k);
      else buckets.set(k, active);
    }
  }

  const timestamps = (buckets.get(key) ?? []).filter((ts) => ts > windowStart);

  if (timestamps.length >= limit) {
    const retryAfterSeconds = Math.ceil((timestamps[0] + windowMs - now) / 1000);
    return { allowed: false, retryAfterSeconds };
  }

  timestamps.push(now);
  buckets.set(key, timestamps);
  return { allowed: true, retryAfterSeconds: 0 };
}

export function getClientIp(headersList) {
  const forwarded = headersList.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return headersList.get("x-real-ip") ?? "unknown";
}
