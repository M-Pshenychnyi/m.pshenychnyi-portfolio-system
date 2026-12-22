import { draftMode } from "next/headers";
import { exitPreview } from "@/app/actions/preview";
import { Button } from "../Button";

/** Плашка режиму превʼю: видна лише редактору, звичайному відвідувачу нічого не показує. */
export async function PreviewBanner() {
  if (!(await draftMode()).isEnabled) return null;

  return (
    <aside
      role="status"
      className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-accent px-4 py-3 lg:px-8"
    >
      <p className="font-body text-body text-ink">
        Режим превʼю: ви бачите чернетки й свіжі зміни. Відвідувачі їх не бачать.
      </p>
      <form action={exitPreview}>
        <Button type="submit" variant="secondary">
          Вийти з превʼю
        </Button>
      </form>
    </aside>
  );
}
