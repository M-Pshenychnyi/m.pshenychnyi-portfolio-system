import { ContactForm, type ContactFormTexts } from "./ContactForm";

type Props = { title: string; form: ContactFormTexts };

// Сторінка /contact, форма. До 1024 одна колонка; від 1024 заголовок ліворуч, форма праворуч.
export function ContactFormSection({ title, form }: Props) {
  return (
    <section id="contact-form" className="grid grid-cols-1 gap-8 pb-section lg:grid-cols-2">
      <h2 data-intro="text" className="font-body text-heading">{title}</h2>
      <div data-intro="text">
        <ContactForm texts={form} />
      </div>
    </section>
  );
}
