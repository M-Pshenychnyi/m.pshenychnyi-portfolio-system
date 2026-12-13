import { ContactForm, type ContactFormTexts } from "./ContactForm";

type Props = { title: string; emailLabel: string; email: string; form: ContactFormTexts };

// Сторінка /contact. До 1024 форма під заголовком, від 1024 заголовок і пошта ліворуч, форма праворуч.
export function Contact({ title, emailLabel, email, form }: Props) {
  return (
    <section id="contact" className="grid grid-cols-1 gap-8 pb-section lg:grid-cols-2 lg:pt-section">
      <div className="flex flex-col gap-4">
        <h1 className="font-body text-heading">{title}</h1>
        {/* wrap-anywhere: довга адреса пошти переноситься, а не виходить за екран на 375. */}
        <p className="font-body text-body wrap-anywhere">
          {emailLabel}{" "}
          <a
            href={`mailto:${email}`}
            className="rounded-control underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {email}
          </a>
        </p>
      </div>
      <ContactForm texts={form} />
    </section>
  );
}
