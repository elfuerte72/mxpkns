import type { Project } from "./types";

export const projects: Project[] = [
  {
    id: "ai-twin",
    slug: "ai-twin",
    title: "AI-двойник в чат-портфолио",
    summary: "Этот сайт. Минималистичный чат вместо лендинга — отвечаю про себя через ИИ.",
    description:
      "Next.js 16 + Vercel AI SDK v6 + Claude Haiku 4.5. Generative UI: модель не отвечает текстом, а вызывает tools и рендерит карточки проектов, калькулятор и форму контакта. Prompt caching, rate limit на Upstash, защита через BotID.",
    stack: ["Next.js", "TypeScript", "Vercel AI SDK", "Anthropic", "Upstash"],
    category: "ai",
    year: 2026,
    role: "Идея, дизайн, разработка",
    url: "https://mxpkns.vercel.app",
    image: "/projects/ai-twin.svg",
  },
  {
    id: "support-agent",
    slug: "support-agent",
    title: "AI-агент поддержки для SaaS",
    summary: "Закрывает 60% тикетов первого уровня без передачи человеку.",
    description:
      "Чат-бот с tool-use: ходит в БД клиентов, поднимает заказы, оформляет возвраты. Контролируемый escape-hatch на оператора, evals на регрессии, prompt-caching на FAQ-контексте.",
    stack: ["TypeScript", "Anthropic SDK", "Postgres", "Hono", "Vercel"],
    category: "ai",
    year: 2025,
    role: "Архитектура, разработка, evals",
    image: "/projects/support-agent.svg",
  },
  {
    id: "marketplace-mvp",
    slug: "marketplace-mvp",
    title: "Маркетплейс услуг — MVP за 3 недели",
    summary: "От пустого репозитория до первых сделок: каталог, заявки, биллинг.",
    description:
      "Next.js App Router, Postgres, Stripe Connect. Серверные actions на всех мутациях, авторизация на middleware, базовая админка. После MVP — рост до 1000+ MAU за квартал.",
    stack: ["Next.js", "Postgres", "Stripe", "Tailwind"],
    category: "web",
    year: 2025,
    role: "Tech lead",
    image: "/projects/marketplace.svg",
  },
  {
    id: "internal-copilot",
    slug: "internal-copilot",
    title: "Внутренний copilot для аналитиков",
    summary: "LLM пишет SQL по запросу на русском и объясняет результат.",
    description:
      "Schema-aware text-to-SQL агент. Безопасный sandbox для запросов, кэш на повторных вопросах, аудит-лог. Сократил время на типовые отчёты с часов до минут.",
    stack: ["TypeScript", "Anthropic SDK", "Postgres", "Redis"],
    category: "ai",
    year: 2025,
    role: "Solo разработчик",
    image: "/projects/copilot.svg",
  },
  {
    id: "studio-landing",
    slug: "studio-landing",
    title: "Лендинг продакшен-студии",
    summary: "Сложные анимации без ущерба Lighthouse и a11y.",
    description:
      "Next.js + Framer Motion + видео-фоны. Переход 95+ во всех метриках Lighthouse, индексация в Яндексе и Google за неделю. CMS на TS-файлах, без админки — клиент сам правит контент через PR.",
    stack: ["Next.js", "Framer Motion", "Tailwind"],
    category: "web",
    year: 2024,
    role: "Разработка, анимации",
    image: "/projects/studio.svg",
  },
];

export function findProjects(opts: {
  category?: Project["category"];
  stack?: string;
  limit?: number;
}): Project[] {
  let result = projects;
  if (opts.category) {
    result = result.filter((p) => p.category === opts.category);
  }
  if (opts.stack) {
    const needle = opts.stack.toLowerCase();
    result = result.filter((p) =>
      p.stack.some((s) => s.toLowerCase().includes(needle)),
    );
  }
  if (opts.limit) {
    result = result.slice(0, opts.limit);
  }
  return result;
}
