type Props = { title: string };

export function Cases({ title }: Props) {
  return (
    <section id="cases" className="py-section">
      <h2 className="font-body text-heading">{title}</h2>
    </section>
  );
}
