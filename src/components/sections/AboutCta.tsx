import { Button } from "@/components/Button";

type Props = { text: string; writeMe: string };

// Сторінка /about, заклик. До 768 кнопка на всю ширину, від 768 за шириною тексту.
export function AboutCta({ text, writeMe }: Props) {
  return (
    <section id="about-cta" className="flex flex-col items-start gap-8 pb-section">
      <p className="font-body text-body md:max-w-3/4">{text}</p>
      <Button href="/contact" className="w-full md:w-auto">
        {writeMe}
      </Button>
    </section>
  );
}
