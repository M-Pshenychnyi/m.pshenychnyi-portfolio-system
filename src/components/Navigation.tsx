"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "./Button";

const item =
  "block rounded-control border px-6 py-3 text-center font-body text-body text-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";
const itemDefault = "border-ink hover:bg-surface";
const itemActive = "border-ink bg-accent";

// На вузькому екрані список лежить поверх контенту, на широкому стоїть у рядок.
const list =
  "absolute left-0 right-0 top-full z-10 mt-2 flex-col gap-2 rounded-card border border-ink bg-surface p-4 lg:static lg:mt-0 lg:flex lg:flex-row lg:flex-wrap lg:justify-center lg:gap-4 xl:gap-8 lg:border-0 lg:bg-transparent lg:p-0";

export type NavigationItem = {
  /** Текст пункту. */
  label: string;
  /** Адреса сторінки або розділу. */
  href: string;
};

export type NavigationProps = {
  /** Пункти меню по порядку. */
  items: NavigationItem[];
  /** Адреса поточного пункту. */
  activeHref?: string;
  /** Назва меню для програм читання з екрана. */
  label?: string;
  /** Текст кнопки, що відкриває меню. */
  menuLabel?: string;
  /** Текст кнопки, що закриває меню. */
  closeLabel?: string;
  /** Клас для `<nav>` замість стандартного `relative w-full`. Потрібен, щоб панель меню рівнялась за батьківським блоком (передати `static`). */
  className?: string;
  /** Додатковий клас кнопки «Меню» / «Закрити», наприклад `w-full`, щоб вирівняти її за розміром із сусідньою кнопкою. */
  toggleClassName?: string;
};

/** Меню сайту. На вузькому екрані згортається в кнопку. */
export function Navigation({
  items,
  activeHref,
  label = "Головна навігація",
  menuLabel = "Меню",
  closeLabel = "Закрити",
  className = "relative w-full",
  toggleClassName,
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);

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
    <nav aria-label={label} className={className}>
      {/* Кнопка лежить у span: щоб `w-full` спрацювало, блок розтягується на всю ширину. */}
      <div className={toggleClassName ? "grid lg:hidden" : "flex justify-end lg:hidden"}>
        <Button
          ref={toggleRef}
          variant="secondary"
          className={toggleClassName}
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? closeLabel : menuLabel}
        </Button>
      </div>
      <ul id={listId} className={`${list} ${open ? "flex" : "hidden"}`}>
        {items.map(({ label: text, href }) => {
          const active = href === activeHref;
          // Якір на тій самій сторінці (#id, а на головній і /#id): звичайне <a>, бо next/link не прокручує,
          // коли в адресі вже той самий якір.
          const samePageAnchor = href.startsWith("#") || (href.startsWith("/#") && pathname === "/");
          const ItemLink = samePageAnchor ? "a" : Link;
          return (
            <li key={href}>
              <ItemLink
                href={href}
                aria-current={active ? "page" : undefined}
                className={`${item} ${active ? itemActive : itemDefault}`}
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
