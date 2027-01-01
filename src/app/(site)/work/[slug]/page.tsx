import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageTransition } from "@/components/motion/PageTransition";
import { CaseBody } from "@/components/sections/CaseBody";
import { pageMetadata } from "@/lib/seo";
import { getCaseForRequest, getPublishedWork, getWorkForRequest } from "@/lib/work";
import { CaseScreen } from "../../../CaseScreen";

// Адреси опублікованих кейсів готуються під час збірки. Адреса чернетки чи вигадана має віддати справжній
// статус 404, тому сторінка не обгортає params у Suspense (інакше статус був би 200) і виходить із перевірки instant.
export const instant = false;

// Лише опубліковані кейси. Чернетка відсутня в списку й у generateStaticParams, а сторінка нижче віддає 404.
export async function generateStaticParams() {
  const work = await getPublishedWork();
  // Cache Components не приймає порожній список. Заглушка нічого не показує: сторінка дає 404.
  return work.length > 0 ? work.map(({ slug }) => ({ slug })) : [{ slug: "__none__" }];
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const work = await getCaseForRequest(slug);
  if (!work) return {};

  return pageMetadata({
    title: `${work.title} — M. Pshenychnyi`,
    description: work.summary || undefined,
    image: work.ogImage,
  });
}

export default async function WorkCasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const work = await getCaseForRequest(slug);
  if (!work) notFound();

  const others = (await getWorkForRequest()).filter((item) => item.slug !== slug);

  return (
    // key: перехід з одного кейсу на інший теж перетікає.
    <PageTransition key={slug}>
      <CaseScreen
        work={work}
        others={others}
        bodies={{
          uk: <CaseBody content={work.content} images={work.images} />,
          // Без англійського тексту показується український.
          en: <CaseBody content={work.contentEn ?? work.content} images={work.images} />,
        }}
      />
    </PageTransition>
  );
}
