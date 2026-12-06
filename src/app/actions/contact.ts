"use server";

import {
  TRAP_FIELD_NAME,
  emptyValues,
  hasErrors,
  readContactValues,
  validateContact,
  type ContactState,
} from "@/lib/contactForm";

/** Серверна функція форми заявки. Поки лише перевіряє поля: листа не надсилає. */
export async function submitContact(prev: ContactState, formData: FormData): Promise<ContactState> {
  const attempt = prev.attempt + 1;

  // Пастка заповнена: це бот. Відповідаємо як на успіх і нічого не робимо.
  const trap = formData.get(TRAP_FIELD_NAME);
  if (typeof trap === "string" && trap !== "") {
    return { status: "success", values: emptyValues, errors: {}, attempt };
  }

  const values = readContactValues(formData);
  const errors = validateContact(values);
  if (hasErrors(errors)) {
    return { status: "invalid", values, errors, attempt };
  }

  // Наступний крок: надсилання листа.
  return { status: "success", values: emptyValues, errors: {}, attempt };
}
