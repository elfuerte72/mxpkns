const STATS = [
  { value: "3 года", label: "в коммерческой разработке" },
  { value: "9", label: "взаимосвязанных n8n-воркфлоу в проде" },
  { value: "B2B", label: "строительство, логистика, грузоперевозки" },
];

export function Manifesto() {
  return (
    <section className="relative z-10 mx-auto max-w-4xl px-6 py-32 md:py-48">
      <p className="scroll-reveal mb-10 font-mono text-[10px] uppercase tracking-[0.32em] text-white/40 md:text-xs">
        01 — Манифест
      </p>

      <p
        className="header-rise font-display text-3xl leading-[1.15] text-white/85 sm:text-4xl md:text-5xl"
        style={{ letterSpacing: "-0.015em" }}
      >
        AI — это не про революцию и не про магию.{" "}
        <em className="not-italic text-white/45">
          Это просто сотрудник, который не спит.
        </em>{" "}
        Я делаю так, чтобы он работал на вас тихо и предсказуемо.
      </p>

      <div className="mt-16 grid gap-8 border-t border-white/10 pt-10 text-sm text-white/55 sm:grid-cols-3 md:text-base">
        {STATS.map((s, i) => (
          <div
            key={s.value}
            className="stat-rise"
            style={{ ["--i" as string]: i }}
          >
            <p className="font-display text-2xl text-white">{s.value}</p>
            <p className="mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
