"use client";

import { useRef, type ReactNode } from "react";
import { useLanguage } from "@/app/LanguageProvider";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { clearMotionStyles, MOTION } from "./motion";

// Поява при скролі. Елементи позначені data-reveal: title (по словах), line, photo, card, item.
// Кожен з'являється один раз: показаний отримує data-revealed і більше не ховається.
// Обгортки з data-parallax: картинка всередині трохи рухається за скролом.
const DURATION = 0.7; // секунди, одна поява
const STEP = 0.12; // пауза між сусідніми елементами
const MAX_QUEUE = 0.6; // довше черга не розтягується

// З вимкненим рухом (reduced) усе лише проявляється: без зсуву, масштабу й розкриття.
function hidden(element: HTMLElement, reduced: boolean) {
  if (reduced) return { opacity: 0 };
  switch (element.dataset.reveal) {
    case "line":
      return { scaleX: 0, transformOrigin: "left center" };
    case "photo":
      return { clipPath: "inset(0% 0% 100% 0%)" };
    default:
      return { opacity: 0, y: 48 };
  }
}

const shown = { opacity: 1, y: 0, scaleX: 1, clipPath: "inset(0% 0% 0% 0%)" };
const CLEAR = "opacity,transform,transformOrigin,clipPath";

// Обкладинка всередині картки не стоїть у черзі окремо: вона розкривається разом зі своєю карткою.
const isCardCover = (element: Element) =>
  element.matches('[data-reveal="photo"]') && element.closest('[data-reveal="card"]') !== null;

const wordsOf = (element: HTMLElement) =>
  element.dataset.reveal === "title" ? gsap.utils.toArray<HTMLElement>("[data-intro-word]", element) : [];

export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  // Інша мова дає нові елементи (наприклад, текст кейсу), тому налаштовуємо заново.
  const { language } = useLanguage();

  useGSAP(
    () => {
      const root = ref.current!;
      const media = gsap.matchMedia();

      media.add(MOTION, (context) => {
        const reduced = Boolean(context.conditions?.reduced);
        const visible = reduced ? { opacity: 1 } : shown;
        // Коли сторінку залишають чи змінюють налаштування руху, відкат GSAP може повернути показаним
        // елементам прозорість. Прибираємо залишки: показане лишається видимим, решта ховається заново нижче.
        clearMotionStyles(root, "[data-reveal], [data-reveal] [data-intro-word]");

        const elements = gsap.utils.toArray<HTMLElement>("[data-reveal]:not([data-revealed])", root);
        const waiting = elements.filter((element) => {
          // Уже видно (спрацював запобіжник у globals.css): повторно не ховаємо.
          if (getComputedStyle(element).opacity !== "0") {
            element.setAttribute("data-revealed", "");
            return false;
          }
          const words = wordsOf(element);
          if (words.length > 0) {
            gsap.set(element, { opacity: 1 });
            gsap.set(words, reduced ? { opacity: 0 } : { opacity: 0, y: 32 });
          } else {
            gsap.set(element, { opacity: 1, ...hidden(element, reduced) });
          }
          return true;
        });

        const reveal = (batch: Element[]) => {
          let delay = 0;
          const step = Math.min(STEP, MAX_QUEUE / batch.length);
          for (const element of batch as HTMLElement[]) {
            const cover = element.matches('[data-reveal="card"]')
              ? element.querySelector<HTMLElement>('[data-reveal="photo"]:not([data-revealed])')
              : null;
            cover?.setAttribute("data-revealed", "");
            element.setAttribute("data-revealed", "");
            const words = wordsOf(element);
            const targets = words.length > 0 ? words : [element];
            // Те, що вже лишилося вище екрана (перехід за якорем), показуємо одразу.
            if (element.getBoundingClientRect().bottom < 0) {
              gsap.set(cover ? [...targets, cover] : targets, { clearProps: CLEAR });
              continue;
            }
            gsap.to(cover ? [...targets, cover] : targets, {
              ...visible,
              duration: DURATION,
              delay,
              ease: "power3.out",
              stagger: { amount: words.length > 1 ? 0.25 : 0 },
              clearProps: CLEAR,
            });
            // data-reveal-step: довша пауза після елемента (картки кейсів виходять помітно по одній).
            delay += Number(element.dataset.revealStep) || step;
          }
        };

        // Кадром пізніше: після переходу між сторінками прокрутка вже повернулася на місце.
        const frame = requestAnimationFrame(() => {
          context.add(() => {
            ScrollTrigger.batch(waiting.filter((element) => !isCardCover(element)), {
              start: "top bottom-=80",
              once: true,
              onEnter: (batch) => context.add(() => reveal(batch)),
            });

            // Рух фото за скролом лише з увімкненим рухом.
            if (reduced) return;
            for (const frameElement of gsap.utils.toArray<HTMLElement>("[data-parallax]", root)) {
              const image = frameElement.querySelector("img");
              if (!image) continue;
              gsap.fromTo(
                image,
                { yPercent: -4, scale: 1.1 },
                {
                  yPercent: 4,
                  scale: 1.1,
                  ease: "none",
                  scrollTrigger: { trigger: frameElement, start: "top bottom", end: "bottom top", scrub: true },
                },
              );
            }
          });
        });

        return () => cancelAnimationFrame(frame);
      });

      // Висота сторінки змінилася (картинки, мова, перехід): перераховуємо точки запуску.
      let timer = 0;
      const observer = new ResizeObserver(() => {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
      });
      observer.observe(document.body);

      root.setAttribute("data-reveal-ready", "");
      return () => {
        observer.disconnect();
        window.clearTimeout(timer);
        root.removeAttribute("data-reveal-ready");
      };
    },
    { scope: ref, dependencies: [language], revertOnUpdate: true },
  );

  return (
    <div ref={ref} data-reveal-root="">
      {children}
    </div>
  );
}
