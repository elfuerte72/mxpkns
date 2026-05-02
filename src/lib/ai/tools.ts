import { tool } from "ai";
import { z } from "zod";
import { findProjects } from "@/content/projects";
import { estimatePrice } from "@/content/services";

export const chatTools = {
  showProjects: tool({
    description:
      "Показать карточки проектов из портфолио. Вызывай, когда пользователь хочет увидеть работы или интересуется опытом со стеком/типом продукта.",
    inputSchema: z.object({
      category: z
        .enum(["web", "ai", "mobile", "tool"])
        .optional()
        .describe("Категория проектов"),
      stack: z
        .string()
        .optional()
        .describe("Фильтр по стеку, например 'Next.js', 'Anthropic'"),
      limit: z
        .number()
        .int()
        .min(1)
        .max(5)
        .optional()
        .describe("Сколько карточек показать, по умолчанию 3"),
    }),
    execute: async ({ category, stack, limit }) => {
      const projects = findProjects({ category, stack, limit: limit ?? 3 });
      return { projects };
    },
  }),

  calculatePrice: tool({
    description:
      "Рассчитать ориентировочную вилку стоимости и сроков. Вызывай, когда пользователь спрашивает 'сколько стоит', 'бюджет' или 'сроки'. Перед вызовом задай 1-2 уточняющих вопроса о специфике проекта.",
    inputSchema: z.object({
      serviceId: z
        .enum(["landing", "web-app", "ai-agent", "consulting"])
        .describe("Тип услуги"),
      factorIds: z
        .array(z.string())
        .default([])
        .describe(
          "ID применяемых факторов: design, no-design, animations, i18n, cms, auth, billing, admin, realtime, mobile, tools, rag, evals, ui, voice, audit, roadmap",
        ),
      note: z
        .string()
        .optional()
        .describe("Краткое описание условий (1 предложение)"),
    }),
    execute: async ({ serviceId, factorIds, note }) => {
      const result = estimatePrice({ serviceId, factorIds });
      if (!result) return { error: "service_not_found" } as const;
      return { ...result, note: note ?? null };
    },
  }),

  showContactForm: tool({
    description:
      "Показать форму контакта в чате. Вызывай, когда пользователь готов оставить заявку или явно хочет связаться.",
    inputSchema: z.object({
      reason: z
        .string()
        .optional()
        .describe("Что именно обсуждать (1 короткое предложение)"),
    }),
    execute: async ({ reason }) => ({ reason: reason ?? null }),
  }),

  suggestActions: tool({
    description:
      "Предложить 2-3 follow-up действия в виде кнопок-чипов. Вызывай в конце почти каждого ответа, кроме самых коротких реплик. Чипы — короткие фразы (2-5 слов), как будто это варианты следующего вопроса пользователя.",
    inputSchema: z.object({
      suggestions: z
        .array(z.string().min(2).max(60))
        .min(2)
        .max(3)
        .describe("Массив из 2-3 коротких чипов"),
    }),
    execute: async ({ suggestions }) => ({ suggestions }),
  }),
};

export type ChatTools = typeof chatTools;
