"use client";

import { Contact } from "@/components/sections/Contact";
import { useLanguage } from "./LanguageProvider";

export function ContactScreen() {
  const { text } = useLanguage();

  return (
    <Contact
      title={text.contactTitle}
      emailLabel={text.contactEmailLabel}
      email={text.contactForm.failureEmail}
      form={text.contactForm}
    />
  );
}
