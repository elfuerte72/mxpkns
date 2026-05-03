import type { Service, ServiceId } from "./types";

export const services: Service[] = [
  {
    id: "landing",
    name: "Лендинг",
    description:
      "Продающая страница на Next.js + TypeScript. Адаптив, базовое SEO, форма заявки в Telegram/CRM, деплой на любой хостинг (РФ или зарубеж). 5–14 дней.",
    baseDays: { min: 5, max: 14 },
    basePriceRub: { min: 45_000, max: 150_000 },
    factors: [
      { id: "design", label: "Кастомный дизайн с нуля", multiplier: 1.4 },
      { id: "animations", label: "Сложные анимации (Framer Motion)", multiplier: 1.25 },
      { id: "i18n", label: "Мультиязычность (за язык)", multiplier: 1.2 },
      { id: "cms", label: "CMS-админка для самостоятельного редактирования", multiplier: 1.3 },
      { id: "cyrillic", label: "Кириллический домен (Punycode)", multiplier: 1.07 },
      { id: "integrations", label: "Интеграция с платёжкой / CRM", multiplier: 1.2 },
    ],
  },
  {
    id: "web-app",
    name: "Веб-приложение / MVP",
    description:
      "Кастомный продукт: бэк (Python/FastAPI или Node/TS), Next.js, Postgres/Supabase, авторизация, деплой на VPS + Dokploy. 3–8 недель.",
    baseDays: { min: 21, max: 56 },
    basePriceRub: { min: 85_000, max: 500_000 },
    factors: [
      { id: "payments", label: "Платёжная интеграция (Stripe / ЮKassa / Robokassa / Ziina)", multiplier: 1.2 },
      { id: "tg-mini-app", label: "Telegram Mini App", multiplier: 1.3 },
      { id: "admin", label: "Админ-панель", multiplier: 1.3 },
      { id: "media", label: "Загрузка и обработка файлов/медиа", multiplier: 1.2 },
      { id: "design", label: "Дизайн с нуля (нет макетов)", multiplier: 1.3 },
      { id: "roles", label: "Несколько ролей пользователей", multiplier: 1.25 },
    ],
  },
  {
    id: "ai-agent",
    name: "AI-агент / интеграция LLM",
    description:
      "Чат-бот, ассистент или мультиагентная система с tool-use, памятью и RAG. Claude API (предпочтительно) или OpenAI, LangGraph, MCP. 2–8 недель.",
    baseDays: { min: 14, max: 56 },
    basePriceRub: { min: 100_000, max: 600_000 },
    factors: [
      { id: "rag", label: "RAG-пайплайн (эмбеддинги, чанкинг, ре-ранкинг)", multiplier: 1.4 },
      { id: "tools", label: "Tool-use (внешние API, БД, MCP-серверы)", multiplier: 1.3 },
      { id: "multi-agent", label: "Мультиагентная архитектура (LangGraph)", multiplier: 1.5 },
      { id: "memory", label: "Долговременная память между сессиями", multiplier: 1.25 },
      { id: "voice", label: "Голосовой канал (распознавание + синтез)", multiplier: 1.35 },
      { id: "evals", label: "Evals — автотесты качества ответов", multiplier: 1.2 },
      { id: "ui", label: "Generative UI", multiplier: 1.25 },
    ],
  },
  {
    id: "consulting",
    name: "Консультация / аудит",
    description:
      "Часовая консультация по стеку, архитектуре, AI-стратегии — или письменный аудит с рекомендациями и дорожной картой.",
    baseDays: { min: 1, max: 5 },
    basePriceRub: { min: 5_000, max: 50_000 },
    factors: [
      { id: "audit", label: "Технический аудит (3–5 часов + отчёт)", multiplier: 5 },
      { id: "roadmap", label: "Аудит + дорожная карта на 3–6 месяцев", multiplier: 10 },
    ],
  },
];

export function findService(id: ServiceId): Service | undefined {
  return services.find((s) => s.id === id);
}

export function estimatePrice(opts: {
  serviceId: ServiceId;
  factorIds: string[];
}): {
  service: Service;
  minRub: number;
  maxRub: number;
  daysMin: number;
  daysMax: number;
  appliedFactors: { label: string; multiplier: number }[];
} | null {
  const service = findService(opts.serviceId);
  if (!service) return null;
  const applied = service.factors.filter((f) => opts.factorIds.includes(f.id));
  const totalMultiplier = applied.reduce(
    (acc, f) => acc * f.multiplier,
    1,
  );
  return {
    service,
    minRub: Math.round((service.basePriceRub.min * totalMultiplier) / 1000) * 1000,
    maxRub: Math.round((service.basePriceRub.max * totalMultiplier) / 1000) * 1000,
    daysMin: Math.ceil(service.baseDays.min * totalMultiplier),
    daysMax: Math.ceil(service.baseDays.max * totalMultiplier),
    appliedFactors: applied.map((f) => ({ label: f.label, multiplier: f.multiplier })),
  };
}
