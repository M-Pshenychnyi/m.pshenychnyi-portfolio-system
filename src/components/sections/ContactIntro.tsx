import { Words } from "@/components/motion/Words";

type Props = { title: string; lead: string };

// Сторінка /contact, заголовок. На всіх ширинах текст на всю ширину контенту.
export function ContactIntro({ title, lead }: Props) {
  return (
    <section id="contact-intro" className="flex flex-col gap-4 pb-8 lg:pt-section">
      <h1 data-intro="title" className="font-body text-heading">
        <Words text={title} />
      </h1>
      <p data-intro="text" className="font-lead text-body lg:text-lead">{lead}</p>
    </section>
  );
}
