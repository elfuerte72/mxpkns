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

  const videoY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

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
    </section>
  );
}
