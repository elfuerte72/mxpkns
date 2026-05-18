"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useLang } from "@/components/site/LangProvider";
import type { ManifestoPlate } from "@/content/i18n";
import type { Dict } from "@/content/i18n";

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

  const [showProjects, setShowProjects] = useState(false);

  useEffect(() => {
    if (!showProjects) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [showProjects]);

  useEffect(() => {
    if (!showProjects) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowProjects(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showProjects]);

  const handleMetaClick = (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const link = target.closest("a");
    if (link?.getAttribute("href") === "#projects") {
      e.preventDefault();
      setShowProjects(true);
    }
  };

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
        <motion.div
          aria-hidden
          animate={{ opacity: showProjects ? 0.5 : 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-0 z-[3] bg-[#02091c]"
        />

        <motion.div
          initial={false}
          animate={{
            opacity: showProjects ? 0 : 1,
            filter: showProjects ? "blur(18px)" : "blur(0px)",
            scale: showProjects ? 0.985 : 1,
          }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            willChange: "filter, opacity, transform",
            transformOrigin: "center",
            pointerEvents: showProjects ? "none" : undefined,
            visibility: "visible",
          }}
          className="absolute inset-0 z-10"
        >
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
              onMetaClick={handleMetaClick}
            />
          ))}
        </motion.div>

        <AnimatePresence>
          {showProjects && (
            <ProjectsView
              key="projects"
              projects={t.projects}
              onClose={() => setShowProjects(false)}
            />
          )}
        </AnimatePresence>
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
  onMetaClick,
}: {
  scrollYProgress: MotionValue<number>;
  range: readonly [number, number];
  layout: FrameLayout;
  plate: ManifestoPlate;
  isLast: boolean;
  onMetaClick?: (e: MouseEvent<HTMLDivElement>) => void;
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
          <div
            onClick={onMetaClick}
            className="pointer-events-auto mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4 [&_a]:inline-flex [&_a]:items-center [&_a]:gap-2 [&_a]:rounded-full [&_a]:border [&_a]:border-white/30 [&_a]:bg-white/5 [&_a]:px-5 [&_a]:py-2.5 [&_a]:font-display [&_a]:text-[11px] [&_a]:uppercase [&_a]:tracking-[0.18em] [&_a]:text-white [&_a]:no-underline [&_a]:backdrop-blur-md [&_a]:transition [&_a:hover]:border-white/70 [&_a:hover]:bg-white/10"
          >
            {plate.meta}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function ProjectsView({
  projects,
  onClose,
}: {
  projects: Dict["projects"];
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(18px)", scale: 1.015 }}
      animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
      exit={{ opacity: 0, filter: "blur(18px)", scale: 1.015 }}
      transition={{
        duration: 0.6,
        delay: 0.25,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        willChange: "filter, opacity, transform",
        transformOrigin: "center",
      }}
      className="absolute inset-0 z-30 flex flex-col"
    >
      <div className="relative z-10 flex h-full flex-col overflow-y-auto">
        <header className="flex items-center justify-start px-6 pt-6 sm:px-10 sm:pt-8 md:px-16 md:pt-10">
          <motion.button
            type="button"
            onClick={onClose}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-4 py-2 font-display text-[11px] uppercase tracking-[0.18em] text-white/85 backdrop-blur-md transition hover:border-white/70 hover:bg-white/10 hover:text-white"
          >
            {projects.back}
          </motion.button>
        </header>

        <div className="flex flex-1 items-start justify-center px-6 py-10 sm:px-10 sm:py-12 md:px-16 md:py-12">
          <div className="grid w-full max-w-5xl gap-5 sm:gap-6 md:grid-cols-3">
            {projects.items.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

const EASE_SOFT = [0.22, 1, 0.36, 1] as const;
const EASE_SNAP = [0.34, 1.56, 0.64, 1] as const;

function ProjectCard({
  project,
  index,
}: {
  project: Dict["projects"]["items"][number];
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const hasDetails = (project.details?.length ?? 0) > 0;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 32, scale: 0.95, filter: "blur(14px)" }}
      animate={{
        opacity: 1,
        y: 0,
        scale: expanded ? 1.012 : 1,
        filter: "blur(0px)",
      }}
      exit={{ opacity: 0, y: 14, scale: 0.97, filter: "blur(10px)" }}
      transition={{
        layout: { duration: 0.7, ease: EASE_SOFT },
        opacity: { duration: 0.85, delay: 0.08 + index * 0.12, ease: EASE_SOFT },
        y: { duration: 0.85, delay: 0.08 + index * 0.12, ease: EASE_SOFT },
        scale: { duration: 0.55, ease: EASE_SOFT },
        filter: { duration: 0.85, delay: 0.08 + index * 0.12, ease: EASE_SOFT },
      }}
      whileHover={{ y: -3, transition: { duration: 0.35, ease: EASE_SOFT } }}
      onClick={() => hasDetails && setExpanded((v) => !v)}
      aria-expanded={expanded}
      className={`liquid-glass relative flex h-full min-h-[260px] flex-col rounded-2xl p-5 md:p-6 transition-[border-color,background-color] duration-500 md:min-h-[280px] ${
        hasDetails ? "cursor-pointer" : ""
      } ${expanded ? "shadow-[0_24px_60px_-32px_rgba(0,0,0,0.6)]" : ""}`}
    >
      <motion.div layout="position" className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="font-display text-[10px] uppercase tracking-[0.22em] text-white/55">
            {project.year}
          </div>
          <h3 className="mt-2.5 font-display text-[20px] font-medium uppercase leading-[1.1] tracking-[0.03em] text-white md:text-[22px]">
            {project.title}
          </h3>
          <p className="mt-1.5 font-serif text-[12.5px] italic text-white/70">
            {project.role}
          </p>
        </div>
        {hasDetails && (
          <motion.span
            aria-hidden
            animate={{
              rotate: expanded ? 180 : 0,
              backgroundColor: expanded
                ? "rgba(255,255,255,0.14)"
                : "rgba(255,255,255,0.05)",
              borderColor: expanded
                ? "rgba(255,255,255,0.55)"
                : "rgba(255,255,255,0.25)",
            }}
            transition={{
              rotate: { duration: 0.7, ease: EASE_SNAP },
              backgroundColor: { duration: 0.5, ease: EASE_SOFT },
              borderColor: { duration: 0.5, ease: EASE_SOFT },
            }}
            className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-display text-[12px] text-white/85 backdrop-blur-md"
          >
            ↓
          </motion.span>
        )}
      </motion.div>

      <motion.p
        layout="position"
        className="mt-4 font-display text-[13px] font-light uppercase leading-[1.45] tracking-[0.04em] text-white/85 md:text-[13.5px]"
      >
        {project.description}
      </motion.p>

      <AnimatePresence initial={false}>
        {expanded && hasDetails && (
          <motion.div
            key="details"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{
              height: { duration: 0.75, ease: EASE_SOFT },
              opacity: { duration: 0.5, ease: EASE_SOFT },
            }}
            className="overflow-hidden"
          >
            <motion.div
              initial={{ opacity: 0, scaleX: 0.3 }}
              animate={{ opacity: 1, scaleX: 1 }}
              exit={{ opacity: 0, scaleX: 0.3 }}
              transition={{ duration: 0.55, ease: EASE_SOFT }}
              style={{ transformOrigin: "left" }}
              className="mt-5 h-px bg-gradient-to-r from-white/30 via-white/15 to-transparent"
            />

            <div className="mt-5 flex flex-col gap-3">
              {project.details!.map((d, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: 6, filter: "blur(4px)" }}
                  transition={{
                    duration: 0.7,
                    delay: 0.18 + i * 0.09,
                    ease: EASE_SOFT,
                  }}
                  className="m-0 font-display text-[12.5px] font-light uppercase leading-[1.5] tracking-[0.04em] text-white/80 md:text-[13px]"
                >
                  {d}
                </motion.p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {project.links && project.links.length > 0 && (
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="links"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{
                height: { duration: 0.55, ease: EASE_SOFT },
                opacity: { duration: 0.45, ease: EASE_SOFT },
              }}
              className="mt-auto overflow-hidden"
            >
              <motion.div
                initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: 6, filter: "blur(4px)" }}
                transition={{
                  duration: 0.65,
                  delay: 0.2 + (project.details?.length ?? 0) * 0.07,
                  ease: EASE_SOFT,
                }}
                className="flex flex-wrap gap-2.5 pt-6"
              >
                {project.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-4 py-2 font-display text-[11px] uppercase tracking-[0.16em] text-white/90 no-underline backdrop-blur-md transition hover:border-white/70 hover:bg-white/10 hover:text-white"
                  >
                    {l.label}
                  </a>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </motion.article>
  );
}
