// Два режими руху. Для «менше руху» (налаштування системи) лишається тільки проявлення прозорістю.
export const MOTION = {
  full: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
};

// Стилі, які GSAP пише в елемент під час появи.
export function clearMotionStyles(root: Element, selector: string) {
  for (const element of root.querySelectorAll<HTMLElement>(selector)) {
    for (const property of ["opacity", "transform", "transform-origin", "translate", "rotate", "scale", "clip-path"]) {
      element.style.removeProperty(property);
    }
  }
}
