import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/work-cover-example.png";
import { WorkCard } from "./WorkCard";

const description = `
Картка роботи в списку кейсів: обкладинка, назва, короткий опис. Веде на сторінку роботи.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`href\` | адреса сторінки роботи | немає, обов’язково передати |
| \`title\` | назва роботи | немає, обов’язково передати |
| \`description\` | одне-два речення | немає, обов’язково передати |
| \`cover\` | імпортована картинка | немає, обов’язково передати |
| \`coverAlt\` | опис обкладинки | порожній (картинка декоративна) |

### Варіанти і стани

Варіант один. Клікабельна вся картка, це одне посилання. Його назва для програм читання з екрана складається з видимого тексту: назви й опису.

- **default**: заливка \`surface\`, межа \`line\`.
- **hover**: межа \`ink\`, назва підкреслена. Наведіть мишу.
- **focus**: контур \`ink\` з відступом від картки, лише для клавіатури. Натисніть Tab.

### Токени

- Кольори: \`surface\`, \`line\`, \`ink\`, \`ink-muted\`.
- Радіус: \`rounded-card\`.
- Пропорція обкладинки: \`aspect-cover\`. Картинка іншої пропорції обрізається по краях.
- Текст: \`font-body\`; \`text-body\` (назва), \`text-caption\` (опис).
- Відступи: крок 6 навколо тексту, 2 між назвою й описом.

### Контраст

- Назва \`ink\` на \`surface\`: 17,7:1.
- Опис \`ink-muted\` на \`surface\`: 7,0:1.
- Контур фокусу \`ink\` на \`canvas\`: 16,1:1.

### Коли використовувати

Для переходу до окремої роботи зі списку.

### Коли не використовувати

Для блока без переходу чи з кількома окремими діями: усередині картки не можна розміщувати кнопки й посилання. Ширину картки задає сітка сторінки.

### Як брати в код

\`\`\`tsx
import { WorkCard } from "@/components/WorkCard";
import cover from "@/assets/work-cover-example.png";

<WorkCard
  href="/work/example"
  title="Сайт для салону краси"
  description="Онлайн-запис за три кроки."
  cover={cover}
/>
\`\`\`
`;

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  parameters: {
    controls: { include: ["title", "description", "coverAlt", "href"] },
    docs: { description: { component: description } },
  },
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    coverAlt: { control: "text" },
    href: { control: "text" },
  },
  args: {
    href: "#",
    title: "Сайт для салону краси",
    description: "Приклад картки: онлайн-запис за три кроки.",
    cover,
    coverAlt: "",
  },
  decorators: [
    (Story) => (
      <div className="grid gap-4 bg-canvas p-8 sm:grid-cols-2">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
