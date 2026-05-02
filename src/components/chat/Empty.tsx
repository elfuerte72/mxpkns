"use client";

import { bio } from "@/content/bio";

const STARTER_PROMPTS = [
  "Покажи проекты",
  "Сколько стоит лендинг?",
  "Как с тобой связаться",
  "Что ты делаешь с AI?",
];

export function Empty({
  onPick,
  disabled,
}: {
  onPick: (text: string) => void;
  disabled: boolean;
}) {
  return (
    <div className="flex min-h-[60svh] flex-col justify-center gap-8 py-10">
      <div className="space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Привет. Я — ИИ-версия {bio.name}а.
        </h1>
        <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
          {bio.summary} Спрашивай про проекты, стек и условия — отвечу как он
          сам.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {STARTER_PROMPTS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPick(p)}
            disabled={disabled}
            className="rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-sm text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
