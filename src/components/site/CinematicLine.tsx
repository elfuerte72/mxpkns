"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

const LINE = ["Они", "работают", "тихо.", "Пока", "вы", "спите."];

export function CinematicLine() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Сцена: блок «дышит» — масштаб от 0.85 → 1.0 → 1.05 → 1.0
  const scale = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.85, 1], [0.82, 1, 1.06, 1, 0.95]);
  // Лёгкое смещение глубины
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [60, 0, -40]);
  // Виньетка-фон проявляется в середине
  const bgOpacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="relative z-10 h-[260vh]">
      {/* Тёплое радиальное свечение — proxy «лунного света на цветах» */}
      <motion.div
        aria-hidden
        style={{ opacity: bgOpacity }}
        className="pointer-events-none sticky top-0 z-0 h-screen w-full"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 60%, rgba(255,208,137,0.18) 0%, rgba(249,180,208,0.07) 30%, transparent 65%)",
          }}
        />
      </motion.div>

      <div className="sticky top-0 -mt-[100vh] flex h-screen items-center justify-center px-6">
        <motion.p
          style={{ scale, y }}
          className="font-display text-5xl leading-[1.05] text-white sm:text-7xl md:text-8xl"
        >
          <span
            className="block text-center"
            style={{ letterSpacing: "-0.025em", maxWidth: "18ch", margin: "0 auto" }}
          >
            {LINE.map((w, i) => (
              <Word
                key={i}
                word={w}
                index={i}
                total={LINE.length}
                progress={scrollYProgress}
                accent={w === "тихо." || w === "спите."}
              />
            ))}
          </span>
        </motion.p>
      </div>
    </section>
  );
}

function Word({
  word,
  index,
  total,
  progress,
  accent,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  accent?: boolean;
}) {
  // Распределяем появление слов в диапазоне 0.15 → 0.65 от прогресса
  const span = 0.5 / total;
  const start = 0.15 + index * span;
  const end = start + span * 1.8;
  const opacity = useTransform(progress, [start, end], [0.06, 1]);
  const blur = useTransform(progress, [start, end], [10, 0]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);
  const wordY = useTransform(progress, [start, end], [18, 0]);

  return (
    <motion.span
      style={{ opacity, filter, y: wordY }}
      className={`mr-[0.28em] inline-block ${accent ? "italic accent-warm" : ""}`}
    >
      {word}
    </motion.span>
  );
}
