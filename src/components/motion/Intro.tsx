"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { clearMotionStyles, MOTION } from "./motion";

// Поява першого екрана. Елементи позначені атрибутом data-intro зі значенням ролі.
// Порядок задає роль, а не місце в розмітці. Час у секундах; усе разом вкладається в 1,5 с.
// amount: на стільки розтягується черга всіх елементів ролі, скільки б їх не було.
const STEPS = [
  { role: "label", at: 0, duration: 0.5, amount: 0.1 },
  { role: "title", at: 0.1, duration: 0.55, amount: 0.25 },
  { role: "text", at: 0.4, duration: 0.55, amount: 0.15 },
  { role: "button", at: 0.6, duration: 0.5, amount: 0.2 },
  { role: "photo", at: 0.7, duration: 0.8, amount: 0 },
];

export function Intro({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current!;
      const media = gsap.matchMedia();

      media.add(MOTION, (context) => {
        // Налаштування руху змінили вже після появи: нічого не повторюємо, лише прибираємо залишки.
        if (root.hasAttribute("data-intro-ready")) {
          clearMotionStyles(root, "[data-intro], [data-intro-word]");
          return;
        }
        const reduced = Boolean(context.conditions?.reduced);
        const first = root.querySelector("[data-intro]");
        // Якщо вміст уже видно (спрацював запобіжник у globals.css), повторно його не ховаємо.
        if (!first || getComputedStyle(first).opacity !== "0") return;

        const timeline = gsap.timeline({ defaults: { ease: "power2.out" } });

        for (const { role, at, duration, amount } of STEPS) {
          const elements = gsap.utils.toArray<HTMLElement>(`[data-intro="${role}"]`, root);
          if (elements.length === 0) continue;

          // Заголовок з'являється по словах (компонент Words), решта цілими блоками.
          const words = role === "title" ? gsap.utils.toArray<HTMLElement>('[data-intro="title"] [data-intro-word]', root) : [];
          const targets = words.length > 0 ? words : elements;
          if (words.length > 0) gsap.set(elements, { opacity: 1 });

          // Фото розкривається згори вниз, решта піднімається і проявляється.
          // З вимкненим рухом усе лише проявляється.
          let from: gsap.TweenVars = { opacity: 0, y: 24 };
          let to: gsap.TweenVars = { opacity: 1, y: 0 };
          if (reduced) {
            from = { opacity: 0 };
            to = { opacity: 1 };
          } else if (role === "photo") {
            from = { opacity: 1, clipPath: "inset(0% 0% 100% 0%)" };
            to = { clipPath: "inset(0% 0% 0% 0%)" };
          }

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
