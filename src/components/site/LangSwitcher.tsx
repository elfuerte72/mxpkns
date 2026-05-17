"use client";

import { useLang } from "./LangProvider";
import { LOCALES } from "@/content/i18n";

export function LangSwitcher() {
  const { locale, setLocale } = useLang();
  return (
    <div className="fixed right-6 top-6 z-50 flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-white/55 md:right-10 md:top-7">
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
  );
}
