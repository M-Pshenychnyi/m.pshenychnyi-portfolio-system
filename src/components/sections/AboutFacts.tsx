import { Words } from "@/components/motion/Words";

type Props = { title: string; items: string[] };

// Сторінка /about, факти. До 1024 одна колонка, від 1024 дві.
export function AboutFacts({ title, items }: Props) {
  return (
    <section id="about-facts" className="flex flex-col gap-8 pb-section">
      <h2 data-reveal="title" className="font-body text-heading">
        <Words text={title} />
      </h2>
      <ul className="grid list-disc grid-cols-1 gap-4 pl-6 font-body text-body lg:grid-cols-2 lg:gap-x-8">
        {items.map((item) => (
          <li key={item} data-reveal="item">{item}</li>
        ))}
      </ul>
    </section>
  );
}
