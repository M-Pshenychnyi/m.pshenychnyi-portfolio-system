import { WorkCard } from "@/components/WorkCard";
import type { WorkSummary } from "@/lib/work";

type Props = { items: WorkSummary[] };

// Сітка карток робіт: до 1024 одна колонка, від 1024 дві. Спільна для /work, головної і блока «Інші роботи».
export function WorkGrid({ items }: Props) {
  return (
    <ul className="grid gap-8 lg:grid-cols-2">
      {items.map((item) => (
        <li key={item.slug} data-reveal="card" data-reveal-step="0.25" className="grid">
          <WorkCard
            href={item.href}
            title={item.title}
            description={item.summary}
            cover={item.cover ?? undefined}
            coverAlt={item.coverAlt}
            role={item.role}
            year={item.year ?? undefined}
            tags={item.tags}
          />
        </li>
      ))}
    </ul>
  );
}
