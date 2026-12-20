import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Logo } from "./Logo";

const description = `
Логотип-підпис: ім’я власника. Натискання веде на головну. У шапці він є частиною \`Navigation\`, ще стоїть у футері.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`href\` | адреса переходу | \`/\` |
| \`aria-current\` | \`page\`, коли відкрита сторінка, на яку веде логотип: активний стан для програм читання з екрана (без зміни вигляду) | немає |
| \`onClick\` | додаткова дія при натисканні | немає |

### Варіанти і стани

Варіант один. Ширина більша на широкому екрані (від точки \`xl\`).

- **default**: без фону.
- **hover**: заливка \`surface\`. Наведіть мишу.
- **focus**: контур \`ink\` з відступом, лише для клавіатури. Натисніть Tab.
- **активний** (\`aria-current="page"\`): вигляд як у default, без заливки; стан лише для програм читання з екрана.

### Токени

- Ширина: \`w-logo-compact\`, від точки \`xl\` \`w-logo\`. Якщо в рядку бракує місця (375 px разом з перемикачем мови), логотип стискається зі збереженням пропорцій.
- Пропорція: \`aspect-logo\`.
- Заливка при hover: \`surface\`.
- Радіус контуру: \`rounded-control\`.
- Колір контуру: \`ink\`. Сам підпис є картинкою з \`src/assets\`.

### Контраст

Контур фокусу \`ink\` на \`canvas\`: 16,1:1.

### Коли використовувати

У шапці (всередині \`Navigation\`) і у футері.

### Коли не використовувати

На темному фоні: підпис темний. Не використовуйте як прикрасу без переходу.

### Як брати в код

\`\`\`tsx
import { Logo } from "@/components/Logo";

<Logo />
\`\`\`
`;

const meta = {
  title: "Components/Logo",
  component: Logo,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: {
    href: { control: "text" },
    "aria-current": {
      control: { type: "select", labels: { page: "активний", "": "ні" } },
      options: ["page", ""],
    },
  },
  args: { href: "/", "aria-current": undefined },
  decorators: [
    (Story) => (
      <div className="flex bg-canvas p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
