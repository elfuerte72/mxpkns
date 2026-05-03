"use client";

export function Suggestions({
  items,
  onPick,
}: {
  items: string[];
  onPick: (text: string) => void;
}) {
  if (!items?.length) return null;
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {items.map((s, i) => (
        <button
          key={`${s}-${i}`}
          type="button"
          onClick={() => onPick(s)}
          className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-[13px] text-zinc-600 transition-all hover:border-black hover:text-black"
        >
          {s}
        </button>
      ))}
    </div>
  );
}
