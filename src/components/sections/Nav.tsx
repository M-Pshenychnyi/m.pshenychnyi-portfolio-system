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
  language: Language;
  onLanguageChange: (language: Language) => void;
};

export function Nav({ items, label, menuLabel, closeLabel, write, language, onLanguageChange }: Props) {
  return (
    <header id="nav" className="flex flex-wrap items-center justify-between gap-4 py-4 xl:gap-8">
      <Logo />
      <div className="order-last w-full xl:order-none xl:ml-auto xl:w-auto">
        <Navigation label={label} menuLabel={menuLabel} closeLabel={closeLabel} items={items} />
      </div>
      <div className="flex flex-wrap items-center gap-2 lg:gap-4 xl:gap-8">
        <Button href="#contact">{write}</Button>
        <LanguageSwitch value={language} onChange={onLanguageChange} />
      </div>
    </header>
  );
}
