"use client";

import { Sparkles } from "lucide-react";

interface PriceQuoteData {
  service: { name: string; description: string };
  minRub: number;
  maxRub: number;
  daysMin: number;
  daysMax: number;
  appliedFactors: { label: string; multiplier: number }[];
  note?: string | null;
}

const fmtRub = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0,
});

export function PriceQuote({ data }: { data: PriceQuoteData }) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        <Sparkles className="size-3.5" />
        Ориентировочная вилка
      </div>

      <div className="mt-3 space-y-1">
        <h3 className="text-base font-semibold tracking-tight">
          {data.service.name}
        </h3>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {data.service.description}
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-zinc-100 pt-4 dark:border-zinc-800">
        <Stat
          label="Цена"
          value={`${fmtRub.format(data.minRub)} – ${fmtRub.format(data.maxRub)}`}
        />
        <Stat
          label="Сроки"
          value={`${data.daysMin}–${data.daysMax} дн.`}
        />
      </div>

      {data.appliedFactors.length > 0 ? (
        <div className="mt-4 space-y-1.5 border-t border-zinc-100 pt-3 dark:border-zinc-800">
          <p className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
            Учтено
          </p>
          <ul className="text-sm text-zinc-700 dark:text-zinc-300">
            {data.appliedFactors.map((f) => (
              <li key={f.label} className="flex justify-between gap-3 py-0.5">
                <span>{f.label}</span>
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-500">
                  ×{f.multiplier}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {data.note ? (
        <p className="mt-3 rounded-md bg-zinc-50 px-2.5 py-1.5 text-xs text-zinc-600 dark:bg-zinc-800/60 dark:text-zinc-400">
          {data.note}
        </p>
      ) : null}

      <p className="mt-3 text-xs text-zinc-400 dark:text-zinc-500">
        Точная цена и сроки — после короткого созвона.
      </p>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-0.5">
      <p className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
        {label}
      </p>
      <p className="text-sm font-semibold tracking-tight">{value}</p>
    </div>
  );
}
