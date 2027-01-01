import Link from "next/link";
import { Logo } from "@/components/Logo";
import { socialLinks } from "@/lib/socialLinks";

type Props = {
  pages: { label: string; href: string }[];
  pagesLabel: string;
  socialLabel: string;
};

const year = "2026";

const linkStyle =
  "inline-block rounded-control underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const list = "flex flex-col gap-4 md:flex-row md:gap-6";

// 375: усе одне під одним. 768: логотип і рік ліворуч, два ряди посилань праворуч. Від lg все в один рядок.
export function Footer({ pages, pagesLabel, socialLabel }: Props) {
  return (
    <footer
      id="footer"
      className="relative flex flex-col gap-4 py-section font-body text-body md:flex-row md:items-center md:justify-between"
    >
      <div data-reveal="line" className="absolute inset-x-0 top-0 border-t border-line" />
      <div data-reveal="item" className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
        <Logo />
        <p className="text-ink-muted">{year}</p>
      </div>
      <div className="flex flex-col gap-4 md:items-end lg:flex-row lg:gap-8">
        <nav aria-label={pagesLabel}>
          <ul className={list}>
            {pages.map((page) => (
              <li key={page.href} data-reveal="item">
                <Link href={page.href} className={linkStyle}>
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={socialLabel}>
          <ul className={list}>
            {socialLinks.map((link) => (
              <li key={link.href} data-reveal="item">
                <a href={link.href} className={linkStyle}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
