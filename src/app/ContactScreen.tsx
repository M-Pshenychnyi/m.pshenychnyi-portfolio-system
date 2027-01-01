"use client";

import { Reveal } from "@/components/motion/Reveal";
import { Intro } from "@/components/motion/Intro";
import { ContactChannels } from "@/components/sections/ContactChannels";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { ContactIntro } from "@/components/sections/ContactIntro";
import { useLanguage } from "./LanguageProvider";

export function ContactScreen() {
  const { text } = useLanguage();

  return (
    <Reveal>
    <Intro>
      <ContactIntro title={text.contact} lead={text.contactLead} />
      <ContactChannels
        email={text.contactForm.failureEmail}
        copyLabel={text.copyEmail}
        copiedText={text.emailCopied}
        copyFailedText={text.emailCopyFailed}
      />
      <ContactFormSection title={text.contactFormTitle} form={text.contactForm} />
    </Intro>
    </Reveal>
  );
}
