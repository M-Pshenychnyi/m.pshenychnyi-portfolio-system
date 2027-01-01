"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, type ComponentProps, type MouseEvent } from "react";

const base =
  "inline-flex items-center justify-center rounded-control border font-body outline-canvas transition duration-200 ease-out motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const sizes = {
  md: "px-6 py-3 text-body",
  lg: "px-8 py-4 text-lead",
};

const variants = {
  primary:
    "cursor-pointer border-ink bg-accent text-ink hover:bg-ink hover:text-canvas active:border-ink-muted active:bg-ink-muted active:text-canvas motion-safe:active:scale-97",
  secondary:
    "cursor-pointer border-ink-muted text-ink hover:border-ink hover:bg-accent active:bg-surface motion-safe:active:scale-97",
};

const disabledStyle =
  "cursor-not-allowed border-dashed border-ink-muted bg-surface text-ink-muted";

export type ButtonProps = Omit<ComponentProps<"button">, "disabled"> & {
  /** Вигляд: основна дія або другорядна. */
  variant?: keyof typeof variants;
  /** Розмір: звичайний (md) або великий (lg). */
  size?: keyof typeof sizes;
  /** Вимикає дію. Кнопка лишається у фокусі (aria-disabled). */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою: чому дія недоступна. */
  disabledHint?: string;
  /** Адреса переходу. З нею кнопка стає посиланням (крім вимкненого стану). */
  href?: string;
};

/** Кнопка дизайн-системи. */
export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  disabledHint = "Зараз ця дія недоступна.",
  href,
  type = "button",
  className,
  onClick,
  "aria-describedby": describedBy,
  children,
  ...props
}: ButtonProps) {
  const hintId = useId();
  const pathname = usePathname();
  const showHint = disabled && disabledHint !== "";

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (disabled) {
      // Блокує і власну дію, і відправлення форми (зокрема з клавіатури).
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onClick?.(event);
  }

  const classes = [base, sizes[size], disabled ? disabledStyle : variants[variant], className]
    .filter(Boolean)
    .join(" ");

  // Перехід є посиланням. Вимкнений перехід лишається кнопкою з поясненням.
  // Якір на тій самій сторінці (#id, а на головній і /#id): звичайне <a>, бо next/link не прокручує,
  // коли в адресі вже той самий якір.
  const samePageAnchor = href?.startsWith("#") || (href?.startsWith("/#") && pathname === "/");
  if (href !== undefined && !disabled && samePageAnchor) {
    return (
      <a
        {...(props as ComponentProps<"a">)}
        href={href}
        className={classes}
        aria-describedby={describedBy}
        onClick={onClick as unknown as ComponentProps<"a">["onClick"]}
      >
        {children}
      </a>
    );
  }

  if (href !== undefined && !disabled) {
    return (
      <Link
        {...(props as Omit<ComponentProps<typeof Link>, "href">)}
        href={href}
        className={classes}
        aria-describedby={describedBy}
        onClick={onClick as unknown as ComponentProps<typeof Link>["onClick"]}
      >
        {children}
      </Link>
    );
  }

  return (
    <span className="inline-flex flex-col items-center gap-2">
      <button
        {...props}
        type={type}
        className={classes}
        aria-disabled={disabled || undefined}
        aria-describedby={
          [describedBy, showHint ? hintId : undefined].filter(Boolean).join(" ") || undefined
        }
        onClick={handleClick}
      >
        {children}
      </button>
      {showHint && (
        <span id={hintId} className="font-body text-caption text-ink-muted">
          {disabledHint}
        </span>
      )}
    </span>
  );
}
