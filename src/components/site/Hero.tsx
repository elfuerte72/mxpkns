"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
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
      if (e.key !== "Escape") return;
      setShowProjects(false);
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
          animate={{ opacity: showProjects ? 0.55 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-0 z-[3] bg-[#02091c]"
        />

        <motion.div
          initial={false}
          animate={{ opacity: showProjects ? 0 : 1 }}
          transition={{ duration: showProjects ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{
            visibility: showProjects ? "hidden" : "visible",
            pointerEvents: showProjects ? "none" : undefined,
            willChange: "opacity",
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
  const [activeIdx, setActiveIdx] = useState(0);
  const active = projects.items[activeIdx];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.32, ease: EASE_SOFT }}
      style={{ willChange: "opacity" }}
      className="absolute inset-0 z-30 flex flex-col"
    >
      <div className="relative z-10 flex h-full flex-col overflow-y-auto">
        <header className="flex items-center justify-between gap-4 px-6 pt-4 sm:px-10 sm:pt-5 md:px-16 md:pt-6">
          <motion.button
            type="button"
            onClick={onClose}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE_SOFT }}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-4 py-2 font-display text-[11px] uppercase tracking-[0.18em] text-white/85 backdrop-blur-md transition hover:border-white/70 hover:bg-white/10 hover:text-white"
          >
            {projects.back}
          </motion.button>
        </header>

        <div className="flex flex-1 items-start px-6 pb-10 pt-2 sm:px-10 sm:pb-12 sm:pt-3 md:px-16 md:pb-12 md:pt-4">
          <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14 lg:gap-20">
            <ProjectIndex
              items={projects.items}
              activeIdx={activeIdx}
              onHover={setActiveIdx}
            />
            <LiveFeedFrame project={active} index={activeIdx} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectIndex({
  items,
  activeIdx,
  onHover,
}: {
  items: Dict["projects"]["items"];
  activeIdx: number;
  onHover: (i: number) => void;
}) {
  return (
    <ul className="flex flex-col">
      {items.map((p, i) => {
        const active = i === activeIdx;
        return (
          <motion.li
            key={p.title}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.2 + i * 0.08,
              ease: EASE_SOFT,
            }}
            className="border-b border-white/[0.08] last:border-b-0"
          >
            <IndexRow
              project={p}
              active={active}
              onHover={() => onHover(i)}
            />
          </motion.li>
        );
      })}
    </ul>
  );
}

function IndexRow({
  project,
  active,
  onHover,
}: {
  project: Dict["projects"]["items"][number];
  active: boolean;
  onHover: () => void;
}) {
  const href = project.links?.[0]?.href;

  const content = (
    <>
      <span className="flex min-w-0 flex-col gap-1">
        <span
          className={`font-display text-[22px] font-medium uppercase leading-[1.05] tracking-[0.02em] transition-colors md:text-[28px] ${
            active
              ? "text-white"
              : "text-white/70 group-hover:text-white/95"
          }`}
        >
          {project.title}
        </span>
        <span
          className={`font-serif text-[12.5px] italic transition-colors md:text-[13.5px] ${
            active
              ? "text-white/75"
              : "text-white/45 group-hover:text-white/65"
          }`}
        >
          {project.role}
        </span>
      </span>

      <span
        className={`font-mono text-[11px] tracking-[0.18em] transition-colors ${
          active
            ? "text-white/80"
            : "text-white/40 group-hover:text-white/65"
        }`}
      >
        {project.year}
      </span>

      <span
        aria-hidden
        className="pointer-events-none absolute -left-1 top-1/2 h-px -translate-y-1/2 transition-[width] duration-500"
        style={{
          width: active ? "14px" : "0px",
          background: "rgba(220,235,255,0.95)",
          boxShadow: active
            ? "0 0 8px 1px rgba(150,195,250,0.55)"
            : "none",
        }}
      />
    </>
  );

  const className =
    "group relative grid w-full cursor-pointer grid-cols-[1fr_auto] items-baseline gap-4 py-5 text-left md:gap-6 md:py-6";

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={onHover}
        onFocus={onHover}
        className={`${className} no-underline`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onMouseEnter={onHover}
      onFocus={onHover}
      onClick={onHover}
      className={className}
    >
      {content}
    </button>
  );
}

const EASE_SOFT = [0.22, 1, 0.36, 1] as const;

function LiveFeedFrame({
  project,
  index,
}: {
  project: Dict["projects"]["items"][number];
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.25, ease: EASE_SOFT }}
      className="hidden md:block"
      style={{ willChange: "opacity, transform" }}
    >
      <div className="relative h-[120px] md:h-[140px] lg:h-[160px]">
        <AnimatePresence mode="wait">
          {project.image && (
            <motion.div
              key={`mark-${index}`}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.55, ease: EASE_SOFT }}
              className={`absolute inset-y-0 left-0 h-full ${
                project.image.aspect === "wide"
                  ? "aspect-[11/5]"
                  : "aspect-square"
              }`}
              style={{ willChange: "opacity, transform" }}
            >
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes="(min-width: 1024px) 360px, 280px"
                className="object-contain object-left"
                priority={index === 0}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.4, ease: EASE_SOFT }}
          className="mt-7 flex flex-col gap-3.5 md:mt-8"
        >
          <h3 className="m-0 font-display text-[36px] font-medium uppercase leading-[0.95] tracking-[0.02em] text-white md:text-[48px] lg:text-[56px]">
            {project.links && project.links.length > 0 ? (
              <a
                href={project.links[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block no-underline text-white transition-opacity duration-300 hover:opacity-80"
              >
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </h3>
          <p className="m-0 max-w-[42ch] font-serif text-[14px] italic text-white/70 md:text-[15.5px]">
            {project.role}
          </p>
          <p className="m-0 max-w-[58ch] font-display text-[12.5px] font-light uppercase leading-[1.55] tracking-[0.04em] text-white/70 md:text-[13px]">
            {project.description}
          </p>

          {project.details && project.details.length > 0 && (
            <ul className="mt-1 flex flex-col gap-2">
              {project.details.map((d, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.08 + i * 0.06,
                    ease: EASE_SOFT,
                  }}
                  className="m-0 flex max-w-[60ch] gap-3 font-display text-[11.5px] font-light uppercase leading-[1.5] tracking-[0.04em] text-white/55 md:text-[12px]"
                >
                  <span
                    aria-hidden
                    className="mt-[0.7em] block h-px w-3 shrink-0 bg-white/30"
                  />
                  <span>{d}</span>
                </motion.li>
              ))}
            </ul>
          )}

          {project.links && project.links.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {project.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-block font-display text-[12px] uppercase tracking-[0.16em] text-white/80 no-underline transition-colors duration-300 hover:text-white"
                >
                  {l.label}
                  <span
                    aria-hidden
                    className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-white/85 transition-transform duration-500 ease-out group-hover:scale-x-100"
                  />
                </a>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </motion.article>
  );
}


