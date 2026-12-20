import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const items = [
  { label: "Про мене", href: "/about" },
  { label: "Послуги", href: "/#services" },
  { label: "Контакти", href: "/contact" },
];

const description = `
Меню сайту: ім’я (компонент \`Logo\`) веде на головну, пункти ведуть на сторінки й розділи.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`items\` | список пунктів \`{ label, href }\`, без головної: її компонент додає сам. Пункт-якір (\`#id\`, а на головній і \`/#id\`) стає звичайним \`<a>\` і прокручує до розділу щоразу; з інших сторінок \`/#id\` веде на головну через \`next/link\` | немає, обов’язково передати |
| \`label\` | назва меню для програм читання з екрана | «Головна навігація» |
| \`menuLabel\` | доступна назва кнопки меню | «Меню» |
| \`className\` | додаткові класи \`<nav>\`; шапка передає \`lg:contents\` | немає |
| \`listClassName\` | додаткові класи списку пунктів: його місце в шапці | немає |

Активний пункт компонент визначає сам за адресою сторінки (\`usePathname\`): пункт (або ім’я на \`/\`), чий \`href\` збігається з адресою, дістає \`aria-current="page"\`. Сторінка всередині розділу (\`/work/назва\` для пункту \`/work\`) лишає пункт розділу активним із \`aria-current="true"\`. Пункт-якір (\`/#services\`) активним не стає. У історіях адресу задає \`parameters.nextjs.navigation.pathname\`.

### Варіанти і стани

- **широкий екран** (від точки \`lg\`): пункти в рядок, кнопки меню немає.
- **вузький екран**: ім’я ліворуч, кнопка меню праворуч (патерн disclosure). Доступна назва кнопки «Меню» не змінюється, стан передає \`aria-expanded\`, за ним же перемикається іконка. Закрите меню сховане повністю, Tab у нього не заходить. Відкрите лежить поверх контенту. Закривається кнопкою, клавішею Escape (фокус повертається на кнопку), натисканням пункту або зміною адреси.
- **default**: текст і межа \`ink\`.
- **hover**: заливка \`surface\`.
- **focus**: контур \`ink\` з відступом, лише для клавіатури. Натисніть Tab.
- **активний**: заливка \`accent\`, атрибут \`aria-current="page"\`.

### Токени

- Кольори: \`ink\`, \`ink-muted\`, \`accent\`, \`surface\`.
- Радіуси: \`rounded-control\` (пункти), \`rounded-card\` (відкрита панель).
- Текст: \`font-body\`, \`text-body\`.
- Відступи: кроки 6 і 3 у пункті й кнопці, 4 і 2 в панелі, 4 або 8 між пунктами в рядку.
- Кнопка меню: компонент \`Button\`, варіант \`secondary\`; ім’я: компонент \`Logo\`.

### Контраст

- Текст \`ink\` на \`canvas\`: 16,1:1; на \`surface\`: 17,7:1; на \`accent\`: 12,7:1.
- Межа \`ink\` на \`canvas\`: 16,1:1.
- Контур фокусу \`ink\` на \`canvas\`: 16,1:1.

### Коли використовувати

Один раз у шапці сайту.

### Коли не використовувати

Для дій (надіслати, відкрити форму) потрібна кнопка. Перемикач мови не входить у компонент.

### Як брати в код

\`\`\`tsx
import { Navigation } from "@/components/Navigation";

<Navigation
  items={[
    { label: "Про мене", href: "/about" },
    { label: "Контакти", href: "/contact" },
  ]}
/>
\`\`\`
`;

const page = (pathname: string) => ({ nextjs: { appDirectory: true, navigation: { pathname } } });

// Кнопка меню є лише на вузькому екрані, тому історії меню відкриваються на 375.
const narrow = {
  viewport: {
    options: { narrow: { name: "375", styles: { width: "375px", height: "667px" }, type: "mobile" } },
  },
};

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    nextjs: { appDirectory: true },
    controls: { include: ["label", "menuLabel"] },
    docs: { description: { component: description } },
  },
  argTypes: { label: { control: "text" }, menuLabel: { control: "text" } },
  args: { items, label: "Головна навігація", menuLabel: "Меню" },
  // Текст під меню показує, що відкрита панель лягає поверх нього.
  decorators: [
    (Story) => (
      <div className="flex flex-col gap-8 bg-canvas p-4">
        <Story />
        <div className="flex flex-col gap-4 font-body text-body text-ink">
          <p>Роблю сайти для локального бізнесу.</p>
          <p>Після них відвідувач записується, дзвонить або приходить.</p>
          <p>Відкрите меню не зсуває цей текст.</p>
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ActiveHome: Story = { parameters: page("/") };
export const ActiveAbout: Story = { parameters: page("/about") };
export const ActiveContact: Story = { parameters: page("/contact") };

export const MenuClosed: Story = {
  parameters: { ...page("/about"), ...narrow },
  globals: { viewport: { value: "narrow" } },
};

export const MenuOpen: Story = {
  ...MenuClosed,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: args.menuLabel }));
  },
};
