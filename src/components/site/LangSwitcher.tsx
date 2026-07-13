"use client";

import { useLang } from "./LangProvider";
import { LOCALES } from "@/content/i18n";

export function LangSwitcher() {
  const { locale, setLocale, t } = useLang();

  return (
    <div
      className="fixed right-6 top-6 z-50 flex flex-col items-end gap-1.5 md:right-10 md:top-8 md:flex-row md:items-center md:gap-5"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <a
        href={t.socials.ctaHref}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex min-h-8 items-center gap-2 border-b border-white/35 font-display text-[9px] font-medium uppercase tracking-[0.14em] text-white/80 transition-colors duration-300 hover:border-[#2aabee] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:text-[11px]"
      >
        {t.socials.ctaLabel}
        <span
          aria-hidden
          className="text-[#2aabee] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          ↗
        </span>
      </a>

      <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em]">
        {LOCALES.map((l, i) => (
          <span key={l} className="flex items-center gap-2">
            {i > 0 && <span className="text-white/25">·</span>}
            <button
              type="button"
              onClick={() => setLocale(l)}
              className={`cursor-pointer uppercase transition-colors ${
                l === locale ? "text-white" : "text-white/40 hover:text-white/80"
              }`}
            >
              {l}
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}
