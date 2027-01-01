import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

export type WorkCardProps = {
  /** Адреса сторінки роботи. */
  href: string;
  /** Назва роботи. */
  title: string;
  /** Короткий опис в одне-два речення. */
  description: string;
  /** Обкладинка: імпортована картинка або об'єкт `{ src, width, height }` зі справжніми розмірами файлу. Без неї показується порожня заливка. */
  cover?: StaticImageData;
  /** Опис обкладинки. Порожній, якщо вона нічого не додає до назви. */
  coverAlt?: string;
  /** Роль у проєкті. */
  role?: string;
  /** Рік проєкту. */
  year?: number;
  /** Теги: короткі мітки. */
  tags?: string[];
};

/** Картка роботи: обкладинка, назва, роль і рік, теги, короткий опис. Клікабельна вся. */
export function WorkCard({ href, title, description, cover, coverAlt = "", role, year, tags = [] }: WorkCardProps) {
  const meta = [role, year].filter(Boolean).join(" · ");

  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-card border border-line bg-surface text-ink outline-canvas transition duration-200 ease-out hover:border-ink active:bg-canvas motion-safe:hover:-translate-y-1 motion-safe:active:translate-y-0 motion-safe:active:scale-98 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      {cover ? (
        // Рамка обкладинки: за нею сторінка сайту розкриває фото й рухає його за скролом.
        <span data-reveal="photo" data-parallax="" className="block overflow-hidden">
          <Image
            src={cover}
            alt={coverAlt}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-cover w-full object-cover"
          />
        </span>
      ) : (
        <span aria-hidden="true" className="aspect-cover w-full bg-accent" />
      )}
      <span className="flex flex-col gap-2 p-6">
        <span className="font-body text-body underline decoration-transparent transition-colors duration-200 ease-out group-hover:decoration-ink group-focus-visible:decoration-ink">
          {title}
        </span>
        {meta && <span className="font-body text-caption text-ink-muted">{meta}</span>}
        {tags.length > 0 && (
          <span className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="rounded-control border border-line px-3 font-body text-caption text-ink-muted">
                {tag}
              </span>
            ))}
          </span>
        )}
        <span className="font-body text-caption text-ink-muted">
          {description}
        </span>
      </span>
    </Link>
  );
}
