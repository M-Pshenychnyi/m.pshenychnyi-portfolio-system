"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "./Button";
import { Logo } from "./Logo";

const item =
  "block rounded-control border border-ink px-6 py-3 text-center lg:w-nav-item lg:px-3 font-body text-body text-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const nav = "relative flex w-full flex-wrap items-center justify-between gap-4";

// На вузькому екрані список лежить поверх контенту, на широкому стоїть у рядок.
const list =
  "absolute left-0 right-0 top-full z-10 mt-2 flex-col gap-2 rounded-card border border-ink bg-surface p-4 lg:static lg:mt-0 lg:flex lg:flex-row lg:flex-wrap lg:justify-center lg:gap-4 lg:border-0 lg:bg-transparent lg:p-0";

// Іконка перемикається за aria-expanded кнопки (клас group стоїть на ній).
function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path className="group-aria-expanded:hidden" d="M4 6h16M4 12h16M4 18h16" />
      <path className="hidden group-aria-expanded:block" d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export type NavigationItem = {
  /** Текст пункту. */
  label: string;
  /** Адреса сторінки або розділу. */
  href: string;
};

export type NavigationProps = {
  /** Пункти меню по порядку. Посилання на головну (ім’я) компонент додає сам. */
  items: NavigationItem[];
  /** Назва меню для програм читання з екрана. */
  label?: string;
  /** Доступна назва кнопки меню. */
  menuLabel?: string;
  /** Додаткові класи `<nav>`: шапка передає `lg:contents`, щоб розставити ім’я й пункти у своєму рядку. */
  className?: string;
  /** Додаткові класи списку пунктів: місце списку в шапці. */
  listClassName?: string;
};

/** Меню сайту: ім’я веде на головну, пункти на вузькому екрані згортаються в кнопку. */
export function Navigation({
  items,
  label = "Головна навігація",
  menuLabel = "Меню",
  className,
  listClassName,
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const pathname = usePathname();
  const [shownPathname, setShownPathname] = useState(pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Адреса змінилася (зокрема кнопкою «Назад»): меню закривається.
  if (shownPathname !== pathname) {
    setShownPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      // Повертаємо фокус на кнопку, щоб він не зник разом із меню.
      toggleRef.current?.focus();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <nav aria-label={label} className={[nav, className].filter(Boolean).join(" ")}>
      <Logo aria-current={pathname === "/" ? "page" : undefined} onClick={() => setOpen(false)} />
      <div className="flex shrink-0 lg:hidden">
        <Button
          ref={toggleRef}
          variant="secondary"
          className="group"
          aria-label={menuLabel}
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((value) => !value)}
        >
          <MenuIcon />
        </Button>
      </div>
      <ul id={listId} className={[list, open ? "flex" : "hidden", listClassName].filter(Boolean).join(" ")}>
        {items.map(({ label: text, href }) => {
          // Сторінка роботи (/work/назва) лишає активним пункт «Роботи».
          const active = href === pathname || (href !== "/" && !href.includes("#") && pathname.startsWith(`${href}/`));
          // Якір на тій самій сторінці (#id, а на головній і /#id): звичайне <a>, бо next/link не прокручує,
          // коли в адресі вже той самий якір.
          const samePageAnchor = href.startsWith("#") || (href.startsWith("/#") && pathname === "/");
          const ItemLink = samePageAnchor ? "a" : Link;
          return (
            <li key={href}>
              <ItemLink
                href={href}
                aria-current={href === pathname ? "page" : active ? "true" : undefined}
                className={`${item} ${active ? "bg-accent" : "hover:bg-surface"}`}
                onClick={() => setOpen(false)}
              >
                {text}
              </ItemLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
