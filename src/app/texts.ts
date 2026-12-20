import { type Language } from "@/components/LanguageSwitch";
import { type ContactFormTexts } from "@/components/sections/ContactForm";

type Service = { title: string; text: string };

export type SiteTexts = {
  work: string;
  workTitle: string;
  allWork: string;
  otherWorkTitle: string;
  workEmpty: string;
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
  casesTitle: string;
  homeAboutTitle: string;
  homeAboutText: string;
  homeAboutLink: string;
  homeContactTitle: string;
  homeContactMoreBefore: string;
  homeContactMoreLink: string;
  homeContactMoreAfter: string;
  aboutTitle: string;
  aboutBio: string;
  experienceTitle: string;
  experienceText: string;
  factsTitle: string;
  factItems: string[];
  aboutCtaText: string;
  servicesTitle: string;
  serviceItems: Service[];
  contactLead: string;
  copyEmail: string;
  emailCopied: string;
  emailCopyFailed: string;
  contactFormTitle: string;
  contactForm: ContactFormTexts;
  footerLinks: string;
  footerPages: string;
};

const email = "m.pshenychnyi.design@gmail.com";

// Українські тексти: з docs/homepage.md і від власника. Англійські: переклад українських.
export const texts: Record<Language, SiteTexts> = {
  uk: {
    work: "Кейси",
    workTitle: "Кейси",
    allWork: "Усі кейси",
    otherWorkTitle: "Інші роботи",
    workEmpty: "Опублікованих робіт поки немає.",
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
    casesTitle: "Кейси",
    homeAboutTitle: "Коротко про мене",
    homeAboutText:
      "Я починаю свій шлях у дизайні інтерфейсів і хочу допомагати власникам малого бізнесу залучати нових клієнтів і розвивати свою справу. Активно розвиваюся в напрямку AI, бо вважаю, що за ним майбутнє.",
    homeAboutLink: "Більше про мене",
    homeContactTitle: "Розкажіть про проєкт",
    homeContactMoreBefore: "Інші способи зв'язку — на сторінці „",
    homeContactMoreLink: "Контакти",
    homeContactMoreAfter: "“",
    aboutTitle: "Привіт, я Михайло Пшеничний, Junior UI/UX дизайнер",
    aboutBio:
      "Я починаю свій шлях у дизайні інтерфейсів і хочу допомагати власникам малого бізнесу залучати нових клієнтів і розвивати свою справу. Активно розвиваюся в напрямку AI, бо вважаю, що за ним майбутнє. Сайти програмую за допомогою Claude. Шукаю своє місце в команді професіоналів або проєкти, де зможу бути корисним Вашому бізнесу.",
    experienceTitle: "Досвід",
    experienceText:
      "Мій досвід поки що навчальний: я пройшов курс UI/UX Designer у GoIT і зібрав у портфоліо два кейси. Перший кейс — редизайн сайту барбершопу. Другий — мобільний застосунок HealthMate, який ми робили вдвох: я відповідав за персону користувача, сценарії взаємодії (user flow) і діаграми станів.",
    factsTitle: "Кілька фактів про мене",
    factItems: [
      "Я дизайнер-початківець рівня Junior і зараз шукаю перші проєкти.",
      "Розвиваюся в напрямку AI: програмую сайти за допомогою Claude.",
      "Готовий працювати в команді або напряму з власниками малого бізнесу.",
    ],
    aboutCtaText:
      "Якщо Ви шукаєте дизайнера в команду або хочете залучити більше клієнтів у свій бізнес, напишіть мені.",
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
    contactLead: "Розкажіть про проєкт або просто напишіть. Відповідаю протягом доби.",
    copyEmail: "Скопіювати пошту",
    emailCopied: "Скопійовано",
    emailCopyFailed: "Не вдалося скопіювати. Виділіть адресу й скопіюйте вручну.",
    contactFormTitle: "Або напишіть тут",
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
    footerPages: "Сторінки сайту",
  },
  en: {
    work: "Cases",
    workTitle: "Cases",
    allWork: "All cases",
    otherWorkTitle: "Other work",
    workEmpty: "There is no published work yet.",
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
    casesTitle: "Cases",
    homeAboutTitle: "Briefly about me",
    homeAboutText:
      "I am starting my path in interface design and want to help small business owners attract new clients and grow their business. I am actively developing my AI skills, because I believe it is the future.",
    homeAboutLink: "More about me",
    homeContactTitle: "Tell me about your project",
    homeContactMoreBefore: "Other ways to get in touch are on the “",
    homeContactMoreLink: "Contacts",
    homeContactMoreAfter: "” page",
    aboutTitle: "Hi, I'm Mykhailo Pshenychnyi, a Junior UI/UX Designer",
    aboutBio:
      "I am starting my path in interface design and want to help small business owners attract new clients and grow their business. I am actively developing my AI skills, because I believe it is the future. I build websites with the help of Claude. I am looking for my place in a team of professionals, or for projects where I can be useful to your business.",
    experienceTitle: "Experience",
    experienceText:
      "My experience so far comes from study: I completed the UI/UX Designer course at GoIT and put two case studies in my portfolio. The first is a redesign of a barbershop website. The second is HealthMate, a mobile app that two of us worked on: I was responsible for the user persona, user flows and state diagrams.",
    factsTitle: "A few facts about me",
    factItems: [
      "I am a Junior designer, just starting out, and I am looking for my first projects.",
      "I am developing my AI skills: I build websites with the help of Claude.",
      "I am ready to work in a team or directly with small business owners.",
    ],
    aboutCtaText:
      "If you are looking for a designer for your team, or want to attract more clients to your business, write to me.",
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
    contactLead: "Tell me about your project or just say hello. I reply within 24 hours.",
    copyEmail: "Copy email",
    emailCopied: "Copied",
    emailCopyFailed: "Could not copy. Select the address and copy it manually.",
    contactFormTitle: "Or write here",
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
    footerPages: "Site pages",
  },
};
