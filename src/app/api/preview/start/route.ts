import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { canEditRepo, githubRepo, isPreviewPath, readEditorToken } from "@/lib/preview";

/**
 * Вмикає режим превʼю. Сюди веде кнопка превʼю в адмінці Keystatic: /api/preview/start?to=/work/<slug>.
 * Пускаємо лише того, хто вже увійшов в адмінку через GitHub і має право запису в репозиторій.
 * Локально (storage: local) адмінка працює без входу, тому там перевірки немає.
 */
export async function GET(request: Request) {
  const to = new URL(request.url).searchParams.get("to");
  if (!isPreviewPath(to)) return new Response("Bad preview address", { status: 400 });

  if (githubRepo()) {
    const token = await readEditorToken();
    if (!token || !(await canEditRepo(token))) {
      return new Response("Увійдіть в адмінку /keystatic, потім відкрийте превʼю ще раз.", { status: 401 });
    }
  }

  (await draftMode()).enable();
  redirect(to);
}
