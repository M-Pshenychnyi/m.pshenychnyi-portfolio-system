import { Logo } from "@/components/Logo";
import { socialLinks } from "@/lib/socialLinks";

type Props = { label: string };

const year = "2026";

const linkStyle =
  "rounded-control underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

// 375: усе одне під одним; від 768 в один рядок: логотип і рік ліворуч, посилання праворуч.
export function Footer({ label }: Props) {
  return (
    <footer
      id="footer"
      className="flex flex-col gap-4 border-t border-line py-section font-body text-body md:flex-row md:items-center md:justify-between"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
        <Logo />
        <p className="text-ink-muted">{year}</p>
      </div>
      <nav aria-label={label}>
        <ul className="flex flex-col gap-4 md:flex-row md:gap-6">
          {socialLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={linkStyle}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}
