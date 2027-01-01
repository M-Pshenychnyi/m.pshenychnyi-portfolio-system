import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const description = `
Кнопка запускає дію (надіслати, відкрити) або, з параметром \`href\`, веде на сторінку чи розділ.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`variant\` | \`primary\`, \`secondary\` | \`primary\` |
| \`size\` | \`md\` (звичайний), \`lg\` (великий) | \`md\` |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`disabledHint\` | текст пояснення; порожній рядок ховає його | «Зараз ця дія недоступна.» |
| \`href\` | адреса переходу; з нею це посилання. Якір на тій самій сторінці (\`#id\`, а на головній і \`/#id\`) стає звичайним \`<a>\` і прокручує до розділу щоразу, навіть коли цей якір уже в адресі; інші адреси йдуть через \`next/link\` | немає |
| \`children\` | текст кнопки | немає, обов’язково передати |

Інші атрибути \`button\` (\`onClick\`, \`type\`, \`aria-*\`) передаються далі. \`type\` за замовчуванням \`button\`.

### Варіанти і стани

- **primary**: головна дія. Заливка \`accent\`, текст і межа \`ink\`.
- **secondary**: другорядна дія. Без заливки, межа \`ink-muted\`, текст \`ink\`.
- **hover**: \`primary\` стає \`ink\` з текстом \`canvas\`; \`secondary\` отримує заливку \`accent\` і межу \`ink\`. Наведіть мишу.
- **focus**: контур \`ink\` з відступом від кнопки проявляється плавно, лише для клавіатури. Натисніть Tab.
- **натискання** (active): кнопка трохи меншає (97%). \`primary\` стає \`ink-muted\` з текстом \`canvas\`, \`secondary\` отримує заливку \`surface\`. Затисніть кнопку мишею, пальцем або пробілом (Enter спрацьовує одразу, без цього стану).
- **disabled**: заливка \`surface\`, пунктирна межа й текст \`ink-muted\`, пояснення під кнопкою. Кнопка лишається у фокусі (\`aria-disabled\`), пояснення зв’язане через \`aria-describedby\`, натискання нічого не робить, стану натискання немає.

### Переходи

Стани змінюються за 200 мс (\`duration-200 ease-out\`) засобами CSS, без GSAP. Якщо в системі вимкнено рух, кнопка не меншає; кольори й далі змінюються плавно.

Для анімації появи загорніть кнопку в блок і позначайте його, а не саму кнопку: інакше її власний перехід заважає появі.

### Токени

- Кольори: \`accent\`, \`ink\`, \`ink-muted\`, \`canvas\`, \`surface\`.
- Радіус: \`rounded-control\`.
- Текст: \`font-body\`; \`text-body\` (md), \`text-lead\` (lg), \`text-caption\` (пояснення).
- Відступи: кроки 6 і 3 (md), 8 і 4 (lg), 2 до пояснення.

### Контраст

- Текст \`ink\` на \`accent\`: 12,7:1.
- Текст \`ink\` на \`canvas\`: 16,1:1.
- Текст \`canvas\` на \`ink\` (hover): 16,1:1.
- Текст \`canvas\` на \`ink-muted\` (натискання): 6,3:1.
- Межа \`ink-muted\` на \`canvas\`: 6,3:1.
- Контур фокусу \`ink\` на \`canvas\`: 16,1:1.

### Коли використовувати

Для дії на сторінці. Одна \`primary\` на блок, решта \`secondary\`.

### Коли не використовувати

Для посилання всередині тексту. Для переходу передавайте \`href\`, а не \`onClick\`. Вимкнений перехід (\`href\` разом із \`disabled\`) показується кнопкою з поясненням.

### Як брати в код

\`\`\`tsx
import { Button } from "@/components/Button";

<Button onClick={send}>Надіслати</Button>
<Button href="#contact">Написати мені</Button>
<Button variant="secondary" size="lg">Дивитись кейси</Button>
<Button disabled disabledHint="Спершу заповніть форму.">Надіслати</Button>
\`\`\`
`;

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    controls: { include: ["variant", "size", "disabled"] },
    docs: { description: { component: description } },
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary"] },
    size: { control: "inline-radio", options: ["md", "lg"] },
    disabled: { control: "boolean" },
  },
  args: {
    children: "Написати мені",
    variant: "primary",
    size: "md",
    disabled: false,
  },
  decorators: [
    (Story) => (
      <div className="flex justify-center bg-canvas p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
