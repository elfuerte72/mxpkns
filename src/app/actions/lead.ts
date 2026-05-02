"use server";

import { z } from "zod";
import { formatLead, sendTelegramMessage } from "@/lib/telegram";

const schema = z.object({
  name: z.string().trim().min(1, "Укажи имя").max(100),
  contact: z
    .string()
    .trim()
    .min(3, "Укажи Telegram, email или телефон")
    .max(200),
  message: z.string().trim().min(1, "Опиши задачу").max(2000),
  context: z.string().optional(),
});

export type LeadInput = z.infer<typeof schema>;

export type LeadResult =
  | { ok: true }
  | {
      ok: false;
      error: "validation" | "not_configured" | "api_error";
      issues?: Record<string, string>;
    };

export async function submitLeadAction(input: LeadInput): Promise<LeadResult> {
  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    const issues: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]?.toString() ?? "form";
      if (!issues[key]) issues[key] = issue.message;
    }
    return { ok: false, error: "validation", issues };
  }

  const result = await sendTelegramMessage(formatLead(parsed.data));
  if (!result.ok) {
    return { ok: false, error: result.reason };
  }
  return { ok: true };
}
