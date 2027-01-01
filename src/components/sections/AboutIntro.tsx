import Image from "next/image";
import portrait from "@/assets/portrait.webp";
import { Words } from "@/components/motion/Words";

type Props = { title: string; bio: string; portraitAlt: string };

// Сторінка /about, вступ. До 768 фото на всю ширину, від 768 фото на половину контенту, текст під ним.
// Від 1024 фото ліворуч, текст праворуч.
export function AboutIntro({ title, bio, portraitAlt }: Props) {
  return (
    <section id="about-intro" className="grid items-start gap-8 pb-section lg:grid-cols-2 lg:pt-section">
      <div data-intro="photo" data-parallax="" className="overflow-hidden md:w-1/2 lg:w-full">
      <Image
        src={portrait}
        alt={portraitAlt}
        sizes="(min-width: 768px) 50vw, 100vw"
        loading="eager"
        fetchPriority="high"
        className="aspect-portrait w-full object-cover"
      />
      </div>
      <div className="flex flex-col gap-8">
        <h1 data-intro="title" className="font-body text-heading">
          <Words text={title} />
        </h1>
        <p data-intro="text" className="font-body text-body">{bio}</p>
      </div>
    </section>
  );
}
