export function Contact() {
  return (
    <section
      id="contact"
      className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 py-32 text-center md:py-48"
    >
      <p className="scroll-reveal mb-6 font-mono text-[10px] uppercase tracking-[0.32em] text-white/40 md:text-xs">
        04 — Если откликается
      </p>

      <h2
        className="scroll-reveal font-display text-5xl leading-[1.05] text-white md:text-7xl"
        style={{ letterSpacing: "-0.025em" }}
      >
        Напишите.{" "}
        <em className="not-italic text-white/45">Расскажу, чем смогу помочь.</em>
      </h2>

      <p className="scroll-reveal mt-8 max-w-xl text-base text-white/60 md:text-lg">
        Telegram — основной канал. Отвечаю в течение дня.
      </p>

      <div className="scroll-reveal mt-12 flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
        <a
          href="https://t.me/elfuerte72"
          target="_blank"
          rel="noreferrer"
          className="liquid-glass cursor-pointer rounded-full px-10 py-4 text-base text-white hover:scale-[1.03]"
        >
          Telegram → @elfuerte72
        </a>
        <a
          href="mailto:penkin.jr@gmail.com"
          className="text-sm text-white/55 transition-colors hover:text-white"
        >
          или почта → penkin.jr@gmail.com
        </a>
      </div>

      <footer className="scroll-reveal mt-32 flex w-full items-center justify-between border-t border-white/10 pt-6 text-xs text-white/35">
        <span>© {new Date().getFullYear()} Макс Пенькин</span>
        <span className="font-mono">Тюмень · удалённо</span>
      </footer>
    </section>
  );
}
