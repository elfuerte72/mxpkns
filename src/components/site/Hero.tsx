"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useLang } from "@/components/site/LangProvider";

const VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { t } = useLang();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const videoY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section
      ref={ref}
      className="relative isolate min-h-screen overflow-hidden"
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
            "linear-gradient(180deg, rgba(2,9,28,0.05) 0%, rgba(2,9,28,0.25) 70%, rgba(2,9,28,0.9) 100%)",
        }}
        aria-hidden
      />

      <motion.div
        style={{ opacity: textOpacity, y: textY }}
        className="absolute inset-x-0 bottom-0 z-10 px-6 pb-16 sm:px-10 sm:pb-20 md:px-16 md:pb-24"
      >
        <div className="max-w-3xl">
          <motion.h1
            initial={{ filter: "blur(22px)", opacity: 0 }}
            animate={{ filter: "blur(0px)", opacity: 1 }}
            transition={{ duration: 2.2, delay: 0.4, ease: EASE }}
            className="font-display text-xl font-medium uppercase leading-[1.05] tracking-[0.05em] text-white md:text-3xl [will-change:filter,opacity]"
          >
            {t.hero.slogan}
          </motion.h1>
          <motion.p
            initial={{ filter: "blur(14px)", opacity: 0 }}
            animate={{ filter: "blur(0px)", opacity: 0.7 }}
            transition={{ duration: 2.4, delay: 1.1, ease: EASE }}
            className="mt-4 font-serif text-xs italic leading-snug text-white md:text-sm [will-change:filter,opacity]"
          >
            {t.hero.subtitle}
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}
