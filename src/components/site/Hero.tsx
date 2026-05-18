"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useLang } from "@/components/site/LangProvider";
import type { ManifestoPlate } from "@/content/i18n";

const VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4";

const EASE = [0.16, 1, 0.3, 1] as const;

const PIN_HEIGHT = "500vh";

type FrameLayout = {
  outer: string;
  inner: string;
};

const PLATE_FRAMES: Array<{
  range: readonly [number, number];
  layout: FrameLayout;
}> = [
  {
    range: [0.2, 0.4],
    layout: {
      outer:
        "left-0 top-0 px-6 pt-[18vh] sm:px-10 md:px-16 md:pt-[16vh]",
      inner:
        "max-w-[30ch] md:max-w-[34ch] text-left items-start",
    },
  },
  {
    range: [0.44, 0.64],
    layout: {
      outer:
        "right-0 top-1/2 -translate-y-1/2 px-6 sm:px-10 md:px-16",
      inner:
        "max-w-[34ch] md:max-w-[40ch] text-right items-end ml-auto",
    },
  },
  {
    range: [0.68, 1.0],
    layout: {
      outer:
        "inset-0 flex items-center justify-center px-6 sm:px-10 md:px-16",
      inner:
        "max-w-[44ch] md:max-w-[52ch] text-center items-center mx-auto",
    },
  },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { t } = useLang();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const videoScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.18]);
  const dimOpacity = useTransform(
    scrollYProgress,
    [0, 0.16, 1],
    [0.2, 0.6, 0.7]
  );

  return (
    <section ref={ref} className="relative" style={{ height: PIN_HEIGHT }}>
      <div className="sticky top-0 isolate h-screen overflow-hidden">
        <motion.video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          style={{ scale: videoScale }}
          className="absolute inset-0 z-0 h-full w-full object-cover [transform-origin:center_center]"
          src={VIDEO_SRC}
        />
        <motion.div
          aria-hidden
          style={{ opacity: dimOpacity }}
          className="pointer-events-none absolute inset-0 z-[1] bg-[#02091c]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[2]"
          style={{
            background:
              "linear-gradient(180deg, rgba(2,9,28,0) 0%, rgba(2,9,28,0.15) 70%, rgba(2,9,28,0.55) 100%)",
          }}
        />

        <SloganFrame
          scrollYProgress={scrollYProgress}
          range={[0, 0.16]}
          slogan={t.hero.slogan}
          subtitle={t.hero.subtitle}
        />

        {t.manifesto.plates.map((plate, i) => (
          <PlateFrame
            key={i}
            scrollYProgress={scrollYProgress}
            range={PLATE_FRAMES[i].range}
            layout={PLATE_FRAMES[i].layout}
            plate={plate}
            isLast={i === t.manifesto.plates.length - 1}
          />
        ))}
      </div>
    </section>
  );
}

function SloganFrame({
  scrollYProgress,
  range,
  slogan,
  subtitle,
}: {
  scrollYProgress: MotionValue<number>;
  range: readonly [number, number];
  slogan: string;
  subtitle: string;
}) {
  const [a, b] = range;
  const opacity = useTransform(scrollYProgress, [a, b - 0.04, b], [1, 1, 0]);
  const blur = useTransform(scrollYProgress, [b - 0.04, b], [0, 10]);
  const filter = useTransform(blur, (v) => `blur(${v}px)`);
  const visibility = useTransform(opacity, (v) =>
    v < 0.01 ? "hidden" : "visible"
  );

  return (
    <motion.div
      style={{ opacity, filter, visibility, willChange: "filter, opacity" }}
      className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6 sm:px-10 md:px-16"
    >
      <div className="max-w-3xl text-center">
        <motion.h1
          initial={{ filter: "blur(22px)", opacity: 0 }}
          animate={{ filter: "blur(0px)", opacity: 1 }}
          transition={{ duration: 2.2, delay: 0.4, ease: EASE }}
          className="font-display text-2xl font-medium uppercase leading-[1.05] tracking-[0.05em] text-white md:text-5xl [will-change:filter,opacity] [text-shadow:0_2px_24px_rgba(2,9,28,0.6)]"
        >
          {slogan}
        </motion.h1>
        <motion.p
          initial={{ filter: "blur(14px)", opacity: 0 }}
          animate={{ filter: "blur(0px)", opacity: 0.9 }}
          transition={{ duration: 2.4, delay: 1.1, ease: EASE }}
          className="mt-5 font-serif text-sm italic leading-snug text-white md:text-base [will-change:filter,opacity] [text-shadow:0_1px_12px_rgba(2,9,28,0.7)]"
        >
          {subtitle}
        </motion.p>
      </div>
    </motion.div>
  );
}

function PlateFrame({
  scrollYProgress,
  range,
  layout,
  plate,
  isLast,
}: {
  scrollYProgress: MotionValue<number>;
  range: readonly [number, number];
  layout: FrameLayout;
  plate: ManifestoPlate;
  isLast: boolean;
}) {
  const [a, b] = range;
  const fade = 0.05;

  const opacity = useTransform(
    scrollYProgress,
    isLast ? [a, a + fade, 1] : [a, a + fade, b - fade, b],
    isLast ? [0, 1, 1] : [0, 1, 1, 0]
  );
  const blurIn = useTransform(scrollYProgress, [a, a + fade], [18, 0]);
  const blurOut = useTransform(
    scrollYProgress,
    isLast ? [a, a + fade] : [b - fade, b],
    isLast ? [0, 0] : [0, 10]
  );
  const filter = useTransform([blurIn, blurOut], (vals) => {
    const [i, o] = vals as [number, number];
    return `blur(${Math.max(i, o)}px)`;
  });
  const visibility = useTransform(opacity, (v) =>
    v < 0.01 ? "hidden" : "visible"
  );

  return (
    <motion.div
      style={{ opacity, filter, visibility, willChange: "filter, opacity" }}
      className={`pointer-events-none absolute z-10 ${layout.outer}`}
    >
      <div className={`flex flex-col gap-4 ${layout.inner}`}>
        <h2 className="m-0 font-display text-[20px] font-medium uppercase leading-[1.15] tracking-[0.04em] text-white text-pretty md:text-[30px] [&_b]:font-semibold [&_b]:not-italic [&_b]:text-white [&_em]:not-italic [&_em]:font-light [&_em]:text-white">
          {plate.headline}
        </h2>

        {plate.paragraphs.length > 0 && (
          <div className="flex flex-col gap-2.5">
            {plate.paragraphs.map((p, i) => (
              <p
                key={i}
                className="m-0 font-display text-[15px] font-light uppercase leading-[1.4] tracking-[0.05em] text-white/80 md:text-[17px]"
              >
                {p}
              </p>
            ))}
          </div>
        )}

        {plate.meta && (
          <div className="pointer-events-auto mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4 [&_a]:inline-flex [&_a]:items-center [&_a]:gap-2 [&_a]:rounded-full [&_a]:border [&_a]:border-white/30 [&_a]:bg-white/5 [&_a]:px-5 [&_a]:py-2.5 [&_a]:font-display [&_a]:text-[11px] [&_a]:uppercase [&_a]:tracking-[0.18em] [&_a]:text-white [&_a]:no-underline [&_a]:backdrop-blur-md [&_a]:transition [&_a:hover]:border-white/70 [&_a:hover]:bg-white/10">
            {plate.meta}
          </div>
        )}
      </div>
    </motion.div>
  );
}
