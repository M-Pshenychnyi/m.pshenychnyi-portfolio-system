import { Button } from "@/components/Button";
import { LanguageSwitch, type Language } from "@/components/LanguageSwitch";
import { Logo } from "@/components/Logo";
import { Navigation } from "@/components/Navigation";

type Props = {
  items: { label: string; href: string }[];
  label: string;
  menuLabel: string;
  closeLabel: string;
  write: string;
  activeHref?: string;
  language: Language;
  onLanguageChange: (language: Language) => void;
};

export function Nav({ items, label, menuLabel, closeLabel, write, activeHref, language, onLanguageChange }: Props) {
  return (
    <header id="nav" className="relative flex flex-wrap items-center gap-4 py-4 xl:gap-8">
      {/* До lg: перший рядок шапки, логотип ліворуч, мова праворуч (логотип може трохи стиснутись). Від lg блок «розчиняється». */}
      <div className="flex w-full items-center justify-between gap-4 lg:contents">
        <Logo />
        <div className="shrink-0 lg:order-2 xl:order-3">
          <LanguageSwitch value={language} onChange={onLanguageChange} />
        </div>
      </div>
      {/* До lg: другий рядок шапки, «Написати» ліворуч, «Меню» праворуч. Від lg блок «розчиняється» (contents). */}
      <div className="order-last grid w-full grid-cols-2 gap-4 lg:contents">
        <Button href="/contact" className="w-full lg:order-1 lg:ml-auto lg:w-header-action xl:order-2 xl:ml-0">
          {write}
        </Button>
        <div className="lg:order-last lg:w-full xl:order-1 xl:ml-auto xl:w-auto">
          <Navigation
            label={label}
            menuLabel={menuLabel}
            closeLabel={closeLabel}
            items={items}
            activeHref={activeHref}
            className="static"
            toggleClassName="w-full"
          />
        </div>
      </div>
    </header>
  );
}
