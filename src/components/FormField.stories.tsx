import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ComponentProps, ComponentType } from "react";
import { FormField, type FormFieldProps } from "./FormField";

// Controls потребують одного набору пропсів, а FormField має два (input і textarea).
type FormFieldArgs = Omit<ComponentProps<"input">, "size" | "defaultValue"> &
  Pick<FormFieldProps, "label" | "defaultValue" | "error" | "errorText" | "errorPrefix" | "hint"> & {
    multiline?: boolean;
  };

const description = `
Текстове поле з підписом. Однорядкове: ім’я, пошта, телефон, коротка відповідь. Багаторядкове (\`multiline\`): повідомлення у формі заявки.

### Параметри

| Параметр | Значення | За замовчуванням |
|---|---|---|
| \`label\` | текст підпису | немає, обов’язково передати |
| \`defaultValue\` | початкове значення | порожнє |
| \`error\` | \`true\`, \`false\` | \`false\` |
| \`errorText\` | текст помилки; порожній рядок ховає його | «Перевірте це поле.» |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`multiline\` | \`true\` (\`textarea\`), \`false\` (\`input\`) | \`false\` |
| \`rows\` | висота багаторядкового поля в рядках; тягнути поле вниз не можна | \`3\` |
| \`id\` | власний id поля, наприклад для посилання зі зведення помилок | згенерований |
| \`autoComplete\` | підказка автозаповнення: \`name\`, \`email\`, \`tel\`, \`off\` | немає |
| \`errorPrefix\` | прихований префікс перед текстом помилки | «Помилка:» |
| \`hint\` | підказка під полем, наприклад про ліміт символів | немає |

Інші атрибути \`input\` або \`textarea\` (\`name\`, \`type\`, \`placeholder\`, \`value\`, \`onChange\`, \`required\`) передаються далі. \`type\` за замовчуванням \`text\`, є лише в однорядковому полі.

\`id\` стоїть на самому \`input\` чи \`textarea\`, тому посилання \`#id\` зі зведення помилок над формою веде просто в поле. Текст помилки отримує id \`<id>-error\`, підказка \`<id>-hint\`. Обидва зв’язані з полем через \`aria-describedby\`.

Префікс \`errorPrefix\` на екрані не видно (клас \`sr-only\`), його чують читачі екрана: «Помилка: Вкажіть пошту зі знаком @.». В англійській версії передайте \`errorPrefix="Error:"\`; порожній рядок прибирає префікс.

### Варіанти і стани

Два варіанти: однорядкове поле (\`input\`) і багаторядкове (\`multiline\`, \`textarea\`, 3 рядки, висота фіксована). Вигляд і стани в них однакові. У багаторядковому полі бічний відступ дорівнює половині його висоти: текст стоїть між прямими лініями пігулки й не заходить у заокруглення. Тому висота невелика й фіксована: що вище поле, то вужчий рядок тексту. Підпис завжди над полем.

- **default**: заливка \`surface\`, межа \`ink-muted\`.
- **hover**: межа \`ink\`. Наведіть мишу.
- **focus**: контур \`ink\` з відступом від поля проявляється плавно. Натисніть Tab або клацніть у поле.
- **натискання** (active): заливка \`canvas\`, поки кнопку миші чи палець не відпущено.
- **переходи**: стани змінюються за 200 мс (\`duration-200 ease-out\`); це лише зміна кольорів, тому вона лишається і з вимкненим рухом.
- **заповнене**: введений текст \`ink\` (підказка \`placeholder\` лишається \`ink-muted\`). Перемикається значенням \`defaultValue\` у Controls.
- **помилка**: межа \`danger\`, під полем іконка й текст \`danger\`. При hover заливка стає \`canvas\`, межа лишається \`danger\`. Поле має \`aria-invalid\`, текст зв’язаний через \`aria-describedby\`.
- **підказка** (\`hint\`): текст \`ink-muted\` під полем. Поки показана помилка, підказка ховається, на її місці стоїть текст помилки.
- **disabled**: заливка \`canvas\`, пунктирна межа й текст \`ink-muted\`. Використано атрибут \`disabled\`: у поле не можна ввести текст чи перейти клавіатурою. Помилка в цьому стані не показується.

### Токени

- Кольори: \`surface\`, \`canvas\`, \`ink\`, \`ink-muted\`, \`danger\`.
- Радіус: \`rounded-control\`.
- Текст: \`font-body\`; \`text-body\` (значення), \`text-caption\` (підпис, підказка й помилка).
- Відступи: кроки 6 і 3 всередині поля, 2 між частинами. Бічний відступ багаторядкового поля рахується з висоти, а не з кроку.

### Контраст

- Текст \`ink\` на \`surface\`: 17,7:1.
- Підказка \`ink-muted\` на \`surface\`: 7,0:1.
- Межа \`ink-muted\` на \`canvas\`: 6,3:1.
- Текст і межа \`danger\` на \`canvas\`: 6,1:1.
- Контур фокусу \`ink\` на \`canvas\`: 16,1:1.

### Коли використовувати

Однорядкове: для короткої відповіді. Багаторядкове: для повідомлення чи опису задачі. Полям з відомим змістом (ім’я, пошта, телефон) задавайте \`autoComplete\`. Текст помилки має пояснювати, як виправити поле.

### Коли не використовувати

Для вибору зі списку чи прапорця. Таких компонентів у системі ще немає. Не замінюйте підпис підказкою \`placeholder\`.

### Як брати в код

\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField label="Ваше ім’я" name="name" autoComplete="name" />
<FormField id="contact-email" label="Пошта" name="email" type="email" autoComplete="email" error errorText="Вкажіть пошту зі знаком @." />
<FormField multiline label="Повідомлення" name="message" hint="до 1000 символів" />

// Посилання зі зведення помилок над формою:
<a href="#contact-email">Пошта: вкажіть пошту зі знаком @.</a>
\`\`\`
`;

const meta = {
  title: "Components/FormField",
  component: FormField as ComponentType<FormFieldArgs>,
  tags: ["autodocs"],
  parameters: {
    controls: {
      include: ["multiline", "defaultValue", "error", "errorText", "errorPrefix", "hint", "disabled"],
    },
    docs: { description: { component: description } },
  },
  argTypes: {
    multiline: { control: "boolean" },
    defaultValue: { control: "text" },
    error: { control: "boolean" },
    errorText: { control: "text" },
    errorPrefix: { control: "text" },
    hint: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Пошта",
    placeholder: "name@example.com",
    multiline: false,
    defaultValue: "",
    error: false,
    errorText: "Вкажіть пошту зі знаком @.",
    errorPrefix: "Помилка:",
    hint: "",
    disabled: false,
  },
  // key перемальовує поле, коли в Controls змінюється значення чи варіант.
  render: (args) => (
    <FormField key={`${args.multiline}-${args.defaultValue}`} {...(args as FormFieldProps)} />
  ),
  decorators: [
    (Story) => (
      <div className="bg-canvas p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<FormFieldArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
