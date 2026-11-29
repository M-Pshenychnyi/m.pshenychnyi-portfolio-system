@AGENTS.md

# Проєкт: сайт-портфоліо

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind CSS

## Робота з Git

- Уся робота ведеться в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Токени

Оголошені в блоці `@theme` у `src/app/globals.css`. Значення живуть тільки там.

- Кольори: `canvas`, `surface`, `line`, `accent`, `ink`, `ink-muted`, `danger`. Стандартну палітру Tailwind скинуто.
- Розміри тексту: `text-caption`, `text-body`, `text-lead`, `text-heading`, `text-display`.
- Шрифти: `font-display` (лише латиниця), `font-lead`, `font-body`. Підключені в `src/app/fonts.ts`.
- Радіуси: `rounded-control` (кнопки, поля), `rounded-card` (картки).
- Пропорції: `aspect-cover`, `aspect-portrait`, `aspect-logo`.
- Лише для сторінок, не для компонентів: `max-w-page` (`--container-page`), `py-section` (`--spacing-section`).
- Ширина логотипа, лише для `Logo`: `w-logo-compact` (`--container-logo-compact`), `w-logo` (`--container-logo`).
- Відступи: окремих токенів немає, тільки кроки 2, 3, 4, 6, 8 (8, 12, 16, 24, 32 px).

## Компоненти

- `Button` (`src/components/Button.tsx`): кнопка для дій. Параметри: `variant` (`primary`, `secondary`), `size` (`md`, `lg`), `disabled`, `disabledHint`, `href`. Вимкнена кнопка використовує `aria-disabled`, а не `disabled`, і лишається у фокусі. З параметром `href` це посилання з виглядом кнопки. Повний опис: Storybook, `Components/Button`.
- `FormField` (`src/components/FormField.tsx`): однорядкове текстове поле з підписом над ним. Параметри: `label`, `defaultValue`, `error`, `errorText`, `disabled`, решта атрибутів `input`. Для довгого тексту, списків і прапорців не підходить. Повний опис: Storybook, `Components/FormField`.
- `WorkCard` (`src/components/WorkCard.tsx`): клікабельна картка роботи з обкладинкою, назвою й описом. Параметри: `href`, `title`, `description`, `cover` (імпорт з `src/assets`), `coverAlt`. Усередину не можна класти кнопки чи посилання. Повний опис: Storybook, `Components/WorkCard`.
- `Navigation` (`src/components/Navigation.tsx`): меню сайту; на вузькому екрані згортається в кнопку, відкрита панель лежить поверх контенту й закривається Escape. Параметри: `items`, `activeHref`, `label`, `menuLabel`, `closeLabel`. Повний опис: Storybook, `Components/Navigation`.
- `Logo` (`src/components/Logo.tsx`): логотип-підпис у шапці, веде на головну. Параметр: `href`. Тільки на світлому фоні. Повний опис: Storybook, `Components/Logo`.
- `LanguageSwitch` (`src/components/LanguageSwitch.tsx`): перемикач UA / EN. Параметри: `value`, `onChange`. Тексти сам не перекладає. Повний опис: Storybook, `Components/LanguageSwitch`.

## Правила

_Заповнимо далі._

## Посилання

- План сайту: [План сайту-портфоліо чернетка.md](<План сайту-портфоліо чернетка.md>)
