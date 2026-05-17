"use client";

import { motion } from "motion/react";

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
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mb-3 font-mono text-[10px] uppercase tracking-[0.32em] text-white/55 md:text-xs"
          >
            02 — Избранные проекты
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.2, 0.6, 0.2, 1] }}
            className="font-display text-4xl text-white md:text-7xl"
            style={{ letterSpacing: "-0.02em" }}
          >
            Что я делаю{" "}
            <em className="accent-warm not-italic">в&nbsp;проде.</em>
          </motion.h2>
        </div>
        <a
          href="#all-projects"
          className="hidden text-sm text-white/55 transition-colors hover:text-white md:block"
        >
          Все проекты →
        </a>
      </div>

      <ul className="divide-y divide-white/10 overflow-x-clip">
        {PROJECTS.map((p, i) => (
          <motion.li
            key={p.title}
            initial={{ opacity: 0, x: i % 2 === 0 ? -80 : 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.2, 0.6, 0.2, 1] }}
          >
            <a
              href="#"
              className="project-card group grid grid-cols-12 items-start gap-6 border border-transparent px-4 py-10 md:px-6 md:py-12"
            >
              <span className="col-span-2 font-mono text-xs text-white/40 md:text-sm">
                {p.year}
              </span>
              <div className="col-span-10 md:col-span-7">
                <h3
                  className="font-display text-3xl text-white md:text-5xl"
                  style={{ letterSpacing: "-0.02em" }}
                >
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-white/55">{p.role}</p>
                <p className="mt-5 max-w-prose text-base leading-relaxed text-white/75">
                  {p.description}
                </p>
              </div>
              <div className="col-span-12 mt-4 flex flex-wrap gap-2 md:col-span-3 md:mt-0 md:justify-end">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/75"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </a>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
