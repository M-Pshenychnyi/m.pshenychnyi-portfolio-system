import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const description = `
Однорядкове текстове поле з підписом: ім’я, пошта, телефон, коротка відповідь.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`label\` | текст підпису | немає, обов’язково передати |
| \`defaultValue\` | початкове значення | порожнє |
| \`error\` | \`true\`, \`false\` | \`false\` |
| \`errorText\` | текст помилки; порожній рядок ховає його | «Перевірте це поле.» |
| \`disabled\` | \`true\`, \`false\` | \`false\` |

Інші атрибути \`input\` (\`name\`, \`type\`, \`placeholder\`, \`value\`, \`onChange\`, \`required\`, \`autoComplete\`) передаються далі. \`type\` за замовчуванням \`text\`.

### Варіанти і стани

Варіант один. Підпис завжди над полем.

- **default**: заливка \`surface\`, межа \`ink-muted\`.
- **hover**: межа \`ink\`. Наведіть мишу.
- **focus**: контур \`ink\` з відступом від поля. Натисніть Tab або клацніть у поле.
- **заповнене**: введений текст \`ink\` (підказка \`placeholder\` лишається \`ink-muted\`). Перемикається значенням \`defaultValue\` у Controls.
- **помилка**: межа \`danger\`, під полем іконка й текст \`danger\`. При hover заливка стає \`canvas\`, межа лишається \`danger\`. Поле має \`aria-invalid\`, текст зв’язаний через \`aria-describedby\`.
- **disabled**: заливка \`canvas\`, пунктирна межа й текст \`ink-muted\`. Використано атрибут \`disabled\`: у поле не можна ввести текст чи перейти клавіатурою. Помилка в цьому стані не показується.

### Токени

- Кольори: \`surface\`, \`canvas\`, \`ink\`, \`ink-muted\`, \`danger\`.
- Радіус: \`rounded-control\`.
- Текст: \`font-body\`; \`text-body\` (значення), \`text-caption\` (підпис і помилка).
- Відступи: кроки 6 і 3 всередині поля, 2 між частинами.

### Контраст

- Текст \`ink\` на \`surface\`: 17,7:1.
- Підказка \`ink-muted\` на \`surface\`: 7,0:1.
- Межа \`ink-muted\` на \`canvas\`: 6,3:1.
- Текст і межа \`danger\` на \`canvas\`: 6,1:1.
- Контур фокусу \`ink\` на \`canvas\`: 16,1:1.

### Коли використовувати

Для короткої відповіді в один рядок. Текст помилки має пояснювати, як виправити поле.

### Коли не використовувати

Для довгого повідомлення, вибору зі списку чи прапорця. Таких компонентів у системі ще немає. Не замінюйте підпис підказкою \`placeholder\`.

### Як брати в код

\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField label="Ваше ім’я" name="name" autoComplete="name" />
<FormField label="Пошта" name="email" type="email" error errorText="Вкажіть пошту зі знаком @." />
\`\`\`
`;

const meta = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  parameters: {
    controls: { include: ["defaultValue", "error", "errorText", "disabled"] },
    docs: { description: { component: description } },
  },
  argTypes: {
    defaultValue: { control: "text" },
    error: { control: "boolean" },
    errorText: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Пошта",
    placeholder: "name@example.com",
    defaultValue: "",
    error: false,
    errorText: "Вкажіть пошту зі знаком @.",
    disabled: false,
  },
  // key перемальовує поле, коли в Controls змінюється значення.
  render: (args) => <FormField key={args.defaultValue} {...args} />,
  decorators: [
    (Story) => (
      <div className="bg-canvas p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
