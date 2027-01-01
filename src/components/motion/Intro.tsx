"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

// Поява першого екрана. Елементи позначені атрибутом data-intro зі значенням ролі.
// Порядок задає роль, а не місце в розмітці. Час у секундах; усе разом вкладається в 1,5 с.
// amount: на стільки розтягується черга всіх елементів ролі, скільки б їх не було.
const STEPS = [
  { role: "label", at: 0, duration: 0.4, amount: 0.1 },
  { role: "title", at: 0.1, duration: 0.45, amount: 0.25 },
  { role: "text", at: 0.45, duration: 0.45, amount: 0.15 },
  { role: "button", at: 0.65, duration: 0.4, amount: 0.15 },
  { role: "card", at: 0.55, duration: 0.5, amount: 0.3 },
  { role: "photo", at: 0.7, duration: 0.7, amount: 0 },
];

export function Intro({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current!;
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const first = root.querySelector("[data-intro]");
        // Якщо вміст уже видно (спрацював запобіжник у globals.css), повторно його не ховаємо.
        if (!first || getComputedStyle(first).opacity !== "0") return;

        const timeline = gsap.timeline({ defaults: { ease: "power2.out" } });

        for (const { role, at, duration, amount } of STEPS) {
          const elements = gsap.utils.toArray<HTMLElement>(`[data-intro="${role}"]`, root);
          if (elements.length === 0) continue;

          // Заголовок з'являється по словах (компонент Words), решта цілими блоками.
          const words = role === "title" ? gsap.utils.toArray<HTMLElement>("[data-intro-word]", root) : [];
          const targets = words.length > 0 ? words : elements;
          if (words.length > 0) gsap.set(elements, { opacity: 1 });

          // Фото розкривається згори вниз, решта піднімається і проявляється.
          const from =
            role === "photo" ? { opacity: 1, clipPath: "inset(0% 0% 100% 0%)" } : { opacity: 0, y: 24 };
          const to = role === "photo" ? { clipPath: "inset(0% 0% 0% 0%)" } : { opacity: 1, y: 0 };

          timeline.fromTo(
            targets,
            from,
            { ...to, duration, stagger: { amount }, immediateRender: true, clearProps: "opacity,transform,clipPath" },
            at,
          );
        }
      });

      // Початковий стан уже задав GSAP, тому CSS більше нічого не ховає.
      root.setAttribute("data-intro-ready", "");
      return () => root.removeAttribute("data-intro-ready");
    },
    { scope: ref },
  );

  return (
    <div ref={ref} data-intro-root="">
      {children}
    </div>
  );
}
