import { Button } from "@/components/Button";
import type { WorkSummary } from "@/lib/work";
import { WorkGrid } from "./WorkGrid";

type Props = { title: string; items: WorkSummary[]; allLabel: string; emptyText: string };

// Головна, блок робіт: картки опублікованих кейсів і кнопка на сторінку /work.
export function Cases({ title, items, allLabel, emptyText }: Props) {
  return (
    <section id="cases" className="flex flex-col gap-8 py-section">
      <h2 className="font-body text-heading">{title}</h2>
      {items.length > 0 ? (
        <>
          <WorkGrid items={items} />
          <div>
            <Button href="/work" variant="secondary">
              {allLabel}
            </Button>
          </div>
        </>
      ) : (
        <p className="font-body text-body text-ink-muted">{emptyText}</p>
      )}
    </section>
  );
}
