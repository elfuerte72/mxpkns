import type { Bio } from "./types";

export const bio: Bio = {
  name: "Макс",
  title: "AI-инженер · Fullstack-разработчик",
  location: "Тюмень (удалённо)",
  summary:
    "Строю AI-агенты и B2B-автоматизации на Python/TypeScript. От идеи до продакшена на VPS.",
  longBio:
    "Три года в коммерческой разработке. Путь — Union → ViceKeeper → Aiski. Начинал как senior по n8n (доходил до связок из 9 взаимосвязанных воркфлоу), на Aiski перешёл с low-code на полноценный стек: Python на бэке, TypeScript на фронте, LangGraph для оркестрации агентов. Сейчас совладелец B2B-агентства AIbromotion (50% доли) — строим AI-системы под крупный бизнес: строительство, грузоперевозки, логистика. Параллельно — приглашённый эксперт по n8n в школе Zerocoder. До IT — профессиональный бодибилдинг, вице-чемпион России. Дисциплина и привычка декомпозировать большие цели на конкретные шаги переехали в работу один в один.",
  yearsExperience: 3,
  skills: [
    {
      group: "AI",
      items: [
        "Claude API",
        "LangGraph",
        "RAG (pgvector)",
        "tool-use агенты",
        "MCP",
        "Vercel AI SDK",
      ],
    },
    {
      group: "Backend",
      items: ["Python", "FastAPI", "TypeScript", "Node.js", "PostgreSQL", "Supabase"],
    },
    {
      group: "Frontend",
      items: ["TypeScript", "Next.js", "React", "Tailwind", "Telegram Mini App"],
    },
    {
      group: "Инфра",
      items: [
        "VPS + Dokploy",
        "Docker",
        "Ubuntu",
        "Vercel",
        "Railway",
        "DNS / Punycode",
      ],
    },
    {
      group: "Автоматизации",
      items: ["n8n", "Telegram Bot API", "Stripe", "Robokassa", "ЮMoney", "Ziina"],
    },
  ],
  highlights: [
    "Совладелец B2B-агентства AIbromotion (50% доли) — продаём кастомные AI-агенты крупному бизнесу, не «коробки»",
    "Приглашённый эксперт по n8n в школе Zerocoder — разбираю реальные продакшен-кейсы со студентами",
    "Свой Telegram-бот для фитнеса (RU/EN/AR, КБЖУ, Stripe + Ziina) — 400+ пользователей, спроектирован «изнутри» как бывший тренер",
    "Работаю как AI-оркестратор: пишу спеку, режу на подзадачи, запускаю до 10 саб-агентов параллельно — feature-ветки, ревью, мерж",
  ],
};
