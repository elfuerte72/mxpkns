export function Nav() {
  return (
    <header className="relative z-20">
      {/* Тонкая полоска прогресса чтения */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/10">
        <div className="scroll-progress h-full origin-left bg-white/70" />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-end px-6 py-5 md:px-10 md:py-7">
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
