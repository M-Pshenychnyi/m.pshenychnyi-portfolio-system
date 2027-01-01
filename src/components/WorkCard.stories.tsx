import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/work-cover-example.png";
import { WorkCard } from "./WorkCard";

const description = `
Картка роботи в списку кейсів: обкладинка, назва, роль і рік, теги, короткий опис. Веде на сторінку роботи.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`href\` | адреса сторінки роботи | немає, обов’язково передати |
| \`title\` | назва роботи | немає, обов’язково передати |
| \`description\` | одне-два речення | немає, обов’язково передати |
| \`cover\` | імпортована картинка або об’єкт \`{ src, width, height }\` зі справжніми розмірами файлу | немає: показується порожня заливка \`accent\` |
| \`coverAlt\` | опис обкладинки | порожній (картинка декоративна) |
| \`role\` | роль у проєкті | не показується |
| \`year\` | рік проєкту | не показується |
| \`tags\` | масив коротких міток | не показуються |

### Варіанти і стани

Варіант один. Клікабельна вся картка, це одне посилання. Його назва для програм читання з екрана складається з видимого тексту: назви й опису.

- **default**: заливка \`surface\`, межа \`line\`.
- **hover**: межа \`ink\`, назва підкреслена, картка піднімається на 4 px. Наведіть мишу.
- **focus**: контур \`ink\` з відступом від картки й підкреслена назва, лише для клавіатури. Натисніть Tab.
- **натискання** (active): картка опускається, трохи меншає (98%), заливка \`canvas\`.

Стани змінюються за 200 мс (\`duration-200 ease-out\`). Якщо в системі вимкнено рух, картка не зміщується й не меншає; кольори й далі змінюються плавно.

### Токени

- Кольори: \`surface\`, \`canvas\`, \`line\`, \`ink\`, \`ink-muted\`.
- Радіус: \`rounded-card\`.
- Пропорція обкладинки: \`aspect-cover\`. Картинка іншої пропорції обрізається по краях.
- Текст: \`font-body\`; \`text-body\` (назва), \`text-caption\` (роль і рік, теги, опис).
- Теги: \`rounded-control\`, межа \`line\`, текст \`ink-muted\`.
- Відступи: крок 6 навколо тексту, 2 між рядками тексту, 3 всередині тега.

### Контраст

- Назва \`ink\` на \`surface\`: 17,7:1.
- Опис \`ink-muted\` на \`surface\`: 7,0:1.
- Контур фокусу \`ink\` на \`canvas\`: 16,1:1.

### Рух на сайті

На сторінках сайту обкладинка розкривається згори вниз і трохи рухається за скролом (\`motion/Reveal.tsx\`). З вимкненим рухом вона лише проявляється. У Storybook картка нерухома.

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
  role="Product designer"
  year={2026}
  tags={["Mobile", "E-commerce"]}
/>
\`\`\`
`;

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  parameters: {
    controls: { include: ["title", "description", "coverAlt", "href", "role", "year", "tags"] },
    docs: { description: { component: description } },
  },
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    coverAlt: { control: "text" },
    href: { control: "text" },
    role: { control: "text" },
    year: { control: "number" },
    tags: { control: "object" },
  },
  args: {
    href: "#",
    title: "Сайт для салону краси",
    description: "Приклад картки: онлайн-запис за три кроки.",
    cover,
    coverAlt: "",
    role: "Product designer",
    year: 2026,
    tags: ["Mobile", "E-commerce"],
  },
  decorators: [
    (Story) => (
      <div className="grid gap-4 bg-canvas p-8 lg:grid-cols-2">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
