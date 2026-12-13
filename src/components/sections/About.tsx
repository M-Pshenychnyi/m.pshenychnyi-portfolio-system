import Link from "next/link";

type Props = { title: string; text: string; linkLabel: string };

const linkStyle =
  "rounded-control underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

// Головна, коротко про мене. 375: текст на всю ширину; від 768 (і на 1024, 1440) ширина тексту обмежена трьома чвертями контенту.
export function About({ title, text, linkLabel }: Props) {
  return (
    <section id="about" className="py-section font-body text-body">
      <h2 className="font-body text-heading">{title}</h2>
      <p className="mt-8 md:max-w-3/4">{text}</p>
      <p className="mt-4">
        <Link href="/about" className={linkStyle}>
          {linkLabel}
        </Link>
      </p>
    </section>
  );
}
