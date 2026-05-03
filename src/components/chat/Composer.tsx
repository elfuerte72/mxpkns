"use client";

import { ArrowUp, Square } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const MAX_HEIGHT = 200;

export function Composer({
  onSend,
  onStop,
  isStreaming,
}: {
  onSend: (text: string) => void;
  onStop: () => void;
  isStreaming: boolean;
}) {
  const [value, setValue] = useState("");
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, MAX_HEIGHT)}px`;
  }, [value]);

  const submit = () => {
    const text = value.trim();
    if (!text || isStreaming) return;
    onSend(text);
    setValue("");
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  const canSend = value.trim().length > 0 && !isStreaming;

  return (
    <div className="bg-white px-5 pb-5 pt-3 sm:px-6">
      <div className="mx-auto w-full max-w-2xl">
        <div className="group relative flex items-end gap-2 pb-2">
          <textarea
            ref={ref}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Напиши сообщение..."
            rows={1}
            className="flex-1 resize-none bg-transparent py-1.5 text-base leading-6 outline-none placeholder:text-zinc-400"
            aria-label="Сообщение"
          />
          {isStreaming ? (
            <button
              type="button"
              onClick={onStop}
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-zinc-800"
              aria-label="Остановить"
            >
              <Square className="size-3.5 fill-current" />
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              disabled={!canSend}
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-full transition-all",
                canSend
                  ? "bg-black text-white hover:bg-zinc-800"
                  : "bg-zinc-100 text-zinc-300",
              )}
              aria-label="Отправить"
            >
              <ArrowUp className="size-4" />
            </button>
          )}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-zinc-200 transition-all duration-300 group-focus-within:h-[1.5px] group-focus-within:bg-black"
          />
        </div>
        <p className="mt-2 px-1 text-center text-[11px] text-zinc-300">
          Это ИИ-двойник. Цены и сроки — ориентировочные.
        </p>
      </div>
    </div>
  );
}
