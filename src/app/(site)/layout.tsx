import type { Metadata } from "next";
import { fontVariables } from "../fonts";
import { LanguageProvider } from "../LanguageProvider";
import { SiteFooter, SiteNav } from "../SiteChrome";
import "../globals.css";

// Адреса сайту потрібна, щоб картинка для соцмереж (ogImage кейсу) мала повну адресу. На Vercel береться адреса проєкту.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "M. Pshenychnyi — UI/UX Designer",
  description:
    "UI/UX Designer. Роблю сайти для локального бізнесу, після яких відвідувач записується, дзвонить або приходить.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={fontVariables.join(" ")}>
      <body className="bg-canvas font-body text-ink">
        <LanguageProvider>
          <div className="px-4 lg:px-8">
            <div className="mx-auto max-w-page">
              <SiteNav />
              <main>{children}</main>
              <SiteFooter />
            </div>
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
