import Image from "next/image";
import Link from "next/link";
import signature from "@/assets/logo-signature.png";

export type LogoProps = {
  /** Адреса переходу. */
  href?: string;
};

/** Логотип-підпис. Веде на головну. */
export function Logo({ href = "/" }: LogoProps) {
  return (
    <Link
      href={href}
      className="block w-logo-compact min-w-0 shrink rounded-control transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink xl:w-logo"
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
