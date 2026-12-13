type Props = { title: string; items: string[] };

// Сторінка /about, факти. До 1024 одна колонка, від 1024 дві.
export function AboutFacts({ title, items }: Props) {
  return (
    <section id="about-facts" className="flex flex-col gap-8 pb-section">
      <h2 className="font-body text-heading">{title}</h2>
      <ul className="grid list-disc grid-cols-1 gap-4 pl-6 font-body text-body lg:grid-cols-2 lg:gap-x-8">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
