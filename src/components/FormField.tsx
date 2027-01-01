import { useId, useLayoutEffect, useRef, type ComponentProps } from "react";

const base =
  "block w-full rounded-control border px-6 py-3 font-body text-body placeholder:text-ink-muted outline-canvas transition-colors duration-200 ease-out motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const states = {
  default: "border-ink-muted bg-surface text-ink hover:border-ink active:bg-canvas",
  error: "border-danger bg-surface text-ink hover:bg-canvas active:bg-canvas",
  disabled: "cursor-not-allowed border-dashed border-ink-muted bg-canvas text-ink-muted",
};

type CommonProps = {
  /** Підпис над полем. */
  label: string;
  /** Початкове значення поля. */
  defaultValue?: string;
  /** Показує стан помилки. */
  error?: boolean;
  /** Текст помилки під полем. */
  errorText?: string;
  /** Прихований префікс помилки для читачів екрана. */
  errorPrefix?: string;
  /** Підказка під полем. Поки показана помилка, підказки не видно. */
  hint?: string;
};

type InputFieldProps = CommonProps &
  Omit<ComponentProps<"input">, "size" | "defaultValue"> & {
    /** Багаторядкове поле для довгого тексту. */
    multiline?: false;
  };

type TextareaFieldProps = CommonProps &
  Omit<ComponentProps<"textarea">, "defaultValue"> & {
    /** Багаторядкове поле для довгого тексту. */
    multiline: true;
  };

export type FormFieldProps = InputFieldProps | TextareaFieldProps;

/** Текстове поле з підписом: однорядкове або багаторядкове. */
export function FormField({
  label,
  error = false,
  errorText = "Перевірте це поле.",
  errorPrefix = "Помилка:",
  hint,
  disabled = false,
  multiline = false,
  id,
  className,
  "aria-describedby": describedBy,
  ...props
}: FormFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;
  // Вимкнене поле не показує помилку: виправити його не можна.
  const invalid = error && !disabled;
  const showErrorText = invalid && errorText !== "";
  // Текст помилки стає на місце підказки.
  const showHint = !showErrorText && Boolean(hint);
  const state = disabled ? "disabled" : invalid ? "error" : "default";

  const shared = {
    id: fieldId,
    disabled,
    className: [base, states[state], className].filter(Boolean).join(" "),
    "aria-invalid": invalid || undefined,
    "aria-describedby":
      [describedBy, showErrorText ? errorId : undefined, showHint ? hintId : undefined]
        .filter(Boolean)
        .join(" ") || undefined,
  };

  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={fieldId} className="font-body text-caption text-ink">
        {label}
      </label>
      {multiline ? (
        <PillTextarea
          rows={3}
          {...(props as Omit<ComponentProps<"textarea">, "defaultValue">)}
          {...shared}
          className={`${shared.className} resize-none`}
        />
      ) : (
        <input
          type="text"
          {...(props as Omit<ComponentProps<"input">, "size" | "defaultValue">)}
          {...shared}
        />
      )}
      {showErrorText && (
        <p id={errorId} className="flex items-start gap-2 font-body text-caption text-danger">
          <ErrorIcon />
          <span>
            {errorPrefix && <span className="sr-only">{errorPrefix} </span>}
            {errorText}
          </span>
        </p>
      )}
      {showHint && (
        <p id={hintId} className="font-body text-caption text-ink-muted">
          {hint}
        </p>
      )}
    </div>
  );
}

/**
 * Багаторядкове поле у формі пігулки. Радіус дорівнює половині висоти, тож прямі
 * верхня й нижня лінії починаються на цій відстані від країв. Бічний відступ теж
 * дорівнює половині висоти й перераховується, коли змінюється висота (наприклад, після завантаження шрифту):
 * текст завжди стоїть між прямими лініями й не заходить у заокруглення.
 */
function PillTextarea({ ref, ...props }: ComponentProps<"textarea">) {
  const localRef = useRef<HTMLTextAreaElement>(null);

  useLayoutEffect(() => {
    const element = localRef.current;
    if (!element) return;
    const update = () => {
      element.style.paddingInline = `${element.offsetHeight / 2}px`;
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <textarea
      {...props}
      ref={(element) => {
        localRef.current = element;
        if (typeof ref === "function") return ref(element);
        if (ref) ref.current = element;
      }}
    />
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
