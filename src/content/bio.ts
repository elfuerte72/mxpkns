import type { Bio } from "./types";

export const bio: Bio = {
  name: "Пенкин",
  title: "Fullstack-разработчик · AI-инженер",
  location: "Москва",
  summary:
    "Делаю веб-продукты на TypeScript с AI внутри. От идеи и MVP до продакшена.",
  longBio:
    "Пять лет в продуктовой разработке. Последний год занимаюсь интеграцией LLM в реальные продукты — от чат-ботов поддержки до агентов, которые автоматизируют внутренние процессы. Люблю короткие итерации, чистый TypeScript и понятные интерфейсы.",
  yearsExperience: 5,
  skills: [
    {
      group: "Frontend",
      items: ["TypeScript", "React", "Next.js", "Tailwind", "shadcn/ui"],
    },
    {
      group: "Backend",
      items: ["Node.js", "Hono", "Postgres", "Redis", "tRPC"],
    },
    {
      group: "AI",
      items: ["Anthropic SDK", "Vercel AI SDK", "tool-use агенты", "RAG", "evaluations"],
    },
    {
      group: "Инфра",
      items: ["Vercel", "Upstash", "Docker", "GitHub Actions"],
    },
  ],
  highlights: [
    "Запустил 10+ продуктов под ключ — от лендинга до b2b-SaaS",
    "Строю production-AI-агентов с tool-use и memory",
    "Проектирую UX так, что нетехнические пользователи разбираются без инструкции",
  ],
};
