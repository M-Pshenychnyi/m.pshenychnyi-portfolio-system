"use client";

import { useEffect, useState } from "react";
import { type Language } from "@/components/LanguageSwitch";
import { About } from "@/components/sections/About";
import { Cases } from "@/components/sections/Cases";
import { Contact } from "@/components/sections/Contact";
import { type ContactFormTexts } from "@/components/sections/ContactForm";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Nav } from "@/components/sections/Nav";
import { Services } from "@/components/sections/Services";

// Позиціонування й роль узяті з плану сайту; англійські тексти зі старого сайту.
// Заголовки нових секцій поки лише українські: англійських текстів ще немає.
const texts = {
  uk: {
    about: "Про мене",
    services: "Послуги",
    contact: "Контакти",
    write: "Написати",
    lead: "Роблю сайти для локального бізнесу, після яких відвідувач записується, дзвонить або приходить.",
    writeMe: "Написати мені",
    viewCases: "Дивитись кейси",
    portrait: "Портрет Михайла",
    navigation: "Головна навігація",
    menu: "Меню",
    close: "Закрити",
    casesTitle: "Кейси",
    aboutTitle: "Коротко про мене",
    servicesTitle: "З чим я допомагаю",
    contactTitle: "Розкажіть про проєкт",
    footerLinks: "Соцмережі",
  },
  en: {
    about: "About me",
    services: "Services",
    contact: "Contacts",
    write: "Write me",
    lead: "I design websites for local businesses that make visitors book, call or walk in.",
    writeMe: "Write to me",
    viewCases: "View cases",
    portrait: "Portrait of Mykhailo",
    navigation: "Main navigation",
    menu: "Menu",
    close: "Close",
    casesTitle: "Кейси",
    aboutTitle: "Коротко про мене",
    servicesTitle: "З чим я допомагаю",
    contactTitle: "Розкажіть про проєкт",
    footerLinks: "Social links",
  },
};

// Абзац «Про мене» дослівно з docs/homepage.md; англійського ще немає.
const aboutText =
  "Якщо Вам потрібен лендинг для залучення нових клієнтів або оновлення існуючого сайту, я допоможу. Мене звати Михайло, я Junior UI/UX Designer. Закінчив курс UI/UX Designer у GoIT і шукаю першу роботу. На навчальних проєктах створював лендинги та робив редизайн сайтів. Мобільні застосунки на курсі теж створював. Працював у команді й самостійно. Готовий приєднатися до команди та розвивати свої навички.";

// Картки послуг: нові тексти від власника (відрізняються від docs/homepage.md); англійських ще немає.
const serviceItems = [
  {
    title: "Сайт з нуля",
    text: "Створюю структуру та дизайн сайту під Ваші цілі й аудиторію. Від першої ідеї до готового макета в Figma з продуманою навігацією та зрозумілим користувацьким досвідом.",
  },
  {
    title: "Редизайн сайту",
    text: "Оновлюю застарілі інтерфейси, покращую зручність використання та візуальний стиль. Допомагаю зробити сайт сучаснішим, швидшим і зрозумілішим для відвідувачів.",
  },
  {
    title: "Лендинг",
    text: "Проєктую односторінкові сайти для презентації послуг або продуктів. Структурую інформацію так, щоб відвідувач швидко зрозумів цінність пропозиції та виконав цільову дію.",
  },
];

// Тексти форми заявки дослівно з таблиці власника; англійських ще немає.
const contactForm: ContactFormTexts = {
  labels: { name: "Ім'я", email: "Пошта", message: "Повідомлення" },
  messageHint: "до 1000 символів",
  submit: "Надіслати заявку",
  submitting: "Надсилаю заявку…",
  note: "Відповім на Вашу пошту протягом доби.",
  summaryTitle: "Заявку не надіслано",
  errors: {
    nameEmpty: "Введіть ім'я",
    emailEmpty: "Введіть пошту",
    emailFormat: "Пошта має бути у форматі name@example.com",
    messageEmpty: "Введіть повідомлення",
    messageTooLong: "Повідомлення має бути до 1000 символів. Зараз: {N}.",
  },
  trapLabel: "Не заповнюйте це поле",
  success: "Заявку надіслано. Я прочитаю Ваше повідомлення і відповім на пошту протягом доби.",
  failure:
    "Заявку не надіслано через збій на сайті. Спробуйте ще раз або напишіть мені на m.pshenychnyi.design@gmail.com.",
  failureEmail: "m.pshenychnyi.design@gmail.com",
};

// Пункти меню ведуть на якорі секцій.
const menuIds = ["about", "services", "contact"] as const;

export function HomeScreen() {
  const [language, setLanguage] = useState<Language>("uk");
  const text = texts[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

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
          onLanguageChange={setLanguage}
        />
        <main>
          <Hero lead={text.lead} writeMe={text.writeMe} viewCases={text.viewCases} portraitAlt={text.portrait} />
          <Cases title={text.casesTitle} />
          <About title={text.aboutTitle} text={aboutText} />
          <Services title={text.servicesTitle} items={serviceItems} />
          <Contact title={text.contactTitle} form={contactForm} />
        </main>
        <Footer label={text.footerLinks} />
      </div>
    </div>
  );
}
