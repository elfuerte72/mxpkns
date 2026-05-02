import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { env, hasUpstash } from "./env";

const ratelimit = hasUpstash()
  ? new Ratelimit({
      redis: new Redis({ url: env.UPSTASH_URL!, token: env.UPSTASH_TOKEN! }),
      limiter: Ratelimit.slidingWindow(15, "1 m"),
      analytics: true,
      prefix: "ratelimit:chat",
    })
  : null;

export interface RateLimitResult {
  ok: boolean;
  remaining: number;
  reset: number;
}

export async function checkRateLimit(key: string): Promise<RateLimitResult> {
  if (!ratelimit) {
    return { ok: true, remaining: -1, reset: 0 };
  }
  const r = await ratelimit.limit(key);
  return { ok: r.success, remaining: r.remaining, reset: r.reset };
}
