"use client";

import { useChat } from "@ai-sdk/react";
import { useEffect, useRef } from "react";
import { Composer } from "./Composer";
import { Empty } from "./Empty";
import { Message } from "./Message";
import { Header } from "./Header";

export function Chat() {
  const { messages, sendMessage, status, error, stop } = useChat();

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  const isStreaming = status === "submitted" || status === "streaming";
  const showEmpty = messages.length === 0;
  const lastIdx = messages.length - 1;

  return (
    <div className="flex h-svh flex-col">
      <Header />

      <div
        ref={scrollRef}
        className="scroll-fade flex-1 overflow-y-auto"
        aria-live="polite"
      >
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-5 py-10 sm:px-6">
          {showEmpty ? (
            <Empty
              onPick={(text) => sendMessage({ text })}
              disabled={isStreaming}
            />
          ) : (
            messages.map((m, i) => (
              <Message
                key={m.id}
                message={m}
                isLive={
                  i === lastIdx && m.role === "assistant" && isStreaming
                }
                onPickSuggestion={(text) => sendMessage({ text })}
              />
            ))
          )}

          {error ? (
            <div className="rounded-md border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-600">
              Что-то пошло не так. Попробуй ещё раз.
            </div>
          ) : null}
        </div>
      </div>

      <Composer
        onSend={(text) => sendMessage({ text })}
        onStop={stop}
        isStreaming={isStreaming}
      />
    </div>
  );
}
