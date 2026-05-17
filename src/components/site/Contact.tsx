"use client";

import { motion } from "motion/react";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 py-32 text-center md:py-48"
    >
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-6 font-mono text-[10px] uppercase tracking-[0.32em] text-white/55 md:text-xs"
      >
        04 — Если откликается
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 60, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: [0.2, 0.6, 0.2, 1] }}
        className="font-display text-5xl leading-[1.05] text-white md:text-8xl"
        style={{ letterSpacing: "-0.03em" }}
      >
        Напишите.{" "}
        <em className="accent-warm not-italic">
          Расскажу,&nbsp;чем&nbsp;смогу&nbsp;помочь.
        </em>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="mt-8 max-w-xl text-base text-white/75 md:text-lg"
      >
        Telegram — основной канал. Отвечаю в течение дня.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:gap-5"
      >
        <a
          href="https://t.me/elfuerte72"
          target="_blank"
          rel="noreferrer"
          className="liquid-glass cursor-pointer rounded-full px-10 py-4 text-base text-white hover:scale-[1.03]"
        >
          Telegram → @elfuerte72
        </a>
        <a
          href="mailto:penkin.jr@gmail.com"
          className="text-sm text-white/70 transition-colors hover:text-white"
        >
          или почта → penkin.jr@gmail.com
        </a>
      </motion.div>

      <footer className="mt-32 flex w-full items-center justify-between border-t border-white/10 pt-6 text-xs text-white/45">
        <span>© {new Date().getFullYear()} Макс Пенькин</span>
        <span className="font-mono">Тюмень · удалённо</span>
      </footer>
    </section>
  );
}
