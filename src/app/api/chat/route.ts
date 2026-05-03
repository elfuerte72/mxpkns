import { anthropic } from "@ai-sdk/anthropic";
import {
  convertToModelMessages,
  stepCountIs,
  streamText,
  type ModelMessage,
  type UIMessage,
} from "ai";
import { cookies } from "next/headers";
import { randomUUID } from "node:crypto";
import { SYSTEM_PROMPT } from "@/content/persona";
import { chatTools } from "@/lib/ai/tools";
import { env } from "@/lib/env";
import { checkRateLimit } from "@/lib/ratelimit";
import { setSessionMessages } from "@/lib/store";

export const maxDuration = 60;

const SESSION_COOKIE = "chat_session";
const SESSION_TTL = 60 * 60 * 24;

export async function POST(req: Request) {
  if (!env.ANTHROPIC_API_KEY) {
    return Response.json(
      { error: "ANTHROPIC_API_KEY is not configured" },
      { status: 500 },
    );
  }

  const jar = await cookies();
  let sessionId = jar.get(SESSION_COOKIE)?.value;
  if (!sessionId) {
    sessionId = randomUUID();
    jar.set(SESSION_COOKIE, sessionId, {
      httpOnly: true,
      sameSite: "lax",
      secure: env.IS_PROD,
      maxAge: SESSION_TTL,
      path: "/",
    });
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown";
  const rl = await checkRateLimit(`${ip}:${sessionId}`);
  if (!rl.ok) {
    return Response.json(
      {
        error: "rate_limited",
        message: "Слишком много сообщений. Попробуй чуть позже.",
        reset: rl.reset,
      },
      { status: 429 },
    );
  }

  const { messages: uiMessages } = (await req.json()) as {
    messages: UIMessage[];
  };

  const converted = await convertToModelMessages(uiMessages ?? []);
  const modelMessages: ModelMessage[] = [
    {
      role: "system",
      content: SYSTEM_PROMPT,
      providerOptions: {
        anthropic: { cacheControl: { type: "ephemeral" } },
      },
    },
    ...converted,
  ];

  const result = streamText({
    model: anthropic(env.ANTHROPIC_MODEL),
    allowSystemInMessages: true,
    messages: modelMessages,
    tools: chatTools,
    stopWhen: stepCountIs(5),
    temperature: 0.6,
  });

  const capturedSession = sessionId;
  return result.toUIMessageStreamResponse<UIMessage>({
    originalMessages: uiMessages,
    onFinish: async ({ messages: finalMessages }) => {
      try {
        await setSessionMessages(capturedSession, finalMessages);
      } catch (err) {
        console.error("[chat] persistence failed:", err);
      }
    },
  });
}

export async function GET() {
  const jar = await cookies();
  const sessionId = jar.get(SESSION_COOKIE)?.value;
  if (!sessionId) {
    return Response.json({ messages: [] });
  }
  const { getSessionMessages } = await import("@/lib/store");
  const messages = (await getSessionMessages<UIMessage>(sessionId)) ?? [];
  return Response.json({ messages });
}
