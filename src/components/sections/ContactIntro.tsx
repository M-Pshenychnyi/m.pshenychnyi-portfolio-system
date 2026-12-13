type Props = { title: string; lead: string };

// Сторінка /contact, заголовок. На всіх ширинах текст на всю ширину контенту.
export function ContactIntro({ title, lead }: Props) {
  return (
    <section id="contact-intro" className="flex flex-col gap-4 pb-8 lg:pt-section">
      <h1 className="font-body text-heading">{title}</h1>
      <p className="font-lead text-body lg:text-lead">{lead}</p>
    </section>
  );
}
