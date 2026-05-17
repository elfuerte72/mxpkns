type Star = { x: number; y: number; r: number; speed: "slow" | "med" | "fast"; bright?: boolean };

const STARS: Star[] = [
  { x: 4, y: 6, r: 1.1, speed: "slow" },
  { x: 9, y: 22, r: 0.8, speed: "med" },
  { x: 14, y: 12, r: 1.4, speed: "slow", bright: true },
  { x: 18, y: 38, r: 0.9, speed: "fast" },
  { x: 22, y: 8, r: 1.2, speed: "med" },
  { x: 27, y: 28, r: 0.7, speed: "slow" },
  { x: 31, y: 18, r: 1.6, speed: "med", bright: true },
  { x: 34, y: 5, r: 0.8, speed: "fast" },
  { x: 38, y: 33, r: 1.0, speed: "med" },
  { x: 41, y: 14, r: 0.9, speed: "slow" },
  { x: 45, y: 27, r: 1.3, speed: "fast", bright: true },
  { x: 49, y: 6, r: 0.7, speed: "med" },
  { x: 52, y: 19, r: 1.1, speed: "slow" },
  { x: 56, y: 36, r: 0.8, speed: "fast" },
  { x: 60, y: 9, r: 1.5, speed: "med", bright: true },
  { x: 64, y: 24, r: 0.9, speed: "slow" },
  { x: 68, y: 11, r: 1.0, speed: "fast" },
  { x: 72, y: 31, r: 0.7, speed: "med" },
  { x: 76, y: 4, r: 1.2, speed: "slow" },
  { x: 80, y: 17, r: 1.4, speed: "med", bright: true },
  { x: 84, y: 29, r: 0.8, speed: "fast" },
  { x: 88, y: 8, r: 0.9, speed: "slow" },
  { x: 92, y: 21, r: 1.1, speed: "med" },
  { x: 96, y: 35, r: 0.7, speed: "fast" },
  { x: 7, y: 42, r: 0.8, speed: "med" },
  { x: 12, y: 48, r: 1.0, speed: "slow" },
  { x: 19, y: 52, r: 0.7, speed: "fast" },
  { x: 25, y: 45, r: 1.3, speed: "med", bright: true },
  { x: 33, y: 50, r: 0.8, speed: "slow" },
  { x: 42, y: 54, r: 0.9, speed: "fast" },
  { x: 50, y: 46, r: 1.1, speed: "med" },
  { x: 57, y: 51, r: 0.7, speed: "slow" },
  { x: 65, y: 44, r: 1.2, speed: "fast" },
  { x: 73, y: 49, r: 0.8, speed: "med" },
  { x: 81, y: 53, r: 1.0, speed: "slow" },
  { x: 89, y: 47, r: 0.9, speed: "fast" },
  { x: 95, y: 56, r: 1.4, speed: "med", bright: true },
  { x: 3, y: 60, r: 0.7, speed: "slow" },
  { x: 11, y: 66, r: 1.0, speed: "med" },
  { x: 20, y: 62, r: 0.8, speed: "fast" },
  { x: 28, y: 68, r: 0.9, speed: "slow" },
  { x: 37, y: 64, r: 1.1, speed: "fast" },
  { x: 46, y: 70, r: 0.7, speed: "med" },
  { x: 55, y: 65, r: 0.8, speed: "slow" },
  { x: 63, y: 69, r: 1.0, speed: "fast" },
  { x: 70, y: 63, r: 0.9, speed: "med" },
  { x: 78, y: 67, r: 0.7, speed: "slow" },
  { x: 86, y: 61, r: 1.1, speed: "fast" },
];

export function NightSky() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Фоновый градиент неба */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 70% 0%, #0d2454 0%, #06183a 38%, #02091c 100%)",
        }}
      />

      {/* Туманности — мягкие радиальные пятна */}
      <div
        className="absolute inset-0 opacity-40 parallax-slow"
        style={{
          background:
            "radial-gradient(circle at 20% 30%, rgba(99,102,241,0.18) 0%, transparent 35%), radial-gradient(circle at 80% 60%, rgba(236,72,153,0.10) 0%, transparent 40%)",
        }}
      />

      {/* Звёзды */}
      <svg
        className="absolute inset-0 h-full w-full parallax-mid"
        viewBox="0 0 100 75"
        preserveAspectRatio="none"
        aria-hidden
      >
        {STARS.map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.r * 0.08}
            fill="white"
            opacity={s.bright ? 1 : 0.7}
            className={
              s.speed === "slow"
                ? "twinkle-slow"
                : s.speed === "med"
                ? "twinkle-med"
                : "twinkle-fast"
            }
            style={{ transformOrigin: "center" }}
          />
        ))}

        {/* Луна */}
        <g className="moon-glow">
          <circle cx={84} cy={14} r={3.2} fill="#fbf3d8" />
          <circle cx={84} cy={14} r={3.2} fill="url(#moonShade)" opacity={0.35} />
          <circle cx={82.9} cy={13.2} r={0.4} fill="#e7ddbe" opacity={0.5} />
          <circle cx={84.6} cy={13.6} r={0.25} fill="#e7ddbe" opacity={0.5} />
          <circle cx={83.6} cy={14.6} r={0.35} fill="#e7ddbe" opacity={0.45} />
          <circle cx={85.1} cy={14.7} r={0.2} fill="#e7ddbe" opacity={0.5} />
        </g>

        <defs>
          <radialGradient id="moonShade" cx="0.7" cy="0.3">
            <stop offset="0%" stopColor="#fbf3d8" stopOpacity="0" />
            <stop offset="100%" stopColor="#0a1a3a" stopOpacity="1" />
          </radialGradient>
        </defs>
      </svg>

      {/* Облака — длинные эллипсы, плавают */}
      <div className="absolute inset-x-0 top-[18%] flex items-center gap-24 opacity-25 cloud-drift">
        <div className="h-10 w-72 rounded-full bg-white/40 blur-2xl" />
        <div className="h-8 w-56 rounded-full bg-white/30 blur-2xl" />
        <div className="h-12 w-96 rounded-full bg-white/35 blur-3xl" />
      </div>
      <div
        className="absolute inset-x-0 top-[42%] flex items-center justify-end gap-16 opacity-20 cloud-drift"
        style={{ animationDelay: "-9s" }}
      >
        <div className="h-8 w-60 rounded-full bg-white/35 blur-2xl" />
        <div className="h-10 w-80 rounded-full bg-white/30 blur-3xl" />
      </div>

      {/* Дальние холмы — отдельный слой с самым быстрым параллаксом */}
      <svg
        className="parallax-fast absolute inset-x-0 bottom-0 w-full"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          d="M0,220 C180,160 320,200 520,180 C720,160 880,210 1080,190 C1260,170 1380,200 1440,210 L1440,320 L0,320 Z"
          fill="#06183a"
          opacity="0.85"
        />
        <path
          d="M0,260 C220,220 380,250 600,240 C820,230 980,260 1180,250 C1320,243 1400,255 1440,260 L1440,320 L0,320 Z"
          fill="#04132a"
        />
        {/* Силуэт одинокого окна с тёплым светом — отсылка к "тихому сотруднику" */}
        <rect
          x="980"
          y="245"
          width="2.5"
          height="3"
          fill="#ffd089"
          opacity="0.8"
          className="twinkle-slow"
        />
      </svg>

      {/* Виньетка по краям */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(2,9,28,0.7) 100%)",
        }}
      />
    </div>
  );
}
