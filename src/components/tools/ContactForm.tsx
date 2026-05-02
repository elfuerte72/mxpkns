"use client";

import { Check, Loader2, Send } from "lucide-react";
import { useState, useTransition } from "react";
import { submitLeadAction } from "@/app/actions/lead";
import { links } from "@/content/links";
import { cn } from "@/lib/utils";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string };

export function ContactForm({ reason }: { reason: string | null }) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState(reason ?? "");
  const [issues, setIssues] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [, startTransition] = useTransition();

  const submit = () => {
    if (status.kind === "submitting") return;
    setIssues({});
    setStatus({ kind: "submitting" });
    startTransition(async () => {
      const res = await submitLeadAction({
        name,
        contact,
        message,
        context: reason ?? undefined,
      });
      if (res.ok) {
        setStatus({ kind: "success" });
        return;
      }
      if (res.error === "validation") {
        setIssues(res.issues ?? {});
        setStatus({ kind: "idle" });
        return;
      }
      if (res.error === "not_configured") {
        setStatus({
          kind: "error",
          message: `Форма ещё не подключена к Telegram. Напиши напрямую в ${links.telegram}.`,
        });
        return;
      }
      setStatus({
        kind: "error",
        message: "Не удалось отправить. Попробуй ещё раз или напиши в Telegram.",
      });
    });
  };

  if (status.kind === "success") {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900/40 dark:bg-emerald-950/30">
        <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
          <Check className="size-4" />
          <p className="text-sm font-medium">Заявка ушла</p>
        </div>
        <p className="mt-2 text-sm text-emerald-800/80 dark:text-emerald-200/80">
          Отвечу в течение дня. Если срочно — напиши{" "}
          <a
            href={links.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            {links.telegram}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="space-y-1">
        <h3 className="text-base font-semibold tracking-tight">
          Оставь контакт
        </h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Отвечу лично в течение дня. Или сразу в{" "}
          <a
            href={links.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-900 underline underline-offset-2 dark:text-zinc-100"
          >
            {links.telegram}
          </a>
          .
        </p>
      </div>

      <div className="mt-4 space-y-3">
        <Field
          label="Как тебя зовут"
          value={name}
          onChange={setName}
          error={issues.name}
          placeholder="Имя"
          autoComplete="name"
        />
        <Field
          label="Куда написать"
          value={contact}
          onChange={setContact}
          error={issues.contact}
          placeholder="Telegram, email или телефон"
          autoComplete="email"
        />
        <Field
          label="О чём проект"
          value={message}
          onChange={setMessage}
          error={issues.message}
          placeholder="Кратко — что нужно сделать"
          multiline
        />

        <button
          type="button"
          onClick={submit}
          disabled={status.kind === "submitting"}
          className={cn(
            "mt-1 inline-flex h-9 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium transition-colors",
            "bg-zinc-900 text-white hover:bg-zinc-700 disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300",
          )}
        >
          {status.kind === "submitting" ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Send className="size-3.5" />
          )}
          Отправить
        </button>

        {status.kind === "error" ? (
          <p className="text-xs text-red-600 dark:text-red-400">
            {status.message}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  error,
  multiline,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  error?: string;
  multiline?: boolean;
  autoComplete?: string;
}) {
  const baseClass = cn(
    "w-full rounded-md border bg-white px-3 py-2 text-sm outline-none transition-colors dark:bg-zinc-950",
    error
      ? "border-red-300 focus:border-red-400 dark:border-red-900/60"
      : "border-zinc-200 focus:border-zinc-400 dark:border-zinc-800 dark:focus:border-zinc-600",
  );
  return (
    <label className="block space-y-1">
      <span className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
        {label}
      </span>
      {multiline ? (
        <textarea
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={cn(baseClass, "resize-y")}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={baseClass}
        />
      )}
      {error ? (
        <span className="text-xs text-red-600 dark:text-red-400">{error}</span>
      ) : null}
    </label>
  );
}
