import { readFile } from "node:fs/promises";
import path from "node:path";
import type { StaticImageData } from "next/image";
import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import { imageSize } from "image-size";
import keystaticConfig from "../../keystatic.config";
import { getPreviewAccess, githubRepo, type PreviewAccess } from "./preview";

const reader = createReader(process.cwd(), keystaticConfig);

const IMAGES_ROOT = path.join(process.cwd(), "public", "images", "work");

export type WorkTexts = { title: string; role: string; tags: string[]; summary: string; coverAlt: string };

/** Поля основні (українські) плюс `en`: англійські, де порожні, там українські. */
export type WorkSummary = WorkTexts & {
  slug: string;
  year: number | null;
  cover: StaticImageData | null;
  href: string;
  en: WorkTexts;
};

/** Простий вузол тексту кейсу (з дерева Markdoc): тип, атрибути, діти. */
export type ContentNode = {
  type: string;
  attributes: Record<string, unknown>;
  children: ContentNode[];
};

export type WorkCase = WorkSummary & {
  /** Дерево тексту кейсу: порядок абзаців і картинок такий самий, як в адмінці. */
  content: ContentNode;
  /** Англійський текст кейсу; null, якщо не заповнений (тоді показується український). */
  contentEn: ContentNode | null;
  /** Справжні розміри картинок із тексту, ключ: адреса з тексту (як у файлі кейсу). */
  images: Record<string, { width: number; height: number }>;
  ogImage: string | null;
};

// Розміри беремо з самого файлу в public/images/work. Інші шляхи й битий файл дають null.
async function readImageSize(publicUrl: string): Promise<{ width: number; height: number } | null> {
  let decoded: string;
  try {
    decoded = decodeURIComponent(publicUrl);
  } catch {
    return null;
  }
  if (!decoded.startsWith("/images/work/")) return null;
  const file = path.join(process.cwd(), "public", decoded);
  if (!file.startsWith(IMAGES_ROOT + path.sep)) return null;
  try {
    const { width, height } = imageSize(await readFile(file));
    return width && height ? { width, height } : null;
  } catch {
    return null;
  }
}

async function toCover(url: string | null): Promise<StaticImageData | null> {
  if (!url) return null;
  const size = await readImageSize(url);
  return size ? { src: url, ...size } : null;
}

type Entry = Awaited<ReturnType<typeof reader.collections.work.all>>[number];

function cleanTags(tags: readonly string[]): string[] {
  return tags.map((tag) => tag.trim()).filter(Boolean);
}

async function toSummary({ slug, entry }: Entry): Promise<WorkSummary> {
  const uk: WorkTexts = {
    title: entry.title.trim(),
    role: entry.role,
    tags: cleanTags(entry.tags),
    summary: entry.summary,
    coverAlt: entry.coverAlt,
  };
  const enTags = cleanTags(entry.tagsEn);
  return {
    ...uk,
    slug,
    year: entry.year,
    cover: await toCover(entry.cover),
    href: `/work/${slug}`,
    en: {
      title: entry.titleEn.trim() || uk.title,
      role: entry.roleEn || uk.role,
      tags: enTags.length > 0 ? enTags : uk.tags,
      summary: entry.summaryEn || uk.summary,
      coverAlt: entry.coverAltEn || uk.coverAlt,
    },
  };
}

type MarkdocLike = { type: string; attributes: Record<string, unknown>; children: MarkdocLike[] };

function toContentNode(node: MarkdocLike): ContentNode {
  return { type: node.type, attributes: { ...node.attributes }, children: node.children.map(toContentNode) };
}

type WorkReader = Pick<typeof reader, "collections">;

async function listWork(source: WorkReader, includeDrafts: boolean): Promise<WorkSummary[]> {
  const all = await source.collections.work.all();
  const items = all
    .filter(({ entry }) => includeDrafts || !entry.draft)
    .sort((a, b) => a.entry.order - b.entry.order || a.slug.localeCompare(b.slug));
  return Promise.all(items.map(toSummary));
}

/** Лише опубліковані кейси (draft: false), за зростанням поля order. Чернетки сюди не потрапляють. */
export async function getPublishedWork(): Promise<WorkSummary[]> {
  "use cache"; // Файли читаються під час збірки, а не на кожен запит (Cache Components).
  return listWork(reader, false);
}

/** Один опублікований кейс. Чернетка й неіснуюча адреса дають null. */
export async function getPublishedCase(slug: string): Promise<WorkCase | null> {
  "use cache";
  return readCase(reader, slug, false);
}

/**
 * Звідки читати в режимі превʼю. На продакшні це GitHub з токеном редактора: зміни видно ще до деплою.
 * Локально це ті самі файли, що й завжди.
 */
function previewReader(access: PreviewAccess): WorkReader {
  const repo = githubRepo();
  if (!repo || !access.token) return reader;
  return createGitHubReader(keystaticConfig, { repo, token: access.token });
}

/** Кейси для поточного запиту: у превʼю з чернетками й свіжі, для відвідувача лише опубліковані. */
export async function getWorkForRequest(): Promise<WorkSummary[]> {
  const access = await getPreviewAccess();
  return access ? listWork(previewReader(access), true) : getPublishedWork();
}

/** Кейс для поточного запиту: у превʼю можна відкрити й чернетку. */
export async function getCaseForRequest(slug: string): Promise<WorkCase | null> {
  const access = await getPreviewAccess();
  return access ? readCase(previewReader(access), slug, true) : getPublishedCase(slug);
}

async function readCase(source: WorkReader, slug: string, includeDrafts: boolean): Promise<WorkCase | null> {
  const found = await source.collections.work.read(slug);
  if (!found || (found.draft && !includeDrafts)) return null;

  const content = toContentNode((await found.content()).node);
  const enNode = toContentNode((await found.contentEn()).node);
  const contentEn = enNode.children.length > 0 ? enNode : null;
  const images: WorkCase["images"] = {};
  const stack = contentEn ? [content, contentEn] : [content];
  for (let item = stack.pop(); item; item = stack.pop()) {
    stack.push(...item.children);
    const src = item.type === "image" ? item.attributes.src : undefined;
    if (typeof src !== "string" || src in images) continue;
    const size = await readImageSize(src);
    if (size) images[src] = size;
  }

  return {
    ...(await toSummary({ slug, entry: found } as Entry)),
    content,
    contentEn,
    images,
    ogImage: found.ogImage,
  };
}
