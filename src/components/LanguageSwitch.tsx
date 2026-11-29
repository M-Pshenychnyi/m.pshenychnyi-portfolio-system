"use client";

const option =
  "cursor-pointer rounded-control border px-6 py-3 font-body text-body text-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const languages = [
  { value: "uk", text: "UA", name: "Українська" },
  { value: "en", text: "EN", name: "English" },
] as const;

export type Language = (typeof languages)[number]["value"];

export type LanguageSwitchProps = {
  /** Вибрана мова. */
  value: Language;
  /** Викликається, коли вибрано мову. */
  onChange?: (value: Language) => void;
};

/** Перемикач мови UA / EN. */
export function LanguageSwitch({ value, onChange }: LanguageSwitchProps) {
  return (
    <div
      role="group"
      aria-label="Мова / Language"
      className="inline-grid shrink-0 grid-cols-2 rounded-control border border-ink"
    >
      {languages.map((language) => {
        const selected = language.value === value;
        return (
          <button
            key={language.value}
            type="button"
            lang={language.value}
            title={language.name}
            aria-pressed={selected}
            className={`${option} ${selected ? "border-ink bg-accent" : "border-transparent hover:bg-surface"}`}
            onClick={() => onChange?.(language.value)}
          >
            {language.text}
          </button>
        );
      })}
    </div>
  );
}
