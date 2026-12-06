"use client";

import { useEffect, useState } from "react";
import { type Language } from "@/components/LanguageSwitch";
import { About } from "@/components/sections/About";
import { Cases } from "@/components/sections/Cases";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Nav } from "@/components/sections/Nav";
import { Services } from "@/components/sections/Services";
import { texts } from "./texts";

// Пункти меню ведуть на якорі секцій.
const menuIds = ["about", "services", "contact"] as const;

// Вибрана мова зберігається в браузері й повертається при наступному відкритті.
const STORAGE_KEY = "language";

function isLanguage(value: string | null): value is Language {
  return value === "uk" || value === "en";
}

export function HomeScreen() {
  const [language, setLanguage] = useState<Language>("uk");
  const text = texts[language];

  // Читаємо збережену мову після першого рендеру, щоб сервер і браузер показали однаковий HTML.
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (isLanguage(saved)) setLanguage(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function changeLanguage(next: Language) {
    setLanguage(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }

  return (
    <div className="px-4 lg:px-8">
      <div className="mx-auto max-w-page">
        <Nav
          items={menuIds.map((id) => ({ label: text[id], href: `#${id}` }))}
          label={text.navigation}
          menuLabel={text.menu}
          closeLabel={text.close}
          write={text.write}
          language={language}
          onLanguageChange={changeLanguage}
        />
        <main>
          <Hero lead={text.lead} writeMe={text.writeMe} viewCases={text.viewCases} portraitAlt={text.portrait} />
          <Cases title={text.casesTitle} />
          <About title={text.aboutTitle} text={text.aboutText} />
          <Services title={text.servicesTitle} items={text.serviceItems} />
          <Contact title={text.contactTitle} form={text.contactForm} />
        </main>
        <Footer label={text.footerLinks} />
      </div>
    </div>
  );
}
