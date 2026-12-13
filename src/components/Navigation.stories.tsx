import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const items = [
  { label: "Кейси", href: "#cases" },
  { label: "Про мене", href: "#about" },
  { label: "Контакти", href: "#contact" },
];

const description = `
Меню сайту: пункти переходу між розділами.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`items\` | список пунктів \`{ label, href }\`; пункт-якір (\`#id\`, а на головній і \`/#id\`) стає звичайним \`<a>\` і прокручує до розділу щоразу, навіть коли цей якір уже в адресі; з інших сторінок \`/#id\` веде на головну через \`next/link\` | немає, обов’язково передати |
| \`activeHref\` | адреса поточного пункту | немає активного пункту |
| \`label\`, \`menuLabel\`, \`closeLabel\` | назва меню й тексти кнопки (для іншої мови) | «Головна навігація», «Меню», «Закрити» |
| \`className\` | клас для \`<nav>\` замість стандартного \`relative w-full\`; \`static\` робить панель меню на вузькому екрані рівною за найближчим \`relative\`-предком (у шапці сайту) | \`relative w-full\` |
| \`toggleClassName\` | додатковий клас кнопки «Меню», наприклад \`w-full\`, щоб зрівняти її за шириною із сусідньою кнопкою | немає |

### Варіанти і стани

- **широкий екран** (від точки \`lg\`): пункти в рядок.
- **вузький екран**: кнопка «Меню». Відкрите меню лежить поверх контенту й не зсуває сторінку. Закривається клавішею Escape (фокус повертається на кнопку), кнопкою «Закрити» або вибором пункту. Перевірте через Viewport у тулбарі Storybook.
- **default**: текст і межа \`ink\`.
- **hover**: заливка \`surface\`.
- **focus**: контур \`ink\` з відступом, лише для клавіатури. Натисніть Tab.
- **активний**: заливка \`accent\`, межа \`ink\`, атрибут \`aria-current="page"\`.

### Токени

- Кольори: \`ink\`, \`ink-muted\`, \`accent\`, \`surface\`.
- Радіуси: \`rounded-control\` (пункти), \`rounded-card\` (відкрита панель).
- Текст: \`font-body\`, \`text-body\`.
- Відступи: кроки 6 і 3 у пункті, 4 і 2 в панелі, 4 або 8 між пунктами в рядку.
- Кнопка меню: компонент \`Button\`, варіант \`secondary\`.

### Контраст

- Текст \`ink\` на \`canvas\`: 16,1:1; на \`surface\`: 17,7:1; на \`accent\`: 12,7:1.
- Межа \`ink\` на \`canvas\`: 16,1:1.
- Контур фокусу \`ink\` на \`canvas\`: 16,1:1.

### Коли використовувати

Один раз у шапці сайту.

### Коли не використовувати

Для дій (надіслати, відкрити форму) потрібна кнопка. Логотип і перемикач мови не входять у компонент. Ширину меню задає шапка сторінки.

### Як брати в код

\`\`\`tsx
import { Navigation } from "@/components/Navigation";

<Navigation
  items={[
    { label: "Кейси", href: "/cases" },
    { label: "Про мене", href: "/about" },
  ]}
  activeHref="/cases"
/>
\`\`\`
`;

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    controls: { include: ["activeHref"] },
    docs: { description: { component: description } },
  },
  argTypes: {
    activeHref: {
      control: {
        type: "select",
        labels: { "#cases": "Кейси", "#about": "Про мене", "#contact": "Контакти", "": "жоден" },
      },
      options: [...items.map((item) => item.href), ""],
    },
  },
  args: { items, activeHref: "#cases" },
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

export const Playground: Story = {};
