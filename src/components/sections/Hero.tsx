import Image from "next/image";
import portrait from "@/assets/portrait.webp";
import { Button } from "@/components/Button";

type Props = {
  lead: string;
  writeMe: string;
  viewCases: string;
  portraitAlt: string;
};

export function Hero({ lead, writeMe, viewCases, portraitAlt }: Props) {
  return (
    <section id="hero" className="grid items-center gap-8 lg:grid-cols-2">
      <div className="flex flex-col items-start gap-8">
        <h1 className="font-display text-heading lg:text-display">UI/UX Designer</h1>
        <p className="font-lead text-body lg:text-lead">{lead}</p>
        {/* Дві рівні колонки: розмір кнопок не залежить від довжини тексту (мови).
            На lg (1024–1279) колонка тексту вузька, текст кнопок не вміщається: кнопки одна під одною. */}
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 xl:gap-8">
          <Button href="#contact" className="w-full">
            {writeMe}
          </Button>
          <Button href="#cases" variant="secondary" className="w-full">
            {viewCases}
          </Button>
        </div>
      </div>
      {/* relative: до цього блоку прив'язується рукописна нотатка (від lg) */}
      <div className="relative">
        <Image
          src={portrait}
          alt={portraitAlt}
          sizes="(min-width: 1024px) 50vw, 100vw"
          loading="eager"
          fetchPriority="high"
          className="aspect-portrait w-full object-cover"
        />
      </div>
    </section>
  );
}
