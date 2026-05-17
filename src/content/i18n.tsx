export type Locale = "ru" | "en";

export const LOCALES: Locale[] = ["ru", "en"];

type Dict = {
  hero: {
    name: string;
    role: string;
    slogan: string;
    subtitle: string;
  };
  manifesto: {
    marker: string;
    text: (parts: { accent: (s: string) => React.ReactNode }) => React.ReactNode;
    stats: { value: string; label: string }[];
  };
  cinematic: {
    line: string[]; // words
  };
  projects: {
    marker: string;
    title: (parts: { accent: (s: string) => React.ReactNode }) => React.ReactNode;
    seeAll: string;
    items: {
      year: string;
      title: string;
      role: string;
      description: string;
      stack: string[];
    }[];
  };
  services: {
    marker: string;
    title: (parts: { accent: (s: string) => React.ReactNode }) => React.ReactNode;
    items: {
      title: string;
      description: string;
      from: string;
      delivery: string;
    }[];
  };
  contact: {
    marker: string;
    title: (parts: { accent: (s: string) => React.ReactNode }) => React.ReactNode;
    sub: string;
    telegramLabel: string;
    emailLabel: string;
    footerLeft: string;
    footerRight: string;
  };
};

export const dict: Record<Locale, Dict> = {
  ru: {
    hero: {
      name: "Макс Пенькин",
      role: "AI-инженер · B2B-автоматизации",
      slogan: "AI агенты и автоматизация",
      subtitle: "Здесь начинается ваш цифровой отдел",
    },
    manifesto: {
      marker: "01 — Манифест",
      text: ({ accent }) => (
        <>
          AI — это не магия и не революция.{" "}
          {accent("Это сотрудник, который не спит.")} Я делаю так, чтобы он
          работал на вас тихо и предсказуемо.
        </>
      ),
      stats: [
        { value: "3 года", label: "в коммерческой разработке" },
        { value: "9", label: "взаимосвязанных n8n-воркфлоу в проде" },
        { value: "B2B", label: "строительство, логистика, грузоперевозки" },
      ],
    },
    cinematic: {
      line: ["Они", "работают", "тихо.", "Пока", "вы", "спите."],
    },
    projects: {
      marker: "02 — Избранные проекты",
      title: ({ accent }) => <>Что я делаю {accent("в проде.")}</>,
      seeAll: "Все проекты →",
      items: [
        {
          year: "2024 →",
          title: "AIbromotion",
          role: "Совладелец, AI-инженер",
          description:
            "B2B-агентство: AI-агенты для крупного бизнеса — строительство, грузоперевозки, логистика. Не «коробки», а кастомные системы под процессы клиента.",
          stack: ["Python", "LangGraph", "Claude API", "RAG", "VPS"],
        },
        {
          year: "2024",
          title: "Aiski",
          role: "AI-инженер",
          description:
            "Переход с low-code (n8n) на полноценный стек. Оркестрация агентов через LangGraph, мульти-tenant, прод на собственной инфре.",
          stack: ["Python", "TypeScript", "FastAPI", "PostgreSQL"],
        },
        {
          year: "2023",
          title: "Telegram fit-bot",
          role: "Сольный проект",
          description:
            "Бот для фитнеса (RU/EN/AR, КБЖУ, Stripe + Ziina). 400+ пользователей. Спроектирован «изнутри» как бывший тренер.",
          stack: ["Python", "Telegram Bot API", "Stripe", "Supabase"],
        },
      ],
    },
    services: {
      marker: "03 — Услуги и прайс",
      title: ({ accent }) => <>Что можно {accent("заказать.")}</>,
      items: [
        {
          title: "AI-агент под задачу",
          description:
            "Полный цикл: спека → прототип → прод на вашей инфре. Claude или OpenAI, tool-use, RAG, человеко-в-цикле там, где нужно.",
          from: "от 250 000 ₽",
          delivery: "3–5 недель",
        },
        {
          title: "Telegram-бот / Mini App",
          description:
            "Бот с платежами, RAG-поиском, рассылками. Mini App с авторизацией через Telegram, своей админкой и аналитикой.",
          from: "от 150 000 ₽",
          delivery: "2–3 недели",
        },
        {
          title: "n8n-связка",
          description:
            "Сложная автоматизация (5–9 взаимосвязанных воркфлоу). Когда уже что-то есть, но «висит на одном человеке».",
          from: "от 80 000 ₽",
          delivery: "1–2 недели",
        },
        {
          title: "Консультация / аудит",
          description:
            "Час разговора + письменный отчёт: что стоит автоматизировать, во сколько обойдётся, какие подводные.",
          from: "15 000 ₽",
          delivery: "за 3 дня",
        },
      ],
    },
    contact: {
      marker: "04 — Если откликается",
      title: ({ accent }) => (
        <>
          Напишите. {accent("Расскажу, чем смогу помочь.")}
        </>
      ),
      sub: "Telegram — основной канал. Отвечаю в течение дня.",
      telegramLabel: "Telegram → @elfuerte72",
      emailLabel: "или почта → penkin.jr@gmail.com",
      footerLeft: "© {year} Макс Пенькин",
      footerRight: "Тюмень · удалённо",
    },
  },
  en: {
    hero: {
      name: "Max Penkin",
      role: "AI engineer · B2B automations",
      slogan: "AI agents & automation",
      subtitle: "Your digital department starts here",
    },
    manifesto: {
      marker: "01 — Manifesto",
      text: ({ accent }) => (
        <>
          AI isn&apos;t magic or revolution.{" "}
          {accent("It&apos;s just an employee who doesn&apos;t sleep.")} I
          build it so it works for you quietly and predictably.
        </>
      ),
      stats: [
        { value: "3 yrs", label: "shipping production software" },
        { value: "9", label: "interlinked n8n workflows in prod" },
        { value: "B2B", label: "construction, logistics, freight" },
      ],
    },
    cinematic: {
      line: ["They", "work", "quietly.", "While", "you", "sleep."],
    },
    projects: {
      marker: "02 — Selected projects",
      title: ({ accent }) => <>What I ship {accent("to prod.")}</>,
      seeAll: "All projects →",
      items: [
        {
          year: "2024 →",
          title: "AIbromotion",
          role: "Co-founder, AI engineer",
          description:
            "B2B agency: AI agents for large businesses — construction, freight, logistics. Custom systems built around the client's process, not off-the-shelf boxes.",
          stack: ["Python", "LangGraph", "Claude API", "RAG", "VPS"],
        },
        {
          year: "2024",
          title: "Aiski",
          role: "AI engineer",
          description:
            "Moved off low-code (n8n) onto a real stack. LangGraph agent orchestration, multi-tenant, deployed on our own infra.",
          stack: ["Python", "TypeScript", "FastAPI", "PostgreSQL"],
        },
        {
          year: "2023",
          title: "Telegram fit-bot",
          role: "Solo project",
          description:
            "Fitness bot (RU/EN/AR, macros, Stripe + Ziina). 400+ users. Designed from the inside as a former coach.",
          stack: ["Python", "Telegram Bot API", "Stripe", "Supabase"],
        },
      ],
    },
    services: {
      marker: "03 — Services & pricing",
      title: ({ accent }) => <>What you can {accent("commission.")}</>,
      items: [
        {
          title: "AI agent, scoped",
          description:
            "Full cycle: spec → prototype → prod on your infra. Claude or OpenAI, tool-use, RAG, human-in-the-loop where it matters.",
          from: "from $2,800",
          delivery: "3–5 weeks",
        },
        {
          title: "Telegram bot / Mini App",
          description:
            "Bot with payments, RAG search, broadcasts. Mini App with Telegram auth, admin panel, and analytics.",
          from: "from $1,700",
          delivery: "2–3 weeks",
        },
        {
          title: "n8n flow",
          description:
            "Heavy automation (5–9 interlinked workflows). When something already exists but \"lives on one person.\"",
          from: "from $900",
          delivery: "1–2 weeks",
        },
        {
          title: "Consult / audit",
          description:
            "One hour call + written report: what's worth automating, what it'll cost, what to watch for.",
          from: "$170",
          delivery: "3 days",
        },
      ],
    },
    contact: {
      marker: "04 — If it resonates",
      title: ({ accent }) => (
        <>
          Drop a line. {accent("I&apos;ll tell you what fits.")}
        </>
      ),
      sub: "Telegram is the main channel. I reply within the day.",
      telegramLabel: "Telegram → @elfuerte72",
      emailLabel: "or email → penkin.jr@gmail.com",
      footerLeft: "© {year} Max Penkin",
      footerRight: "Tyumen · remote",
    },
  },
};
