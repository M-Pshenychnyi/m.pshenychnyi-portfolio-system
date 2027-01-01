import { Words } from "@/components/motion/Words";
import type { WorkSummary } from "@/lib/work";
import { WorkGrid } from "./WorkGrid";

type Props = { title: string; items: WorkSummary[] };

// Сторінка кейсу, низ: інші опубліковані роботи. Без інших робіт блока немає.
export function OtherWork({ title, items }: Props) {
  if (items.length === 0) return null;

  return (
    <section id="other-work" aria-labelledby="other-work-title" className="flex flex-col gap-8 pb-section">
      <h2 id="other-work-title" data-reveal="title" className="font-body text-heading">
        <Words text={title} />
      </h2>
      <WorkGrid items={items} />
    </section>
  );
}
