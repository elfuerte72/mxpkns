const LINE = "Они работают тихо. Пока вы спите.";

export function CinematicLine() {
  const words = LINE.split(" ");
  return (
    <section className="relative z-10 h-[180vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center px-6">
        <p
          className="font-display text-5xl leading-[1.05] text-white sm:text-7xl md:text-8xl"
          style={{ letterSpacing: "-0.025em", maxWidth: "18ch", textAlign: "center" }}
        >
          {words.map((w, i) => (
            <span
              key={i}
              className="word-by-word mr-[0.3em] inline-block"
              style={{ ["--i" as string]: i }}
            >
              {w}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
