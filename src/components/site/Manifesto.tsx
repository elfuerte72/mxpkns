"use client";

import { motion } from "motion/react";

const STATS = [
  { value: "3 года", label: "в коммерческой разработке" },
  { value: "9", label: "взаимосвязанных n8n-воркфлоу в проде" },
  { value: "B2B", label: "строительство, логистика, грузоперевозки" },
];

export function Manifesto() {
  return (
    <section className="relative z-10 mx-auto max-w-4xl px-6 py-32 md:py-48">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="mb-10 font-mono text-[10px] uppercase tracking-[0.32em] text-white/55 md:text-xs"
      >
        01 — Манифест
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: [0.2, 0.6, 0.2, 1] }}
        className="font-display text-3xl leading-[1.15] text-white sm:text-4xl md:text-6xl"
        style={{ letterSpacing: "-0.02em" }}
      >
        AI — это не магия и не революция.{" "}
        <em className="accent-warm not-italic">
          Это сотрудник, который не спит.
        </em>{" "}
        Я делаю так, чтобы он работал на вас тихо и предсказуемо.
      </motion.p>

      <div className="mt-16 grid gap-8 border-t border-white/10 pt-10 text-sm text-white/65 sm:grid-cols-3 md:text-base">
        {STATS.map((s, i) => (
          <motion.div
            key={s.value}
            initial={{ opacity: 0, y: 30, scale: 0.85 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.7,
              delay: i * 0.12,
              ease: [0.2, 0.6, 0.2, 1],
            }}
          >
            <p className="font-display text-4xl text-white md:text-5xl">
              {s.value}
            </p>
            <p className="mt-2">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
