import Image from "next/image";
import portrait from "@/assets/portrait.webp";

type Props = { title: string; text: string; portraitAlt: string };

// Сторінка /about. Колонки як на головній (hero): до 1024 фото під текстом на всю ширину,
// від 1024 фото ліворуч, текст праворуч, верхні краї вирівняні. На 768 ширина тексту обмежена трьома чвертями контенту.
export function About({ title, text, portraitAlt }: Props) {
  return (
    <section id="about" className="grid items-start gap-8 pb-section lg:grid-cols-2 lg:pt-section">
      <div className="flex flex-col gap-8">
        <h1 className="font-body text-heading">{title}</h1>
        <p className="font-body text-body md:max-w-3/4 lg:max-w-none">{text}</p>
      </div>
      <Image
        src={portrait}
        alt={portraitAlt}
        sizes="(min-width: 1024px) 50vw, 100vw"
        loading="eager"
        fetchPriority="high"
        className="aspect-portrait w-full object-cover lg:order-first"
      />
    </section>
  );
}
