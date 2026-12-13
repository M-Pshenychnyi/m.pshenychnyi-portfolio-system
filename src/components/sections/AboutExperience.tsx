type Props = { title: string; text: string };

// Сторінка /about, досвід. Від 768 ширина тексту обмежена.
// Посилання «Резюме (PDF)» з'явиться тут, коли буде файл резюме.
export function AboutExperience({ title, text }: Props) {
  return (
    <section id="about-experience" className="flex flex-col gap-8 pb-section">
      <h2 className="font-body text-heading">{title}</h2>
      <p className="font-body text-body md:max-w-3/4">{text}</p>
    </section>
  );
}
