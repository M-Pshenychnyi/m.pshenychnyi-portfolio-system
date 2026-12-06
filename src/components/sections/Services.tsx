type Service = { title: string; text: string };
type Props = { title: string; items: Service[] };

// Картка послуги: компонента в системі немає, тому розмітка тут, на токенах картки.
export function Services({ title, items }: Props) {
  return (
    <section id="services" className="py-section">
      <h2 className="font-body text-heading">{title}</h2>
      <ul className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {items.map((item) => (
          <li
            key={item.title}
            className="flex flex-col gap-2 rounded-card border border-line bg-surface p-6"
          >
            <h3 className="font-body text-body">{item.title}</h3>
            <p className="font-body text-caption text-ink-muted">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
