import { ContactForm, type ContactFormTexts } from "./ContactForm";

import { Words } from "@/components/motion/Words";

type Props = { title: string; form: ContactFormTexts };

// Сторінка /contact, форма. До 1024 одна колонка; від 1024 заголовок ліворуч, форма праворуч.
export function ContactFormSection({ title, form }: Props) {
  return (
    <section id="contact-form" className="grid grid-cols-1 gap-8 pb-section lg:grid-cols-2">
      <h2 data-reveal="title" className="font-body text-heading">
        <Words text={title} />
      </h2>
      <ContactForm texts={form} />
    </section>
  );
}
