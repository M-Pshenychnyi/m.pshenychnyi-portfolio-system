import type { WorkSummary } from "@/lib/work";
import { WorkGrid } from "./WorkGrid";

type Props = { title: string; items: WorkSummary[]; emptyText: string };

// Сторінка /work: заголовок і картки всіх опублікованих кейсів.
export function WorkList({ title, items, emptyText }: Props) {
  return (
    <section id="work-list" className="flex flex-col gap-8 pb-section lg:pt-section">
      <h1 className="font-body text-heading">{title}</h1>
      {items.length > 0 ? (
        <WorkGrid items={items} />
      ) : (
        <p className="font-body text-body text-ink-muted">{emptyText}</p>
      )}
    </section>
  );
}
