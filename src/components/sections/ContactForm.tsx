"use client";

import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { submitContact } from "@/app/actions/contact";
import { Button } from "@/components/Button";
import { FormField } from "@/components/FormField";
import {
  CONTACT_FIELDS,
  TRAP_FIELD_NAME,
  hasErrors,
  initialContactState,
  readContactValues,
  validateContact,
  type ContactError,
  type ContactErrors,
  type ContactField,
  type ContactState,
} from "@/lib/contactForm";

export type ContactFormTexts = {
  labels: Record<ContactField, string>;
  messageHint: string;
  submit: string;
  submitting: string;
  note: string;
  summaryTitle: string;
  /** Прихований префікс тексту помилки для читачів екрана: «Помилка:», «Error:». */
  errorPrefix: string;
  errors: {
    nameEmpty: string;
    emailEmpty: string;
    emailFormat: string;
    messageEmpty: string;
    /** {N} замінюється на кількість символів. */
    messageTooLong: string;
  };
  trapLabel: string;
  success: string;
  failure: string;
  /** Пошта в тексті збою: стає посиланням. */
  failureEmail: string;
};

type Props = { texts: ContactFormTexts };

const fieldId = (field: ContactField) => `contact-${field}`;

const linkStyle =
  "rounded-control underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

// Збій мережі чи сервера не має зламати сторінку: показуємо текст збою, введене лишається.
async function sendContact(prev: ContactState, formData: FormData): Promise<ContactState> {
  try {
    return await submitContact(prev, formData);
  } catch {
    return {
      status: "failure",
      values: readContactValues(formData),
      errors: {},
      attempt: prev.attempt + 1,
    };
  }
}

export function ContactForm({ texts }: Props) {
  const [state, formAction, pending] = useActionState(sendContact, initialContactState);
  // Помилки з перевірки в браузері. null: показуємо помилки з сервера.
  const [clientErrors, setClientErrors] = useState<ContactErrors | null>(null);
  const [clientAttempt, setClientAttempt] = useState(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  // Захист від повторного надсилання, поки відповідь ще не прийшла.
  const sendingRef = useRef(false);

  const errors = clientErrors ?? state.errors;
  const showSummary = hasErrors(errors);

  useEffect(() => {
    sendingRef.current = false;
  }, [state]);

  // Після кожного натискання з помилками фокус переходить на зведення.
  useEffect(() => {
    if (showSummary) summaryRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clientAttempt, state.attempt]);

  function errorText(error: ContactError) {
    if (error.code === "messageTooLong") {
      return texts.errors.messageTooLong.replace("{N}", String(error.length));
    }
    return texts.errors[error.code];
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (pending || sendingRef.current) {
      event.preventDefault();
      return;
    }
    const found = validateContact(readContactValues(new FormData(event.currentTarget)));
    if (hasErrors(found)) {
      event.preventDefault();
      setClientErrors(found);
      setClientAttempt((n) => n + 1);
      return;
    }
    setClientErrors(null);
    sendingRef.current = true;
  }

  const [failureBefore, failureAfter] = texts.failure.split(texts.failureEmail);

  return (
    <div className="flex flex-col gap-6">
      {/* empty:absolute: порожній блок не додає проміжок над формою, але лишається на сторінці для програм читання. */}
      <div role="status" className="font-body text-body text-ink empty:absolute">
        {state.status === "success" && <p>{texts.success}</p>}
        {state.status === "failure" && (
          <p>
            {failureBefore}
            {failureAfter !== undefined ? (
              <>
                <a href={`mailto:${texts.failureEmail}`} className={linkStyle}>
                  {texts.failureEmail}
                </a>
                {failureAfter}
              </>
            ) : null}
          </p>
        )}
      </div>

      {state.status !== "success" && (
        <>
          {showSummary && (
            <div
              ref={summaryRef}
              tabIndex={-1}
              aria-labelledby="contact-summary-title"
              className="flex flex-col gap-3 rounded-card border border-danger bg-surface p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <h3 id="contact-summary-title" className="font-body text-body text-ink">
                {texts.summaryTitle}
              </h3>
              <ul className="flex flex-col gap-2">
                {CONTACT_FIELDS.map((field) => {
                  const error = errors[field];
                  if (!error) return null;
                  return (
                    <li key={field}>
                      <a
                        href={`#${fieldId(field)}`}
                        className={`font-body text-caption text-danger ${linkStyle}`}
                      >
                        {errorText(error)}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* key: після відповіді сервера поля заповнюються поверненими значеннями. */}
          <form
            key={state.attempt}
            action={formAction}
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-6"
          >
            <div data-reveal="item">
              <FormField
                id={fieldId("name")}
                name="name"
                label={texts.labels.name}
                autoComplete="name"
                defaultValue={state.values.name}
                error={Boolean(errors.name)}
                errorText={errors.name ? errorText(errors.name) : ""}
                errorPrefix={texts.errorPrefix}
              />
            </div>
            <div data-reveal="item">
              <FormField
                id={fieldId("email")}
                name="email"
                type="email"
                label={texts.labels.email}
                autoComplete="email"
                defaultValue={state.values.email}
                error={Boolean(errors.email)}
                errorText={errors.email ? errorText(errors.email) : ""}
                errorPrefix={texts.errorPrefix}
              />
            </div>
            <div data-reveal="item">
              <FormField
                multiline
                id={fieldId("message")}
                name="message"
                label={texts.labels.message}
                hint={texts.messageHint}
                defaultValue={state.values.message}
                error={Boolean(errors.message)}
                errorText={errors.message ? errorText(errors.message) : ""}
                errorPrefix={texts.errorPrefix}
              />
            </div>

            {/* Пастка для ботів: людина її не бачить, не чує й не дістає клавішею Tab. */}
            <div aria-hidden="true" className="sr-only">
              <label htmlFor="contact-trap">{texts.trapLabel}</label>
              <input
                id="contact-trap"
                name={TRAP_FIELD_NAME}
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div data-reveal="item" className="flex flex-col gap-3 md:items-start">
              <Button
                type="submit"
                disabled={pending}
                disabledHint=""
                className="w-full md:w-auto"
              >
                {pending ? texts.submitting : texts.submit}
              </Button>
              <p className="font-body text-caption text-ink-muted">{texts.note}</p>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
