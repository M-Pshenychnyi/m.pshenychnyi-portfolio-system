type Props = { title: string };

export function About({ title }: Props) {
  return (
    <section id="about" className="py-section">
      <h2 className="font-body text-heading">{title}</h2>
    </section>
  );
}
