import Link from "next/link";

const LINKS = [
  { label: "Проекты", href: "#projects" },
  { label: "Услуги", href: "#services" },
  { label: "Блог", href: "#blog" },
  { label: "Контакт", href: "#contact" },
];

export function Nav() {
  return (
    <header className="relative z-20">
      {/* Полоска прогресса чтения сверху */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/10">
        <div className="scroll-progress h-full origin-left bg-white/70" />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10 md:py-7">
        <Link
          href="/"
          className="font-display text-3xl tracking-tight text-white md:text-4xl"
        >
          mxpkns<sup className="text-xs text-white/40">®</sup>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-white/55 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="https://t.me/elfuerte72"
          target="_blank"
          rel="noreferrer"
          className="liquid-glass rounded-full px-5 py-2 text-sm text-white hover:scale-[1.03] md:px-6 md:py-2.5"
        >
          Написать
        </a>
      </div>
    </header>
  );
}
