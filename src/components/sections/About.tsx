type Props = { title: string; text: string };

// 375: текст на всю ширину; від 768 (і на 1024, 1440) ширина тексту обмежена трьома чвертями контенту.
export function About({ title, text }: Props) {
  return (
    <section id="about" className="py-section">
      <h2 className="font-body text-heading">{title}</h2>
      <p className="mt-8 font-body text-body md:max-w-3/4">{text}</p>
    </section>
  );
}
