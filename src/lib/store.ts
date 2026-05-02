import { Redis } from "@upstash/redis";
import { env, hasUpstash } from "./env";

const memory = new Map<string, string>();

const redis = hasUpstash()
  ? new Redis({ url: env.UPSTASH_URL!, token: env.UPSTASH_TOKEN! })
  : null;

const TTL_SECONDS = 60 * 60 * 24;
const PREFIX = "session:";

export async function getSessionMessages<T>(sessionId: string): Promise<T[] | null> {
  const key = PREFIX + sessionId;
  if (redis) {
    const data = await redis.get<T[] | string>(key);
    if (!data) return null;
    return typeof data === "string" ? (JSON.parse(data) as T[]) : data;
  }
  const raw = memory.get(key);
  return raw ? (JSON.parse(raw) as T[]) : null;
}

export async function setSessionMessages<T>(
  sessionId: string,
  messages: T[],
): Promise<void> {
  const key = PREFIX + sessionId;
  if (redis) {
    await redis.set(key, JSON.stringify(messages), { ex: TTL_SECONDS });
    return;
  }
  memory.set(key, JSON.stringify(messages));
}
