import Link from "next/link";

import { Words } from "@/components/motion/Words";

type Props = { title: string; text: string; linkLabel: string };

const linkStyle =
  "rounded-control underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

// Головна, коротко про мене. 375: текст на всю ширину; від 768 (і на 1024, 1440) ширина тексту обмежена трьома чвертями контенту.
export function About({ title, text, linkLabel }: Props) {
  return (
    <section id="about" className="py-section font-body text-body">
      <h2 data-reveal="title" className="font-body text-heading">
        <Words text={title} />
      </h2>
      <p data-reveal="item" className="mt-8 md:max-w-3/4">{text}</p>
      <p data-reveal="item" className="mt-4">
        <Link href="/about" className={linkStyle}>
          {linkLabel}
        </Link>
      </p>
    </section>
  );
}
