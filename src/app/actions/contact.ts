"use server";

import { Resend } from "resend";
import {
  TRAP_FIELD_NAME,
  emptyValues,
  hasErrors,
  readContactValues,
  validateContact,
  type ContactState,
  type ContactValues,
} from "@/lib/contactForm";

const FROM = "Портфоліо <onboarding@resend.dev>";
const TO = ["m.pshenychnyi.design@gmail.com"];

/** Надсилає лист через Resend. Повертає true, якщо Resend прийняв лист. */
async function sendContactEmail(values: ContactValues): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY не задано: лист не надіслано.");
    return false;
  }

  try {
    // Клієнт створюється тут, а не на рівні файлу: ключ читається під час виклику.
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: FROM,
      to: TO,
      replyTo: values.email,
      subject: `Заявка з сайту від ${values.name}`,
      text: `Ім'я: ${values.name}\nПошта: ${values.email}\n\nПовідомлення:\n${values.message}`,
    });
    if (error) {
      console.error("[contact] Resend повернув помилку:", error.name, error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[contact] Виняток під час надсилання:", err instanceof Error ? err.message : err);
    return false;
  }
}

/** Серверна функція форми заявки: перевіряє поля й надсилає лист через Resend. */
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

  const sent = await sendContactEmail(values);
  if (!sent) {
    // Збій: успіх не показуємо, введене лишається у формі.
    return { status: "failure", values, errors: {}, attempt };
  }

  return { status: "success", values: emptyValues, errors: {}, attempt };
}
