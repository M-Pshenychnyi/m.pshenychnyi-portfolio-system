"use client";

import { Reveal } from "@/components/motion/Reveal";
import { Footer } from "@/components/sections/Footer";
import { Nav } from "@/components/sections/Nav";
import { useLanguage } from "./LanguageProvider";

// «Роботи», «Про мене» і «Контакти» — окремі сторінки, «Послуги» — якір головної (з / — щоб працювати з будь-якої сторінки).
const menu = [
  { id: "work", href: "/work" },
  { id: "about", href: "/about" },
  { id: "services", href: "/#services" },
  { id: "contact", href: "/contact" },
] as const;

// Шапка й футер із текстами вибраної мови. Стоять лише в layout.tsx.
export function SiteNav() {
  const { language, changeLanguage, text } = useLanguage();

  return (
    <Nav
      items={menu.map(({ id, href }) => ({ label: text[id], href }))}
      label={text.navigation}
      menuLabel={text.menu}
      write={text.write}
      language={language}
      onLanguageChange={changeLanguage}
    />
  );
}

export function SiteFooter() {
  const { text } = useLanguage();

  return (
    <Reveal>
      <Footer
        pages={[
          { label: text.about, href: "/about" },
          { label: text.contact, href: "/contact" },
        ]}
        pagesLabel={text.footerPages}
        socialLabel={text.footerLinks}
      />
    </Reveal>
  );
}
