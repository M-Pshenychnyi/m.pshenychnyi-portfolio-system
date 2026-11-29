import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useArgs } from "storybook/preview-api";
import { LanguageSwitch } from "./LanguageSwitch";

const description = `
Перемикач мови сайту: UA або EN. Сам тексти не перекладає, а лише повідомляє про вибір.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`value\` | \`uk\`, \`en\` | немає, обов’язково передати |
| \`onChange\` | функція, яка отримує вибрану мову | немає |

### Варіанти і стани

Варіант один.

- **вибрана мова**: заливка \`accent\`, межа \`ink\`, атрибут \`aria-pressed\`.
- **інша мова**: без заливки.
- **hover**: заливка \`surface\` на невибраній мові.
- **focus**: контур \`ink\` з відступом, лише для клавіатури. Натисніть Tab.

### Токени

- Кольори: \`ink\`, \`accent\`, \`surface\`.
- Радіус: \`rounded-control\`.
- Текст: \`font-body\`, \`text-body\`.
- Відступи: кроки 6 і 3.

### Контраст

- Текст \`ink\` на \`accent\`: 12,7:1; на \`canvas\`: 16,1:1.
- Межа \`ink\` на \`canvas\`: 16,1:1.

### Коли використовувати

Один раз у шапці двомовного сайту.

### Коли не використовувати

Для інших перемикачів або вибору з трьох і більше мов.

### Як брати в код

\`\`\`tsx
import { LanguageSwitch, type Language } from "@/components/LanguageSwitch";

const [language, setLanguage] = useState<Language>("uk");

<LanguageSwitch value={language} onChange={setLanguage} />
\`\`\`
`;

const meta = {
  title: "Components/LanguageSwitch",
  component: LanguageSwitch,
  tags: ["autodocs"],
  parameters: {
    controls: { include: ["value"] },
    docs: { description: { component: description } },
  },
  argTypes: { value: { control: "inline-radio", options: ["uk", "en"] } },
  args: { value: "uk" },
  // Натискання в прикладі оновлює значення в Controls.
  render: function Render(args) {
    const [, updateArgs] = useArgs();
    return <LanguageSwitch {...args} onChange={(value) => updateArgs({ value })} />;
  },
  decorators: [
    (Story) => (
      <div className="flex justify-center bg-canvas p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof LanguageSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
