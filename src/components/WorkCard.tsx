import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useId } from "react";

export type WorkCardProps = {
  /** Адреса сторінки роботи. */
  href: string;
  /** Назва роботи. */
  title: string;
  /** Короткий опис в одне-два речення. */
  description: string;
  /** Імпортована картинка обкладинки. */
  cover: StaticImageData;
  /** Опис обкладинки. Порожній, якщо вона нічого не додає до назви. */
  coverAlt?: string;
};

/** Картка роботи: обкладинка, назва, короткий опис. Клікабельна вся. */
export function WorkCard({ href, title, description, cover, coverAlt = "" }: WorkCardProps) {
  const titleId = useId();
  const descriptionId = useId();

  return (
    <Link
      href={href}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className="group flex flex-col overflow-hidden rounded-card border border-line bg-surface text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      <Image
        src={cover}
        alt={coverAlt}
        sizes="(min-width: 640px) 50vw, 100vw"
        className="aspect-cover w-full object-cover"
      />
      <span className="flex flex-col gap-2 p-6">
        <span id={titleId} className="font-body text-body group-hover:underline">
          {title}
        </span>
        <span id={descriptionId} className="font-body text-caption text-ink-muted">
          {description}
        </span>
      </span>
    </Link>
  );
}
