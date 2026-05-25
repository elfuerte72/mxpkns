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
  const [showContact, setShowContact] = useState(false);
  const overlayOpen = showProjects || showContact;

  useEffect(() => {
    if (!overlayOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [overlayOpen]);

  useEffect(() => {
    if (!overlayOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setShowProjects(false);
      setShowContact(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [overlayOpen]);

  useEffect(() => {
    const onOpen = () => {
      setShowContact(false);
      setShowProjects(true);
    };
    window.addEventListener("mxpkns:open-projects", onOpen);
    return () => window.removeEventListener("mxpkns:open-projects", onOpen);
  }, []);

  const handleMetaClick = (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const link = target.closest("a");
    const href = link?.getAttribute("href");
    if (href === "#projects") {
      e.preventDefault();
      setShowProjects(true);
    } else if (href === "#contact") {
      e.preventDefault();
      setShowContact(true);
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
          animate={{ opacity: overlayOpen ? 0.55 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-0 z-[3] bg-[#02091c]"
        />

        <motion.div
          initial={false}
          animate={{ opacity: overlayOpen ? 0 : 1 }}
          transition={{ duration: overlayOpen ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{
            visibility: overlayOpen ? "hidden" : "visible",
            pointerEvents: overlayOpen ? "none" : undefined,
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
          {showContact && (
            <ContactView
              key="contact"
              contact={t.contact}
              socials={t.socials}
              onClose={() => setShowContact(false)}
            />
          )}
        </AnimatePresence>

        <SocialDock socials={t.socials} hidden={overlayOpen} />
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
            className="pointer-events-auto mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:gap-x-10 [&_a]:relative [&_a]:inline-block [&_a]:font-display [&_a]:text-[12px] [&_a]:uppercase [&_a]:tracking-[0.18em] [&_a]:text-white/80 [&_a]:no-underline [&_a]:transition-colors [&_a]:duration-300 [&_a:hover]:text-white [&_a]:after:absolute [&_a]:after:-bottom-1 [&_a]:after:left-0 [&_a]:after:h-px [&_a]:after:w-full [&_a]:after:origin-left [&_a]:after:scale-x-0 [&_a]:after:bg-white/85 [&_a]:after:transition-transform [&_a]:after:duration-500 [&_a]:after:ease-out [&_a]:after:content-[''] [&_a:hover]:after:scale-x-100"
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
            className="group relative inline-block font-display text-[11px] uppercase tracking-[0.18em] text-white/80 transition-colors duration-300 hover:text-white"
          >
            {projects.back}
            <span
              aria-hidden
              className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-white/85 transition-transform duration-500 ease-out group-hover:scale-x-100"
            />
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
                  : project.image.aspect === "circle"
                    ? "aspect-square overflow-hidden rounded-full ring-1 ring-white/10"
                    : "aspect-square"
              }`}
              style={{ willChange: "opacity, transform" }}
            >
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes="(min-width: 1024px) 360px, 280px"
                className={
                  project.image.aspect === "circle"
                    ? "object-cover object-center"
                    : "object-contain object-left"
                }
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

function ContactView({
  contact,
  socials,
  onClose,
}: {
  contact: Dict["contact"];
  socials: Dict["socials"];
  onClose: () => void;
}) {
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
            className="group relative inline-block font-display text-[11px] uppercase tracking-[0.18em] text-white/80 transition-colors duration-300 hover:text-white"
          >
            {contact.back}
            <span
              aria-hidden
              className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-white/85 transition-transform duration-500 ease-out group-hover:scale-x-100"
            />
          </motion.button>
        </header>

        <div className="flex flex-1 items-center px-6 pb-12 pt-2 sm:px-10 md:px-16">
          <div className="mx-auto w-full max-w-[920px]">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15, ease: EASE_SOFT }}
              className="mb-8 m-0 max-w-[44ch] font-serif text-[14px] italic text-white/65 md:mb-10 md:text-[15.5px]"
            >
              {contact.sub}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: EASE_SOFT }}
              className="flex flex-col gap-6 md:gap-7"
            >
              <ContactLink
                href={contact.telegramHref}
                label={contact.telegramLabel}
                kind="telegram"
              />
              <ContactLink
                href={contact.emailHref}
                label={contact.emailLabel}
                kind="email"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45, ease: EASE_SOFT }}
              className="mt-12 border-t border-white/[0.08] pt-6 md:mt-16 md:pt-7"
            >
              <SocialRow items={socials.items} />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ContactLink({
  href,
  label,
  kind,
}: {
  href: string;
  label: string;
  kind: "telegram" | "email";
}) {
  const external = kind === "telegram";
  return (
    <a
      href={href}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className="group relative inline-flex w-fit items-center gap-4 font-display text-[22px] font-medium uppercase tracking-[0.02em] text-white/85 no-underline transition-colors duration-300 hover:text-white md:text-[30px] lg:text-[36px]"
    >
      <span
        aria-hidden
        className="inline-flex h-7 w-7 items-center justify-center text-white/60 transition-colors duration-300 group-hover:text-white md:h-8 md:w-8"
      >
        {kind === "telegram" ? <TelegramMark /> : <EmailMark />}
      </span>
      <span className="relative inline-block">
        {label}
        <span
          aria-hidden
          className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-white/85 transition-transform duration-500 ease-out group-hover:scale-x-100"
        />
      </span>
    </a>
  );
}

function SocialDock({
  socials,
  hidden,
}: {
  socials: Dict["socials"];
  hidden: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: hidden ? 0 : 1, y: hidden ? 10 : 0 }}
      transition={{ duration: 0.4, ease: EASE_SOFT }}
      style={{
        pointerEvents: hidden ? "none" : "auto",
        willChange: "opacity, transform",
      }}
      className="absolute bottom-5 right-6 z-20 sm:bottom-6 sm:right-10 md:bottom-7 md:right-16"
    >
      <SocialRow items={socials.items} />
    </motion.div>
  );
}

function SocialRow({ items }: { items: Dict["socials"]["items"] }) {
  return (
    <ul className="flex items-center gap-5 md:gap-6">
      {items.map((s) => (
        <li key={s.kind}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            title={s.label}
            className="group block text-white/55 transition-colors duration-300 hover:text-white"
          >
            <span className="block h-3.5 w-3.5 md:h-4 md:w-4">
              <SocialIcon kind={s.kind} />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function SocialIcon({ kind }: { kind: Dict["socials"]["items"][number]["kind"] }) {
  switch (kind) {
    case "github":
      return <GithubMark />;
    case "telegram":
      return <TelegramMark />;
    case "linkedin":
      return <LinkedinMark />;
    case "hh":
      return (
        <Image
          src="/socials/hh.png"
          alt=""
          width={20}
          height={20}
          className="h-full w-full"
        />
      );
    case "gmail":
      return (
        <Image
          src="/socials/gmail.png"
          alt=""
          width={20}
          height={20}
          className="h-full w-full"
        />
      );
  }
}

function GithubMark() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1-.02-1.96-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.27-1.69-1.27-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.34.95.1-.74.4-1.24.72-1.53-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18.92-.26 1.91-.39 2.89-.39.98 0 1.97.13 2.89.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.1 0 4.42-2.7 5.39-5.27 5.68.41.35.78 1.05.78 2.12 0 1.53-.01 2.77-.01 3.14 0 .31.21.68.8.56C20.22 21.39 23.5 17.07 23.5 12 23.5 5.65 18.35.5 12 .5z" />
    </svg>
  );
}

function TelegramMark() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
      <path d="M21.94 3.34a1.2 1.2 0 0 0-1.27-.18L2.85 10.4c-.84.33-.83 1.53.02 1.84l4.36 1.58 1.7 5.44a1 1 0 0 0 1.67.42l2.46-2.27 4.4 3.25c.66.49 1.6.13 1.78-.67l3.05-13.94a1.2 1.2 0 0 0-.35-1.15zM9.9 15l-.55 3.86-1.16-3.7 9.36-8.45L9.9 15z" />
    </svg>
  );
}

function LinkedinMark() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43A2.06 2.06 0 1 1 5.34 3.3a2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.21 0 22.23 0z" />
    </svg>
  );
}

function EmailMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-full w-full">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  );
}



