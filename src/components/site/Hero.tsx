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

  const ctaY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const ctaOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.6, 0]);
  const videoY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-screen flex-col items-center justify-end overflow-hidden px-6 pb-20 md:pb-28"
    >
      <motion.video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        style={{ y: videoY, scale: videoScale }}
        className="absolute left-1/2 top-1/2 z-0 h-[102%] w-[102%] -translate-x-1/2 -translate-y-1/2 object-cover"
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

      <motion.a
        href="#projects"
        style={{ y: ctaY, opacity: ctaOpacity }}
        className="liquid-glass animate-fade-rise-3 relative z-10 cursor-pointer rounded-full px-7 py-2.5 text-sm text-white hover:scale-[1.03]"
      >
        Посмотреть проекты
      </motion.a>
    </section>
  );
}
