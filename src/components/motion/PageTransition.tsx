import { ViewTransition, type ReactNode } from "react";

// Плавне перетікання між сторінками під час переходу за посиланням (View Transitions API).
// Стоїть у кожному page.tsx, а не в layout: layout між сторінками не змінюється, тож перетікати було б нічому.
// default="none": інші оновлення (наприклад, надсилання форми) не анімуються.
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="auto" exit="auto" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
