import { ContactForm, type ContactFormTexts } from "./ContactForm";

type Props = { title: string; form: ContactFormTexts };

// До 1024 форма під заголовком, від 1024 заголовок ліворуч, форма праворуч.
export function Contact({ title, form }: Props) {
  return (
    <section id="contact" className="grid grid-cols-1 gap-8 py-section lg:grid-cols-2">
      <h2 className="font-body text-heading">{title}</h2>
      <ContactForm texts={form} />
    </section>
  );
}
