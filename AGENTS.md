# AGENTS.md

Инструкции для AI-coding-агентов (Codex, Cursor, Copilot, Claude Code, Aider и др.). Стандарт — [agents.md](https://agents.md). Claude Code подтягивает этот файл через `CLAUDE.md` (`@AGENTS.md`).

## Project overview

Личный сайт-портфолио разработчика. Сюда грузятся: проекты (кейсы), блог/мысли, описание услуг и прайс. Сайт прикладывается к резюме — заказчики приходят оценить опыт. **Акцент на максимально красивый desktop**, mobile — адаптивно «более-менее».

Stack: Next.js 16 App Router + React 19 + Tailwind v4. Хостинг — Vercel.

Сейчас репо в состоянии **минимальной болванки** после редизайн-ресета (коммит `f27e25f` на ветке `redesign`). Чат-портфолио и скролл-эксперимент сохранены в архивных ветках — см. ниже.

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

## Branches

- `main` — последний релиз. Сейчас на нём ещё чат-портфолио (`a8f1a94`), будет переписан, когда дизайн стабилизируется.
- `redesign` — **текущая рабочая ветка**. Минимальная болванка + новый дизайн портфолио.
- `archive/chat-portfolio` — финальная версия чат-портфолио с Generative UI (AI SDK v6 + Claude Haiku 4.5). Сохранена для истории, не разрабатывается.
- `scroll-experiment` — прототип Apple-style scroll-driven canvas-анимации (GSAP + 600 WebP-кадров). Тоже архив.

## Environment

Сейчас переменных окружения нет. Если для блога/прайса понадобится CMS/БД — добавлять через `src/lib/env.ts` (создать заново) и зеркалить в `.env.example`. Не дёргать `process.env` напрямую из бизнес-логики.

## Architecture (текущая болванка)

```
src/
├── app/
│   ├── favicon.ico
│   ├── globals.css      Tailwind v4 импорт + базовые токены шрифтов
│   ├── layout.tsx       Lora через next/font, metadata из bio
│   └── page.tsx         Центрированное имя + тайтл
├── content/
│   └── bio.ts           Имя, тайтл, summary (источник правды для metadata)
└── lib/
    └── utils.ts         cn() — clsx + tailwind-merge
```

Дальнейшее разрастание делать **тонкими слоями**:
- `src/content/*` — статические TS-модули как источник правды (проекты, услуги, прайс, посты). Никакого дублирования данных вне `src/content/`.
- `src/components/*` — переиспользуемые UI-блоки (Header, ProjectCard, PriceTable, Post и т.д.).
- `src/app/*` — роуты App Router. Главная, `/projects/[slug]`, `/blog/[slug]`, `/services`, `/pricing` — добавлять по мере роста.
- Серверная логика (контактная форма, лиды) — server actions, не API routes (если не нужен стрим).

### Контент

Источник правды о владельце — `src/content/bio.ts`. Для metadata в `layout.tsx` нужно как минимум `name`, `title`, `summary`. Тon of voice — **на «вы», без техсленга, неформально, с лёгким юмором**. Спортивную биографию (профессиональный бодибилдинг) в публичной подаче **не использовать** — это личное, в брендинг сайта не идёт.

## Code style

- **Path alias:** `@/*` → `./src/*` (см. `tsconfig.json`). Использовать всегда вместо `../../`.
- **TypeScript strict.** Не отключать через `// @ts-ignore` или `any` без острой нужды.
- **Стили:** Tailwind v4 через `@tailwindcss/postcss`, `globals.css`. Утилита `cn` — `src/lib/utils.ts` (`clsx` + `tailwind-merge`). Шрифт по умолчанию — `Lora` через `next/font/google` как `--font-serif`. Добавлять новые шрифты — через `next/font`, не через CDN.
- **Комментарии — по умолчанию не писать.** Только когда «зачем» неочевидно: скрытое ограничение, тонкий инвариант, workaround для конкретного бага. Не описывать «что делает код».
- **Не добавлять features/абстракции/error-handling сверх задачи.** Bug fix не требует cleanup вокруг.

## Design priorities

- **Desktop — приоритет.** Layout, типографика, анимации, отступы — оптимизируются под широкий экран.
- **Mobile — адаптивно «более-менее».** Не ломаться, читаться, кликаться. Идеала на маленьких экранах не требуется, но базовый mobile-first reset в Tailwind использовать корректно.
- **Производительность:** изображения через `next/image`, шрифты через `next/font`, никаких тяжёлых клиентских библиотек ради «вау». Если нужны анимации — сначала CSS / Tailwind, потом Framer Motion / GSAP только если без них никак.

## Language

**Весь user-facing контент — только русский.** Тексты компонентов, заголовки, кнопки, ошибки — на русском. Технические идентификаторы и термины (Next.js, RAG, tool-use) — латиница как есть.

## Next.js 16 specifics

> Это **не** та Next.js, что в training data. Перед нетривиальной правкой свериться с `node_modules/next/dist/docs/01-app/` и deprecation notices.

Ключевое:
- App Router. `src/app/` — единственный роутер.
- Async dynamic APIs: `cookies()`, `headers()`, `params` — все возвращают `Promise`. В коде: `const jar = await cookies();`.
- Cache Components / `use cache` / `cacheLife` / `cacheTag` / `updateTag` пришли на смену `unstable_cache`. Если нужна кешируемость данных — читать `next/dist/docs/01-app/02-guides/caching.mdx`, не выдумывать по памяти.
- Turbopack — дефолтный bundler.
- `next.config.ts` (TypeScript), не `next.config.js`.

## Security

- Никогда не коммитить `.env.local`, ключи, токены. Файл уже в `.gitignore`.
- Все будущие `process.env` — централизованно через `src/lib/env.ts` (создать, когда понадобится).
- Любая user-facing форма (контакты, заявка) — валидация на сервере (`zod` или ручной guard), escape перед отправкой во внешние сервисы (Telegram, email, webhook).

## PR / Commit instructions

- Conventional Commits: `feat:`, `fix:`, `refactor:`, `chore:`, `docs:`. Заголовок — на английском, короткий.
- Перед коммитом: `pnpm lint` и `pnpm build` (build делает type-check) проходят.
- Не делать `--amend` опубликованных коммитов и `--force` в `main`.
- Не использовать `--no-verify` без явного запроса.

## Не делать

- Не дублировать данные о владельце вне `src/content/*`.
- Не добавлять зависимости ради «хорошо бы иметь». Минимальный стек — осознанно.
- Не возвращать чат-портфолио или скролл-эксперимент в `main` без явной просьбы. Они в архивных ветках намеренно.
- Не использовать спортивную биографию владельца в публичных текстах сайта.
