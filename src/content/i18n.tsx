export type Locale = "ru" | "en";

export const LOCALES: Locale[] = ["ru", "en"];

export type ManifestoPlate = {
  imageAlt: string;
  headline: React.ReactNode;
  paragraphs: string[];
  meta?: React.ReactNode;
};

export type Dict = {
  hero: {
    name: string;
    role: string;
    slogan: string;
    subtitle: string;
  };
  manifesto: {
    kicker: string;
    plates: ManifestoPlate[];
  };
  cinematic: {
    line: string[]; // words
  };
  projects: {
    marker: string;
    title: (parts: { accent: (s: string) => React.ReactNode }) => React.ReactNode;
    seeAll: string;
    back: string;
    navLabel: string;
    items: {
      year: string;
      title: string;
      role: string;
      description: string;
      details?: string[];
      links?: { label: string; href: string }[];
      stack?: string[];
      image?: { src: string; alt: string; aspect?: "wide" | "square" | "circle" };
    }[];
  };
  services: {
    marker: string;
    title: (parts: { accent: (s: string) => React.ReactNode }) => React.ReactNode;
    items: {
      title: string;
      description: string;
      from: string;
      delivery: string;
    }[];
  };
  contact: {
    marker: string;
    title: (parts: { accent: (s: string) => React.ReactNode }) => React.ReactNode;
    sub: string;
    telegramLabel: string;
    telegramHref: string;
    emailLabel: string;
    emailHref: string;
    back: string;
    footerLeft: string;
    footerRight: string;
  };
  socials: {
    label: string;
    items: {
      kind: "github" | "telegram" | "linkedin" | "hh" | "gmail";
      label: string;
      href: string;
    }[];
  };
};

export const dict: Record<Locale, Dict> = {
  ru: {
    hero: {
      name: "Макс Пенькин",
      role: "AI-инженер · B2B-автоматизации",
      slogan: "AI, который тихо работает на вас.",
      subtitle: "Беру на себя рутину — переписки, отчёты, повторяющиеся задачи.",
    },
    manifesto: {
      kicker:
        "Три кадра о том, как искусственный интеллект приходит работать к вам в тишине.",
      plates: [
        {
          imageAlt:
            "пустая комната на blue hour · фигура в дверном проёме",
          headline: (
            <>
              <b>Привет, меня зовут Макс.</b> Я помогаю бизнесу{" "}
              <em>перестать делать руками</em> то, что давно может делать AI.
            </>
          ),
          paragraphs: [],
        },
        {
          imageAlt:
            "архивный коридор · мягкий свет лампы",
          headline: (
            <>
              Не революция. Просто <em>тихий ассистент</em> в вашу команду.
            </>
          ),
          paragraphs: [
            "Он берёт на себя рутину — переписки, отчёты, повторяющиеся задачи — и работает фоном, не отвлекая.",
            "Просто и понятно.",
          ],
        },
        {
          imageAlt:
            "широкий план — пустой стол, окно, раннее утро",
          headline: (
            <>
              Если у вас в голове крутится мысль{" "}
              <em>«вот это бы перестать делать руками»</em> — нам есть о чём
              поговорить.
            </>
          ),
          paragraphs: [
            "Напишите. Расскажу честно, что стоит автоматизировать, а что лучше оставить как есть.",
          ],
          meta: (
            <>
              <a href="#contact">Написать</a>
              <a href="#projects">Посмотреть проекты</a>
            </>
          ),
        },
      ],
    },
    cinematic: {
      line: ["Они", "работают", "тихо.", "Пока", "вы", "спите."],
    },
    projects: {
      marker: "02 — Избранные проекты",
      title: ({ accent }) => <>Что я делаю {accent("в проде.")}</>,
      seeAll: "Все проекты →",
      back: "Закрыть",
      navLabel: "Проекты",
      items: [
        {
          year: "2026",
          title: "AIbromotion",
          role: "CTO и сооснователь",
          description:
            "Продакшн-студия и AI-команда. От ролика до агента — под ключ.",
          details: [
            "Видеопроизводство: рекламные ролики, сценарии, съёмка, монтаж, цветокоррекция, звуковой дизайн.",
            "AI-аватары и цифровые ведущие — синтез голоса, липсинк, локализация без повторных съёмок.",
            "AI-агенты для продаж и поддержки 24/7 — Telegram, WhatsApp, MAX, интеграции с CRM и таблицами.",
            "Автоматизация документооборота: бот извлекает данные из УПД, заносит в таблицы, передаёт горячих лидов менеджеру.",
          ],
          links: [
            { label: "aibromotion.ru", href: "https://aibromotion.ru" },
          ],
          image: {
            src: "/projects/aibromotion.svg",
            alt: "AIbromotion logo",
            aspect: "wide",
          },
        },
        {
          year: "2026",
          title: "Geniri.ai",
          role: "AI-пайплайн для маркетинга и контент-бот",
          description:
            "Маркетинговый AI-пайплайн и Telegram-бот для контент-операций. Гибрид n8n и кода.",
          details: [
            "Маркетинговый пайплайн: выявление болей аудитории, SWOT-анализ, генератор УТП, анализ конкурентов, поиск лидов.",
            "Telegram-бот для редакции: ищет новости и статьи, доводит их до готового поста в канал.",
            "Весь цикл автоматизирован — от исходника до публикации, без ручных пересборок.",
            "Гибридная сборка: n8n как оркестратор, кастомный код там, где no-code упирается в потолок.",
          ],
          links: [
            { label: "geniri.ai", href: "https://geniri.ai/en" },
          ],
        },
        {
          year: "2025",
          title: "Telegram fit-bot",
          role: "Бот, CRM и воронка для фитнес-тренера",
          description:
            "Telegram-бот для клиентов тренера: считает КБЖУ, ведёт воронку. CRM — в Mini App.",
          details: [
            "Работает на трёх языках — русский, английский и арабский.",
            "Бот задаёт клиенту вопросы и на их основе генерирует индивидуальный КБЖУ и приёмы пищи.",
            "После расчёта запускается 5-дневная воронка продаж.",
            "Для тренера — CRM в Mini App, чтобы следить за клиентами и видеть всё в одном месте.",
          ],
          links: [
            {
              label: "@ivan_razmazin_bot",
              href: "https://t.me/ivan_razmazin_bot",
            },
          ],
          image: { src: "/projects/_fit-bot-orig.jpg", alt: "Fit-bot illustration", aspect: "circle" },
        },
        {
          year: "2025",
          title: "LOVE & PAY",
          role: "Telegram Mini App для криптообменника",
          description:
            "Криптообмен внутри Telegram. Десятки пар, мгновенный вывод, без переходов наружу.",
          details: [
            "Реализовано как Telegram Mini App — клиент проходит весь сценарий внутри Telegram, без переходов на внешние сайты.",
            "Большой набор активов и сетей: USDT, BTC, ETH, TON, BNB и другие — с актуальными курсами и прозрачной комиссией.",
            "Обмен, вывод и перевод объединены в один шаг — клиент видит результат сразу, без долгих подтверждений.",
            "Под капотом — устойчивые интеграции с провайдером ликвидности и обработка комплаенса на каждой заявке.",
          ],
          links: [
            { label: "@lnpofficialbot", href: "https://t.me/lnpofficialbot" },
          ],
          image: { src: "/projects/lovepay-color.png", alt: "LOVE & PAY logo" },
        },
        {
          year: "2025",
          title: "Lava Media",
          role: "Автоматизация конкурентной видео-разведки",
          description:
            "Пайплайн, который сам собирает релевантные видео конкурентов по настраиваемым фильтрам.",
          details: [
            "Поиск подходящих видео у конкурентов по настраиваемым фильтрам — темы, площадки, период, метрики.",
            "На выходе — готовый список с превью и прямыми ссылками, без ручного парсинга.",
            "Фильтры настраиваются под задачу: легко переиспользовать пайплайн под новую нишу или клиента.",
            "Сокращает рутину команды контента до пары кликов — медиа-байеры и продюсеры получают чистый материал.",
          ],
          image: {
            src: "/projects/lava-media.png",
            alt: "Lava Media logo",
            aspect: "circle",
          },
        },
      ],
    },
    services: {
      marker: "03 — Услуги и прайс",
      title: ({ accent }) => <>Что можно {accent("заказать.")}</>,
      items: [
        {
          title: "AI-агент под задачу",
          description:
            "Полный цикл: спека → прототип → прод на вашей инфре. Claude или OpenAI, tool-use, RAG, человеко-в-цикле там, где нужно.",
          from: "от 250 000 ₽",
          delivery: "3–5 недель",
        },
        {
          title: "Telegram-бот / Mini App",
          description:
            "Бот с платежами, RAG-поиском, рассылками. Mini App с авторизацией через Telegram, своей админкой и аналитикой.",
          from: "от 150 000 ₽",
          delivery: "2–3 недели",
        },
        {
          title: "n8n-связка",
          description:
            "Сложная автоматизация (5–9 взаимосвязанных воркфлоу). Когда уже что-то есть, но «висит на одном человеке».",
          from: "от 80 000 ₽",
          delivery: "1–2 недели",
        },
        {
          title: "Консультация / аудит",
          description:
            "Час разговора + письменный отчёт: что стоит автоматизировать, во сколько обойдётся, какие подводные.",
          from: "15 000 ₽",
          delivery: "за 3 дня",
        },
      ],
    },
    contact: {
      marker: "04 — Если откликается",
      title: ({ accent }) => (
        <>
          Напишите. {accent("Расскажу, чем смогу помочь.")}
        </>
      ),
      sub: "Telegram — основной канал. Отвечаю в течение дня.",
      telegramLabel: "@mxpkns",
      telegramHref: "https://t.me/mxpkns",
      emailLabel: "penkin.jr@gmail.com",
      emailHref: "mailto:penkin.jr@gmail.com",
      back: "Закрыть",
      footerLeft: "© {year} Макс Пенькин",
      footerRight: "Тюмень · удалённо",
    },
    socials: {
      label: "Я в сети",
      items: [
        { kind: "github", label: "GitHub", href: "https://github.com/elfuerte72" },
        { kind: "telegram", label: "Telegram", href: "https://t.me/mxpkns" },
        {
          kind: "linkedin",
          label: "LinkedIn",
          href: "https://www.linkedin.com/in/maxim-penkin-b66258353/",
        },
        {
          kind: "gmail",
          label: "Gmail",
          href: "mailto:penkin.jr@gmail.com",
        },
      ],
    },
  },
  en: {
    hero: {
      name: "Max Penkin",
      role: "AI engineer · B2B automations",
      slogan: "AI that quietly works for you.",
      subtitle: "I take the routine off your plate — messages, reports, repetitive tasks.",
    },
    manifesto: {
      kicker:
        "Three frames on how artificial intelligence quietly comes to work for you.",
      plates: [
        {
          imageAlt:
            "empty room at blue hour · figure framed by doorway",
          headline: (
            <>
              <b>Hi, I&apos;m Max.</b> I help businesses{" "}
              <em>stop doing by hand</em> what AI can already do for them.
            </>
          ),
          paragraphs: [],
        },
        {
          imageAlt:
            "archive corridor · soft lamp light",
          headline: (
            <>
              Not a revolution. Just a <em>quiet assistant</em> on your team.
            </>
          ),
          paragraphs: [
            "It takes on the routine — messages, reports, repetitive tasks — and works in the background, without distraction.",
            "Simple and clear.",
          ],
        },
        {
          imageAlt:
            "wide shot — empty desk, window, early morning",
          headline: (
            <>
              If you ever catch yourself thinking{" "}
              <em>&ldquo;I&rsquo;d love to stop doing this by hand&rdquo;</em>{" "}
              — we have something to talk about.
            </>
          ),
          paragraphs: [
            "Drop a line. I&rsquo;ll tell you honestly what&rsquo;s worth automating — and what&rsquo;s better left alone.",
          ],
          meta: (
            <>
              <a href="#contact">Say hello</a>
              <a href="#projects">See projects</a>
            </>
          ),
        },
      ],
    },
    cinematic: {
      line: ["They", "work", "quietly.", "While", "you", "sleep."],
    },
    projects: {
      marker: "02 — Selected projects",
      title: ({ accent }) => <>What I ship {accent("to prod.")}</>,
      seeAll: "All projects →",
      back: "Close",
      navLabel: "Projects",
      items: [
        {
          year: "2026",
          title: "AIbromotion",
          role: "CTO and co-founder",
          description:
            "Production studio and AI team. From ad films to agents — end to end.",
          details: [
            "Video production: ads, scripts, shoots, editing, color, sound design.",
            "AI avatars and digital hosts — voice synthesis, lipsync, localization with no reshoots.",
            "24/7 AI agents for sales and support — Telegram, WhatsApp, MAX, CRM and spreadsheet integrations.",
            "Document automation: a bot extracts data from invoices, fills sheets, and hands hot leads to the manager.",
          ],
          links: [
            { label: "aibromotion.ru", href: "https://aibromotion.ru" },
          ],
          image: {
            src: "/projects/aibromotion.svg",
            alt: "AIbromotion logo",
            aspect: "wide",
          },
        },
        {
          year: "2026",
          title: "Geniri.ai",
          role: "AI marketing pipeline and content bot",
          description:
            "An AI marketing pipeline and a Telegram content bot. Built as a hybrid of n8n and custom code.",
          details: [
            "Marketing pipeline: audience pain discovery, SWOT analysis, USP generator, competitor analysis, lead sourcing.",
            "Telegram bot for the editorial team: finds news and articles and turns them into channel-ready posts.",
            "End-to-end automation — from source to publication, no manual stitching.",
            "Hybrid build: n8n as the orchestrator, custom code where no-code hits a ceiling.",
          ],
          links: [
            { label: "geniri.ai", href: "https://geniri.ai/en" },
          ],
        },
        {
          year: "2025",
          title: "Telegram fit-bot",
          role: "Bot, CRM and funnel for a fitness coach",
          description:
            "Telegram bot for a coach&rsquo;s clients: computes macros and runs a funnel. CRM lives in a Mini App.",
          details: [
            "Works in three languages — Russian, English, and Arabic.",
            "The bot asks the client a few questions and generates a personal macros plan and meal suggestions from the answers.",
            "Once that&rsquo;s ready, a 5-day sales funnel kicks in.",
            "For the trainer — a Mini App CRM to track clients and see everything in one place.",
          ],
          links: [
            {
              label: "@ivan_razmazin_bot",
              href: "https://t.me/ivan_razmazin_bot",
            },
          ],
          image: { src: "/projects/_fit-bot-orig.jpg", alt: "Fit-bot illustration", aspect: "circle" },
        },
        {
          year: "2025",
          title: "LOVE & PAY",
          role: "Telegram Mini App for a crypto exchange",
          description:
            "Crypto swaps inside Telegram. Many pairs, instant withdraw, no jumps to external sites.",
          details: [
            "Built as a Telegram Mini App — the client stays inside Telegram for the whole flow, no jumps to external sites.",
            "Broad asset and network support: USDT, BTC, ETH, TON, BNB and more — with live rates and transparent fees.",
            "Swap, withdraw and transfer are merged into one step — the client sees the result immediately.",
            "Backed by resilient liquidity integrations and compliance handling on every request.",
          ],
          links: [
            { label: "@lnpofficialbot", href: "https://t.me/lnpofficialbot" },
          ],
          image: { src: "/projects/lovepay-color.png", alt: "LOVE & PAY logo" },
        },
        {
          year: "2025",
          title: "Lava Media",
          role: "Competitor video-intelligence automation",
          description:
            "A pipeline that pulls relevant competitor videos on its own, using configurable filters.",
          details: [
            "Finds matching competitor videos through configurable filters — topics, platforms, time window, metrics.",
            "Returns a ready list with previews and direct URLs — no manual scraping.",
            "Filters adapt per brief: the same pipeline gets reused across niches and clients.",
            "Cuts the content team&rsquo;s routine to a couple of clicks — media buyers and producers get clean source material.",
          ],
          image: {
            src: "/projects/lava-media.png",
            alt: "Lava Media logo",
            aspect: "circle",
          },
        },
      ],
    },
    services: {
      marker: "03 — Services & pricing",
      title: ({ accent }) => <>What you can {accent("commission.")}</>,
      items: [
        {
          title: "AI agent, scoped",
          description:
            "Full cycle: spec → prototype → prod on your infra. Claude or OpenAI, tool-use, RAG, human-in-the-loop where it matters.",
          from: "from $2,800",
          delivery: "3–5 weeks",
        },
        {
          title: "Telegram bot / Mini App",
          description:
            "Bot with payments, RAG search, broadcasts. Mini App with Telegram auth, admin panel, and analytics.",
          from: "from $1,700",
          delivery: "2–3 weeks",
        },
        {
          title: "n8n flow",
          description:
            "Heavy automation (5–9 interlinked workflows). When something already exists but \"lives on one person.\"",
          from: "from $900",
          delivery: "1–2 weeks",
        },
        {
          title: "Consult / audit",
          description:
            "One hour call + written report: what's worth automating, what it'll cost, what to watch for.",
          from: "$170",
          delivery: "3 days",
        },
      ],
    },
    contact: {
      marker: "04 — If it resonates",
      title: ({ accent }) => (
        <>
          Drop a line. {accent("I’ll tell you what fits.")}
        </>
      ),
      sub: "Telegram is the main channel. I reply within the day.",
      telegramLabel: "@mxpkns",
      telegramHref: "https://t.me/mxpkns",
      emailLabel: "penkin.jr@gmail.com",
      emailHref: "mailto:penkin.jr@gmail.com",
      back: "Close",
      footerLeft: "© {year} Max Penkin",
      footerRight: "Tyumen · remote",
    },
    socials: {
      label: "Find me",
      items: [
        { kind: "github", label: "GitHub", href: "https://github.com/elfuerte72" },
        { kind: "telegram", label: "Telegram", href: "https://t.me/mxpkns" },
        {
          kind: "linkedin",
          label: "LinkedIn",
          href: "https://www.linkedin.com/in/maxim-penkin-b66258353/",
        },
        {
          kind: "gmail",
          label: "Gmail",
          href: "mailto:penkin.jr@gmail.com",
        },
      ],
    },
  },
};
