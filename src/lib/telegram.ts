import { env, hasTelegram } from "./env";

export type TelegramResult =
  | { ok: true }
  | { ok: false; reason: "not_configured" | "api_error"; detail?: string };

export async function sendTelegramMessage(text: string): Promise<TelegramResult> {
  if (!hasTelegram()) {
    console.warn("[telegram] credentials not set, skipping send");
    return { ok: false, reason: "not_configured" };
  }
  const url = `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      chat_id: env.TELEGRAM_CHAT_ID,
      text,
      parse_mode: "HTML",
      disable_web_page_preview: true,
    }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    console.error("[telegram] failed:", res.status, detail);
    return { ok: false, reason: "api_error", detail };
  }
  return { ok: true };
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function formatLead(input: {
  name: string;
  contact: string;
  message: string;
  context?: string | null;
}) {
  const lines = [
    "<b>Новая заявка с ai-двойника</b>",
    `<b>Имя:</b> ${escapeHtml(input.name)}`,
    `<b>Контакт:</b> ${escapeHtml(input.contact)}`,
    `<b>Сообщение:</b>\n${escapeHtml(input.message)}`,
  ];
  if (input.context) {
    lines.push(`<b>Контекст диалога:</b>\n${escapeHtml(input.context)}`);
  }
  return lines.join("\n");
}
