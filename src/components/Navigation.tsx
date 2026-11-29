"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "./Button";

const item =
  "block rounded-control border px-6 py-2 text-center font-body text-body text-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";
const itemDefault = "border-transparent hover:border-ink-muted";
const itemActive = "border-ink bg-accent";

// На вузькому екрані список лежить поверх контенту, на широкому стоїть у рядок.
const list =
  "absolute left-0 right-0 top-full z-10 mt-2 flex-col gap-2 rounded-card border border-ink bg-surface p-4 md:static md:mt-0 md:flex md:flex-row md:flex-wrap md:justify-end md:gap-4 md:border-0 md:bg-transparent md:p-0";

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
};

/** Меню сайту. На вузькому екрані згортається в кнопку. */
export function Navigation({ items, activeHref }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const listId = useId();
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
    <nav aria-label="Головна навігація" className="relative w-full">
      <div className="flex justify-end md:hidden">
        <Button
          ref={toggleRef}
          variant="secondary"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Закрити" : "Меню"}
        </Button>
      </div>
      <ul id={listId} className={`${list} ${open ? "flex" : "hidden"}`}>
        {items.map(({ label, href }) => {
          const active = href === activeHref;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`${item} ${active ? itemActive : itemDefault}`}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
