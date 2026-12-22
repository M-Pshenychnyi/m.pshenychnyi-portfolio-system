import { cookies, draftMode } from "next/headers";
import keystaticConfig from "../../keystatic.config";

/** Cookie, яку Keystatic ставить після входу в адмінку через GitHub. Окремого токена не заводимо. */
const TOKEN_COOKIE = "keystatic-gh-access-token";

/** Хто дивиться превʼю. У локальному режимі токена немає, у GitHub-режимі він обовʼязковий. */
export type PreviewAccess = { token?: string };

const storage = keystaticConfig.storage;

/** Адреса, на яку може вести превʼю: `/work` або `/work/<slug>`. Усе інше (зокрема чужі сайти) відхиляється. */
export function isPreviewPath(path: string | null): path is string {
  return path !== null && /^\/work(\/[a-z0-9]+(-[a-z0-9]+)*)?$/.test(path);
}

/** Токен із cookie адмінки або null, якщо редактор не входив через GitHub. */
export async function readEditorToken(): Promise<string | null> {
  return (await cookies()).get(TOKEN_COOKIE)?.value || null;
}

/**
 * Чи має власник токена право запису в репозиторій сайту. Токен перевіряє сам GitHub:
 * відвідувач без доступу (або з вигаданою cookie) превʼю не отримає.
 */
export async function canEditRepo(token: string): Promise<boolean> {
  const repo = githubRepo();
  if (!repo) return false;
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
      },
      cache: "no-store",
    });
    if (!response.ok) return false;
    const info = (await response.json()) as { permissions?: { push?: boolean } };
    return info.permissions?.push === true;
  } catch {
    return false;
  }
}

/**
 * Доступ до превʼю для цього запиту або null (звичайний відвідувач).
 * Cookie читається лише коли режим превʼю вже увімкнено, тому сторінки без превʼю лишаються статичними.
 */
export async function getPreviewAccess(): Promise<PreviewAccess | null> {
  if (!(await draftMode()).isEnabled) return null;
  if (storage.kind !== "github") return {};
  const token = await readEditorToken();
  return token ? { token } : null;
}

/** Чи лежать дані на GitHub (тоді превʼю читає їх звідти, а не з файлів, зібраних під час деплою). */
export function githubRepo(): `${string}/${string}` | null {
  if (storage.kind !== "github") return null;
  const { repo } = storage;
  return typeof repo === "string" ? repo : `${repo.owner}/${repo.name}`;
}
