import { useId, type ComponentProps } from "react";

const base =
  "w-full rounded-control border px-6 py-3 font-body text-body placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const states = {
  default: "border-ink-muted bg-surface text-ink hover:border-ink",
  error: "border-danger bg-surface text-ink hover:bg-canvas",
  disabled: "cursor-not-allowed border-dashed border-ink-muted bg-canvas text-ink-muted",
};

export type FormFieldProps = Omit<ComponentProps<"input">, "size" | "defaultValue"> & {
  /** Підпис над полем. */
  label: string;
  /** Початкове значення поля. */
  defaultValue?: string;
  /** Показує стан помилки. */
  error?: boolean;
  /** Текст помилки під полем. */
  errorText?: string;
};

/** Текстове поле з підписом. */
export function FormField({
  label,
  error = false,
  errorText = "Перевірте це поле.",
  disabled = false,
  type = "text",
  id,
  className,
  "aria-describedby": describedBy,
  ...props
}: FormFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  // Вимкнене поле не показує помилку: виправити його не можна.
  const invalid = error && !disabled;
  const showErrorText = invalid && errorText !== "";
  const state = disabled ? "disabled" : invalid ? "error" : "default";

  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={inputId} className="font-body text-caption text-ink">
        {label}
      </label>
      <input
        {...props}
        id={inputId}
        type={type}
        disabled={disabled}
        className={[base, states[state], className].filter(Boolean).join(" ")}
        aria-invalid={invalid || undefined}
        aria-describedby={
          [describedBy, showErrorText ? errorId : undefined].filter(Boolean).join(" ") || undefined
        }
      />
      {showErrorText && (
        <p id={errorId} className="flex items-start gap-2 font-body text-caption text-danger">
          <ErrorIcon />
          <span>{errorText}</span>
        </p>
      )}
    </div>
  );
}

function ErrorIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="h-6 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <circle cx="8" cy="8" r="7" />
      <path d="M8 4.5v4M8 11.5h.01" />
    </svg>
  );
}
