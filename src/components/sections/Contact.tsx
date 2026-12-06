type Props = { title: string };

export function Contact({ title }: Props) {
  return (
    <section id="contact" className="py-section">
      <h2 className="font-body text-heading">{title}</h2>
    </section>
  );
}
