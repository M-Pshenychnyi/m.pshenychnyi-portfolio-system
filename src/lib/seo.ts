import type { Metadata } from "next";

/** Адреса живого сайту: з неї metadataBase робить повні адреси картинок для шерингу. */
export const SITE_URL = "https://m-pshenychnyi-portfolio-system.vercel.app";

/** Спільна картинка для шерингу (public/og-default.jpg, 1200×630). */
export const DEFAULT_OG_IMAGE = "/og-default.jpg";

export const SITE_TITLE = "M. Pshenychnyi — UI/UX Designer";
export const SITE_DESCRIPTION =
  "UI/UX Designer. Роблю сайти для локального бізнесу, після яких відвідувач записується, дзвонить або приходить.";

/**
 * Метадані сторінки. Next не зливає openGraph батька з openGraph сторінки, тому title, description
 * і картинка задаються тут явно: og:title не лишається назвою головної, а картинка не губиться.
 */
export function pageMetadata({
  title,
  description = SITE_DESCRIPTION,
  image,
}: {
  title: string;
  description?: string;
  image?: string | null;
}): Metadata {
  return {
    title,
    description,
    openGraph: { type: "website", title, description, images: [image || DEFAULT_OG_IMAGE] },
  };
}
