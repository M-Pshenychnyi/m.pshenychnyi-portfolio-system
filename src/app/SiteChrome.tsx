"use client";

import { usePathname } from "next/navigation";
import { Footer } from "@/components/sections/Footer";
import { Nav } from "@/components/sections/Nav";
import { useLanguage } from "./LanguageProvider";

// «Про мене» і «Контакти» — окремі сторінки, «Послуги» — якір головної (з / — щоб працювати з будь-якої сторінки).
const menu = [
  { id: "about", href: "/about" },
  { id: "services", href: "/#services" },
  { id: "contact", href: "/contact" },
] as const;

// Шапка й футер із текстами вибраної мови. Стоять лише в layout.tsx.
export function SiteNav() {
  const { language, changeLanguage, text } = useLanguage();
  const pathname = usePathname();

  return (
    <Nav
      items={menu.map(({ id, href }) => ({ label: text[id], href }))}
      activeHref={menu.find((item) => item.href === pathname)?.href}
      label={text.navigation}
      menuLabel={text.menu}
      closeLabel={text.close}
      write={text.write}
      language={language}
      onLanguageChange={changeLanguage}
    />
  );
}

export function SiteFooter() {
  const { text } = useLanguage();

  return <Footer label={text.footerLinks} />;
}
