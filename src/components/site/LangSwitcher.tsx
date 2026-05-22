"use client";

import { useLang } from "./LangProvider";
import { LOCALES } from "@/content/i18n";

export function LangSwitcher() {
  const { locale, setLocale, t } = useLang();

  const openProjects = () => {
    window.dispatchEvent(new CustomEvent("mxpkns:open-projects"));
  };

  return (
    <div className="fixed right-6 top-6 z-50 flex items-center gap-4 font-mono text-[11px] tracking-[0.18em] text-white/55 md:right-10 md:top-7 md:gap-5">
      <button
        type="button"
        onClick={openProjects}
        className="group relative cursor-pointer uppercase text-white/65 transition-colors hover:text-white"
      >
        {t.projects.navLabel}
        <span
          aria-hidden
          className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-white/85 transition-transform duration-500 ease-out group-hover:scale-x-100"
        />
      </button>
      <span aria-hidden className="text-white/20">|</span>
      <div className="flex items-center gap-2">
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
