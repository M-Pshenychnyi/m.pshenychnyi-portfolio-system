import type { Metadata } from "next";
import { fontVariables } from "../fonts";
import { LanguageProvider } from "../LanguageProvider";
import { SiteFooter, SiteNav } from "../SiteChrome";
import { SITE_TITLE, SITE_URL, pageMetadata } from "@/lib/seo";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({ title: SITE_TITLE }),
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
