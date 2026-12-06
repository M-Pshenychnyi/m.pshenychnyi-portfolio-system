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
        <div className="flex flex-wrap gap-4 lg:gap-8">
          <Button href="#contact">{writeMe}</Button>
          <Button href="#cases" variant="secondary">
            {viewCases}
          </Button>
        </div>
      </div>
      <Image
        src={portrait}
        alt={portraitAlt}
        sizes="(min-width: 1024px) 50vw, 100vw"
        loading="eager"
        fetchPriority="high"
        className="aspect-portrait w-full object-cover"
      />
    </section>
  );
}
