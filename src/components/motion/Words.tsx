import { Fragment } from "react";

// Заголовок, поділений на слова, щоб Intro показував їх по черзі.
// Слова рендерить React, тому зміна мови оновлює їх як звичайний текст.
export function Words({ text }: { text: string }) {
  return text.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 && " "}
      <span data-intro-word="" className="inline-block">
        {word}
      </span>
    </Fragment>
  ));
}
