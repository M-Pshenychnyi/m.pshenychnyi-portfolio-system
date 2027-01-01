import { Words } from "@/components/motion/Words";
import type { WorkSummary } from "@/lib/work";
import { WorkGrid } from "./WorkGrid";

type Props = { title: string; items: WorkSummary[]; emptyText: string };

// Сторінка /work: заголовок і картки всіх опублікованих кейсів.
export function WorkList({ title, items, emptyText }: Props) {
  return (
    <section id="work-list" className="flex flex-col gap-8 pb-section lg:pt-section">
      <h1 data-intro="title" className="font-body text-heading">
        <Words text={title} />
      </h1>
      {items.length > 0 ? (
        <WorkGrid items={items} />
      ) : (
        <p data-reveal="item" className="font-body text-body text-ink-muted">{emptyText}</p>
      )}
    </section>
  );
}
