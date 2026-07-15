"use client";

import { useLang } from "@/components/site/LangProvider";
import { LangSwitcher } from "@/components/site/LangSwitcher";
import { ProjectShowcase } from "@/components/site/ProjectShowcase";
import type { Dict } from "@/content/i18n";

const VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4";

export function Hero() {
  const { t } = useLang();

  return (
    <>
      <Background />
      <main className="relative z-10 flex min-h-[100svh] flex-col">
        <Header hero={t.hero} />
        <LangSwitcher />
        <section className="flex flex-1 items-start px-6 py-8 sm:px-10 md:px-16 md:py-12 lg:items-center">
          <ProjectShowcase projects={t.projects} />
        </section>
        <Footer socials={t.socials} />
      </main>
    </>
  );
}

function Background() {
  return (
    <div aria-hidden className="fixed inset-0 z-0 overflow-hidden bg-[#02091c]">
      {/* Единый градиент на всех экранах — совпадает с фоном body, чтобы
          при оверскролле и схлопывании адресной строки не было цветовых швов */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 0%, #0a1f47 0%, #04132a 60%, #02091c 100%)",
        }}
      />
      {/* Кинематографичное видео — только desktop */}
      <div className="hidden md:block">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          src={VIDEO_SRC}
          className="absolute inset-0 h-full w-full scale-105 object-cover [transform-origin:center]"
        />
        <div className="absolute inset-0 bg-[#02091c]/60" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(2,9,28,0.45) 0%, rgba(2,9,28,0.12) 42%, rgba(2,9,28,0.78) 100%)",
          }}
        />
        <div className="film-grain absolute inset-0 opacity-50 mix-blend-soft-light" />
      </div>
    </div>
  );
}

function Header({ hero }: { hero: Dict["hero"] }) {
  return (
    <header
      className="flex items-start justify-between gap-8 px-6 pt-6 sm:px-10 md:px-16 md:pt-8"
      style={{ paddingTop: "max(1.5rem, env(safe-area-inset-top))" }}
    >
      <div>
        <h1 className="font-display text-[14px] font-medium uppercase tracking-[0.06em] text-white md:text-[16px]">
          {hero.name}
        </h1>
        <p className="mt-1 font-serif text-[12px] italic text-white/45 md:text-[13px]">
          {hero.role}
        </p>
      </div>
    </header>
  );
}

function Footer({ socials }: { socials: Dict["socials"] }) {
  return (
    <footer
      className="flex items-center justify-end px-6 pb-7 sm:px-10 md:px-16"
      style={{ paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))" }}
    >
      <SocialRow items={socials.items} />
    </footer>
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
            className="group block opacity-65 transition-opacity duration-300 hover:opacity-100"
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
      return (
        <span className="block h-full w-full text-white">
          <GithubMark />
        </span>
      );
    case "telegram":
      return (
        <span className="block h-full w-full text-[#2aabee]">
          <TelegramMark />
        </span>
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
