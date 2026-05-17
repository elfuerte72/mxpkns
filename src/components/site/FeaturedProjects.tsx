type Project = {
  year: string;
  title: string;
  role: string;
  description: string;
  stack: string[];
};

const PROJECTS: Project[] = [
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
];

export function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="relative z-10 mx-auto max-w-6xl px-6 py-32 md:py-48"
    >
      <div className="mb-16 flex items-end justify-between border-b border-white/10 pb-6">
        <div>
          <p className="scroll-reveal mb-3 font-mono text-[10px] uppercase tracking-[0.32em] text-white/40 md:text-xs">
            02 — Избранные проекты
          </p>
          <h2
            className="header-rise font-display text-4xl text-white md:text-6xl"
            style={{ letterSpacing: "-0.02em" }}
          >
            Что я делаю в проде.
          </h2>
        </div>
        <a
          href="#all-projects"
          className="hidden text-sm text-white/55 transition-colors hover:text-white md:block"
        >
          Все проекты →
        </a>
      </div>

      <ul className="divide-y divide-white/10">
        {PROJECTS.map((p, i) => (
          <li
            key={p.title}
            className={i % 2 === 0 ? "slide-from-left" : "slide-from-right"}
          >
            <a
              href="#"
              className="project-card group grid grid-cols-12 items-start gap-6 border border-transparent px-4 py-10 md:px-6 md:py-12"
            >
              <span className="col-span-2 font-mono text-xs text-white/35 md:text-sm">
                {p.year}
              </span>
              <div className="col-span-10 md:col-span-7">
                <h3
                  className="font-display text-3xl text-white md:text-4xl"
                  style={{ letterSpacing: "-0.015em" }}
                >
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-white/45">{p.role}</p>
                <p className="mt-5 max-w-prose text-base leading-relaxed text-white/70">
                  {p.description}
                </p>
              </div>
              <div className="col-span-12 mt-4 flex flex-wrap gap-2 md:col-span-3 md:mt-0 md:justify-end">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/65"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
