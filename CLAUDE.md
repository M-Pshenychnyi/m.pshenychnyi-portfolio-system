@AGENTS.md

# Дизайн-система сайту-портфоліо

## Проєкт і стек

- Сайт-портфоліо M. Pshenychnyi (UI/UX Designer), мови UA / EN.
- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4.
- Storybook 10 (`@storybook/nextjs-vite`, аддони `docs` і `a11y`).
- Анімації: GSAP (`gsap`, `@gsap/react`, плагін `ScrollTrigger`), правила в розділі «Анімації».
- Код: `src/app` (сторінки сайту в `src/app/(site)`, адмінка в `src/app/(keystatic)`, стилі), `src/components`, `src/assets` (картинки), `src/foundations` (сторінка токенів).
- Команди: `npm run dev`, `npm run lint`, `npm run storybook`, `npm run build` (спершу Storybook, потім сайт).

## Робота з Git

- Уся робота ведеться в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Кольори

Усі токени оголошені в блоці `@theme static` у `src/app/globals.css`, значення живуть тільки там. Стандартну палітру Tailwind скинуто (`--color-*: initial`).

| Токен | Для чого | Приклади класів |
|---|---|---|
| `canvas` | фон сторінки; текст на заливці `ink`; фон вимкненого поля | `bg-canvas`, `text-canvas` |
| `surface` | поверхня карток, полів і панелі меню; hover-заливка; вимкнена кнопка | `bg-surface`, `hover:bg-surface` |
| `line` | декоративні лінії та рамки карток, не межі полів і кнопок | `border-line` |
| `accent` | акцентна заливка: `primary`-кнопка, вибрана мова, активний пункт меню | `bg-accent` |
| `ink` | основний текст, межі, контур фокусу, hover-заливка `primary` | `text-ink`, `border-ink`, `outline-ink` |
| `ink-muted` | приглушений текст і `placeholder`; межі полів, кнопок без заливки, вимкнених | `text-ink-muted`, `border-ink-muted` |
| `danger` | помилка: межа поля, текст та іконка | `border-danger`, `text-danger` |

## Типографіка

Висота рядка, трекінг і жирність входять у токен розміру, окремими класами їх не задавай.

| Клас розміру | Де вживається |
|---|---|
| `text-caption` | підписи полів, пояснення, помилки, опис картки |
| `text-body` | кнопки `md`, меню, поля, назва картки |
| `text-lead` | кнопки `lg`, вступний абзац на широкому екрані |
| `text-heading` | заголовки розділів, `h1` на вузькому екрані |
| `text-display` | головний заголовок: `text-heading lg:text-display` |

Шрифти підключені в `src/app/fonts.ts`:

- `font-display` (Schibsted Grotesk): великі заголовки, **лише латиниця**. Кириличний заголовок: `font-body text-heading`.
- `font-lead` (Noto Sans): вступний абзац.
- `font-body` (Inter): увесь інший текст; стоїть на `<body>`.

## Відступи, радіуси й пропорції

- Відступи без окремих токенів: кроки 2, 3, 4, 6, 8 (8, 12, 16, 24, 32 px), наприклад `gap-2`, `py-3`, `px-6`.
- Радіуси: `rounded-control` (кнопки, поля, пункти меню, перемикач мови, контур логотипа), `rounded-card` (картки, панель меню).
- Пропорції: `aspect-cover` (обкладинка картки), `aspect-portrait` (портрет), `aspect-logo` (логотип).
- Лише для сторінок: `max-w-page` (`--container-page`), `py-section` (`--spacing-section`).
- Лише для `Logo`: `w-logo-compact` (`--container-logo-compact`), `w-logo` (`--container-logo`, від `xl`).
- Точки адаптації в коді: `sm` (сітка карток в історії), `lg` (меню в рядок, дві колонки), `xl` (шапка в один рядок).
- Фокус: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink`.
- Переходи станів: лише Tailwind, `duration-200 ease-out`; зсув і масштаб тільки під `motion-safe:`. `outline-canvas` у спокої дає плавну появу контуру фокусу.

## Компоненти

Усі лежать у `src/components/<Назва>.tsx`, історія з описом поруч: `<Назва>.stories.tsx`.

### Button

- Дія або перехід (з `href` стає посиланням). Пропси: `variant`, `size`, `disabled`, `disabledHint`, `href`.
- Варіанти: `primary`, `secondary`; розміри: `md`, `lg`.
- Стани: default, hover, focus, натискання, disabled (`aria-disabled`, пунктирна межа, пояснення під кнопкою, лишається у фокусі).

### FormField

- Поле з підписом зверху: однорядкове (`input`) або багаторядкове (`multiline`, `textarea`, для повідомлення). Пропси: `label`, `defaultValue`, `error`, `errorText`, `errorPrefix`, `hint` (підказка під полем; поки є помилка, на її місці текст помилки), `disabled`, `multiline`, `rows`, `id`, `autoComplete`, інші атрибути `input` / `textarea`.
- `id` стоїть на самому полі (для посилань `#id` зі зведення помилок); текст помилки має id `<id>-error` і прихований префікс `errorPrefix` («Помилка:», для EN `Error:`).
- Стани: default, hover, focus, натискання, заповнене, помилка (`aria-invalid`, іконка й текст), disabled (атрибут `disabled`, помилка не показується).
- Не для списків і прапорців.

### WorkCard

- Картка роботи, клікабельна вся. Пропси: `href`, `title`, `description`, `cover` (імпорт із `src/assets` або `{ src, width, height }` зі справжніми розмірами), `coverAlt`, `role`, `year`, `tags`.
- Стани: default, hover (межа `ink`, назва підкреслена, підйом), focus, натискання.
- Усередину не клади кнопки чи посилання; ширину задає сітка сторінки.

### Navigation

- Меню сайту разом з ім'ям (`Logo`, веде на `/`). Пропси: `items` (без головної), `label`, `menuLabel`, `className`, `listClassName`. Активний пункт визначає сам через `usePathname`.
- Вигляд: рядок від `lg`; нижче ім'я ліворуч і кнопка-іконка `Button secondary` праворуч (disclosure: назва «Меню», `aria-expanded`, `aria-controls`), панель поверх контенту. Закривається Escape, натисканням пункту, зміною адреси.
- Стани пункту: default, hover, focus, активний (`aria-current="page"`, заливка `accent`). Ім'я: default, hover, focus; на `/` лише `aria-current="page"`, без заливки.

### Logo

- Логотип-підпис, веде на головну. Пропси: `href`, `aria-current`, `onClick`. Тільки на світлому фоні.
- Стани: default, hover, focus, активний (`aria-current="page"`, вигляд як у default, без заливки).

### LanguageSwitch

- Перемикач UA / EN. Пропси: `value` (`uk`, `en`), `onChange`. Тексти сам не перекладає.
- Стани: вибрана мова (`aria-pressed`), невибрана, hover на невибраній, focus.

## Правила

- Кольори, розміри тексту, радіуси й пропорції бери тільки з токенів.
- Не використовуй класи, яких немає в `@theme` (`text-white`, `bg-black`, `text-sm`, `rounded-lg`, `aspect-video`). Tailwind про них не попереджає, тому перевіряй сам.
- Нових кольорів не додавай; hex і rgb поза `globals.css` не пиши.
- Відступи в компонентах: тільки 8, 12, 16, 24, 32 px (числа 2, 3, 4, 6, 8 у класах).
- `max-w-page` і `py-section` використовуй тільки на сторінках і в секціях сторінки (`src/components/sections/`), не в компонентах системи.
- Ширини курсу в класах Tailwind: 375 без префікса, 768 `md:`, 1024 `lg:`, 1440 `xl:` (діє від 1280). `sm:` і `2xl:` не використовуй.
- Кожна секція сторінки: окремий компонент у `src/components/sections/`. Секції не є компонентами системи, історій у Storybook не потребують.
- Шапка і футер — лише в `src/app/(site)/layout.tsx`, сторінки їх не повторюють.
- Довільні значення в квадратних дужках заборонені (`p-[13px]`, `h-[150px]`, `text-[#...]`).
- Спершу використовуй готові компоненти; нові замість них не створюй.
- Кожен інтерактивний елемент має стани default, hover, focus і disabled; поле форми ще й помилку.
- Вимкнена кнопка: `aria-disabled` з поясненням, а не атрибут `disabled`.
- Картинки лежать у `src/assets` та імпортуються: `import cover from "@/assets/work-cover-example.png"`.
- Після зміни компонента в тому ж кроці онови його історію (`argTypes`, `args`) і документацію в Storybook.
- Після зміни `@theme` онови `src/foundations/Tokens.mdx`.

## Анімації

Для анімацій використовуємо GSAP, інших бібліотек анімацій не додаємо.

Перед будь-якою роботою з рухом відкрий скіл [animations](.claude/skills/animations/SKILL.md): там повні правила, нижче їх коротка версія. Після переходу на іншу сторінку й повернення назад усі блоки мають бути видно, анімація не може лишати їх прозорими.

- Підключення: `src/lib/gsap.ts`, там реєструються плагіни. `gsap`, `ScrollTrigger` і `useGSAP` імпортуй лише з `@/lib/gsap`; новий плагін спершу додай туди.
- Код анімацій: клієнтські компоненти-обгортки в `src/components/motion/`. Це не компоненти системи, історій у Storybook не потребують.
- Секції й сторінки лишаються серверними: вони лише загортають вміст в обгортку, `"use client"` заради анімації в них не додавай.
- Стани наведення, фокусу й натискання роби класами Tailwind, не GSAP. `data-intro` і `data-reveal` не став на елементи з власним CSS-переходом (кнопки): загорни їх у блок.
- Анімація запускається в `useGSAP` зі `scope` (ref обгортки), тоді прибирання автоматичне.
- Вимкнений у системі рух (`prefers-reduced-motion: reduce`): сайт не рухається, але не стає «різким».
  - Прибрано: зсуви, масштаб, розкриття фото й ліній, рух фото за скролом, підйом і стискання карток та кнопок.
  - Лишається: плавне проявлення прозорістю, зміна кольорів у станах і перетікання між сторінками.
  - У GSAP: `gsap.matchMedia()` з умовами `MOTION` з `motion/motion.ts`; у гілці `reduced` анімуй лише `opacity`. У Tailwind: зсув і масштаб тільки під `motion-safe:`.
  - Кожну нову анімацію перевір в обох режимах.
- Вміст видимий без JavaScript: не ховай його класами чи CSS заради появи, початковий стан задавай у GSAP (`gsap.from`). Виняток — появи `Intro` і `Reveal` (нижче).
- Анімуй лише зсув, масштаб і прозорість (`x`, `y`, `scale`, `opacity`), не розміри й відступи. Для розкриття фото — `clipPath`.
- Поява першого екрана: `motion/Intro.tsx` (порядок і час у `STEPS`, разом не довше 1,5 с). Елементи позначай `data-intro="label|title|text|button|photo"`, текст заголовка загортай у `motion/Words.tsx` (не `SplitText`: мова змінює тексти). До запуску скрипта їх ховає правило в `globals.css`, щоб екран не блимав; якщо скрипт не запустився, через 3 с вони з'являються самі.
- Поява при скролі: `motion/Reveal.tsx`, елементи з `data-reveal="title|line|photo|card|item"`. Одна поява 700 мс, кожен елемент один раз (`data-revealed`). Картки кейсів виходять по одній з паузою 250 мс (`data-reveal-step` у `WorkGrid`), обкладинка разом із карткою. Заголовки з `Words`.
- Рух фото за скролом: `data-parallax` на рамці з `overflow-hidden` навколо картинки. Скріншоти в тексті кейсу не рухаємо, щоб не обрізати.
- Елемент має або `data-intro`, або `data-reveal`, не обидва. Не став `data-reveal` на те, що перемонтовується з `key` (наприклад, `<form>`).
- Нова сторінка: вміст загорни в `Reveal`, перший екран у `Intro`, познач елементи.
- Перевіряючи анімації в панелі браузера, тримай її відкритою: у прихованій кадри майже не малюються.
- Перехід між сторінками: не GSAP, а `ViewTransition` з React у `motion/PageTransition.tsx` (crossfade). Кожен новий `page.tsx` сайту загортай у нього.
- Довідка: скіли `gsap-*` у `.claude/skills/`.

## Форма заявки

- Форма на сторінці `/contact`: `src/components/sections/ContactForm.tsx`; перевірка полів і пастка для ботів: `src/lib/contactForm.ts`.
- Серверна функція (Server Action): `submitContact` у `src/app/actions/contact.ts`. Після перевірки полів і пастки надсилає лист через Resend (`resend.emails.send()`), клієнт `Resend` створюється всередині функції.
- Лист: від `Портфоліо <onboarding@resend.dev>`, кому `m.pshenychnyi.design@gmail.com`, `replyTo` — пошта відвідувача, тема «Заявка з сайту від [ім'я]», текст простим `text` без HTML.
- Будь-який збій (немає ключа, виняток, `error` у відповіді Resend) повертає `status: "failure"`: форма лишається з введеним, над нею текст збою. Помилка йде в `console.error` на сервері, без ключа.
- Ключ API: змінна `RESEND_API_KEY` у `.env.local` (локально) і в Environment Variables проєкту на Vercel. Ключ у код не пишемо.
- Файли `.env*` не відкриваємо й не читаємо; вони в `.gitignore` і не відстежуються Git.

## CMS Keystatic

- Режим поки локальний (`storage: local`), підключення до GitHub буде пізніше. Адмінка: `npm run dev`, адреса `/keystatic`.
- Конфіг: `keystatic.config.tsx` у корені. Колекція `work` (кейси): title, slug (вводиться вручну, лише `a-z`, цифри й дефіс), role, year, order (обов'язкове, без повторів), tags, summary, cover, coverAlt, content (Markdoc), draft, ogImage.
- Кейси лежать у `src/content/work/<slug>/index.mdoc`.
- Картинки кейсів: `public/images/work/<slug>/`; теку зі slug Keystatic додає сам, `{slug}` у шляху не пишемо.
- Два кореневі layout через route groups, адреси сторінок не змінюються: `src/app/(site)/layout.tsx` (сайт: шапка, футер, фон) і `src/app/(keystatic)/layout.tsx` (адмінка на весь екран; `await connection()` загорнуто в `<Suspense>`, інакше збірка падає на `/keystatic`).
- Сторінка адмінки: `makePage(config)` викликається лише в клієнтському файлі `keystatic.tsx` (`"use client"`), `page.tsx` його реекспортує; інакше адмінка порожня.
- Нові сторінки сайту додавай у `src/app/(site)/`.
- На сайті лише кейси з `draft: false`, за зростанням `order`: `src/lib/work.ts` (`getPublishedWork`, `getPublishedCase`). Чернетка не потрапляє в список, у `generateStaticParams` і дає 404 за прямою адресою. Розміри картинок кейсу беруться з файлу в `public/images/work`.
- Дані читаються з `"use cache"`: dev-сервер після правки в адмінці показує зміни не одразу (кеш скидається при зміні коду або перезапуску), а на продакшні кейси оновлюються з новим деплоєм.

## Превʼю чернеток

- Кнопка превʼю в адмінці (`previewUrl` колекції `work`) веде на `/api/preview/start?to=/work/<slug>`: вмикає Draft Mode Next.js і відкриває кейс. Відвідувачі чернеток не бачать.
- На продакшні маршрут пускає лише того, хто увійшов в адмінку: токен береться з cookie `keystatic-gh-access-token`, GitHub підтверджує право запису. Окремий токен не заводимо.
- У превʼю кейси читаються з GitHub (`createGitHubReader`), тому зміни видно до нового деплою; локально з файлів. Код: `src/lib/preview.ts`, `src/lib/work.ts` (`getWorkForRequest`, `getCaseForRequest`).
- Плашка з кнопкою «Вийти з превʼю»: `src/components/sections/PreviewBanner.tsx`, вихід: `src/app/actions/preview.ts`.
- Нові картинки чернетки на превʼю з'являться лише після деплою: файли беруться з зібраного сайту.

## Посилання

- План сайту: [План сайту-портфоліо чернетка.md](<План сайту-портфоліо чернетка.md>)
- Опис головної сторінки (секції, id, поведінка на 375, 768, 1024, 1440): [docs/homepage.md](docs/homepage.md)
- Опис сторінки «Про мене» (`/about`): [docs/about.md](docs/about.md)
- Опис сторінки «Контакти» (`/contact`): [docs/contact.md](docs/contact.md)
- Опис сторінок «Роботи» (`/work`) і кейсу (`/work/[slug]`): [docs/work.md](docs/work.md)
- Спільне для всіх сторінок (навігація, футер): [docs/layout.md](docs/layout.md)
- Storybook локально: `npm run storybook`, http://localhost:6006. На опублікованому сайті: шлях `/storybook`.
- Токени: [src/foundations/Tokens.mdx](src/foundations/Tokens.mdx) (`Foundations/Tokens`); компоненти: `Components/<Назва>`.
- Правила роботи зі Storybook: [.claude/skills/storybook/SKILL.md](.claude/skills/storybook/SKILL.md)
