import type { Service, ServiceId } from "./types";

export const services: Service[] = [
  {
    id: "landing",
    name: "Лендинг",
    description:
      "Одна-две страницы, сборка на Next.js, идеальный Lighthouse, готовность к индексации.",
    baseDays: { min: 5, max: 10 },
    basePriceRub: { min: 120_000, max: 250_000 },
    factors: [
      { id: "design", label: "Готовый дизайн (Figma)", multiplier: 0.85 },
      { id: "no-design", label: "Дизайн с нуля", multiplier: 1.4 },
      { id: "animations", label: "Сложные анимации", multiplier: 1.25 },
      { id: "i18n", label: "Мультиязык (RU+EN)", multiplier: 1.2 },
      { id: "cms", label: "Headless CMS", multiplier: 1.3 },
    ],
  },
  {
    id: "web-app",
    name: "Веб-приложение / MVP",
    description:
      "Полноценный продукт: авторизация, БД, биллинг, админка. От 3 до 8 недель.",
    baseDays: { min: 21, max: 56 },
    basePriceRub: { min: 450_000, max: 1_500_000 },
    factors: [
      { id: "auth", label: "OAuth / SSO", multiplier: 1.15 },
      { id: "billing", label: "Stripe / платёжная интеграция", multiplier: 1.25 },
      { id: "admin", label: "Админ-панель", multiplier: 1.3 },
      { id: "realtime", label: "Realtime / WebSocket", multiplier: 1.25 },
      { id: "mobile", label: "Адаптивный мобильный UX", multiplier: 1.1 },
    ],
  },
  {
    id: "ai-agent",
    name: "AI-агент / интеграция LLM",
    description:
      "Чат-бот, ассистент или агент с tool-use внутри вашего продукта. С evals и мониторингом.",
    baseDays: { min: 10, max: 30 },
    basePriceRub: { min: 250_000, max: 900_000 },
    factors: [
      { id: "tools", label: "Tool-use / работа с вашими API", multiplier: 1.3 },
      { id: "rag", label: "RAG по корпусу документов", multiplier: 1.35 },
      { id: "evals", label: "Evaluation pipeline", multiplier: 1.2 },
      { id: "ui", label: "Generative UI", multiplier: 1.25 },
      { id: "voice", label: "Голосовой ввод/вывод", multiplier: 1.4 },
    ],
  },
  {
    id: "consulting",
    name: "Консультация / аудит",
    description:
      "Разбор архитектуры, помощь с AI-стратегией, ревью кода. По часам или фикс-пакеты.",
    baseDays: { min: 1, max: 5 },
    basePriceRub: { min: 30_000, max: 200_000 },
    factors: [
      { id: "audit", label: "Полный аудит репозитория", multiplier: 1.5 },
      { id: "roadmap", label: "AI-roadmap на квартал", multiplier: 1.3 },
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
