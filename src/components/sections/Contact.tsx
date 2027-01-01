import Link from "next/link";
import { Words } from "@/components/motion/Words";
import { ContactForm, type ContactFormTexts } from "./ContactForm";

type Props = {
  title: string;
  form: ContactFormTexts;
  moreBefore: string;
  moreLink: string;
  moreAfter: string;
};

const linkStyle =
  "rounded-control underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

// Головна, заявка. До 1024 форма під заголовком, від 1024 заголовок ліворуч, форма праворуч.
export function Contact({ title, form, moreBefore, moreLink, moreAfter }: Props) {
  return (
    <section id="contact" className="grid grid-cols-1 gap-8 py-section lg:grid-cols-2">
      <h2 data-reveal="title" className="font-body text-heading">
        <Words text={title} />
      </h2>
      <div className="flex flex-col gap-6">
        <ContactForm texts={form} />
        <p data-reveal="item" className="font-body text-body">
          {moreBefore}
          <Link href="/contact" className={linkStyle}>
            {moreLink}
          </Link>
          {moreAfter}
        </p>
      </div>
    </section>
  );
}
