type Props = { title: string };

export function Services({ title }: Props) {
  return (
    <section id="services" className="py-section">
      <h2 className="font-body text-heading">{title}</h2>
    </section>
  );
}
