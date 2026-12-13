import { Button } from "@/components/Button";
import { LanguageSwitch, type Language } from "@/components/LanguageSwitch";
import { Navigation } from "@/components/Navigation";

type Props = {
  items: { label: string; href: string }[];
  label: string;
  menuLabel: string;
  write: string;
  language: Language;
  onLanguageChange: (language: Language) => void;
};

export function Nav({ items, label, menuLabel, write, language, onLanguageChange }: Props) {
  return (
    <header id="nav" className="relative flex flex-wrap items-center gap-4 py-4 xl:gap-8">
      {/* До lg: перший рядок (ім'я ліворуч, кнопка меню праворуч). Від lg `contents`: ім'я й список стають частиною шапки. */}
      <Navigation
        items={items}
        label={label}
        menuLabel={menuLabel}
        className="lg:contents"
        listClassName="lg:order-last lg:w-full xl:order-1 xl:ml-auto xl:w-auto"
      />
      {/* До lg: другий рядок, «Написати» ліворуч, мова праворуч. Від lg блок «розчиняється» (contents). */}
      <div className="grid w-full grid-cols-2 items-center gap-4 lg:contents">
        <Button href="/contact" className="w-full lg:order-1 lg:ml-auto lg:w-header-action xl:order-2 xl:ml-0">
          {write}
        </Button>
        <div className="justify-self-end lg:order-2 xl:order-3">
          <LanguageSwitch value={language} onChange={onLanguageChange} />
        </div>
      </div>
    </header>
  );
}
