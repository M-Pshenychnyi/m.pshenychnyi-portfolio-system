import Image from "next/image";
import Link from "next/link";
import type { ComponentProps } from "react";
import signature from "@/assets/logo-signature.png";

const base =
  "block w-logo-compact min-w-0 shrink rounded-control transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink xl:w-logo";

export type LogoProps = {
  /** Адреса переходу. */
  href?: string;
  /** `page`, коли логотип веде на поточну сторінку. Для програм читання з екрана; вигляд не змінюється. */
  "aria-current"?: "page";
  /** Викликається при натисканні. */
  onClick?: ComponentProps<typeof Link>["onClick"];
};

/** Логотип-підпис. Веде на головну. */
export function Logo({ href = "/", "aria-current": current, onClick }: LogoProps) {
  return (
    <Link
      href={href}
      aria-current={current}
      onClick={onClick}
      className={`${base} hover:bg-surface`}
    >
      <Image
        src={signature}
        alt="M. Pshenychnyi"
        sizes="256px"
        loading="eager"
        className="aspect-logo w-full object-contain"
      />
    </Link>
  );
}
