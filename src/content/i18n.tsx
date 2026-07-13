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
    productGroup: string;
    siteGroup: string;
    contributionLabel: string;
    visitLabel: string;
    items: {
      kind: "product" | "site";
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
    navLabel: string;
    footerLeft: string;
    footerRight: string;
  };
  socials: {
    label: string;
    ctaLabel: string;
    ctaHref: string;
    items: {
      kind: "github" | "telegram";
      label: string;
      href: string;
    }[];
  };
};

export const dict: Record<Locale, Dict> = {
  ru: {
    hero: {
      name: "Максим Пенкин",
      role: "Разработчик",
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
              <b>Привет, меня зовут Максим.</b> Я помогаю бизнесу{" "}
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
      back: "Назад",
      navLabel: "Проекты",
      productGroup: "Продукты и системы",
      siteGroup: "Сайты",
      contributionLabel: "Мой вклад",
      visitLabel: "Открыть проект",
      items: [
        {
          kind: "product",
          year: "2026",
          title: "AIbromotion",
          role: "Технический директор и сооснователь",
          description:
            "Собственное агентство по внедрению AI в бизнес: автоматизация, AI-агенты, маркетинг и креатив.",
          details: [
            "Отвечаю за техническое направление агентства и архитектуру решений.",
            "Проектирую AI-агентов, интеграции и автоматизации под процессы компаний.",
            "Соединяю AI-разработку с маркетингом и генеративным креативом.",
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
          kind: "product",
          year: "2026",
          title: "Geniri.ai",
          role: "Внутренняя автоматизация отдела маркетинга",
          description:
            "Система на n8n, которая связывает повторяющиеся задачи маркетинга в единый рабочий процесс.",
          details: [
            "Автоматизировал внутренние операции маркетинговой команды.",
            "Использовал n8n как оркестратор процессов и интеграций.",
          ],
          links: [
            { label: "geniri.ai", href: "https://geniri.ai/en" },
          ],
        },
        {
          kind: "product",
          year: "2025",
          title: "Telegram fit-bot",
          role: "Бот, CRM и воронка для фитнес-тренера",
          description:
            "Telegram-бот для клиентов тренера: считает КБЖУ, ведёт воронку. CRM — в Mini App.",
          details: [
            "Работает на трёх языках — русский, английский и арабский.",
            "По ответам пользователя рассчитывает КБЖУ и предлагает варианты приёмов пищи.",
            "Встроил трёхъязычную воронку продаж дополнительных услуг тренера.",
            "Для тренера — CRM в Mini App, чтобы следить за клиентами и видеть всё в одном месте.",
            "Подключил две платёжные системы: Tribute и Ziina.",
          ],
          links: [
            {
              label: "@ivan_razmazin_bot",
              href: "https://t.me/ivan_razmazin_bot",
            },
          ],
          image: {
            src: "/projects/fit-bot.png",
            alt: "Иллюстрация фитнес-тренера",
            aspect: "square",
          },
        },
        {
          kind: "product",
          year: "2025",
          title: "LOVE & PAY",
          role: "Telegram-бот для операторов криптообменника",
          description:
            "Автоматизирует расчёты операторов: курсы, маржу, валюты и итоговые суммы сделок.",
          details: [
            "Считает обменные курсы, маржу и суммы по разным валютам.",
            "Снижает объём ручных расчётов в ежедневной работе операторов.",
            "Интегрирован с несколькими внешними API.",
          ],
          links: [
            { label: "@lnpofficialbot", href: "https://t.me/lnpofficialbot" },
          ],
          image: { src: "/projects/lovepay-color.png", alt: "LOVE & PAY logo" },
        },
        {
          kind: "product",
          year: "2026",
          title: "Oplatishka",
          role: "Технический руководитель, сооснователь и solo-разработчик",
          description:
            "Сервис оплаты зарубежных цифровых продуктов из России. Полностью разработал продукт: сайт и Telegram Mini App.",
          details: [
            "Реализовал автоматическую выдачу виртуальных карт США.",
            "Спроектировал базу данных, транзакционную логику и платёжные сценарии.",
            "Подключил внешние API для приёма рублей и выпуска карт.",
            "Вхожу в тройку основателей и отвечаю за техническое направление проекта.",
          ],
          links: [
            {
              label: "oplatishka.com",
              href: "https://www.oplatishka.com/",
            },
          ],
          image: {
            src: "/projects/oplatishka.png",
            alt: "Иллюстрация Oplatishka",
            aspect: "square",
          },
        },
        {
          kind: "site",
          year: "2026",
          title: "Sofi Pvlva",
          role: "Сайт-воронка, Telegram-бот и Mini App",
          description:
            "Продукт для блогера Сони: сайт приводит к покупке, бот принимает оплату, а Mini App открывает гайд как цифровую шкатулку.",
          details: [
            "Собрал связный путь от промостраницы до оплаты в Telegram.",
            "Реализовал бота для приёма платежей и выдачи доступа.",
            "Оформил гайд в виде отдельного Mini App.",
          ],
          links: [{ label: "sofipvlva.ru", href: "https://sofipvlva.ru/" }],
        },
        {
          kind: "site",
          year: "2026",
          title: "Трак Холдинг",
          role: "Корпоративный сайт транспортной компании",
          description:
            "Сайт компании по перевозке инертных материалов и отходов бурения.",
          links: [
            {
              label: "трак-холдинг.рф",
              href: "https://трак-холдинг.рф/",
            },
          ],
          image: {
            src: "/projects/track-holding.webp",
            alt: "Логотип Трак Холдинг",
            aspect: "wide",
          },
        },
        {
          kind: "site",
          year: "2026",
          title: "РусЭко",
          role: "Корпоративный сайт производителя реагентов",
          description:
            "Сайт производителя химических реагентов для строительства нефтяных и газовых скважин.",
          links: [{ label: "ruseco72.ru", href: "https://ruseco72.ru/" }],
          image: {
            src: "/projects/ruseco.png",
            alt: "Логотип РусЭко",
            aspect: "wide",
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
      telegramLabel: "@elfuertue",
      telegramHref: "https://t.me/elfuertue",
      emailLabel: "penkin.jr@gmail.com",
      emailHref: "mailto:penkin.jr@gmail.com",
      back: "Закрыть",
      navLabel: "Контакт",
      footerLeft: "© {year} Максим Пенкин",
      footerRight: "Тюмень · удалённо",
    },
    socials: {
      label: "Я в сети",
      ctaLabel: "Обсудить проект",
      ctaHref: "https://t.me/elfuertue",
      items: [
        { kind: "github", label: "GitHub", href: "https://github.com/elfuerte72" },
        { kind: "telegram", label: "Telegram", href: "https://t.me/elfuertue" },
      ],
    },
  },
  en: {
    hero: {
      name: "Maxim Penkin",
      role: "Dev",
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
              <b>Hi, I&apos;m Maxim.</b> I help businesses{" "}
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
            "Drop a line. I’ll tell you honestly what’s worth automating — and what’s better left alone.",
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
      back: "Back",
      navLabel: "Projects",
      productGroup: "Products and systems",
      siteGroup: "Websites",
      contributionLabel: "My contribution",
      visitLabel: "Open project",
      items: [
        {
          kind: "product",
          year: "2026",
          title: "AIbromotion",
          role: "CTO and co-founder",
          description:
            "My agency for bringing AI into business: automation, AI agents, marketing, and creative production.",
          details: [
            "Lead the agency’s technical direction and solution architecture.",
            "Design AI agents, integrations, and automations around business processes.",
            "Connect AI engineering with marketing and generative creative work.",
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
          kind: "product",
          year: "2026",
          title: "Geniri.ai",
          role: "Internal marketing automation",
          description:
            "An n8n system that connects recurring marketing tasks into one operating workflow.",
          details: [
            "Automated internal operations for the marketing team.",
            "Used n8n to orchestrate processes and integrations.",
          ],
          links: [
            { label: "geniri.ai", href: "https://geniri.ai/en" },
          ],
        },
        {
          kind: "product",
          year: "2025",
          title: "Telegram fit-bot",
          role: "Bot, CRM and funnel for a fitness coach",
          description:
            "Telegram bot for a coach’s clients: computes macros and runs a funnel. CRM lives in a Mini App.",
          details: [
            "Works in three languages — Russian, English, and Arabic.",
            "Calculates macros and suggests meal options from the user’s answers.",
            "Runs a three-language sales funnel for the coach’s additional services.",
            "For the trainer — a Mini App CRM to track clients and see everything in one place.",
            "Integrated two payment systems: Tribute and Ziina.",
          ],
          links: [
            {
              label: "@ivan_razmazin_bot",
              href: "https://t.me/ivan_razmazin_bot",
            },
          ],
          image: {
            src: "/projects/fit-bot.png",
            alt: "Fitness coach illustration",
            aspect: "square",
          },
        },
        {
          kind: "product",
          year: "2025",
          title: "LOVE & PAY",
          role: "Telegram bot for crypto exchange operators",
          description:
            "Automates operator calculations: rates, margins, currencies, and final deal amounts.",
          details: [
            "Calculates exchange rates, margins, and amounts across multiple currencies.",
            "Reduces manual calculations in the operators’ daily workflow.",
            "Integrates with several external APIs.",
          ],
          links: [
            { label: "@lnpofficialbot", href: "https://t.me/lnpofficialbot" },
          ],
          image: { src: "/projects/lovepay-color.png", alt: "LOVE & PAY logo" },
        },
        {
          kind: "product",
          year: "2026",
          title: "Oplatishka",
          role: "Technical lead, co-founder, and solo developer",
          description:
            "A service for paying for international digital products from Russia. I built the website and Telegram Mini App end to end.",
          details: [
            "Implemented automatic issuance of virtual US cards.",
            "Designed the database, transaction logic, and payment flows.",
            "Integrated external APIs for ruble payments and card issuing.",
            "One of three founders, responsible for the product’s technical direction.",
          ],
          links: [
            {
              label: "oplatishka.com",
              href: "https://www.oplatishka.com/",
            },
          ],
          image: {
            src: "/projects/oplatishka.png",
            alt: "Oplatishka illustration",
            aspect: "square",
          },
        },
        {
          kind: "site",
          year: "2026",
          title: "Sofi Pvlva",
          role: "Sales website, Telegram bot, and Mini App",
          description:
            "A product for creator Sonya: the website leads to purchase, the bot accepts payment, and a jewelry-box-style Mini App opens the guide.",
          details: [
            "Built a continuous journey from the promotional website to Telegram payment.",
            "Implemented the payment and access-delivery bot.",
            "Packaged the guide as a dedicated Mini App.",
          ],
          links: [{ label: "sofipvlva.ru", href: "https://sofipvlva.ru/" }],
        },
        {
          kind: "site",
          year: "2026",
          title: "Truck Holding",
          role: "Transport company website",
          description:
            "A corporate website for bulk materials and drilling waste transportation.",
          links: [
            {
              label: "трак-холдинг.рф",
              href: "https://трак-холдинг.рф/",
            },
          ],
          image: {
            src: "/projects/track-holding.webp",
            alt: "Truck Holding logo",
            aspect: "wide",
          },
        },
        {
          kind: "site",
          year: "2026",
          title: "RusEco",
          role: "Chemical manufacturer website",
          description:
            "A corporate website for a manufacturer of oil and gas well construction chemicals.",
          links: [{ label: "ruseco72.ru", href: "https://ruseco72.ru/" }],
          image: {
            src: "/projects/ruseco.png",
            alt: "RusEco logo",
            aspect: "wide",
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
      telegramLabel: "@elfuertue",
      telegramHref: "https://t.me/elfuertue",
      emailLabel: "penkin.jr@gmail.com",
      emailHref: "mailto:penkin.jr@gmail.com",
      back: "Close",
      navLabel: "Contact",
      footerLeft: "© {year} Maxim Penkin",
      footerRight: "Tyumen · remote",
    },
    socials: {
      label: "Find me",
      ctaLabel: "Discuss a project",
      ctaHref: "https://t.me/elfuertue",
      items: [
        { kind: "github", label: "GitHub", href: "https://github.com/elfuerte72" },
        { kind: "telegram", label: "Telegram", href: "https://t.me/elfuertue" },
      ],
    },
  },
};
