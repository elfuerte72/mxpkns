"use client";

import type { UIMessage } from "ai";
import { ContactForm } from "@/components/tools/ContactForm";
import { PriceQuote } from "@/components/tools/PriceQuote";
import { ProjectsCarousel } from "@/components/tools/ProjectsCarousel";
import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";
import { Suggestions } from "./Suggestions";

type ToolPart = {
  type: string;
  toolCallId?: string;
  state?: string;
  input?: unknown;
  output?: unknown;
  errorText?: string;
};

function ToolPending({ label }: { label: string }) {
  return (
    <div className="mt-3 inline-flex items-center gap-2 rounded-md bg-zinc-100 px-2.5 py-1 text-xs text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
      <span className="size-1.5 animate-pulse rounded-full bg-zinc-400 dark:bg-zinc-500" />
      {label}
    </div>
  );
}

export function Message({
  message,
  onPickSuggestion,
}: {
  message: UIMessage;
  onPickSuggestion: (text: string) => void;
}) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex flex-col gap-1",
        isUser ? "items-end" : "items-start",
      )}
    >
      <div
        className={cn(
          "max-w-[92%] space-y-3",
          isUser
            ? "rounded-2xl rounded-br-md bg-zinc-900 px-3.5 py-2 text-white dark:bg-zinc-100 dark:text-zinc-900"
            : "text-zinc-900 dark:text-zinc-100",
        )}
      >
        {message.parts.map((rawPart, idx) => {
          const part = rawPart as ToolPart & { text?: string };

          if (part.type === "text") {
            return (
              <p
                key={idx}
                className="whitespace-pre-wrap text-base leading-relaxed"
              >
                {part.text}
              </p>
            );
          }

          if (part.type === "tool-showProjects") {
            if (part.state === "output-available") {
              const output = part.output as { projects: Project[] };
              return (
                <ProjectsCarousel key={idx} projects={output.projects} />
              );
            }
            return <ToolPending key={idx} label="Подбираю проекты…" />;
          }

          if (part.type === "tool-calculatePrice") {
            if (part.state === "output-available") {
              const output = part.output as
                | { error: string }
                | Parameters<typeof PriceQuote>[0]["data"];
              if (output && "error" in output) return null;
              return <PriceQuote key={idx} data={output} />;
            }
            return <ToolPending key={idx} label="Считаю стоимость…" />;
          }

          if (part.type === "tool-showContactForm") {
            if (part.state === "output-available") {
              const output = part.output as { reason: string | null };
              return <ContactForm key={idx} reason={output.reason} />;
            }
            return null;
          }

          if (part.type === "tool-suggestActions") {
            if (part.state === "output-available") {
              const output = part.output as { suggestions: string[] };
              return (
                <Suggestions
                  key={idx}
                  items={output.suggestions}
                  onPick={onPickSuggestion}
                />
              );
            }
            return null;
          }

          return null;
        })}
      </div>
    </div>
  );
}
