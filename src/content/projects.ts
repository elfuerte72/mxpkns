import type { Project } from "./types";

export const projects: Project[] = [
  {
    id: "aibromotion",
    slug: "aibromotion",
    title: "AIbromotion — B2B-агентство AI-агентов",
    summary:
      "Своё агентство (50% доли). AI-агенты и автоматизации под ключ для крупного бизнеса.",
    description:
      "Сооснователь и технический лид. Работаем с B2B: строительство, грузоперевозки, логистика. ~4 заказа со средним чеком ~100k ₽, гибридная модель — кастомная разработка плюс ежемесячная подписка на поддержку. Стек: Python, TypeScript, LangGraph, Claude API, n8n, PostgreSQL, Supabase, VPS + Dokploy.",
    stack: [
      "Python",
      "TypeScript",
      "LangGraph",
      "Claude API",
      "n8n",
      "PostgreSQL",
      "Supabase",
      "Dokploy",
    ],
    category: "ai",
    year: 2025,
    role: "Сооснователь, технический лид",
    url: "https://aibromotion.ru/",
    image: "/projects/aibromotion.svg",
  },
  {
    id: "fitness-bot",
    slug: "fitness-bot",
    title: "Telegram-бот для фитнес-тренера",
    summary:
      "Полнофункциональный фитнес-бот: КБЖУ, мультиязык, 6-дневная воронка, 400+ пользователей.",
    description:
      "Solo-проект для тренера Ивана Размазина. Мультиязычность RU/EN/AR, расчёт КБЖУ по формуле Миффлина-Сан-Жеора, 6-дневная продающая воронка, две платёжные интеграции (Stripe + Ziina), верификация подписок, Telegram Mini App CRM на TypeScript. Через бота прошло более 400 пользователей. Спроектирован «изнутри» — как бывший тренер и спортсмен.",
    stack: [
      "Python",
      "aiogram",
      "TypeScript",
      "Telegram Mini App",
      "Stripe",
      "Ziina",
      "Supabase",
      "PostgreSQL",
    ],
    category: "ai",
    year: 2025,
    role: "Solo-разработчик",
    url: "https://t.me/ivan_razmazin_bot",
    image: "/projects/fitness-bot.svg",
  },
  {
    id: "multi-agent-platform",
    slug: "multi-agent-platform",
    title: "Multi-agent AI Platform (NDA)",
    summary:
      "Мультиагентная система с долговременной памятью + 10 маркетинговых AI-инструментов.",
    description:
      "Под NDA — российский AI-стартап. Разработчик AI-части. 10 независимых маркетинговых инструментов как Python-модули (анализ ЦА, УТП, SWOT, анализ конкурентов, мультипостинг и др.) плюс единая мультиагентная система с долговременной памятью — генерирует видео, изображения, тексты, посты. Каждый инструмент — изолированный модуль со своей LangGraph-конфигурацией: каталог продуктов масштабируется без переписывания ядра.",
    stack: ["Python", "TypeScript", "Claude API", "LangGraph", "Supabase", "PostgreSQL"],
    category: "ai",
    year: 2025,
    role: "Разработчик AI-части",
    image: "/projects/multi-agent.svg",
  },
  {
    id: "openclaw",
    slug: "openclaw",
    title: "OpenClaw — корпоративный AI-ассистент (NDA)",
    summary:
      "Внутренний Telegram-ассистент команды AIbromotion с Notion MCP и cron-навыками.",
    description:
      "Внутренний инструмент AIbromotion. Solo-проект — от выбора платформы (Railway vs локальный vs VPS) до настройки Ubuntu, Docker и MCP-серверов. Telegram-интеграция, автоматические ежедневные брифинги и отчёты по задачам команды через Notion MCP, кастомные cron-навыки. Работаю с MCP-протоколом ещё до того, как он стал мейнстримом.",
    stack: [
      "Python",
      "Claude API",
      "MCP (Notion)",
      "Hostinger VPS",
      "Ubuntu",
      "Docker",
      "Dokploy",
      "cron",
    ],
    category: "ai",
    year: 2025,
    role: "Solo — архитектура, инфра, навыки",
    image: "/projects/openclaw.svg",
  },
  {
    id: "truck-holding",
    slug: "truck-holding",
    title: "Трак Холдинг — лендинг для грузоперевозчика",
    summary:
      "Лендинг с кириллическим доменом и хостингом внутри РФ — кейс на стыке фронтенда и DevOps.",
    description:
      "Solo. Продающий лендинг для российской компании по грузоперевозкам. Перенёс с Vercel на Amvera для скорости отклика внутри РФ. Настроил кириллический домен трак-холдинг.рф через Punycode на reg.ru. Next.js + TypeScript, оптимизация под российский трафик.",
    stack: ["Next.js", "TypeScript", "Vercel", "Amvera", "reg.ru (DNS)"],
    category: "web",
    year: 2025,
    role: "Solo — фронтенд, деплой, DNS",
    url: "https://xn----7sbabnj4cgcdoehydib.xn--p1ai/",
    image: "/projects/truck-holding.svg",
  },
  {
    id: "zerocoder-expert",
    slug: "zerocoder-expert",
    title: "Эксперт по n8n в Zerocoder",
    summary:
      "Приглашённый эксперт-практик: разбираю реальные продакшен-кейсы со студентами курса.",
    description:
      "Роль не преподавателя, а практика — школа привлекает меня для разбора реальных рабочих ситуаций, которые невозможно подготовить заранее: интеграции Telegram-ботов с Robokassa и ЮMoney, отладка webhook'ов, падающие Postgres-контейнеры в Dokploy, стратегии бэкапов, работа с NocoDB.",
    stack: [
      "n8n",
      "Telegram Bot API",
      "Robokassa",
      "ЮMoney",
      "Dokploy",
      "PostgreSQL",
      "NocoDB",
    ],
    category: "tool",
    year: 2025,
    role: "Эксперт-практик, ментор",
    image: "/projects/zerocoder.svg",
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
