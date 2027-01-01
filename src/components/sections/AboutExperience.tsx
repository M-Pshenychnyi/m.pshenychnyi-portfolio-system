import { Words } from "@/components/motion/Words";

type Props = { title: string; text: string };

// Сторінка /about, досвід. Від 768 ширина тексту обмежена.
// Посилання «Резюме (PDF)» з'явиться тут, коли буде файл резюме.
export function AboutExperience({ title, text }: Props) {
  return (
    <section id="about-experience" className="flex flex-col gap-8 pb-section">
      <h2 data-reveal="title" className="font-body text-heading">
        <Words text={title} />
      </h2>
      <p data-reveal="item" className="font-body text-body md:max-w-3/4">{text}</p>
    </section>
  );
}
