"use client";

import { motion } from "motion/react";

type Service = {
  title: string;
  description: string;
  from: string;
  delivery: string;
};

const SERVICES: Service[] = [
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
];

export function Services() {
  return (
    <section
      id="services"
      className="relative z-10 mx-auto max-w-6xl px-6 py-32 md:py-48"
    >
      <div className="mb-16 border-b border-white/10 pb-6">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-3 font-mono text-[10px] uppercase tracking-[0.32em] text-white/55 md:text-xs"
        >
          03 — Услуги и прайс
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.2, 0.6, 0.2, 1] }}
          className="font-display text-4xl text-white md:text-7xl"
          style={{ letterSpacing: "-0.02em" }}
        >
          Что можно{" "}
          <em className="accent-warm not-italic">заказать.</em>
        </motion.h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {SERVICES.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.7,
              delay: (i % 2) * 0.08 + Math.floor(i / 2) * 0.15,
              ease: [0.2, 0.6, 0.2, 1],
            }}
            className="project-card rounded-2xl border border-white/15 bg-white/[0.02] p-8"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3
                className="font-display text-2xl text-white md:text-3xl"
                style={{ letterSpacing: "-0.015em" }}
              >
                {s.title}
              </h3>
              <span className="whitespace-nowrap font-mono text-xs text-white/65">
                {s.delivery}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/75 md:text-base">
              {s.description}
            </p>
            <p className="mt-6 font-display text-2xl text-white">{s.from}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
