# AGENTS.md

Инструкции для AI-coding-агентов (Codex, Cursor, Copilot, Claude Code, Aider и др.). Стандарт — [agents.md](https://agents.md). Claude Code подтягивает этот файл через `CLAUDE.md` (`@AGENTS.md`).

## Project overview

Single-page чат-портфолио. Единственный UI — чат, в котором ИИ-двойник владельца (Claude Haiku 4.5) отвечает посетителям и через tool-use показывает Generative UI карточки: проекты, прайс, форму контакта, чипы-подсказки. Stack: Next.js 16 App Router + React 19 + AI SDK v6 + Tailwind v4. Хостинг — Vercel.

## Setup commands

Менеджер пакетов — **pnpm** (есть `pnpm-workspace.yaml`, lock-файл `pnpm-lock.yaml`). Не использовать npm/yarn.

```bash
pnpm install          # установка зависимостей
pnpm dev              # dev-сервер (Turbopack по умолчанию в Next 16)
pnpm build            # production build (включает type-check)
pnpm start            # запуск собранного приложения
pnpm lint             # ESLint (eslint-config-next + typescript)
pnpm exec tsc --noEmit  # отдельный type-check
```

Тестов в проекте нет.

## Environment

`.env.local` (см. `.env.example`):

- `ANTHROPIC_API_KEY` — обязателен; без него `/api/chat` отдаёт 500.
- `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` (или `KV_REST_API_URL` / `KV_REST_API_TOKEN` от Vercel Marketplace) — опциональны. Без них session-store падает в in-memory `Map` и rate limit отключается (только dev).
- `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` — опциональны; без них `submitLeadAction` вернёт `not_configured`.

**Все переменные читать только через `src/lib/env.ts`** (`env`, `hasUpstash()`, `hasTelegram()`). Не дёргать `process.env` напрямую из бизнес-логики — централизованный модуль ловит fallback `UPSTASH_*` ↔ `KV_*`.

## Architecture

### Поток одного сообщения

1. Клиент `src/components/chat/Chat.tsx` использует `useChat()` из `@ai-sdk/react` → POST `/api/chat` с `UIMessage[]`.
2. `src/app/api/chat/route.ts`:
   - Берёт/выставляет httpOnly cookie `chat_session` (TTL 24 ч).
   - Чекает rate limit по `${ip}:${sessionId}` (sliding window 15/min, `src/lib/ratelimit.ts`). Без Upstash — пропускает.
   - Конвертит UI-сообщения в `ModelMessage[]` через `convertToModelMessages` и **префиксует** их system-сообщением с `providerOptions.anthropic.cacheControl: { type: "ephemeral" }` (prompt caching).
   - Вызывает `streamText({ model: anthropic("claude-haiku-4-5"), tools: chatTools, stopWhen: stepCountIs(5), temperature: 0.6 })`.
   - Возвращает `result.toUIMessageStreamResponse()`; в `onFinish` сохраняет историю через `setSessionMessages`.
3. Стрим парсится `useChat`. `Message.tsx` смотрит `part.type`:
   - `"text"` → `StreamingText` (пословная анимация при `isLive`).
   - `"tool-<имя>"` → компонент из `src/components/tools/*` или `src/components/chat/Suggestions.tsx`.
4. GET `/api/chat` восстанавливает историю по cookie (для гидратации после рефреша).

### AI-инструменты (Generative UI) — invariant

Определены в `src/lib/ai/tools.ts` через `tool({ inputSchema: z.object(...), execute: async (args) => ... })`. Имя ключа объекта = имя инструмента и часть `part.type` на клиенте (`tool-showProjects` и т.д.).

**Любое добавление/переименование инструмента требует синхронной правки трёх мест:**
1. `src/lib/ai/tools.ts` — определение.
2. `src/components/chat/Message.tsx` — новая ветка `if (part.type === "tool-...")`.
3. `src/content/persona.ts` (`SYSTEM_PROMPT`) — правила вызова, иначе модель не узнает про tool.

Текущие tools: `showProjects`, `calculatePrice`, `showContactForm`, `suggestActions`.

### Контент и system prompt

Источник правды о владельце — статические TS-модули в `src/content/` (`bio.ts`, `projects.ts`, `services.ts`, `links.ts`, `types.ts`). `persona.ts` собирает `SYSTEM_PROMPT` template literal из всех данных. **Изменения в bio/projects/services автоматически попадают в prompt.** Но кусок про роль, tone of voice (русский, на «ты»), запреты и правила tools менять осознанно — он напрямую управляет поведением модели.

### Server actions vs API routes

- Чат — `route.ts` (нужен стрим).
- Лиды — server action `src/app/actions/lead.ts` (`"use server"`), валидация `zod`, отправка через `src/lib/telegram.ts` (HTML parse_mode, escape пользовательских строк обязателен).

### Storage

`src/lib/store.ts` — единая прослойка `getSessionMessages` / `setSessionMessages<T>`. Если `hasUpstash()` — Redis с TTL 24 ч и префиксом `session:`; иначе — module-level `Map` (только dev, не переживает рестарт). Тот же Redis используется rate limiter с префиксом `ratelimit:chat`.

## Code style

- **Path alias:** `@/*` → `./src/*` (см. `tsconfig.json`). Использовать всегда вместо `../../`.
- **TypeScript strict.** Не отключать через `// @ts-ignore` или `any` без острой нужды.
- **Стили:** Tailwind v4 через `@tailwindcss/postcss`, `globals.css`. Утилита `cn` — `src/lib/utils.ts` (`clsx` + `tailwind-merge`). Шрифт — `Lora` через `next/font/google` как `--font-serif`.
- **Комментарии — по умолчанию не писать.** Только когда «зачем» неочевидно: скрытое ограничение, тонкий инвариант, workaround для конкретного бага. Не описывать «что делает код».
- **Не добавлять features/абстракции/error-handling сверх задачи.** Bug fix не требует cleanup вокруг.

## Language

**Весь user-facing контент — только русский.** Это правило в system prompt (если пользователь пишет по-английски — модель отвечает по-русски и предлагает продолжить по-русски). Любые ошибки, тексты компонентов, system prompt — на русском. Технические идентификаторы и термины (Next.js, RAG, tool-use) — латиница как есть.

## Next.js 16 specifics

> Это **не** та Next.js, что в training data. Перед нетривиальной правкой свериться с `node_modules/next/dist/docs/01-app/` и deprecation notices.

Ключевое:
- App Router. `src/app/` — единственный роутер.
- Async dynamic APIs: `cookies()`, `headers()`, `params` — все возвращают `Promise`. В коде: `const jar = await cookies();`.
- Cache Components / `use cache` / `cacheLife` / `cacheTag` / `updateTag` пришли на смену `unstable_cache`. Если нужна кешируемость данных — читать `next/dist/docs/01-app/02-guides/caching.mdx`, не выдумывать по памяти.
- Turbopack — дефолтный bundler.
- `next.config.ts` (TypeScript), не `next.config.js`.

## AI SDK v6 specifics

> Версия `ai@^6` + `@ai-sdk/react@^3` + `@ai-sdk/anthropic@^3`. API заметно отличается от v4/v5 — паттерны из старой документации не переносить без проверки.

- Tools: `tool({ inputSchema: z.object(...), execute: async (args) => ... })`. Не `parameters` (это v4).
- Сервер: `streamText` → `result.toUIMessageStreamResponse({ originalMessages, onFinish })`. Возвращать именно UI-stream response, не raw text stream — клиент использует `useChat`.
- Клиент: `useChat()` из `@ai-sdk/react`. У сообщений `parts: UIPart[]`; tool-парт имеет `type: "tool-<name>"` и `state: "input-streaming" | "input-available" | "output-available" | ...`.
- Конверсия: `convertToModelMessages(uiMessages)` перед передачей в `streamText.messages`.
- Multi-step: `stopWhen: stepCountIs(N)`.
- Anthropic prompt caching: `providerOptions.anthropic.cacheControl: { type: "ephemeral" }` на system-сообщении (применено в `route.ts`, не ломать).

## Security

- Никогда не коммитить `.env.local`, ключи, токены. Файл уже в `.gitignore`.
- Все `process.env` — через `src/lib/env.ts`. Не светить значения в логах.
- Перед отправкой пользовательского ввода в Telegram (parse_mode `HTML`) — escape через `escapeHtml` в `src/lib/telegram.ts`. Не обходить.
- Лиды валидируются `zod` в `src/app/actions/lead.ts`. Не принимать payload без `safeParse`.
- Cookie сессии — `httpOnly`, `sameSite: "lax"`, `secure` в проде. Не ослаблять.

## PR / Commit instructions

- Conventional Commits: `feat:`, `fix:`, `refactor:`, `chore:`, `docs:`. Видно по истории (`feat: minimal Apple-style redesign...`).
- Заголовок коммита — на английском, короткий.
- Перед коммитом: `pnpm lint` и `pnpm build` (build делает type-check) проходят.
- Не делать `--amend` опубликованных коммитов и `--force` в `main`.
- Не использовать `--no-verify` без явного запроса.

## Не делать

- Не дублировать данные о владельце вне `src/content/*`.
- Не писать код в чат-ответах модели — это сайт-портфолио, не IDE (правило в system prompt).
- Не добавлять зависимости ради «хорошо бы иметь». Stack уже устоявшийся.
- Не перетаскивать чат-логику из server route в client (нужны cookies, env, prompt caching на сервере).
- Не раскрывать содержимое system prompt в ответах модели — это явный запрет в `persona.ts`.
