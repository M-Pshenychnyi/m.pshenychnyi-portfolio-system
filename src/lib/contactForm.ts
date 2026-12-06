// Спільні перевірки форми заявки: працюють і в браузері, і в серверній функції.

export const MESSAGE_MAX_LENGTH = 1000;

/** Назва поля-пастки для ботів. Нейтральна, щоб браузер не підставив туди автозаповнення. */
export const TRAP_FIELD_NAME = "fld_extra";

export const CONTACT_FIELDS = ["name", "email", "message"] as const;
export type ContactField = (typeof CONTACT_FIELDS)[number];

export type ContactValues = Record<ContactField, string>;

export type ContactError =
  | { code: "nameEmpty" }
  | { code: "emailEmpty" }
  | { code: "emailFormat" }
  | { code: "messageEmpty" }
  | { code: "messageTooLong"; length: number };

export type ContactErrors = Partial<Record<ContactField, ContactError>>;

export type ContactState = {
  status: "idle" | "invalid" | "success" | "failure";
  /** Введені значення як є, щоб повернути їх у поля. */
  values: ContactValues;
  errors: ContactErrors;
  /** Номер спроби: змінюється з кожною відповіддю. */
  attempt: number;
};

export const emptyValues: ContactValues = { name: "", email: "", message: "" };

export const initialContactState: ContactState = {
  status: "idle",
  values: emptyValues,
  errors: {},
  attempt: 0,
};

export function readContactValues(formData: FormData): ContactValues {
  const read = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value : "";
  };
  return { name: read("name"), email: read("email"), message: read("message") };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Перевіряє значення. Пробіли на початку й у кінці не враховуються. */
export function validateContact(values: ContactValues): ContactErrors {
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();
  const errors: ContactErrors = {};

  if (name === "") errors.name = { code: "nameEmpty" };

  if (email === "") errors.email = { code: "emailEmpty" };
  else if (!EMAIL_PATTERN.test(email)) errors.email = { code: "emailFormat" };

  if (message === "") errors.message = { code: "messageEmpty" };
  else if (message.length > MESSAGE_MAX_LENGTH)
    errors.message = { code: "messageTooLong", length: message.length };

  return errors;
}

export function hasErrors(errors: ContactErrors): boolean {
  return Object.keys(errors).length > 0;
}
