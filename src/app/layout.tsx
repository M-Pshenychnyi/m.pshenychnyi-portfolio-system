import type { Metadata } from "next";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "M. Pshenychnyi — UI/UX Designer",
  description:
    "UI/UX Designer. Роблю сайти для локального бізнесу, після яких відвідувач записується, дзвонить або приходить.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={fontVariables.join(" ")}>
      <body className="bg-canvas font-body text-ink">{children}</body>
    </html>
  );
}
