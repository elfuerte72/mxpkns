"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { bio } from "@/content/bio";

export function Header() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const current = mounted ? (resolvedTheme ?? theme) : "light";

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-zinc-200/80 bg-white/80 px-5 py-3 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/80 sm:px-6">
      <div className="flex items-center gap-2.5">
        <span
          className="inline-block h-2 w-2 rounded-full bg-emerald-500"
          aria-hidden
        />
        <span className="text-sm font-medium tracking-tight">
          {bio.name}
          <span className="text-zinc-400 dark:text-zinc-500"> · ИИ-двойник</span>
        </span>
      </div>

      <button
        type="button"
        onClick={() => setTheme(current === "dark" ? "light" : "dark")}
        className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
        aria-label="Сменить тему"
      >
        {current === "dark" ? (
          <Sun className="size-4" />
        ) : (
          <Moon className="size-4" />
        )}
      </button>
    </header>
  );
}
