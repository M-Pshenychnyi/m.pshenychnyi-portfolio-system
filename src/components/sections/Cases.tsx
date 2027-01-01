import { Button } from "@/components/Button";
import { Words } from "@/components/motion/Words";
import type { WorkSummary } from "@/lib/work";
import { WorkGrid } from "./WorkGrid";

type Props = { title: string; items: WorkSummary[]; allLabel: string; emptyText: string };

// Головна, блок робіт: картки опублікованих кейсів і кнопка на сторінку /work.
export function Cases({ title, items, allLabel, emptyText }: Props) {
  return (
    <section id="cases" className="flex flex-col gap-8 py-section">
      <h2 data-reveal="title" className="font-body text-heading">
        <Words text={title} />
      </h2>
      {items.length > 0 ? (
        <>
          <WorkGrid items={items} />
          <div data-reveal="item">
            <Button href="/work" variant="secondary">
              {allLabel}
            </Button>
          </div>
        </>
      ) : (
        <p data-reveal="item" className="font-body text-body text-ink-muted">{emptyText}</p>
      )}
    </section>
  );
}
