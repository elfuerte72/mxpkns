export function Hero() {
  return (
    <section className="relative z-10 flex min-h-[calc(100vh-96px)] flex-col items-center justify-center px-6 pb-32 pt-16 text-center md:pt-24">
      <div className="hero-exit flex flex-col items-center">
        <p className="animate-fade-rise mb-8 font-mono text-[10px] uppercase tracking-[0.32em] text-white/45 md:text-xs">
          AI-инженер · Тюмень · удалённо
        </p>

        <h1
          className="animate-fade-rise-1 font-display text-5xl leading-[0.95] tracking-tight text-white sm:text-7xl md:text-8xl"
          style={{ letterSpacing: "-0.025em", maxWidth: "16ch" }}
        >
          Тихие сотрудники{" "}
          <em className="not-italic text-white/45">для вашего бизнеса.</em>
        </h1>

        <p className="animate-fade-rise-2 mt-8 max-w-xl text-base leading-relaxed text-white/60 md:text-lg">
          Строю AI-агентов на Python и LangGraph. Они разбирают почту,
          сортируют лиды и пишут первые ответы, пока вы спите.
        </p>

        <div className="animate-fade-rise-3 mt-12 flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
          <a
            href="#projects"
            className="liquid-glass cursor-pointer rounded-full px-10 py-4 text-base text-white hover:scale-[1.03]"
          >
            Посмотреть проекты
          </a>
          <a
            href="#services"
            className="text-sm text-white/55 transition-colors hover:text-white"
          >
            или прайс на услуги →
          </a>
        </div>
      </div>

      <div className="animate-fade-rise-3 absolute bottom-10 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-white/35">
        ↓ листайте дальше
      </div>
    </section>
  );
}
