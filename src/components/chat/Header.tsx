"use client";

import { bio } from "@/content/bio";

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex items-center gap-2.5 border-b border-zinc-100 bg-white px-5 py-3 sm:px-6">
      <span
        className="inline-block h-1.5 w-1.5 rounded-full bg-black"
        aria-hidden
      />
      <span className="text-sm tracking-tight">
        {bio.name}
        <span className="text-zinc-400"> · ИИ-двойник</span>
      </span>
    </header>
  );
}
