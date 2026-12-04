import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const WINDOW_MS = 10 * 60 * 1000;
const MAX = 5; // 5 submissions per IP per 10 minutes

const upstash = process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
  ? new Ratelimit({ redis: Redis.fromEnv(), limiter: Ratelimit.slidingWindow(MAX, "10 m"), prefix: "rl:portfolio", analytics: false })
  : null;

// Best-effort fallback (per server instance) when Upstash/Vercel KV is not configured.
const hits = new Map<string, number[]>();
function memoryLimit(key: string) {
  const now = Date.now(); const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX) { hits.set(key, recent); return { ok: false, retryAfter: Math.ceil((WINDOW_MS - (now - recent[0])) / 1000) }; }
  recent.push(now); hits.set(key, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return { ok: true, retryAfter: 0 };
}

export async function rateLimit(key: string) {
  if (upstash) {
    try { const r = await upstash.limit(key); return { ok: r.success, retryAfter: Math.max(1, Math.ceil((r.reset - Date.now()) / 1000)) }; } catch { /* Redis unreachable: fall back instead of failing the request */ }
  }
  return memoryLimit(key);
}
