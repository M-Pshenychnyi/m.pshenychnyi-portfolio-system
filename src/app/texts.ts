import { type Language } from "@/components/LanguageSwitch";
import { type ContactFormTexts } from "@/components/sections/ContactForm";

type Service = { title: string; text: string };

export type SiteTexts = {
  about: string;
  services: string;
  contact: string;
  write: string;
  lead: string;
  writeMe: string;
  viewCases: string;
  portrait: string;
  navigation: string;
  menu: string;
  close: string;
  casesTitle: string;
  aboutTitle: string;
  aboutText: string;
  servicesTitle: string;
  serviceItems: Service[];
  contactTitle: string;
  contactEmailLabel: string;
  contactForm: ContactFormTexts;
  footerLinks: string;
};

const email = "m.pshenychnyi.design@gmail.com";

// Українські тексти: з docs/homepage.md і від власника. Англійські: переклад українських.
export const texts: Record<Language, SiteTexts> = {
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
    aboutText:
      "Якщо Вам потрібен лендинг для залучення нових клієнтів або оновлення існуючого сайту, я допоможу. Мене звати Михайло, я Junior UI/UX Designer. Закінчив курс UI/UX Designer у GoIT і шукаю першу роботу. На навчальних проєктах створював лендинги та робив редизайн сайтів. Мобільні застосунки на курсі теж створював. Працював у команді й самостійно. Готовий приєднатися до команди та розвивати свої навички.",
    servicesTitle: "З чим я допомагаю",
    serviceItems: [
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
    ],
    contactTitle: "Розкажіть про проєкт",
    contactEmailLabel: "Або напишіть на пошту:",
    contactForm: {
      labels: { name: "Ім'я", email: "Пошта", message: "Повідомлення" },
      messageHint: "до 1000 символів",
      submit: "Надіслати заявку",
      submitting: "Надсилаю заявку…",
      note: "Відповім на Вашу пошту протягом доби.",
      summaryTitle: "Заявку не надіслано",
      errorPrefix: "Помилка:",
      errors: {
        nameEmpty: "Введіть ім'я",
        emailEmpty: "Введіть пошту",
        emailFormat: "Пошта має бути у форматі name@example.com",
        messageEmpty: "Введіть повідомлення",
        messageTooLong: "Повідомлення має бути до 1000 символів. Зараз: {N}.",
      },
      trapLabel: "Не заповнюйте це поле",
      success: "Заявку надіслано. Я прочитаю Ваше повідомлення і відповім на пошту протягом доби.",
      failure: `Заявку не надіслано через збій на сайті. Спробуйте ще раз або напишіть мені на ${email}.`,
      failureEmail: email,
    },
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
    casesTitle: "Cases",
    aboutTitle: "A little about me",
    aboutText:
      "If you need a landing page to attract new clients or want to refresh your existing website, I can help. My name is Mykhailo, and I am a Junior UI/UX Designer. I completed the UI/UX Designer course at GoIT and I am looking for my first job. In my study projects, I designed landing pages and redesigned websites. I also created mobile apps during the course. I have worked both in a team and on my own. I am ready to join a team and keep growing my skills.",
    servicesTitle: "How I can help",
    serviceItems: [
      {
        title: "Website from scratch",
        text: "I create the structure and design of a website tailored to your goals and audience. From the first idea to a finished Figma mockup with well-thought-out navigation and a clear user experience.",
      },
      {
        title: "Website redesign",
        text: "I update outdated interfaces and improve usability and visual style. I help make your website more modern, faster and clearer for visitors.",
      },
      {
        title: "Landing page",
        text: "I design one-page websites that present services or products. I structure the information so that visitors quickly understand the value of the offer and take the target action.",
      },
    ],
    contactTitle: "Tell me about your project",
    contactEmailLabel: "Or email me at:",
    contactForm: {
      labels: { name: "Name", email: "Email", message: "Message" },
      messageHint: "up to 1000 characters",
      submit: "Send request",
      submitting: "Sending request…",
      note: "I will reply to your email within 24 hours.",
      summaryTitle: "Request not sent",
      errorPrefix: "Error:",
      errors: {
        nameEmpty: "Enter your name",
        emailEmpty: "Enter your email",
        emailFormat: "Email must be in the format name@example.com",
        messageEmpty: "Enter a message",
        messageTooLong: "The message must be up to 1000 characters. Now: {N}.",
      },
      trapLabel: "Do not fill in this field",
      success: "Request sent. I will read your message and reply to your email within 24 hours.",
      failure: `The request was not sent because of a site error. Try again or email me at ${email}.`,
      failureEmail: email,
    },
    footerLinks: "Social links",
  },
};
