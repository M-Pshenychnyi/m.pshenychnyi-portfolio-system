"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import portrait from "@/assets/portrait.webp";
import { Button } from "@/components/Button";
import { LanguageSwitch, type Language } from "@/components/LanguageSwitch";
import { Logo } from "@/components/Logo";
import { Navigation } from "@/components/Navigation";

// Позиціонування й роль узяті з плану сайту; англійські тексти зі старого сайту.
const texts = {
  uk: {
    cases: "Кейси",
    about: "Про мене",
    contacts: "Контакти",
    write: "Написати",
    lead: "Роблю сайти для локального бізнесу, після яких відвідувач записується, дзвонить або приходить.",
    writeMe: "Написати мені",
    viewCases: "Дивитись кейси",
    portrait: "Портрет Михайла",
    navigation: "Головна навігація",
    menu: "Меню",
    close: "Закрити",
  },
  en: {
    cases: "Cases",
    about: "About me",
    contacts: "Contacts",
    write: "Write me",
    lead: "I design websites for local businesses that make visitors book, call or walk in.",
    writeMe: "Write to me",
    viewCases: "View cases",
    portrait: "Portrait of Mykhailo",
    navigation: "Main navigation",
    menu: "Menu",
    close: "Close",
  },
};

// Секції, на які ведуть якорі. Вміст з’явиться пізніше.
const sections = ["cases", "about", "contacts"] as const;

export function HomeScreen() {
  const [language, setLanguage] = useState<Language>("uk");
  const text = texts[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <div className="px-4 lg:px-8">
      <div className="mx-auto max-w-page">
        <header className="flex flex-wrap items-center justify-between gap-4 py-4 xl:gap-8">
          <Logo />
          <div className="order-last w-full xl:order-none xl:ml-auto xl:w-auto">
            <Navigation
              label={text.navigation}
              menuLabel={text.menu}
              closeLabel={text.close}
              items={sections.map((id) => ({ label: text[id], href: `#${id}` }))}
            />
          </div>
          <div className="flex flex-wrap items-center gap-2 lg:gap-4 xl:gap-8">
            <Button href="#contacts">{text.write}</Button>
            <LanguageSwitch value={language} onChange={setLanguage} />
          </div>
        </header>

        <main>
          <section className="grid items-center gap-8 lg:grid-cols-2">
            <div className="flex flex-col items-start gap-8">
              <h1 className="font-display text-heading lg:text-display">UI/UX Designer</h1>
              <p className="font-lead text-body lg:text-lead">{text.lead}</p>
              <div className="flex flex-wrap gap-4 lg:gap-8">
                <Button href="#contacts">{text.writeMe}</Button>
                <Button href="#cases" variant="secondary">
                  {text.viewCases}
                </Button>
              </div>
            </div>
            <Image
              src={portrait}
              alt={text.portrait}
              sizes="(min-width: 1024px) 50vw, 100vw"
              loading="eager"
              fetchPriority="high"
              className="aspect-portrait w-full object-cover"
            />
          </section>

          {sections.map((id) => (
            <section key={id} id={id} className="py-section">
              <h2 className="font-body text-heading">{text[id]}</h2>
            </section>
          ))}
        </main>
      </div>
    </div>
  );
}
