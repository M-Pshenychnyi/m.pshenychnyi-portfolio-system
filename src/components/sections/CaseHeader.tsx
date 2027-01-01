import Image from "next/image";
import { Words } from "@/components/motion/Words";
import type { WorkSummary } from "@/lib/work";

type Props = { work: WorkSummary };

// Сторінка кейсу, початок: назва (h1), роль і рік, теги, обкладинка у справжніх пропорціях файлу.
export function CaseHeader({ work }: Props) {
  const meta = [work.role, work.year].filter(Boolean).join(" · ");

  return (
    <header id="case-header" className="flex flex-col gap-8 pb-section lg:pt-section">
      <div className="flex flex-col gap-4 md:max-w-3/4">
        <h1 data-intro="title" className="font-body text-heading">
          <Words text={work.title} />
        </h1>
        {meta && <p data-intro="label" className="font-body text-body text-ink-muted">{meta}</p>}
        {work.tags.length > 0 && (
          <ul data-intro="label" className="flex flex-wrap gap-2">
            {work.tags.map((tag) => (
              <li key={tag} className="rounded-control border border-line px-3 font-body text-caption text-ink-muted">
                {tag}
              </li>
            ))}
          </ul>
        )}
        {work.summary && <p data-intro="text" className="font-body text-body">{work.summary}</p>}
      </div>
      {work.cover && (
        <div data-intro="photo" data-parallax="" className="overflow-hidden">
        <Image
          src={work.cover}
          alt={work.coverAlt}
          sizes="(min-width: 1280px) 1280px, 100vw"
          loading="eager"
          fetchPriority="high"
          className="h-auto w-full"
        />
        </div>
      )}
    </header>
  );
}
