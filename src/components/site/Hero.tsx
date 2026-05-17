"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Текст уплывает вверх и блюрится при скролле
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5, 0.9], [1, 0.6, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const contentBlur = useTransform(scrollYProgress, [0, 1], [0, 8]);
  const filter = useTransform(contentBlur, (b) => `blur(${b}px)`);
  // Видео уезжает чуть медленнее (parallax depth)
  const videoY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[calc(100vh-96px)] flex-col items-center justify-center overflow-hidden px-6 pb-32 pt-16 text-center md:pt-24"
    >
      <motion.video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        style={{ y: videoY, scale: videoScale }}
        className="absolute inset-0 z-0 h-full w-full object-cover"
        src={VIDEO_SRC}
      />
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(2,9,28,0.25) 0%, rgba(2,9,28,0.45) 55%, rgba(2,9,28,0.95) 100%)",
        }}
        aria-hidden
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity, scale: contentScale, filter }}
        className="relative z-10 flex flex-col items-center"
      >
        <p className="animate-fade-rise mb-8 font-mono text-[10px] uppercase tracking-[0.32em] text-white/70 md:text-xs">
          AI-инженер · Тюмень · удалённо
        </p>

        <h1
          className="animate-fade-rise-1 font-display text-5xl leading-[0.95] tracking-tight text-white sm:text-7xl md:text-[8.5rem]"
          style={{ letterSpacing: "-0.03em", maxWidth: "14ch" }}
        >
          Тихие сотрудники{" "}
          <em className="accent-warm not-italic">для&nbsp;вашего&nbsp;бизнеса.</em>
        </h1>

        <p className="animate-fade-rise-2 mt-10 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
          Строю AI-агентов на Python и LangGraph. Они разбирают почту,
          сортируют лиды и пишут первые ответы, пока вы спите.
        </p>

        <div className="animate-fade-rise-3 mt-12 flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
          <a
            href="#projects"
            className="liquid-glass cursor-pointer rounded-full px-10 py-4 text-base text-white hover:scale-[1.03]"
          >
            Посмотреть проекты
          </a>
          <a
            href="#services"
            className="text-sm text-white/70 transition-colors hover:text-white"
          >
            или прайс на услуги →
          </a>
        </div>
      </motion.div>

      <div className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-white/55">
        ↓ листайте дальше
      </div>
    </section>
  );
}
